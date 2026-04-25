import asyncio
from fastapi import APIRouter, Query, Depends
from sqlalchemy.orm import Session
from db.database import get_db
from db.models import Event as DBEvent
from models.schemas import Event
from scraper.eventbrite import scrape_events as _scrape_sync

router = APIRouter()

MOCK_EVENTS = [
    Event(
        id=1,
        title="Philly Black Tech Mixer",
        description="Network with Black tech professionals in Philadelphia.",
        date="2026-05-10",
        time="6:00 PM",
        location="Philadelphia, PA",
        category="Networking",
        tags=["tech", "networking", "professional"],
        image_url=None,
        event_url="https://www.eventbrite.com",
        attendee_count=120,
    ),
    Event(
        id=2,
        title="Afrobeats Night Philadelphia",
        description="The biggest Afrobeats party in Philly. Come dance and connect.",
        date="2026-05-14",
        time="9:00 PM",
        location="Philadelphia, PA",
        category="Music & Nightlife",
        tags=["afrobeats", "dance", "music"],
        image_url=None,
        event_url="https://www.eventbrite.com",
        attendee_count=200,
    ),
]


def save_events_to_db(raw: list[dict], db: Session) -> list[DBEvent]:
    saved = []
    for item in raw:
        existing = db.query(DBEvent).filter(DBEvent.event_url == item["event_url"]).first()
        if existing:
            saved.append(existing)
            continue
        event = DBEvent(
            title=item["title"],
            description=item["description"],
            date=item["date"],
            time=item["time"],
            location=item["location"],
            category=item["category"],
            image_url=item["image_url"],
            event_url=item["event_url"],
            attendee_count=item["attendee_count"],
        )
        db.add(event)
        db.flush()
        saved.append(event)
    db.commit()
    return saved


def _events_from_db(db: Session, limit: int) -> list[Event]:
    events = db.query(DBEvent).limit(limit).all()
    return [db_event_to_schema(e, i) for i, e in enumerate(events)]


def db_event_to_schema(event: DBEvent, index: int) -> Event:
    return Event(
        id=event.id,
        title=event.title,
        description=event.description or "",
        date=event.date or "TBD",
        time=event.time or "",
        location=event.location or "",
        category=event.category or "General",
        tags=[t.name for t in event.tags],
        image_url=event.image_url,
        event_url=event.event_url,
        attendee_count=event.attendee_count or 0,
    )


@router.get("/", response_model=list[Event])
async def get_events(
    city: str = Query(default="pa--philadelphia", description="City slug e.g. pa--philadelphia"),
    limit: int = Query(default=6, le=20),
    db: Session = Depends(get_db),
):
    try:
        raw = await asyncio.to_thread(_scrape_sync, city, limit)
        if not raw:
            return _events_from_db(db, limit)
        saved = save_events_to_db(raw, db)
        return [db_event_to_schema(e, i) for i, e in enumerate(saved)]
    except Exception as e:
        print(f"[scraper error] {type(e).__name__}: {e}")
        return _events_from_db(db, limit)


@router.get("/{event_id}", response_model=Event)
def get_event(event_id: int, db: Session = Depends(get_db)):
    event = db.query(DBEvent).filter(DBEvent.id == event_id).first()
    if event:
        return db_event_to_schema(event, 0)
    return MOCK_EVENTS[0]
