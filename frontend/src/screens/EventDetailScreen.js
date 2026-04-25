import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, ActivityIndicator,
} from 'react-native';
import { getMatchesForEvent } from '../data/api';
import { colors, spacing, radius, font, CATEGORY_COLORS } from '../data/theme';
import { Avatar, TagPill, WaveBtn } from '../components/UI';
import { useApp } from '../data/AppContext';

export default function EventDetailScreen({ route, navigation }) {
  const { event } = route.params;
  const { isRsvped, addRsvp, sendWave, hasWaved } = useApp();
  const [matches, setMatches]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const cat = CATEGORY_COLORS[event.category] || CATEGORY_COLORS.default;
  const rsvped = isRsvped(event.id);

  useEffect(() => {
    getMatchesForEvent(event.id).then(d => { setMatches(d); setLoading(false); });
  }, []);

  const avColors = [colors.violet, colors.pink, colors.cyan, colors.amber, colors.lime];

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={[s.hero, { backgroundColor: cat.bg }]}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={s.backRow}>
            <Text style={[s.backBtn, { color: cat.color }]}>← back</Text>
          </TouchableOpacity>
          <Text style={[s.catLabel, { color: cat.color }]}>{event.category?.toUpperCase()}</Text>
          <Text style={s.evName}>{event.title}</Text>
          <Text style={s.evMeta}>{event.date} · {event.time}</Text>
          <Text style={s.evMeta}>{event.location}</Text>
          <Text style={s.evDesc}>{event.description}</Text>
          <View style={s.heroFoot}>
            <TouchableOpacity
              style={[s.rsvpBtn, rsvped && s.rsvpBtnDone]}
              onPress={() => !rsvped && addRsvp(event)}
            >
              <Text style={[s.rsvpBtnText, rsvped && { color: '#3D7A1F' }]}>
                {rsvped ? 'registered ✓' : 'RSVP to this event'}
              </Text>
            </TouchableOpacity>
            <View style={s.countBadge}>
              <Text style={[s.countText, { color: cat.color }]}>{event.attendee_count} going</Text>
            </View>
          </View>
        </View>

        {/* Go online banner */}
        <View style={s.onlineBanner}>
          <View>
            <Text style={s.onlineBannerTitle}>at the event?</Text>
            <Text style={s.onlineBannerSub}>go online to see who's in the room</Text>
          </View>
          <TouchableOpacity
            style={s.goOnlineBtn}
            onPress={() => navigation.navigate('OnlineMode', { event, matches })}
          >
            <Text style={s.goOnlineText}>go online</Text>
          </TouchableOpacity>
        </View>

        {/* Recommended people */}
        <View style={s.section}>
          <Text style={s.sectionLabel}>RECOMMENDED PEOPLE</Text>
          {loading ? (
            <ActivityIndicator color={colors.violet} style={{ marginTop: 20 }} />
          ) : (
            matches.map((m, i) => {
              const ac = avColors[m.user.id % avColors.length];
              return (
                <View key={m.user.id} style={s.matchCard}>
                  <Avatar initials={m.user.name.slice(0,2).toUpperCase()} color={ac} size={44} />
                  <View style={s.matchInfo}>
                    <Text style={s.matchName}>{m.user.name}, {m.user.age}</Text>
                    <Text style={s.matchBio} numberOfLines={2}>{m.user.bio}</Text>
                    <Text style={s.matchScore}>{m.match_score}% match</Text>
                    <View style={s.tagsRow}>
                      {m.shared_interests.map(t => (
                        <TagPill key={t} text={t} color={colors.violet} />
                      ))}
                    </View>
                    <WaveBtn
                      sent={hasWaved(m.user.id)}
                      onPress={() => sendWave(m.user.id)}
                      style={{ marginTop: spacing.sm, alignSelf: 'flex-start' }}
                    />
                  </View>
                </View>
              );
            })
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.light },
  hero: { padding: spacing.lg, paddingTop: spacing.sm, paddingBottom: spacing.xl },
  backRow: { marginBottom: spacing.sm },
  backBtn: { fontSize: 13, fontWeight: font.semi },
  catLabel: { fontSize: 9, fontWeight: font.bold, letterSpacing: 2, marginBottom: 6 },
  evName: { fontSize: 22, fontWeight: font.bold, color: colors.darkText, marginBottom: 5 },
  evMeta: { fontSize: 12, color: 'rgba(26,46,13,0.6)', marginBottom: 2 },
  evDesc: { fontSize: 13, color: 'rgba(26,46,13,0.7)', lineHeight: 20, marginTop: spacing.sm },
  heroFoot: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md, alignItems: 'center' },
  rsvpBtn: { backgroundColor: '#3D2ECC', borderRadius: radius.md, paddingHorizontal: spacing.lg, paddingVertical: 10 },
  rsvpBtnDone: { backgroundColor: '#E8F5DC', borderWidth: 1.5, borderColor: '#A8D06E' },
  rsvpBtnText: { fontSize: 12, fontWeight: font.bold, color: colors.white },
  countBadge: { backgroundColor: 'rgba(61,46,204,0.08)', borderRadius: radius.md, paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1.5, borderColor: 'rgba(61,46,204,0.2)' },
  countText: { fontSize: 11, fontWeight: font.semi },
  onlineBanner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', margin: spacing.lg, backgroundColor: 'rgba(0,255,136,0.06)', borderRadius: radius.lg, padding: spacing.md, borderWidth: 1, borderColor: 'rgba(0,255,136,0.2)' },
  onlineBannerTitle: { fontSize: 13, fontWeight: font.bold, color: colors.darkText },
  onlineBannerSub: { fontSize: 10, color: colors.muted, marginTop: 2 },
  goOnlineBtn: { backgroundColor: colors.green, borderRadius: radius.md, paddingHorizontal: 14, paddingVertical: 8 },
  goOnlineText: { fontSize: 11, fontWeight: font.bold, color: colors.bg },
  section: { padding: spacing.lg, gap: spacing.md },
  sectionLabel: { fontSize: 9, color: colors.muted, fontWeight: font.bold, letterSpacing: 1.5 },
  matchCard: { backgroundColor: colors.white, borderRadius: radius.lg, borderWidth: 1.5, borderColor: colors.light3, padding: spacing.md, flexDirection: 'row', gap: spacing.md },
  matchInfo: { flex: 1 },
  matchName: { fontSize: 14, fontWeight: font.bold, color: colors.darkText },
  matchBio: { fontSize: 11, color: colors.muted, marginTop: 2, lineHeight: 16 },
  matchScore: { fontSize: 11, fontWeight: font.bold, color: '#3D7A1F', marginTop: 3 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.xs },
});
