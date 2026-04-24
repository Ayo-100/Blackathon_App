from db.database import engine, Base
from db import models  # noqa: F401 — registers all models with Base

def init():
    Base.metadata.create_all(bind=engine)
    print("Tables created successfully.")

if __name__ == "__main__":
    init()
