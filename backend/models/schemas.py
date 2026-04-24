from pydantic import BaseModel
from typing import List, Optional

class Event(BaseModel):
    id: int
    title: str
    description: str
    date: str
    time: str
    location: str
    category: str
    tags: List[str]
    image_url: Optional[str] = None
    event_url: str
    attendee_count: int
    price: Optional[str] = None

class UserProfile(BaseModel):
    id: int
    name: str
    age: int
    city: str
    bio: str
    interests: List[str]
    profile_image: Optional[str] = None

class Match(BaseModel):
    user: UserProfile
    shared_interests: List[str]
    match_score: int
    attending_event_id: int
