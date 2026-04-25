import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView,
  TouchableOpacity, Modal, TextInput, Alert,
} from 'react-native';
import Svg, { Path, Line, Rect, Ellipse, Circle, G, Defs, LinearGradient, Stop } from 'react-native-svg';
import { colors, spacing, radius, font, getLevel, LEVELS } from '../data/theme';
import { Avatar, TagPill, PrimaryBtn, GhostBtn, XPBar, LightCard } from '../components/UI';
import { useApp } from '../data/AppContext';
import { MOCK_EVENTS, MOCK_GARDEN } from '../data/api';

const STAGE_LABELS = { bloom: 'blooming 🌸', budding: 'budding 🌼', sprouting: 'sprouting 🌱', seed: 'seed planted 🌰' };
const STAGE_BG     = { bloom: '#FFF0F5', budding: '#FFFBF0', sprouting: '#F0FBF0', seed: '#FBF5ED' };
const STAGE_TC     = { bloom: '#C0305A', budding: '#C47800', sprouting: '#3D7A1F', seed: '#8B6040' };

// ── Meetup Modal ─────────────────────────────────────────────
function MeetupModal({ visible, person, onClose, onSend }) {
  const [date, setDate]       = useState('');
  const [place, setPlace]     = useState('');
  const [activity, setActivity] = useState('');

  function send() {
    if (!date || !place || !activity) { Alert.alert('fill in all fields!'); return; }
    onSend({ person, date, place, activity });
    setDate(''); setPlace(''); setActivity('');
    onClose();
  }

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <SafeAreaView style={m.safe}>
        <View style={m.hdr}>
          <TouchableOpacity onPress={onClose}><Text style={m.cancel}>cancel</Text></TouchableOpacity>
          <Text style={m.title}>plan a meetup</Text>
          <TouchableOpacity onPress={send}><Text style={m.sendBtn}>send</Text></TouchableOpacity>
        </View>
        {person && (
          <View style={m.personRow}>
            <Avatar initials={person.user.name.slice(0,2).toUpperCase()} color={person.color} size={36} />
            <View><Text style={m.personName}>{person.user.name}</Text><Text style={m.personSub}>suggest a time to meet in person</Text></View>
          </View>
        )}
        <ScrollView contentContainerStyle={m.body}>
          <Text style={m.fieldLabel}>DATE & TIME</Text>
          <TextInput value={date} onChangeText={setDate} placeholder="e.g. Saturday May 18, 3pm" placeholderTextColor={colors.muted} style={m.input} />
          <Text style={m.fieldLabel}>PLACE</Text>
          <TextInput value={place} onChangeText={setPlace} placeholder="e.g. Ultimo Coffee, South Philly" placeholderTextColor={colors.muted} style={m.input} />
          <Text style={m.fieldLabel}>ACTIVITY</Text>
          <TextInput value={activity} onChangeText={setActivity} placeholder="e.g. coffee and a walk" placeholderTextColor={colors.muted} style={m.input} />
          <View style={m.note}>
            <Text style={m.noteText}>🌱 they can accept, decline, or propose changes — no chat, just a plan</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

// ── Invite Out Modal ─────────────────────────────────────────
function InviteModal({ visible, person, onClose, onSend }) {
  const [selectedEvent, setSelectedEvent] = useState(null);

  function send() {
    if (!selectedEvent) { Alert.alert('pick an event!'); return; }
    onSend({ person, event: selectedEvent });
    setSelectedEvent(null);
    onClose();
  }

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <SafeAreaView style={m.safe}>
        <View style={m.hdr}>
          <TouchableOpacity onPress={onClose}><Text style={m.cancel}>cancel</Text></TouchableOpacity>
          <Text style={m.title}>invite out</Text>
          <TouchableOpacity onPress={send}><Text style={m.sendBtn}>invite</Text></TouchableOpacity>
        </View>
        {person && (
          <View style={m.personRow}>
            <Avatar initials={person.user.name.slice(0,2).toUpperCase()} color={person.color} size={36} />
            <View><Text style={m.personName}>{person.user.name}</Text><Text style={m.personSub}>invite to an event</Text></View>
          </View>
        )}
        <ScrollView contentContainerStyle={m.body}>
          <Text style={m.fieldLabel}>CHOOSE AN EVENT</Text>
          {MOCK_EVENTS.map(ev => (
            <TouchableOpacity
              key={ev.id}
              style={[m.evOption, selectedEvent?.id === ev.id && m.evOptionSel]}
              onPress={() => setSelectedEvent(ev)}
            >
              <View>
                <Text style={m.evOptName}>{ev.title}</Text>
                <Text style={m.evOptMeta}>{ev.date} · {ev.location}</Text>
              </View>
              {selectedEvent?.id === ev.id && <Text style={{ color: '#3D7A1F', fontWeight: font.bold }}>✓</Text>}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

// ── Person Detail Sheet ───────────────────────────────────────
function PersonSheet({ person, onClose, onMeetup, onInvite }) {
  if (!person) return null;
  const stage = person.stage;
  return (
    <Modal visible={!!person} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.light }}>
        <View style={ps.hdr}>
          <TouchableOpacity onPress={onClose}><Text style={ps.back}>← garden</Text></TouchableOpacity>
        </View>
        <ScrollView contentContainerStyle={ps.body}>
          <LightCard style={{ marginBottom: spacing.md, overflow: 'hidden', padding: 0 }}>
            <View style={[ps.top, { backgroundColor: `${person.color}18` }]}>
              <Avatar initials={person.user.name.slice(0,2).toUpperCase()} color={person.color} size={56} style={{ marginBottom: spacing.sm }} />
              <Text style={ps.name}>{person.user.name}</Text>
              <Text style={[ps.score, { color: person.color }]}>met at {person.event}</Text>
              <View style={[ps.stageBadge, { backgroundColor: STAGE_BG[stage], borderColor: `${STAGE_TC[stage]}30` }]}>
                <Text style={[ps.stageTxt, { color: STAGE_TC[stage] }]}>{STAGE_LABELS[stage]}</Text>
              </View>
            </View>
            <View style={{ padding: spacing.md, gap: spacing.sm }}>
              <View style={ps.tile}><Text style={ps.tileLbl}>VIBE</Text><Text style={ps.tileVal}>{person.user.bio}</Text></View>
              {(person.user.zodiac || person.user.myers_briggs) && (
                <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                  {person.user.zodiac && <View style={[ps.tile, { flex: 1 }]}><Text style={ps.tileLbl}>ZODIAC</Text><Text style={ps.tileVal}>{person.user.zodiac}</Text></View>}
                  {person.user.myers_briggs && <View style={[ps.tile, { flex: 1 }]}><Text style={ps.tileLbl}>TYPE</Text><Text style={ps.tileVal}>{person.user.myers_briggs}</Text></View>}
                </View>
              )}
              <View style={ps.tile}>
                <Text style={ps.tileLbl}>INTERESTS</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.xs }}>
                  {(person.user.interests || []).map(t => <TagPill key={t} text={t} color={person.color} style={{ marginRight: 4, marginBottom: 4 }} />)}
                </View>
              </View>
            </View>
          </LightCard>

          <Text style={ps.actionsLabel}>PLAN SOMETHING</Text>
          <TouchableOpacity style={ps.actionBtn} onPress={onMeetup}>
            <View>
              <Text style={ps.actionBtnTitle}>plan a meetup</Text>
              <Text style={ps.actionBtnSub}>suggest a date, place, and activity</Text>
            </View>
            <Text style={{ color: colors.violet, fontSize: 18 }}>→</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[ps.actionBtn, { borderColor: '#A8D06E', backgroundColor: '#E8F5DC' }]} onPress={onInvite}>
            <View>
              <Text style={[ps.actionBtnTitle, { color: '#3D7A1F' }]}>invite out</Text>
              <Text style={[ps.actionBtnSub, { color: '#5A8A4A' }]}>invite them to an upcoming event</Text>
            </View>
            <Text style={{ color: '#3D7A1F', fontSize: 18 }}>→</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

// ── Garden SVG ───────────────────────────────────────────────
function GardenSVG({ connections, onPress }) {
  const aboveGround = connections.filter(c => c.stage !== 'seed');
  const seeds       = connections.filter(c => c.stage === 'seed');

  return (
    <View style={g.gardenWrap}>
      {/* Sky */}
      <View style={g.sky}>
        <View style={g.sun} />
        <View style={g.cloud}><View style={g.cloudBub1} /><View style={g.cloudBub2} /></View>
        <Text style={g.gardenLabel}>COMMUNITY GARDEN</Text>
      </View>

      <Svg width="100%" height={160} viewBox="0 0 339 160" style={{ backgroundColor: '#C8EDFA' }}>
        <Defs>
          <LinearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#7DC44A" />
            <Stop offset="100%" stopColor="#3D8B3D" />
          </LinearGradient>
          <LinearGradient id="budGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#5CAB20" />
            <Stop offset="100%" stopColor="#3D7A1F" />
          </LinearGradient>
        </Defs>

        {/* Soil */}
        <Rect x="0" y="112" width="339" height="5" fill="#8B5E3C" />
        <Rect x="0" y="117" width="339" height="2" fill="#6B4226" />
        <Rect x="0" y="119" width="339" height="41" fill="#7A4F2E" />
        <Line x1="0" y1="128" x2="339" y2="128" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        <Line x1="0" y1="140" x2="339" y2="140" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        <Line x1="0" y1="152" x2="339" y2="152" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />

        {/* Plants */}
        {aboveGround.map((conn, i) => {
          const x = 38 + i * 47;
          const col = conn.color;
          const stemH = conn.stage === 'bloom' ? (32 + (i % 3) * 8) : conn.stage === 'budding' ? 24 : 14;

          return (
            <G key={conn.user.id} onPress={() => onPress(conn)} style={{ cursor: 'pointer' }}>
              {/* Roots */}
              <Path d={`M${x} 114 Q${x-7} 123 ${x-13} 131`} stroke="#6B4226" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.75" />
              <Path d={`M${x} 114 Q${x} 126 ${x} 135`} stroke="#6B4226" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.75" />
              <Path d={`M${x} 114 Q${x+7} 123 ${x+13} 131`} stroke="#6B4226" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.75" />
              <Path d={`M${x-7} 126 Q${x-11} 133 ${x-14} 139`} stroke="#6B4226" strokeWidth="0.8" fill="none" strokeLinecap="round" opacity="0.4" />
              <Path d={`M${x+7} 125 Q${x+11} 132 ${x+14} 138`} stroke="#6B4226" strokeWidth="0.8" fill="none" strokeLinecap="round" opacity="0.4" />

              {/* Stem */}
              <Rect x={x - 1.5} y={112 - stemH} width="3" height={stemH} rx="1.5" fill="url(#sg)" />

              {/* Leaves */}
              <Ellipse cx={x + 9} cy={112 - stemH * 0.55} rx="9" ry="4.5" fill="#6BBF2E" transform={`rotate(-28 ${x + 9} ${112 - stemH * 0.55})`} />
              <Ellipse cx={x - 9} cy={112 - stemH * 0.35} rx="9" ry="4.5" fill="#6BBF2E" transform={`rotate(28 ${x - 9} ${112 - stemH * 0.35})`} />

              {conn.stage === 'bloom' && (
                <G>
                  <Circle cx={x} cy={112 - stemH - 10} r="7" fill={col} opacity="0.9" />
                  <Circle cx={x + 10} cy={112 - stemH} r="7" fill={col} opacity="0.9" />
                  <Circle cx={x - 10} cy={112 - stemH} r="7" fill={col} opacity="0.9" />
                  <Circle cx={x} cy={112 - stemH + 10} r="7" fill={col} opacity="0.9" />
                  <Circle cx={x + 8} cy={112 - stemH - 8} r="6" fill={col} opacity="0.6" />
                  <Circle cx={x - 8} cy={112 - stemH - 8} r="6" fill={col} opacity="0.6" />
                  <Circle cx={x + 8} cy={112 - stemH + 8} r="6" fill={col} opacity="0.6" />
                  <Circle cx={x - 8} cy={112 - stemH + 8} r="6" fill={col} opacity="0.6" />
                  <Circle cx={x} cy={112 - stemH} r="8" fill="#FFF176" stroke="rgba(0,0,0,0.08)" strokeWidth="1" />
                </G>
              )}
              {conn.stage === 'budding' && (
                <G>
                  <Ellipse cx={x} cy={112 - stemH - 9} rx="6.5" ry="9" fill="url(#budGrad)" />
                  <Ellipse cx={x - 2.5} cy={112 - stemH - 11} rx="2.5" ry="2" fill="rgba(255,255,255,0.28)" />
                  <Circle cx={x - 6} cy={112 - stemH - 2} r="4.5" fill={col} opacity="0.4" />
                  <Circle cx={x + 6} cy={112 - stemH - 2} r="4.5" fill={col} opacity="0.4" />
                </G>
              )}
              {conn.stage === 'sprouting' && (
                <G>
                  <Ellipse cx={x + 8} cy={112 - stemH + 2} rx="7" ry="3.5" fill="#A8D06E" transform={`rotate(-22 ${x + 8} ${112 - stemH + 2})`} />
                  <Ellipse cx={x - 8} cy={112 - stemH + 5} rx="7" ry="3.5" fill="#A8D06E" transform={`rotate(22 ${x - 8} ${112 - stemH + 5})`} />
                </G>
              )}
            </G>
          );
        })}

        {/* Seeds far right */}
        {seeds.length > 0 && (
          <Line x1="307" y1="107" x2="307" y2="119" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" strokeDasharray="2 2" />
        )}
        {seeds.map((conn, i) => {
          const x = 316 + i * 14;
          return (
            <G key={conn.user.id} onPress={() => onPress(conn)}>
              <Ellipse cx={x} cy={113} rx="5.5" ry="6.5" fill="rgba(160,120,74,0.2)" stroke="#C4966A" strokeWidth="1.5" strokeDasharray="2.5 2" />
              <Circle cx={x} cy={113} r="2.5" fill={conn.color} opacity="0.6" />
            </G>
          );
        })}
      </Svg>
    </View>
  );
}

// ── Main Garden Screen ────────────────────────────────────────
export default function GardenScreen({ navigation }) {
  const { gardenXP, addMeetup } = useApp();
  const [connections] = useState(MOCK_GARDEN);
  const level = getLevel(gardenXP);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [meetupModal, setMeetupModal]       = useState(false);
  const [inviteModal, setInviteModal]       = useState(false);

  const blooms   = connections.filter(c => c.stage === 'bloom').length;
  const growing  = connections.filter(c => c.stage === 'budding' || c.stage === 'sprouting').length;
  const seedCount= connections.filter(c => c.stage === 'seed').length;

  function handleMeetupSend(data) {
    addMeetup(data);
    Alert.alert('meetup proposed! 🌱', `${data.person.user.name} will get your invite to meet at ${data.place}.`);
  }
  function handleInviteSend(data) {
    Alert.alert('invite sent! 🎉', `${data.person.user.name} has been invited to ${data.event.title}.`);
  }

  return (
    <SafeAreaView style={g.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={g.hdr}>
          <Text style={g.title}>your garden 🌱</Text>
          <View style={[g.levelBadge, { borderColor: level.color }]}>
            <Text style={[g.levelText, { color: level.color }]}>✦ {level.name}</Text>
          </View>
        </View>

        {/* XP */}
        <View style={g.xpCard}>
          <XPBar xp={level.xp} nextXp={level.next?.minXp} progress={level.progress} color={level.color} />
        </View>

        {/* Stats */}
        <View style={g.statsRow}>
          {[['blooms', blooms, '#E8527A', '🌸'], ['growing', growing, '#3D7A1F', '🌿'], ['seeds', seedCount, '#A0784A', '🌰'], ['met', connections.length, '#5B6BFF', '👋']].map(([l, n, c, ico]) => (
            <View key={l} style={g.statCard}>
              <Text style={g.statIco}>{ico}</Text>
              <Text style={[g.statNum, { color: c }]}>{n}</Text>
              <Text style={g.statLabel}>{l}</Text>
            </View>
          ))}
        </View>

        {/* Garden SVG */}
        <GardenSVG connections={connections} onPress={setSelectedPerson} />

        {/* Legend */}
        <View style={g.legend}>
          {[['#A0784A', 'seed', true], ['#A8D06E', 'sprouting'], ['#3D7A1F', 'budding'], ['#E8527A', 'bloom']].map(([c, l, dashed]) => (
            <View key={l} style={g.legItem}>
              <View style={[g.legDot, { backgroundColor: c, borderStyle: dashed ? 'dashed' : 'solid', borderColor: dashed ? '#C4966A' : c }]} />
              <Text style={g.legText}>{l}</Text>
            </View>
          ))}
        </View>

        {/* Connections list */}
        <View style={g.section}>
          <Text style={g.sectionTitle}>YOUR CONNECTIONS</Text>
          {connections.map(c => (
            <TouchableOpacity key={c.user.id} style={g.connCard} onPress={() => setSelectedPerson(c)}>
              <Avatar initials={c.user.name.slice(0,2).toUpperCase()} color={c.color} size={30} />
              <View style={{ flex: 1 }}>
                <Text style={g.connName}>{c.user.name}</Text>
                <Text style={g.connSub}>met at {c.event}</Text>
              </View>
              <View style={[g.stageBadge, { backgroundColor: STAGE_BG[c.stage], borderColor: `${STAGE_TC[c.stage]}30` }]}>
                <Text style={[g.stageTxt, { color: STAGE_TC[c.stage] }]}>{STAGE_LABELS[c.stage]}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Person sheet */}
      <PersonSheet
        person={selectedPerson}
        onClose={() => setSelectedPerson(null)}
        onMeetup={() => { setSelectedPerson(null); setTimeout(() => setMeetupModal(true), 300); }}
        onInvite={() => { setSelectedPerson(null); setTimeout(() => setInviteModal(true), 300); }}
      />

      {/* Meetup modal */}
      <MeetupModal visible={meetupModal} person={selectedPerson} onClose={() => setMeetupModal(false)} onSend={handleMeetupSend} />

      {/* Invite modal */}
      <InviteModal visible={inviteModal} person={selectedPerson} onClose={() => setInviteModal(false)} onSend={handleInviteSend} />
    </SafeAreaView>
  );
}

// Styles
const g = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.light },
  hdr: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.lg, paddingBottom: spacing.sm },
  title: { fontSize: 22, fontWeight: font.bold, color: colors.darkText },
  levelBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, borderRadius: radius.full, paddingHorizontal: 10, paddingVertical: 4, borderWidth: 1, backgroundColor: '#E8F5DC' },
  levelText: { fontSize: 10, fontWeight: font.bold },
  xpCard: { marginHorizontal: spacing.lg, marginBottom: spacing.sm, backgroundColor: colors.white, borderRadius: radius.md, padding: spacing.md, borderWidth: 1.5, borderColor: colors.light3 },
  statsRow: { flexDirection: 'row', gap: 6, marginHorizontal: spacing.lg, marginBottom: spacing.sm },
  statCard: { flex: 1, backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.light3, borderRadius: 14, padding: 8, alignItems: 'center' },
  statIco: { fontSize: 11, marginBottom: 1 },
  statNum: { fontSize: 20, fontWeight: font.bold, lineHeight: 22 },
  statLabel: { fontSize: 8, color: colors.muted, fontWeight: font.semi, marginTop: 1 },
  gardenWrap: { marginHorizontal: spacing.lg, marginBottom: spacing.sm, borderRadius: 20, overflow: 'hidden', borderWidth: 2, borderColor: '#C5DFA8' },
  sky: { height: 50, backgroundColor: '#D4EFFC', position: 'relative', justifyContent: 'flex-end', overflow: 'hidden' },
  sun: { position: 'absolute', right: 18, top: -8, width: 34, height: 34, borderRadius: 17, backgroundColor: '#FFE066', shadowColor: '#FFE066', shadowOpacity: 0.4, shadowRadius: 8, shadowOffset: { width: 0, height: 0 } },
  cloud: { position: 'absolute', left: 14, top: 18, width: 28, height: 10, backgroundColor: colors.white, borderRadius: 10 },
  cloudBub1: { position: 'absolute', width: 14, height: 14, borderRadius: 7, backgroundColor: colors.white, top: -7, left: 3 },
  cloudBub2: { position: 'absolute', width: 10, height: 10, borderRadius: 5, backgroundColor: colors.white, top: -5, left: 14 },
  gardenLabel: { position: 'absolute', bottom: 5, left: 14, fontSize: 7, color: 'rgba(61,122,31,0.4)', fontWeight: font.bold, letterSpacing: 0.8 },
  legend: { flexDirection: 'row', gap: 5, marginHorizontal: spacing.lg, marginBottom: spacing.sm, justifyContent: 'center', flexWrap: 'wrap' },
  legItem: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.white, borderRadius: radius.full, paddingHorizontal: 8, paddingVertical: 3, borderWidth: 1.5, borderColor: colors.light3 },
  legDot: { width: 7, height: 7, borderRadius: 4, borderWidth: 1.5 },
  legText: { fontSize: 8, color: colors.muted, fontWeight: font.semi },
  section: { padding: spacing.lg, gap: spacing.sm },
  sectionTitle: { fontSize: 9, color: colors.muted, fontWeight: font.bold, letterSpacing: 1.2, marginBottom: spacing.xs },
  connCard: { backgroundColor: colors.white, borderRadius: 12, borderWidth: 1.5, borderColor: colors.light3, padding: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: 6 },
  connName: { fontSize: 12, fontWeight: font.bold, color: colors.darkText },
  connSub: { fontSize: 10, color: colors.muted, marginTop: 1 },
  stageBadge: { borderRadius: radius.full, paddingHorizontal: 8, paddingVertical: 3, borderWidth: 1.5 },
  stageTxt: { fontSize: 9, fontWeight: font.bold },
});

