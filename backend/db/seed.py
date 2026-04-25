from db.database import SessionLocal
from db.models import User, Interest, Event, user_interests, event_attendees
from db.init_db import init

INTERESTS = [
    "tech", "music", "networking", "afrobeats", "community",
    "fitness", "food", "design", "art", "dance", "gaming",
    "entrepreneurship", "travel", "fashion", "film",
    "sports", "photography", "cooking", "wellness", "yoga",
    "comedy", "poetry", "investing", "real estate", "content creation",
    "volunteering", "brunch", "nightlife", "podcasts", "hiking",
]

USERS = [
    {
        "name": "Ayo",
        "email": "ayo@test.com",
        "age": 24,
        "city": "Philadelphia, PA",
        "bio": "Software engineer. Love music, tech, and building community.",
        "interests": ["tech", "music", "networking", "afrobeats", "community"],
    },
    {
        "name": "Jordan",
        "email": "jordan@test.com",
        "age": 26,
        "city": "Philadelphia, PA",
        "bio": "Designer who loves community events and building in public.",
        "interests": ["design", "tech", "networking", "music", "art"],
    },
    {
        "name": "Zara",
        "email": "zara@test.com",
        "age": 23,
        "city": "Philadelphia, PA",
        "bio": "Product manager. Big afrobeats fan. Always down to dance.",
        "interests": ["afrobeats", "dance", "networking", "food", "music"],
    },
    {
        "name": "Marcus",
        "email": "marcus@test.com",
        "age": 28,
        "city": "Philadelphia, PA",
        "bio": "Entrepreneur and sneakerhead. Always at the next event.",
        "interests": ["entrepreneurship", "fashion", "tech", "networking", "community"],
    },
    {
        "name": "Nia",
        "email": "nia@test.com",
        "age": 25,
        "city": "Philadelphia, PA",
        "bio": "Filmmaker and creative. Looking for my people in Philly.",
        "interests": ["film", "art", "music", "community", "afrobeats"],
    },
    {
        "name": "Dre",
        "email": "dre@test.com",
        "age": 27,
        "city": "Philadelphia, PA",
        "bio": "Software dev by day, DJ by night.",
        "interests": ["tech", "music", "afrobeats", "dance", "gaming"],
    },
]

EVENTS = [
    {
        "title": "Philly Black Tech Mixer",
        "description": "Network with Black tech professionals in Philadelphia.",
        "date": "2026-05-10",
        "time": "6:00 PM",
        "location": "Philadelphia, PA",
        "category": "Networking",
        "event_url": "https://www.eventbrite.com",
        "attendee_count": 120,
        "attendees": ["ayo@test.com", "jordan@test.com", "marcus@test.com", "dre@test.com"],
    },
    {
        "title": "Afrobeats Night Philadelphia",
        "description": "The biggest Afrobeats party in Philly. Come dance and connect.",
        "date": "2026-05-14",
        "time": "9:00 PM",
        "location": "Philadelphia, PA",
        "category": "Music & Nightlife",
        "event_url": "https://www.eventbrite.com",
        "attendee_count": 200,
        "attendees": ["ayo@test.com", "zara@test.com", "nia@test.com", "dre@test.com"],
    },
    {
        "title": "Philly Creative Meetup",
        "description": "Artists, designers, and filmmakers come together.",
        "date": "2026-05-17",
        "time": "4:00 PM",
        "location": "Philadelphia, PA",
        "category": "Arts & Culture",
        "event_url": "https://www.eventbrite.com",
        "attendee_count": 60,
        "attendees": ["jordan@test.com", "nia@test.com", "zara@test.com"],
    },
]


def seed():
    init()  # ensure tables exist
    db = SessionLocal()

    try:
        # Clear existing data
        db.execute(user_interests.delete())
        db.execute(event_attendees.delete())
        db.query(User).delete()
        db.query(Interest).delete()
        db.query(Event).delete()
        db.commit()

        # Create interests
        interest_map = {}
        for name in INTERESTS:
            interest = Interest(name=name)
            db.add(interest)
            db.flush()
            interest_map[name] = interest

        # Create users
        user_map = {}
        for u in USERS:
            user = User(
                name=u["name"],
                email=u["email"],
                age=u["age"],
                city=u["city"],
                bio=u["bio"],
            )
            user.interests = [interest_map[i] for i in u["interests"]]
            db.add(user)
            db.flush()
            user_map[u["email"]] = user

        # Create events and assign attendees
        for e in EVENTS:
            event = Event(
                title=e["title"],
                description=e["description"],
                date=e["date"],
                time=e["time"],
                location=e["location"],
                category=e["category"],
                event_url=e["event_url"],
                attendee_count=e["attendee_count"],
            )
            event.attendees = [user_map[email] for email in e["attendees"]]
            db.add(event)

        db.commit()
        print("Seed complete.")
        print(f"  {len(USERS)} users")
        print(f"  {len(INTERESTS)} interests")
        print(f"  {len(EVENTS)} events")

    except Exception as ex:
        db.rollback()
        raise ex
    finally:
        db.close()


if __name__ == "__main__":
    seed()
