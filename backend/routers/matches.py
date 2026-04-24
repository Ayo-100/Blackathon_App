from fastapi import APIRouter
from models.schemas import Match, UserProfile

router = APIRouter()

MOCK_MATCHES = [
    Match(
        user=UserProfile(
            id=2,
            name="Jordan",
            age=26,
            city="San Francisco, CA",
            bio="Designer who loves community events and building in public.",
            interests=["design", "tech", "networking", "music"],
            profile_image=None,
        ),
        shared_interests=["tech", "networking", "music"],
        match_score=92,
        attending_event_id=1,
    ),
    Match(
        user=UserProfile(
            id=3,
            name="Zara",
            age=23,
            city="Oakland, CA",
            bio="Product manager. Big afrobeats fan. Always down to dance.",
            interests=["afrobeats", "dance", "networking", "food"],
            profile_image=None,
        ),
        shared_interests=["afrobeats", "networking"],
        match_score=78,
        attending_event_id=2,
    ),
]

@router.get("/", response_model=list[Match])
def get_matches():
    return MOCK_MATCHES

@router.get("/event/{event_id}", response_model=list[Match])
def get_matches_for_event(event_id: int):
    return [m for m in MOCK_MATCHES if m.attending_event_id == event_id]
