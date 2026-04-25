// Simple global state store using React Context
import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [profile, setProfile]   = useState(null);   // logged-in user
  const [rsvps, setRsvps]       = useState([]);      // { id, title, date, time, location, category }
  const [waves, setWaves]       = useState({});      // { userId: true }
  const [meetups, setMeetups]   = useState([]);      // planned meetups
  const [gardenXP, setGardenXP] = useState(620);

  function addRsvp(event) {
    setRsvps(prev => prev.find(e => e.id === event.id) ? prev : [...prev, event]);
  }
  function removeRsvp(eventId) {
    setRsvps(prev => prev.filter(e => e.id !== eventId));
  }
  function isRsvped(eventId) {
    return rsvps.some(e => e.id === eventId);
  }
  function sendWave(userId) {
    setWaves(prev => ({ ...prev, [userId]: true }));
  }
  function hasWaved(userId) {
    return !!waves[userId];
  }
  function addMeetup(meetup) {
    setMeetups(prev => [...prev, { ...meetup, id: Date.now(), status: 'pending' }]);
    setGardenXP(prev => prev + 50);
  }
  function gainXP(amount) {
    setGardenXP(prev => prev + amount);
  }

  return (
    <AppContext.Provider value={{
      profile, setProfile,
      rsvps, addRsvp, removeRsvp, isRsvped,
      waves, sendWave, hasWaved,
      meetups, addMeetup,
      gardenXP, gainXP,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
