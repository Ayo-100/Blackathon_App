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
    email: Optional[str] = None
    age: Optional[int] = None
    date_of_birth: Optional[str] = None
    city: Optional[str] = None
    bio: Optional[str] = None
    profile_image: Optional[str] = None
    mission: Optional[str] = None
    mode: Optional[str] = None
    interests: List[str] = []
    # Identity
    pronouns: Optional[str] = None
    sexuality: Optional[str] = None
    energy: Optional[str] = None
    recharge: Optional[List[str]] = None
    love_language: Optional[str] = None
    # Vibe
    zodiac: Optional[str] = None
    myers_briggs: Optional[str] = None
    # Lifestyle
    city_duration: Optional[str] = None
    children: Optional[str] = None
    pets: Optional[str] = None
    drinking: Optional[str] = None
    smoking: Optional[str] = None
    fitness_level: Optional[str] = None
    # Work
    industry: Optional[List[str]] = None
    work_style: Optional[str] = None
    career_ambition: Optional[str] = None
    group_role: Optional[str] = None
    # Priorities
    priorities: Optional[List[str]] = None

class UserCreate(BaseModel):
    name: str
    email: Optional[str] = None
    age: Optional[int] = None
    date_of_birth: Optional[str] = None
    city: Optional[str] = None
    bio: Optional[str] = None
    mission: Optional[str] = None
    mode: Optional[str] = None
    interests: Optional[List[str]] = []
    pronouns: Optional[str] = None
    sexuality: Optional[str] = None
    energy: Optional[str] = None
    recharge: Optional[List[str]] = None
    love_language: Optional[str] = None
    zodiac: Optional[str] = None
    myers_briggs: Optional[str] = None
    city_duration: Optional[str] = None
    children: Optional[str] = None
    pets: Optional[str] = None
    drinking: Optional[str] = None
    smoking: Optional[str] = None
    fitness: Optional[str] = None
    industry: Optional[List[str]] = None
    work_style: Optional[str] = None
    career_ambition: Optional[str] = None
    group_role: Optional[str] = None
    priorities: Optional[List[str]] = None

class UserUpdate(BaseModel):
    name: Optional[str] = None
    age: Optional[int] = None
    city: Optional[str] = None
    bio: Optional[str] = None
    profile_image: Optional[str] = None
    mission: Optional[str] = None
    mode: Optional[str] = None
    pronouns: Optional[str] = None
    sexuality: Optional[str] = None
    energy: Optional[str] = None
    recharge: Optional[List[str]] = None
    love_language: Optional[str] = None
    zodiac: Optional[str] = None
    myers_briggs: Optional[str] = None
    city_duration: Optional[str] = None
    children: Optional[str] = None
    pets: Optional[str] = None
    drinking: Optional[str] = None
    smoking: Optional[str] = None
    fitness_level: Optional[str] = None
    industry: Optional[List[str]] = None
    work_style: Optional[str] = None
    career_ambition: Optional[str] = None
    group_role: Optional[str] = None
    priorities: Optional[List[str]] = None

class InterestsUpdate(BaseModel):
    interests: List[str]

class Match(BaseModel):
    user: UserProfile
    shared_interests: List[str]
    match_score: int
    attending_event_id: int
