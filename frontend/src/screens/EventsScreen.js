import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  SafeAreaView, ScrollView, ActivityIndicator,
} from 'react-native';
import { getEvents } from '../data/api';
import { colors, spacing, radius, font, CATEGORY_COLORS } from '../data/theme';
import { useApp } from '../data/AppContext';

const DISCOVER_TABS = ['near you', '✦ for you', 'networking', 'arts & culture', 'music', 'food', 'tech'];

function EventCard({ event, onPress, isRsvped, onRsvp }) {
  const cat = CATEGORY_COLORS[event.category] || CATEGORY_COLORS.default;
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={s.evCard}>
      <View style={[s.evTop, { backgroundColor: cat.bg }]}>
        <View style={[s.evDot, { backgroundColor: cat.color }]} />
        <Text style={[s.evCat, { color: cat.color }]}>{event.category?.toUpperCase()}</Text>
        <View style={[s.forYou, { backgroundColor: cat.bg, borderColor: cat.color }]}>
          <Text style={[s.forYouText, { color: cat.color }]}>✦ for you</Text>
        </View>
      </View>
      <View style={s.evBody}>
        <Text style={s.evName}>{event.title}</Text>
        <Text style={s.evMeta}>{event.date} · {event.time}</Text>
        <Text style={s.evMeta}>{event.location}</Text>
        <View style={s.evFoot}>
          <Text style={s.attendeeCount}>{event.attendee_count} attending</Text>
          <TouchableOpacity
            style={[s.rsvpBtn, { backgroundColor: isRsvped ? '#E8F5DC' : cat.color }, isRsvped && { borderWidth: 1.5, borderColor: '#A8D06E' }]}
            onPress={(e) => { e.stopPropagation?.(); onRsvp(); }}
            activeOpacity={0.85}
          >
            <Text style={[s.rsvpBtnText, isRsvped && { color: '#3D7A1F' }]}>
              {isRsvped ? 'registered ✓' : 'RSVP'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

function RegisteredCard({ event, matches, navigation }) {
  const { sendWave, hasWaved } = useApp();
  return (
    <View style={s.regCard}>
      <View style={s.regCardTop}>
        <View style={[s.evDot, { backgroundColor: (CATEGORY_COLORS[event.category] || CATEGORY_COLORS.default).color }]} />
        <Text style={s.regName}>{event.title}</Text>
        <Text style={s.regMeta}>{event.date} · {event.time}</Text>
      </View>
      <Text style={s.recLabel}>RECOMMENDED PEOPLE</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.matchRow}>
        {matches.slice(0, 4).map(m => (
          <View key={m.user.id} style={s.matchMini}>
            <View style={[s.matchAv, { backgroundColor: [colors.violet, colors.pink, colors.cyan, colors.amber][m.user.id % 4] }]}>
              <Text style={s.matchAvText}>{m.user.name.slice(0,2).toUpperCase()}</Text>
            </View>
            <Text style={s.matchName}>{m.user.name}</Text>
            <Text style={s.matchScore}>{m.match_score}%</Text>
            <TouchableOpacity
              style={[s.waveSmall, hasWaved(m.user.id) && s.waveSent]}
              onPress={() => { sendWave(m.user.id); }}
            >
              <Text style={[s.waveSmallText, hasWaved(m.user.id) && { color: '#3D7A1F' }]}>
                {hasWaved(m.user.id) ? 'waved ✓' : 'wave 👋'}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
      <TouchableOpacity
        style={s.goOnlineBtn}
        onPress={() => navigation.navigate('OnlineMode', { event, matches })}
      >
        <Text style={s.goOnlineText}>go online at the event →</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function EventsScreen({ navigation }) {
  const { rsvps, addRsvp, isRsvped } = useApp();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('discover');
  const [filter, setFilter] = useState('near you');
  const [matchesMap, setMatchesMap] = useState({});

  useEffect(() => {
    getEvents().then(d => { setEvents(d); setLoading(false); });
  }, []);

  const filtered = filter === 'near you' || filter === '✦ for you'
    ? events
    : events.filter(e => e.category?.toLowerCase() === filter.toLowerCase());

  function handleRsvp(event) {
    if (!isRsvped(event.id)) {
      addRsvp(event);
    }
  }

  const regEvents = rsvps.map(r => ({
    event: events.find(e => e.id === r.id) || r,
    matches: matchesMap[r.id] || [],
  }));

  return (
    <SafeAreaView style={s.safe}>
      {/* Header */}
      <View style={s.header}>
        <Text style={s.cityLabel}>Philadelphia, PA</Text>
        <Text style={s.title}>for you</Text>
      </View>

      {/* Discover / Registered tabs */}
      <View style={s.tabRow}>
        {['discover', 'registered'].map(t => (
          <TouchableOpacity
            key={t}
            style={[s.tabPill, tab === t && s.tabPillActive]}
            onPress={() => setTab(t)}
          >
            <Text style={[s.tabPillText, tab === t && s.tabPillTextActive]}>
              {t}{t === 'registered' && rsvps.length > 0 ? ` (${rsvps.length})` : ''}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {tab === 'discover' ? (
        <>
          {/* Filter chips */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
            {DISCOVER_TABS.map(f => (
              <TouchableOpacity
                key={f}
                style={[s.chip, filter === f && s.chipActive]}
                onPress={() => setFilter(f)}
              >
                <Text style={[s.chipText, filter === f && s.chipTextActive]}>{f}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {loading ? (
            <ActivityIndicator style={{ marginTop: 40 }} color={colors.violet} />
          ) : (
            <FlatList
              data={filtered}
              keyExtractor={item => String(item.id)}
              contentContainerStyle={s.list}
              renderItem={({ item }) => (
                <EventCard
                  event={item}
                  isRsvped={isRsvped(item.id)}
                  onRsvp={() => handleRsvp(item)}
                  onPress={() => navigation.navigate('EventDetail', { event: item })}
                />
              )}
            />
          )}
        </>
      ) : (
        <FlatList
          data={rsvps.length > 0 ? rsvps : []}
          keyExtractor={item => String(item.id)}
          contentContainerStyle={s.list}
          ListEmptyComponent={
            <View style={s.emptyWrap}>
              <Text style={s.emptyText}>RSVP to events to see them here 🌱</Text>
            </View>
          }
          renderItem={({ item }) => {
            const ev = events.find(e => e.id === item.id) || item;
            return (
              <RegisteredCard
                event={ev}
                matches={matchesMap[item.id] || [
                  { user:{ id:2, name:'Jordan', age:26, profile_image:null }, match_score:92 },
                  { user:{ id:3, name:'Zara',   age:23, profile_image:null }, match_score:88 },
                  { user:{ id:4, name:'Theo',   age:28, profile_image:null }, match_score:74 },
                ]}
                navigation={navigation}
              />
            );
          }}
        />
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.light },
  header: { padding: spacing.lg, paddingBottom: spacing.sm, backgroundColor: colors.light },
  cityLabel: { fontSize: 9, color: colors.violet, fontWeight: font.bold, letterSpacing: 2, marginBottom: 3 },
  title: { fontSize: 26, fontWeight: font.bold, color: colors.darkText },
  tabRow: { flexDirection: 'row', marginHorizontal: spacing.lg, marginBottom: spacing.sm, backgroundColor: colors.light2, borderRadius: radius.md, padding: 3 },
  tabPill: { flex: 1, paddingVertical: 7, borderRadius: radius.sm - 2, alignItems: 'center' },
  tabPillActive: { backgroundColor: colors.violet },
  tabPillText: { fontSize: 11, color: colors.muted, fontWeight: font.semi },
  tabPillTextActive: { color: colors.white },
  chips: { paddingHorizontal: spacing.lg, paddingBottom: spacing.sm, gap: spacing.sm },
  chip: { borderRadius: radius.full, paddingHorizontal: 14, paddingVertical: 6, borderWidth: 1.5, borderColor: colors.light3, backgroundColor: colors.white },
  chipActive: { backgroundColor: colors.violet, borderColor: colors.violet },
  chipText: { fontSize: 11, color: colors.muted, fontWeight: font.semi },
  chipTextActive: { color: colors.white },
  list: { padding: spacing.lg, gap: spacing.md },
  evCard: { backgroundColor: colors.white, borderRadius: radius.lg, borderWidth: 1.5, borderColor: colors.light3, overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 2 } },
  evTop: { height: 44, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, gap: spacing.sm },
  evDot: { width: 6, height: 6, borderRadius: 3 },
  evCat: { fontSize: 9, fontWeight: font.bold, letterSpacing: 1.5, flex: 1 },
  forYou: { borderRadius: radius.full, paddingHorizontal: 8, paddingVertical: 2, borderWidth: 1 },
  forYouText: { fontSize: 8, fontWeight: font.bold },
  evBody: { padding: spacing.md, borderTopWidth: 1.5, borderTopColor: colors.light3 },
  evName: { fontSize: 14, fontWeight: font.bold, color: colors.darkText },
  evMeta: { fontSize: 11, color: colors.muted, marginTop: 2 },
  evFoot: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.sm },
  attendeeCount: { fontSize: 10, color: colors.muted },
  rsvpBtn: { borderRadius: radius.sm, paddingHorizontal: 14, paddingVertical: 6 },
  rsvpBtnText: { fontSize: 10, fontWeight: font.bold, color: colors.white },
  regCard: { backgroundColor: colors.white, borderRadius: radius.lg, borderWidth: 1.5, borderColor: colors.light3, padding: spacing.md, marginBottom: spacing.md },
  regCardTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  regName: { fontSize: 13, fontWeight: font.bold, color: colors.darkText, flex: 1 },
  regMeta: { fontSize: 10, color: colors.muted },
  recLabel: { fontSize: 9, color: colors.muted, fontWeight: font.bold, letterSpacing: 1.2, marginBottom: spacing.sm },
  matchRow: { marginBottom: spacing.sm },
  matchMini: { alignItems: 'center', marginRight: spacing.sm, width: 68, backgroundColor: colors.light, borderRadius: radius.md, padding: spacing.sm, borderWidth: 1.5, borderColor: colors.light3 },
  matchAv: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  matchAvText: { fontSize: 10, fontWeight: font.bold, color: colors.white },
  matchName: { fontSize: 10, fontWeight: font.bold, color: colors.darkText },
  matchScore: { fontSize: 9, color: colors.muted, marginBottom: 4 },
  waveSmall: { borderWidth: 1.5, borderColor: 'rgba(123,97,255,0.4)', borderRadius: radius.sm, paddingHorizontal: 6, paddingVertical: 3 },
  waveSent: { borderColor: '#A8D06E', backgroundColor: '#E8F5DC' },
  waveSmallText: { fontSize: 9, fontWeight: font.bold, color: colors.violet },
  goOnlineBtn: { backgroundColor: 'rgba(0,255,136,0.08)', borderRadius: radius.md, padding: spacing.sm, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(0,255,136,0.2)', marginTop: spacing.xs },
  goOnlineText: { fontSize: 11, fontWeight: font.bold, color: '#1A7A4A' },
  emptyWrap: { padding: 40, alignItems: 'center' },
  emptyText: { fontSize: 13, color: colors.muted, textAlign: 'center' },
});
