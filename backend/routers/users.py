from fastapi import APIRouter
from models.schemas import UserProfile

router = APIRouter()

MOCK_USER = UserProfile(
    id=1,
    name="Ayo",
    age=24,
    city="San Francisco, CA",
    bio="Software engineer new to SF. Love music, tech, and finding good spots to eat.",
    interests=["tech", "music", "networking", "food", "afrobeats"],
    profile_image=None,
)

@router.get("/me", response_model=UserProfile)
def get_my_profile():
    return MOCK_USER

@router.get("/{user_id}", response_model=UserProfile)
def get_user(user_id: int):
    return MOCK_USER
