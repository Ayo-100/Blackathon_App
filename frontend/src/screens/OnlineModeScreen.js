import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity,
  ScrollView, TextInput, Alert,
} from 'react-native';
import { colors, spacing, radius, font } from '../data/theme';
import { Avatar, TagPill, PrimaryBtn, DarkCard } from '../components/UI';
import { useApp } from '../data/AppContext';

const AV_COLORS = [colors.violet, colors.pink, colors.cyan, colors.amber, colors.lime];

export default function OnlineModeScreen({ route, navigation }) {
  const { event, matches = [] } = route.params;
  const { sendWave, hasWaved, gainXP } = useApp();
  const [step, setStep]     = useState('map');
  const [selected, setSelected] = useState(null);
  const [chatInput, setChatInput] = useState('');

  const sorted = [...matches].sort((a, b) => b.match_score - a.match_score);

  function selectPerson(m) { setSelected(m); setStep('profile'); }
  function requestMeet()   { setStep('waiting'); }
  function acceptMeet()    { setStep('directions'); }
  function openChat()      { setStep('chat'); }
  function handleBump()    {
    gainXP(150);
    navigation.navigate('PostEvent', { event, metPeople: selected ? [selected] : [] });
  }

  const PersonMini = ({ m, onPress }) => {
    const col = AV_COLORS[m.user.id % AV_COLORS.length];
    return (
      <TouchableOpacity style={ol.recCard} onPress={onPress} activeOpacity={0.85}>
        <Avatar initials={m.user.name.slice(0,2).toUpperCase()} color={col} size={40} />
        <View style={ol.recInfo}>
          <Text style={ol.recName}>{m.user.name}</Text>
          <Text style={[ol.recScore, { color: col }]}>{m.match_score}% match · nearby</Text>
        </View>
        <TouchableOpacity style={[ol.viewBtn, { backgroundColor: col }]} onPress={onPress}>
          <Text style={ol.viewBtnText}>view →</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  // ── Step: Map ───────────────────────────────────────────
  if (step === 'map') return (
    <SafeAreaView style={ol.safe}>
      <View style={ol.hdr}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={ol.backBtn}>← back</Text>
        </TouchableOpacity>
        <View style={ol.pulse} />
        <Text style={ol.title}>online mode</Text>
        <Text style={ol.sub}>{(matches.length || 0) + 82} here</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <DarkCard style={{ marginBottom: spacing.md }}>
          <Text style={ol.mapLabel}>ROOM MAP — TAP TO VIEW PROFILE</Text>
          <View style={ol.mapGrid}>
            {/* You */}
            <View style={[ol.mapDot, { left: 100, top: 55, zIndex: 2 }]}>
              <View style={[ol.dotCircle, { backgroundColor: colors.lime, borderWidth: 2, borderColor: colors.white }]}>
                <Text style={[ol.dotText, { color: colors.bg }]}>YOU</Text>
              </View>
              <Text style={ol.dotLabel}>you</Text>
            </View>
            {/* People */}
            {sorted.slice(0, 4).map((m, i) => {
              const positions = [{ left: 68, top: 30 }, { left: 165, top: 65 }, { left: 30, top: 80 }, { left: 185, top: 22 }];
              const pos = positions[i] || { left: 60 + i * 40, top: 40 };
              const col = AV_COLORS[m.user.id % AV_COLORS.length];
              return (
                <TouchableOpacity key={m.user.id} style={[ol.mapDot, pos]} onPress={() => selectPerson(m)}>
                  <View style={[ol.dotCircle, { backgroundColor: col, borderWidth: i === 0 ? 2 : 0, borderColor: colors.white }]}>
                    <Text style={ol.dotText}>{m.user.name.slice(0,2).toUpperCase()}</Text>
                  </View>
                  <Text style={ol.dotLabel}>{m.user.name}</Text>
                </TouchableOpacity>
              );
            })}
            <View style={ol.rangeRing} />
          </View>
        </DarkCard>
        <Text style={ol.sectionLbl}>TOP MATCHES IN ROOM</Text>
        {sorted.slice(0, 3).map(m => (
          <PersonMini key={m.user.id} m={m} onPress={() => selectPerson(m)} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );

  // ── Step: Profile ────────────────────────────────────────
  if (step === 'profile' && selected) {
    const col = AV_COLORS[selected.user.id % AV_COLORS.length];
    return (
      <SafeAreaView style={ol.safe}>
        <TouchableOpacity onPress={() => setStep('map')} style={{ padding: spacing.lg, paddingBottom: spacing.sm }}>
          <Text style={ol.backBtn}>← back to map</Text>
        </TouchableOpacity>
        <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingTop: 0 }}>
          <DarkCard style={{ marginBottom: spacing.md, padding: 0, overflow: 'hidden' }}>
            <View style={[ol.profTop, { backgroundColor: `${col}15` }]}>
              <Avatar initials={selected.user.name.slice(0,2).toUpperCase()} color={col} size={52} />
              <Text style={ol.profName}>{selected.user.name}, {selected.user.age}</Text>
              <Text style={[ol.profScore, { color: col }]}>{selected.match_score}% match · {selected.user.zodiac || '♊ Gemini'} · {selected.user.myers_briggs || 'ENFJ'}</Text>
            </View>
            <View style={{ padding: spacing.md, gap: spacing.sm }}>
              <View style={ol.tile}><Text style={ol.tileLbl}>VIBE</Text><Text style={ol.tileVal}>{selected.user.bio}</Text></View>
              <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                <View style={[ol.tile, { flex: 1 }]}><Text style={ol.tileLbl}>ZODIAC</Text><Text style={ol.tileVal}>{selected.user.zodiac || '♊ Gemini'}</Text></View>
                <View style={[ol.tile, { flex: 1 }]}><Text style={ol.tileLbl}>TYPE</Text><Text style={ol.tileVal}>{selected.user.myers_briggs || 'ENFJ'}</Text></View>
              </View>
              <View style={ol.tile}>
                <Text style={ol.tileLbl}>SHARED INTERESTS</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.xs }}>
                  {selected.shared_interests.map(t => <TagPill key={t} text={t} color={colors.lime} style={{ marginRight: 4, marginBottom: 4 }} />)}
                </View>
              </View>
              {selected.user.mission && (
                <View style={ol.tile}><Text style={ol.tileLbl}>MISSION</Text><Text style={ol.tileVal}>{selected.user.mission}</Text></View>
              )}
            </View>
          </DarkCard>
          <PrimaryBtn label={`I want to meet ${selected.user.name} →`} onPress={requestMeet} color={colors.lime} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ── Step: Waiting ────────────────────────────────────────
  if (step === 'waiting' && selected) return (
    <SafeAreaView style={ol.safe}>
      <ScrollView contentContainerStyle={{ padding: spacing.xl }}>
        <View style={ol.waitCard}>
          <Text style={{ fontSize: 36, textAlign: 'center', marginBottom: spacing.sm }}>🌱</Text>
          <Text style={ol.waitTitle}>request sent to {selected.user.name}</Text>
          <Text style={ol.waitSub}>waiting for them to accept...</Text>
          <View style={ol.dotRow}>
            {[1,2,3].map(i => <View key={i} style={[ol.waitDot, { opacity: i < 3 ? 1 : 0.3 }]} />)}
          </View>
        </View>
        <View style={ol.divider} />
        <Text style={ol.theirScreen}>— {selected.user.name}'s screen —</Text>
        <DarkCard style={{ alignItems: 'center', backgroundColor: 'rgba(123,97,255,0.08)', borderColor: 'rgba(123,97,255,0.25)' }}>
          <Avatar initials={selected.user.name.slice(0,2).toUpperCase()} color={AV_COLORS[selected.user.id % AV_COLORS.length]} size={44} style={{ marginBottom: spacing.sm }} />
          <Text style={ol.waitTitle}>someone wants to meet you! 👋</Text>
          <Text style={ol.waitSub}>{selected.match_score}% match · shared: {selected.shared_interests.join(', ')}</Text>
          <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md, width: '100%' }}>
            <TouchableOpacity style={[ol.acceptBtn, { flex: 1, backgroundColor: colors.lime }]} onPress={acceptMeet}>
              <Text style={[ol.acceptBtnText, { color: colors.bg }]}>accept ✓</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[ol.acceptBtn, { flex: 1, backgroundColor: colors.bg3 }]} onPress={() => setStep('map')}>
              <Text style={[ol.acceptBtnText, { color: 'rgba(255,255,255,0.5)' }]}>not now</Text>
            </TouchableOpacity>
          </View>
        </DarkCard>
      </ScrollView>
    </SafeAreaView>
  );

  // ── Step: Directions ─────────────────────────────────────
  if (step === 'directions' && selected) return (
    <SafeAreaView style={ol.safe}>
      <View style={ol.hdr}><View style={[ol.pulse, { backgroundColor: colors.lime }]} /><Text style={ol.title}>find each other</Text></View>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <DarkCard style={{ marginBottom: spacing.md }}>
          <Text style={ol.mapLabel}>DIRECTIONS TO {selected.user.name.toUpperCase()}</Text>
          <View style={ol.dirMap}>
            <View style={[ol.dirDot, { left: 32, bottom: 22, borderColor: colors.lime, backgroundColor: colors.bg2 }]}>
              <Text style={{ fontSize: 7, fontWeight: font.bold, color: colors.lime }}>YOU</Text>
            </View>
            <View style={[ol.dirDot, { right: 36, top: 20, backgroundColor: AV_COLORS[selected.user.id % AV_COLORS.length] }]}>
              <Text style={{ fontSize: 7, fontWeight: font.bold, color: colors.white }}>{selected.user.name.slice(0,2).toUpperCase()}</Text>
            </View>
            <View style={ol.dirLine} />
          </View>
          <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', lineHeight: 20 }}>
            Head toward the <Text style={{ color: colors.white, fontWeight: font.bold }}>front right</Text> of the room.{' '}
            <Text style={{ color: colors.lime, fontWeight: font.semi }}>{selected.user.name} is about 8 feet away.</Text>
          </Text>
        </DarkCard>
        <DarkCard style={{ backgroundColor: 'rgba(200,245,60,0.05)', borderColor: 'rgba(200,245,60,0.15)', marginBottom: spacing.md }}>
          <Text style={[ol.mapLabel, { color: colors.lime }]}>OPENER</Text>
          <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', fontStyle: 'italic', lineHeight: 18 }}>
            "{selected.shared_interests[0] ? `You're both into ${selected.shared_interests[0]} — ask what got them into it.` : `Ask what brought them to this event and what they're looking for in Philly.`}"
          </Text>
        </DarkCard>
        <PrimaryBtn label={`open find-me chat with ${selected.user.name}`} onPress={openChat} color={colors.lime} />
      </ScrollView>
    </SafeAreaView>
  );

  // ── Step: Chat ───────────────────────────────────────────
  if (step === 'chat' && selected) return (
    <SafeAreaView style={ol.safe}>
      <View style={ol.chatBanner}>
        <View style={[ol.pulse, { backgroundColor: colors.lime, width: 6, height: 6 }]} />
        <Text style={ol.chatBannerText}>find each other chat</Text>
        <Text style={ol.chatBannerSub}>closes after bump · no saving</Text>
      </View>
      <View style={ol.chatHdr}>
        <Avatar initials={selected.user.name.slice(0,2).toUpperCase()} color={AV_COLORS[selected.user.id % AV_COLORS.length]} size={28} />
        <Text style={ol.chatName}>{selected.user.name}</Text>
        <Text style={ol.chatDist}>8 ft away</Text>
      </View>
      <ScrollView contentContainerStyle={ol.chatMsgs}>
        <View style={ol.bubbleThem}><Text style={ol.bubbleText}>omg I see a lime green dot — is that you near the bar?? 😭</Text></View>
        <View style={ol.bubbleMe}><Text style={ol.bubbleText}>haha YES that's me waving 👋</Text></View>
        <View style={ol.bubbleThem}><Text style={ol.bubbleText}>walking over now!</Text></View>
        <View style={ol.bumpHint}><Text style={ol.bumpHintText}>bump phones to connect 📱</Text></View>
      </ScrollView>
      <View style={ol.chatInputRow}>
        <TextInput value={chatInput} onChangeText={setChatInput} placeholder={`message ${selected.user.name}...`} placeholderTextColor={colors.muted} style={ol.chatInput} />
        <View style={ol.sendBtn}><Text style={{ color: colors.white, fontWeight: font.bold, fontSize: 16 }}>↑</Text></View>
      </View>
      <View style={{ padding: spacing.lg, paddingTop: spacing.sm }}>
        <PrimaryBtn label="we found each other — bump phones 📱" onPress={() => setStep('bump')} color={colors.lime} />
      </View>
    </SafeAreaView>
  );

  // ── Step: Bump ───────────────────────────────────────────
  if (step === 'bump' && selected) return (
    <SafeAreaView style={ol.safe}>
      <ScrollView contentContainerStyle={ol.bumpContent}>
        <View style={ol.bumpIcon}><Text style={{ fontSize: 38 }}>📱</Text></View>
        <Text style={ol.bumpTitle}>bump phones{'\n'}to connect.</Text>
        <Text style={ol.bumpSub}>hold phones together to exchange contacts{'\n'}+ plant a seed in your garden 🌱</Text>
        <DarkCard style={{ width: '100%', marginBottom: spacing.md }}>
          <Text style={[ol.mapLabel, { color: colors.lime, marginBottom: spacing.sm }]}>THINGS TO TALK ABOUT</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
            {[...selected.shared_interests, 'what brought you to Philly', 'best food spots', 'next event to hit'].map(t => (
              <TagPill key={t} text={t} color={colors.lime} />
            ))}
          </View>
        </DarkCard>
        <DarkCard style={{ width: '100%', marginBottom: spacing.md }}>
          <Text style={[ol.mapLabel, { color: colors.lime, marginBottom: spacing.xs }]}>OPENER</Text>
          <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', fontStyle: 'italic', lineHeight: 18 }}>
            "{selected.shared_interests[0] ? `Ask what they're currently building around ${selected.shared_interests[0]}.` : `Ask what they're looking for in Philly and what brought them here.`}"
          </Text>
        </DarkCard>
        <View style={ol.seedBadge}>
          <Text style={ol.seedText}>bump plants a seed in your garden 🌱</Text>
        </View>
        <PrimaryBtn label="open contacts exchange" onPress={handleBump} color={colors.lime} style={{ width: '100%' }} />
      </ScrollView>
    </SafeAreaView>
  );

  return null;
}

