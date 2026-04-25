from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from db.database import get_db
from db.models import User, Interest, Event
from models.schemas import UserProfile, UserCreate, UserUpdate, InterestsUpdate

router = APIRouter()


def format_user(user: User) -> UserProfile:
    return UserProfile(
        id=user.id,
        name=user.name,
        email=user.email,
        age=user.age,
        date_of_birth=user.date_of_birth,
        city=user.city,
        bio=user.bio,
        profile_image=user.profile_image,
        mission=user.mission,
        mode=user.mode,
        interests=[i.name for i in user.interests],
        pronouns=user.pronouns,
        sexuality=user.sexuality,
        energy=user.energy,
        recharge=user.recharge,
        love_language=user.love_language,
        zodiac=user.zodiac,
        myers_briggs=user.myers_briggs,
        city_duration=user.city_duration,
        children=user.children,
        pets=user.pets,
        drinking=user.drinking,
        smoking=user.smoking,
        fitness_level=user.fitness_level,
        industry=user.industry,
        work_style=user.work_style,
        career_ambition=user.career_ambition,
        group_role=user.group_role,
        priorities=user.priorities,
    )


@router.post("/", response_model=UserProfile, status_code=201)
def create_user(body: UserCreate, db: Session = Depends(get_db)):
    if body.email:
        existing = db.query(User).filter(User.email == body.email).first()
        if existing:
            raise HTTPException(status_code=400, detail="Email already registered")

    user = User(
        name=body.name,
        email=body.email,
        age=body.age,
        date_of_birth=body.date_of_birth,
        city=body.city or "Philadelphia, PA",
        bio=body.bio or body.mission,
        mission=body.mission,
        mode=body.mode,
        pronouns=body.pronouns,
        sexuality=body.sexuality,
        energy=body.energy,
        recharge=body.recharge,
        love_language=body.love_language,
        zodiac=body.zodiac,
        myers_briggs=body.myers_briggs,
        city_duration=body.city_duration,
        children=body.children,
        pets=body.pets,
        drinking=body.drinking,
        smoking=body.smoking,
        fitness_level=body.fitness,
        industry=body.industry,
        work_style=body.work_style,
        career_ambition=body.career_ambition,
        group_role=body.group_role,
        priorities=body.priorities,
    )

    # Handle interests
    if body.interests:
        interest_objs = []
        for name in body.interests:
            interest = db.query(Interest).filter(Interest.name == name.lower()).first()
            if not interest:
                interest = Interest(name=name.lower())
                db.add(interest)
                db.flush()
            interest_objs.append(interest)
        user.interests = interest_objs

    db.add(user)
    db.commit()
    db.refresh(user)
    return format_user(user)


@router.get("/me", response_model=UserProfile)
def get_my_profile(user_id: int = 1, db: Session = Depends(get_db)):
    # user_id hardcoded to 1 for now — will come from auth later
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return format_user(user)


@router.put("/me", response_model=UserProfile)
def update_my_profile(body: UserUpdate, user_id: int = 1, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    for field, value in body.model_dump(exclude_none=True).items():
        setattr(user, field, value)
    db.commit()
    db.refresh(user)
    return format_user(user)


@router.put("/me/interests", response_model=UserProfile)
def update_my_interests(body: InterestsUpdate, user_id: int = 1, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    interests = []
    for name in body.interests:
        interest = db.query(Interest).filter(Interest.name == name.lower()).first()
        if not interest:
            interest = Interest(name=name.lower())
            db.add(interest)
            db.flush()
        interests.append(interest)

    user.interests = interests
    db.commit()
    db.refresh(user)
    return format_user(user)


@router.post("/me/events/{event_id}", status_code=200)
def rsvp_to_event(event_id: int, user_id: int = 1, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    if event in user.events:
        return {"message": "Already RSVP'd", "event_id": event_id, "user_id": user_id}

    user.events.append(event)
    db.commit()
    return {"message": "RSVP successful", "event_id": event_id, "user_id": user_id}


@router.delete("/me/events/{event_id}", status_code=200)
def cancel_rsvp(event_id: int, user_id: int = 1, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    if event not in user.events:
        return {"message": "Not RSVP'd to this event", "event_id": event_id}

    user.events.remove(event)
    db.commit()
    return {"message": "RSVP cancelled", "event_id": event_id, "user_id": user_id}


@router.get("/me/events", status_code=200)
def get_my_events(user_id: int = 1, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return [{"id": e.id, "title": e.title, "date": e.date, "location": e.location} for e in user.events]


@router.get("/{user_id}", response_model=UserProfile)
def get_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return format_user(user)
