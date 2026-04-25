from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import events, users, matches, interests

app = FastAPI(title="Blackathan Community App API", redirect_slashes=True)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(events.router, prefix="/events", tags=["events"])
app.include_router(users.router, prefix="/users", tags=["users"])
app.include_router(matches.router, prefix="/matches", tags=["matches"])
app.include_router(interests.router, prefix="/interests", tags=["interests"])

@app.get("/")
def root():
    return {"status": "ok", "message": "Blackathan API is running"}
