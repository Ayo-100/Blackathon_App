from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from db.database import get_db
from db.models import User, Event
from models.schemas import Match, UserProfile

router = APIRouter()


def get_shared_interests(user_a: User, user_b: User) -> list[str]:
    a_interests = {i.name for i in user_a.interests}
    b_interests = {i.name for i in user_b.interests}
    return list(a_interests & b_interests)


def format_match(current_user: User, other_user: User, event_id: int) -> Match:
    shared = get_shared_interests(current_user, other_user)
    return Match(
        user=UserProfile(
            id=other_user.id,
            name=other_user.name,
            email=other_user.email,
            age=other_user.age,
            city=other_user.city,
            bio=other_user.bio,
            profile_image=other_user.profile_image,
            interests=[i.name for i in other_user.interests],
        ),
        shared_interests=shared,
        match_score=len(shared),
        attending_event_id=event_id,
    )


@router.get("/event/{event_id}", response_model=list[Match])
def get_matches_for_event(
    event_id: int,
    user_id: int = Query(default=1),
    db: Session = Depends(get_db),
):
    current_user = db.query(User).filter(User.id == user_id).first()
    event = db.query(Event).filter(Event.id == event_id).first()

    if not current_user or not event:
        return []

    matches = []
    for attendee in event.attendees:
        if attendee.id == current_user.id:
            continue
        match = format_match(current_user, attendee, event_id)
        if match.match_score > 0:
            matches.append(match)

    matches.sort(key=lambda m: m.match_score, reverse=True)
    return matches


@router.get("/", response_model=list[Match])
def get_all_matches(
    user_id: int = Query(default=1),
    db: Session = Depends(get_db),
):
    current_user = db.query(User).filter(User.id == user_id).first()
    if not current_user:
        return []

    seen = set()
    matches = []

    for event in current_user.events:
        for attendee in event.attendees:
            if attendee.id == current_user.id or attendee.id in seen:
                continue
            seen.add(attendee.id)
            match = format_match(current_user, attendee, event.id)
            if match.match_score > 0:
                matches.append(match)

    matches.sort(key=lambda m: m.match_score, reverse=True)
    return matches