const ol = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  hdr: { flexDirection: 'row', alignItems: 'center', padding: spacing.lg, gap: spacing.sm },
  backBtn: { fontSize: 13, color: 'rgba(255,255,255,0.4)', marginRight: 6 },
  pulse: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.green },
  title: { fontSize: 18, fontWeight: font.bold, color: colors.white, flex: 1 },
  sub: { fontSize: 10, color: 'rgba(255,255,255,0.3)' },
  mapLabel: { fontSize: 8, color: 'rgba(255,255,255,0.3)', fontWeight: font.bold, letterSpacing: 1.5, marginBottom: spacing.sm },
  mapGrid: { height: 140, backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: radius.md, borderWidth: 0.5, borderColor: 'rgba(255,255,255,0.07)', position: 'relative' },
  mapDot: { position: 'absolute', alignItems: 'center', gap: 2 },
  dotCircle: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  dotText: { fontSize: 7, fontWeight: font.bold, color: colors.bg },
  dotLabel: { fontSize: 7, color: 'rgba(255,255,255,0.4)' },
  rangeRing: { position: 'absolute', width: 60, height: 60, borderRadius: 30, borderWidth: 1, borderColor: 'rgba(123,97,255,0.35)', borderStyle: 'dashed', left: 84, top: 38 },
  sectionLbl: { fontSize: 9, color: 'rgba(255,255,255,0.3)', fontWeight: font.bold, letterSpacing: 1.5, marginBottom: spacing.sm },
  recCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: 'rgba(123,97,255,0.08)', borderWidth: 1, borderColor: 'rgba(123,97,255,0.2)', borderRadius: radius.lg, padding: spacing.md, marginBottom: spacing.sm },
  recInfo: { flex: 1 },
  recName: { fontSize: 13, fontWeight: font.bold, color: colors.white },
  recScore: { fontSize: 10, marginTop: 2 },
  viewBtn: { borderRadius: radius.sm, paddingHorizontal: 10, paddingVertical: 5 },
  viewBtnText: { fontSize: 9, color: colors.bg, fontWeight: font.bold },
  profTop: { padding: spacing.lg, alignItems: 'center', borderBottomWidth: 0.5, borderBottomColor: 'rgba(255,255,255,0.08)' },
  profName: { fontSize: 18, fontWeight: font.bold, color: colors.white, marginTop: spacing.sm },
  profScore: { fontSize: 10, marginTop: 3 },
  tile: { backgroundColor: colors.bg3, borderRadius: radius.md, padding: spacing.sm, borderWidth: 0.5, borderColor: 'rgba(255,255,255,0.06)' },
  tileLbl: { fontSize: 7, color: 'rgba(255,255,255,0.3)', fontWeight: font.bold, letterSpacing: 1, marginBottom: 3 },
  tileVal: { fontSize: 12, color: colors.white },
  waitCard: { backgroundColor: 'rgba(200,245,60,0.06)', borderWidth: 1, borderColor: 'rgba(200,245,60,0.2)', borderRadius: radius.lg, padding: spacing.xl, alignItems: 'center', marginBottom: spacing.md },
  waitTitle: { fontSize: 15, fontWeight: font.bold, color: colors.white, textAlign: 'center', marginBottom: spacing.xs },
  waitSub: { fontSize: 11, color: 'rgba(255,255,255,0.4)', textAlign: 'center', lineHeight: 17 },
  dotRow: { flexDirection: 'row', gap: 6, marginTop: spacing.md },
  waitDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.lime },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.07)', marginVertical: spacing.md },
  theirScreen: { fontSize: 10, color: 'rgba(255,255,255,0.3)', textAlign: 'center', marginBottom: spacing.sm },
  acceptBtn: { borderRadius: radius.md, paddingVertical: 11, alignItems: 'center' },
  acceptBtnText: { fontSize: 13, fontWeight: font.bold },
  dirMap: { height: 110, backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: radius.md, borderWidth: 0.5, borderColor: 'rgba(255,255,255,0.07)', position: 'relative', marginBottom: spacing.sm },
  dirDot: { position: 'absolute', width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 2 },
  dirLine: { position: 'absolute', left: 46, bottom: 36, width: 130, height: 1, backgroundColor: colors.lime, opacity: 0.4, transform: [{ rotate: '-30deg' }] },
  chatBanner: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(200,245,60,0.06)', paddingHorizontal: spacing.lg, paddingVertical: 8, borderBottomWidth: 0.5, borderBottomColor: 'rgba(200,245,60,0.15)' },
  chatBannerText: { fontSize: 10, color: colors.lime, fontWeight: font.bold, flex: 1 },
  chatBannerSub: { fontSize: 9, color: 'rgba(255,255,255,0.3)' },
  chatHdr: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md, paddingBottom: spacing.xs },
  chatName: { fontSize: 13, fontWeight: font.semi, color: colors.white, flex: 1 },
  chatDist: { fontSize: 10, color: colors.lime, fontWeight: font.bold },
  chatMsgs: { padding: spacing.md, gap: spacing.sm },
  bubbleMe: { backgroundColor: colors.violet, borderRadius: 14, borderBottomRightRadius: 3, padding: 10, maxWidth: '75%', alignSelf: 'flex-end' },
  bubbleThem: { backgroundColor: colors.bg2, borderRadius: 14, borderBottomLeftRadius: 3, padding: 10, maxWidth: '75%', borderWidth: 0.5, borderColor: 'rgba(255,255,255,0.1)' },
  bubbleText: { fontSize: 13, color: colors.white, lineHeight: 18 },
  bumpHint: { alignSelf: 'center', backgroundColor: 'rgba(200,245,60,0.08)', borderRadius: radius.full, paddingHorizontal: spacing.md, paddingVertical: 5, borderWidth: 0.5, borderColor: 'rgba(200,245,60,0.2)' },
  bumpHintText: { fontSize: 10, color: colors.lime, fontWeight: font.bold },
  chatInputRow: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
  chatInput: { flex: 1, backgroundColor: colors.bg2, borderRadius: radius.full, paddingHorizontal: spacing.md, paddingVertical: 10, fontSize: 13, color: colors.white, borderWidth: 0.5, borderColor: 'rgba(255,255,255,0.12)' },
  sendBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.violet, alignItems: 'center', justifyContent: 'center' },
  bumpContent: { padding: spacing.lg, alignItems: 'center', gap: spacing.md },
  bumpIcon: { width: 90, height: 90, borderRadius: 22, backgroundColor: 'rgba(200,245,60,0.08)', borderWidth: 1.5, borderColor: 'rgba(200,245,60,0.25)', alignItems: 'center', justifyContent: 'center' },
  bumpTitle: { fontSize: 24, fontWeight: font.bold, color: colors.white, textAlign: 'center', lineHeight: 32 },
  bumpSub: { fontSize: 12, color: 'rgba(255,255,255,0.4)', textAlign: 'center', lineHeight: 18 },
  seedBadge: { backgroundColor: 'rgba(200,245,60,0.08)', borderRadius: radius.full, paddingHorizontal: spacing.lg, paddingVertical: 6, borderWidth: 0.5, borderColor: 'rgba(200,245,60,0.25)' },
  seedText: { fontSize: 11, color: colors.lime, fontWeight: font.bold },
});
