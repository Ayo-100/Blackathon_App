import asyncio
from fastapi import APIRouter, Query
from models.schemas import Event
from scraper.eventbrite import scrape_events as _scrape_sync

router = APIRouter()

# Fallback mock data if scraper fails
MOCK_EVENTS = [
    Event(
        id=1,
        title="Black Tech Mixer - SF",
        description="Network with Black tech professionals in the Bay Area.",
        date="2026-05-10",
        time="6:00 PM",
        location="San Francisco, CA",
        category="Networking",
        tags=["tech", "networking", "professional"],
        image_url=None,
        event_url="https://www.eventbrite.com",
        attendee_count=87,
    ),
    Event(
        id=2,
        title="Afrobeats Dance Workshop",
        description="Learn Afrobeats moves in a fun, welcoming environment.",
        date="2026-05-14",
        time="4:00 PM",
        location="Oakland, CA",
        category="Arts & Culture",
        tags=["dance", "afrobeats", "culture"],
        image_url=None,
        event_url="https://www.eventbrite.com",
        attendee_count=45,
    ),
]


@router.get("/", response_model=list[Event])
async def get_events(
    city: str = Query(default="pa--philadelphia", description="City slug e.g. pa--philadelphia"),
    limit: int = Query(default=6, le=20),
):
    try:
        raw = await asyncio.to_thread(_scrape_sync, city, limit)
        events = [
            Event(
                id=i + 1,
                title=item["title"],
                description=item["description"],
                date=item["date"],
                time=item["time"],
                location=item["location"],
                category=item["category"],
                tags=item["tags"],
                image_url=item["image_url"],
                event_url=item["event_url"],
                attendee_count=item["attendee_count"],
            )
            for i, item in enumerate(raw)
        ]
        return events if events else MOCK_EVENTS
    except Exception as e:
        print(f"[scraper error] {type(e).__name__}: {e}")
        return MOCK_EVENTS


@router.get("/{event_id}", response_model=Event)
async def get_event(event_id: int):
    for event in MOCK_EVENTS:
        if event.id == event_id:
            return event
    return MOCK_EVENTS[0]
