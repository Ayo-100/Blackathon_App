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
        city=user.city,
        bio=user.bio,
        profile_image=user.profile_image,
        interests=[i.name for i in user.interests],
    )


@router.post("/", response_model=UserProfile, status_code=201)
def create_user(body: UserCreate, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == body.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    user = User(
        name=body.name,
        email=body.email,
        age=body.age,
        city=body.city,
        bio=body.bio,
    )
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