const ps = StyleSheet.create({
  hdr: { flexDirection: 'row', alignItems: 'center', padding: spacing.lg, borderBottomWidth: 0.5, borderBottomColor: colors.light3 },
  back: { fontSize: 13, fontWeight: font.semi, color: '#3D7A1F' },
  body: { padding: spacing.lg },
  top: { padding: spacing.xl, alignItems: 'center', borderBottomWidth: 0.5, borderBottomColor: colors.light3 },
  name: { fontSize: 20, fontWeight: font.bold, color: colors.darkText },
  score: { fontSize: 11, marginTop: 3 },
  stageBadge: { marginTop: spacing.sm, borderRadius: radius.full, paddingHorizontal: 12, paddingVertical: 4, borderWidth: 1.5 },
  stageTxt: { fontSize: 10, fontWeight: font.bold },
  tile: { backgroundColor: colors.light, borderRadius: radius.md, padding: spacing.sm },
  tileLbl: { fontSize: 8, color: colors.muted, fontWeight: font.bold, letterSpacing: 1.2, marginBottom: 3 },
  tileVal: { fontSize: 13, color: colors.darkText, lineHeight: 19 },
  actionsLabel: { fontSize: 9, color: colors.muted, fontWeight: font.bold, letterSpacing: 1.2, marginTop: spacing.md, marginBottom: spacing.sm },
  actionBtn: { backgroundColor: colors.white, borderRadius: radius.lg, borderWidth: 1.5, borderColor: 'rgba(123,97,255,0.3)', padding: spacing.md, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  actionBtnTitle: { fontSize: 14, fontWeight: font.bold, color: colors.darkText },
  actionBtnSub: { fontSize: 11, color: colors.muted, marginTop: 2 },
});

const m = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.light },
  hdr: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.lg, borderBottomWidth: 0.5, borderBottomColor: colors.light3 },
  cancel: { fontSize: 14, color: colors.muted },
  title: { fontSize: 16, fontWeight: font.bold, color: colors.darkText },
  sendBtn: { fontSize: 14, color: colors.violet, fontWeight: font.bold },
  personRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderBottomWidth: 0.5, borderBottomColor: colors.light3 },
  personName: { fontSize: 15, fontWeight: font.bold, color: colors.darkText },
  personSub: { fontSize: 12, color: colors.muted },
  body: { padding: spacing.lg },
  fieldLabel: { fontSize: 11, color: colors.muted, fontWeight: font.bold, letterSpacing: 0.8, marginBottom: spacing.sm, marginTop: spacing.md },
  input: { backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.light3, borderRadius: radius.md, padding: spacing.md, fontSize: 14, color: colors.darkText },
  note: { backgroundColor: '#E8F5DC', borderRadius: radius.md, padding: spacing.md, marginTop: spacing.lg },
  noteText: { fontSize: 12, color: '#3D7A1F', lineHeight: 18 },
  evOption: { backgroundColor: colors.white, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.light3, padding: spacing.md, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  evOptionSel: { borderColor: '#3D7A1F', backgroundColor: '#E8F5DC' },
  evOptName: { fontSize: 13, fontWeight: font.bold, color: colors.darkText },
  evOptMeta: { fontSize: 11, color: colors.muted, marginTop: 2 },
});
