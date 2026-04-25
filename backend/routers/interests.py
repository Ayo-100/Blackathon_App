from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from db.database import get_db
from db.models import Interest

router = APIRouter()


@router.get("/")
def get_interests(db: Session = Depends(get_db)):
    interests = db.query(Interest).order_by(Interest.name).all()
    return [{"id": i.id, "name": i.name} for i in interests]
