# 🌱 Roots App — Final Build

> plant your roots. grow your community.

**Hackathon:** Blackathon 2026 · Technology Solutions
**Backend:** https://blackathonapp-production.up.railway.app

---

## Setup

```bash
npm install
npx expo start --tunnel
```

Scan QR with **Expo Go** on your phone.

---

## Full User Flow

```
Landing (logged out)
  ├── find events near me → Events tab
  └── build my profile → Onboarding (7 steps)
                              ↓
                        Welcome screen
                        (cards snap in, +50 XP)
                              ↓
                         Events tab
                        (tab bar unlocked)
```

---

## Screens

| Screen | Description |
|--------|-------------|
| `LandingScreen` | Dark, logged-out home. Lime CTA + violet profile button |
| `OnboardScreen` | 7-step chip-based onboarding. POSTs to backend on submit |
| `WelcomeScreen` | Profile cards snap in one by one. XP bar fills. CTA → Events |
| `EventsScreen` | Light mode. Discover/Registered tabs. Filter chips work. RSVP connects to Registered tab |
| `EventDetailScreen` | Event info + recommended people + wave button + go online |
| `OnlineModeScreen` | Full 6-step: map → profile → request → waiting/accept → directions → chat → bump |
| `PostEventScreen` | Rate connections, add people, missed connections |
| `GardenScreen` | Clickable plants → person sheet → plan meetup / invite out |
| `ProfileScreen` | Populated from onboarding. Every card taps back to edit |

---

## Design System

### Colors
| Token | Hex | Use |
|-------|-----|-----|
| `bg` | `#0D0D18` | Dark screens (landing, online mode) |
| `lime` | `#C8F53C` | Primary CTA, active states |
| `violet` | `#7B61FF` | Profile button, secondary accent |
| `light` | `#F5F9F0` | Light screens (events, garden, profile) |

### Tab bar symbols
- `●` home · `◈` events · `✿` garden · `◎` me

### Level system (Option D)
seedling → fresh cut → in bloom → well rooted → perennial → rare flower → evergreen

---

## Backend API

| Method | Endpoint | Screen |
|--------|----------|--------|
| POST | `/users` | OnboardScreen — creates user profile |
| GET | `/users/me` | ProfileScreen |
| GET | `/events?city=...&limit=...` | EventsScreen |
| GET | `/events/:id` | EventDetailScreen |
| GET | `/matches/event/:id` | EventDetailScreen |
| GET | `/matches/` | OnlineModeScreen |

**Endpoints to add on backend:**
- `POST /waves` — send wave to a user
- `POST /meetups` — propose a meetup
- `GET /garden/me` — return user's garden connections

---

## Profile payload (POST /users)

```json
{
  "name": "Ayo",
  "age": 24,
  "date_of_birth": "2001-03-15",
  "city": "Philadelphia, PA",
  "bio": "Software engineer new to Philly.",
  "pronouns": "he/him",
  "sexuality": "straight",
  "energy": "ambivert",
  "recharge": ["small groups", "nature"],
  "love_language": "quality time",
  "zodiac": "♏ Scorpio",
  "myers_briggs": "ENFJ",
  "city_duration": "0–6 months",
  "children": "no kids",
  "pets": "dog person",
  "drinking": "socially",
  "smoking": "never",
  "fitness": "somewhat active",
  "industry": ["tech"],
  "work_style": "remote",
  "career_ambition": "passion-driven",
  "group_role": "the connector",
  "interests": ["jazz", "tech", "food", "afrobeats", "running"],
  "priorities": ["people of color", "LGBTQ+", "compatible vibes"],
  "mode": "community",
  "mission": "Build things that matter and find my people.",
  "profile_image": null
}
```
