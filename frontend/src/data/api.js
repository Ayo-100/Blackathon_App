const BASE_URL = 'https://blackathonapp-production.up.railway.app';

// ── Mock fallbacks ────────────────────────────────────────────

export const MOCK_EVENTS = [
  { id:1, title:'Black Tech Mixer', description:'Network with Black tech professionals in the city.', date:'2026-05-10', time:'6:00 PM', location:'Old City, Philadelphia', category:'Networking', tags:['tech','networking','professional'], image_url:null, event_url:'https://www.eventbrite.com', attendee_count:87 },
  { id:2, title:'Afrobeats Dance Workshop', description:'Learn Afrobeats in a fun, welcoming environment.', date:'2026-05-14', time:'4:00 PM', location:'West Philadelphia', category:'Arts & Culture', tags:['dance','afrobeats','culture'], image_url:null, event_url:'https://www.eventbrite.com', attendee_count:45 },
  { id:3, title:'Germantown Jazz Festival', description:'Live jazz across Germantown Ave.', date:'2026-05-17', time:'2:00 PM', location:'Germantown, Philadelphia', category:'Music', tags:['jazz','music','live'], image_url:null, event_url:'https://germantownjazzfestival.com', attendee_count:200 },
  { id:4, title:'Philly Food Festival', description:'Taste the best of Philly food culture.', date:'2026-05-20', time:'12:00 PM', location:'Penn\'s Landing', category:'Food', tags:['food','culture'], image_url:null, event_url:'https://www.eventbrite.com', attendee_count:350 },
  { id:5, title:'Black in Tech Summit', description:'A day of panels, workshops, and networking.', date:'2026-05-24', time:'9:00 AM', location:'Center City, Philadelphia', category:'Tech', tags:['tech','networking'], image_url:null, event_url:'https://www.eventbrite.com', attendee_count:120 },
];

export const MOCK_MATCHES = [
  { user:{ id:2, name:'Jordan', age:26, city:'Philadelphia, PA', bio:'Designer. Loves community events and building in public.', interests:['design','tech','networking','music'], zodiac:'♊ Gemini', myers_briggs:'ENFJ', profile_image:null }, shared_interests:['tech','networking','music'], match_score:92, attending_event_id:1 },
  { user:{ id:3, name:'Zara', age:23, city:'Philadelphia, PA', bio:'Product manager. Big afrobeats fan. Always down to dance.', interests:['afrobeats','dance','networking','food'], zodiac:'♏ Scorpio', myers_briggs:'INFP', profile_image:null }, shared_interests:['afrobeats','networking'], match_score:88, attending_event_id:2 },
  { user:{ id:4, name:'Theo', age:28, city:'Philadelphia, PA', bio:'Jazz musician and community organizer.', interests:['jazz','music','community','poetry'], zodiac:'♐ Sagittarius', myers_briggs:'ENTP', profile_image:null }, shared_interests:['jazz','music'], match_score:74, attending_event_id:3 },
  { user:{ id:5, name:'Maya', age:27, city:'Philadelphia, PA', bio:'UX researcher. Human-centered everything.', interests:['design','food','travel','wellness'], zodiac:'♋ Cancer', myers_briggs:'ISFJ', profile_image:null }, shared_interests:['tech','food'], match_score:78, attending_event_id:1 },
];

