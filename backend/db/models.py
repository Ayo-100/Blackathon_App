from sqlalchemy import Column, Integer, String, Text, ForeignKey, Table
from sqlalchemy.dialects.postgresql import JSON
from sqlalchemy.orm import relationship
from db.database import Base

# Many-to-many: users <-> interests
user_interests = Table(
    "user_interests",
    Base.metadata,
    Column("user_id", Integer, ForeignKey("users.id")),
    Column("interest_id", Integer, ForeignKey("interests.id")),
)

# Many-to-many: events <-> interests (tags)
event_tags = Table(
    "event_tags",
    Base.metadata,
    Column("event_id", Integer, ForeignKey("events.id")),
    Column("interest_id", Integer, ForeignKey("interests.id")),
)

# Many-to-many: users attending events
event_attendees = Table(
    "event_attendees",
    Base.metadata,
    Column("user_id", Integer, ForeignKey("users.id")),
    Column("event_id", Integer, ForeignKey("events.id")),
)


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=True)
    age = Column(Integer, nullable=True)
    date_of_birth = Column(String, nullable=True)
    city = Column(String, nullable=True)
    bio = Column(Text, nullable=True)
    profile_image = Column(String, nullable=True)
    mission = Column(Text, nullable=True)
    mode = Column(String, nullable=True)

    # Identity
    pronouns = Column(String, nullable=True)
    sexuality = Column(String, nullable=True)
    energy = Column(String, nullable=True)
    recharge = Column(JSON, nullable=True)
    love_language = Column(String, nullable=True)

    # Vibe
    zodiac = Column(String, nullable=True)
    myers_briggs = Column(String, nullable=True)

    # Lifestyle
    city_duration = Column(String, nullable=True)
    children = Column(String, nullable=True)
    pets = Column(String, nullable=True)
    drinking = Column(String, nullable=True)
    smoking = Column(String, nullable=True)
    fitness_level = Column(String, nullable=True)

    # Work
    industry = Column(JSON, nullable=True)
    work_style = Column(String, nullable=True)
    career_ambition = Column(String, nullable=True)
    group_role = Column(String, nullable=True)

    # Priorities
    priorities = Column(JSON, nullable=True)

    interests = relationship("Interest", secondary=user_interests, back_populates="users")
    events = relationship("Event", secondary=event_attendees, back_populates="attendees")


class Interest(Base):
    __tablename__ = "interests"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, nullable=False)

    users = relationship("User", secondary=user_interests, back_populates="interests")
    events = relationship("Event", secondary=event_tags, back_populates="tags")


class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text)
    date = Column(String)
    time = Column(String)
    location = Column(String)
    category = Column(String)
    image_url = Column(String, nullable=True)
    event_url = Column(String)
    attendee_count = Column(Integer, default=0)

    tags = relationship("Interest", secondary=event_tags, back_populates="events")
    attendees = relationship("User", secondary=event_attendees, back_populates="events")