export const MOCK_GARDEN = [
  { user:{ id:2, name:'Jordan', age:26, city:'Philadelphia, PA', bio:'Designer. Loves community events and building in public.', interests:['design','tech','networking','music'], zodiac:'♊ Gemini', myers_briggs:'ENFJ' }, stage:'bloom', color:'#7B61FF', event:'Black Tech Mixer', xp:3 },
  { user:{ id:3, name:'Zara', age:23, city:'Philadelphia, PA', bio:'Product manager. Big afrobeats fan.', interests:['afrobeats','dance','networking','food'], zodiac:'♏ Scorpio', myers_briggs:'INFP' }, stage:'bloom', color:'#E8527A', event:'Afrobeats Workshop', xp:3 },
  { user:{ id:4, name:'Theo', age:28, city:'Philadelphia, PA', bio:'Jazz musician and community organizer.', interests:['jazz','music','poetry'], zodiac:'♐ Sagittarius', myers_briggs:'ENTP' }, stage:'bloom', color:'#F5A623', event:'Jazz Festival', xp:2 },
  { user:{ id:5, name:'Maya', age:27, city:'Philadelphia, PA', bio:'UX researcher.', interests:['design','food','wellness'], zodiac:'♋ Cancer', myers_briggs:'ISFJ' }, stage:'bloom', color:'#00AACC', event:'Black Tech Mixer', xp:2 },
  { user:{ id:6, name:'Ama', age:25, city:'Philadelphia, PA', bio:'Writer and community organizer.', interests:['poetry','writing','arts'] }, stage:'budding', color:'#3D7A1F', event:'Poetry Night', xp:1 },
  { user:{ id:7, name:'Rico', age:29, city:'Philadelphia, PA', bio:'Chef and food entrepreneur.', interests:['food','cooking','nightlife'] }, stage:'sprouting', color:'#6BBF2E', event:'Food Fest', xp:1 },
  { user:{ id:8, name:'Sam', age:24, city:'Philadelphia, PA', bio:'Musician just moved to Philly.', interests:['jazz','music','photography'] }, stage:'seed', color:'#A0784A', event:'Jazz Festival', xp:0 },
  { user:{ id:9, name:'Chris', age:31, city:'Philadelphia, PA', bio:'Tech entrepreneur.', interests:['tech','networking','building'] }, stage:'seed', color:'#C4966A', event:'Tech Mixer', xp:0 },
];

// ── Helpers ───────────────────────────────────────────────────

async function apiFetch(path, options = {}) {
  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (e) {
    console.warn(`[api] ${path} failed:`, e.message);
    return null;
  }
}

// ── Events ────────────────────────────────────────────────────

export async function getEvents(city = 'pa--philadelphia', limit = 10) {
  const data = await apiFetch(`/events?city=${city}&limit=${limit}`);
  return data || MOCK_EVENTS;
}

export async function getEvent(id) {
  const data = await apiFetch(`/events/${id}`);
  return data || MOCK_EVENTS.find(e => e.id === id) || MOCK_EVENTS[0];
}

// ── Matches ───────────────────────────────────────────────────

export async function getMatches() {
  const data = await apiFetch('/matches/');
  return data || MOCK_MATCHES;
}

export async function getMatchesForEvent(eventId) {
  const data = await apiFetch(`/matches/event/${eventId}`);
  return data || MOCK_MATCHES.filter(m => m.attending_event_id === eventId);
}

// ── Users ─────────────────────────────────────────────────────

export async function getMyProfile() {
  const data = await apiFetch('/users/me');
  return data || null;
}

export async function createUser(profile) {
  // Try POST /users first, fall back to POST /users/create
  let data = await apiFetch('/users', {
    method: 'POST',
    body: JSON.stringify(profile),
  });
  if (!data) {
    data = await apiFetch('/users/create', {
      method: 'POST',
      body: JSON.stringify(profile),
    });
  }
  return data;
}

export async function updateUser(id, profile) {
  const data = await apiFetch(`/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(profile),
  });
  return data;
}

// ── Garden / Connections ──────────────────────────────────────

export async function getGarden() {
  // Future endpoint: GET /garden/me
  return MOCK_GARDEN;
}

// ── Waves ─────────────────────────────────────────────────────

export async function sendWaveApi(toUserId) {
  // Future endpoint: POST /waves
  await apiFetch('/waves', {
    method: 'POST',
    body: JSON.stringify({ to_user_id: toUserId }),
  });
  return true;
}

// ── Meetups ───────────────────────────────────────────────────

export async function proposeMeetup(meetup) {
  // Future endpoint: POST /meetups
  await apiFetch('/meetups', {
    method: 'POST',
    body: JSON.stringify(meetup),
  });
  return true;
}
