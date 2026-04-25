import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { colors, spacing, radius, font, getLevel, LEVELS } from '../data/theme';
import { LeafIcon, Avatar, TagPill, XPBar, ModeToggle, LightCard } from '../components/UI';
import { useApp } from '../data/AppContext';

// Profile card - tapping routes back to that onboarding step
function ProfCard({ label, accentColor, children, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={s.profCard}>
      <View style={[s.profAccent, { backgroundColor: accentColor }]} />
      <View style={s.profInner}>
        <Text style={[s.profLabel, { color: accentColor }]}>{label}</Text>
        {children}
      </View>
    </TouchableOpacity>
  );
}

export default function ProfileScreen({ navigation }) {
  const { profile, gardenXP } = useApp();
  const level = getLevel(gardenXP);
  const [modeState, setModeState] = React.useState(profile?.mode ?? 'community');

  // Fallback if no profile yet
  if (!profile) {
    return (
      <SafeAreaView style={s.safe}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl }}>
          <LeafIcon size={48} light />
          <Text style={[s.name, { marginTop: spacing.lg, textAlign: 'center' }]}>no profile yet</Text>
          <Text style={{ fontSize: 13, color: colors.muted, textAlign: 'center', marginTop: 8, marginBottom: spacing.xl }}>create your profile to start connecting</Text>
          <TouchableOpacity
            style={{ backgroundColor: '#E8F5DC', borderRadius: radius.lg, paddingVertical: 14, paddingHorizontal: spacing.xl, borderWidth: 1.5, borderColor: '#A8D06E' }}
            onPress={() => navigation.navigate('Onboard')}
          >
            <Text style={{ fontSize: 14, fontWeight: font.bold, color: '#3D7A1F' }}>build my profile →</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const { name, age, city, bio, pronouns, zodiac, myers_briggs, interests = [], mission, priorities = [] } = profile;

  const interestCategories = [
    { label: 'music', items: interests.filter(i => ['jazz','afrobeats','hip hop','R&B','gospel','house','pop','rock','indie','classical'].includes(i)) },
    { label: 'arts', items: interests.filter(i => ['painting','photography','film','dance','theatre','poetry','writing','fashion'].includes(i)) },
    { label: 'outdoors', items: interests.filter(i => ['hiking','running','cycling','gym','sports','yoga','parks','beach'].includes(i)) },
    { label: 'food', items: interests.filter(i => ['cooking','foodie/restaurants','bar hopping','dinner parties','live music','staying in'].includes(i)) },
    { label: 'mind', items: interests.filter(i => ['reading','podcasts','gaming','creating content','building things','learning/courses'].includes(i)) },
  ].filter(c => c.items.length > 0);

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.pageHdr}>
        <Text style={s.pageTitle}>my roots</Text>
        <TouchableOpacity
          style={s.editBtn}
          onPress={() => navigation.navigate('Onboard')}
        >
          <Text style={s.editBtnText}>edit profile</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.scroll}>
        {/* Avatar + name */}
        <LightCard style={s.avatarCard}>
          <View style={s.avatarWrap}>
            <LeafIcon size={36} light />
          </View>
          <Text style={s.name}>{name}</Text>
          <Text style={s.sub}>{city}{age ? ` · age ${age}` : ''}{pronouns ? ` · ${pronouns}` : ''}</Text>
          <View style={[s.levelBadge, { borderColor: level.color }]}>
            <Text style={[s.levelText, { color: level.color }]}>✦ {level.name}</Text>
          </View>
        </LightCard>

        {/* XP */}
        <LightCard style={s.xpCard}>
          <XPBar xp={level.xp} nextXp={level.next?.minXp} progress={level.progress} color={level.color} />
        </LightCard>

        {/* Mode */}
        <View style={s.modeSection}>
          <Text style={s.modeLabel}>MODE</Text>
          <ModeToggle
            mode={modeState}
            onChange={setModeState}
          />
        </View>

        {/* Vibe (bio / mission) */}
        <ProfCard label="VIBE" accentColor="#6AAD00" onPress={() => navigation.navigate('Onboard')}>
          <Text style={s.profVal}>{mission || bio || `${name} is looking to connect.`}</Text>
        </ProfCard>

        {/* Zodiac + MBTI */}
        <View style={{ flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.sm }}>
          <ProfCard label="ZODIAC" accentColor={colors.violet} style={{ flex: 1, margin: 0 }} onPress={() => navigation.navigate('Onboard')}>
            <Text style={s.profVal}>{zodiac || '—'}</Text>
          </ProfCard>
          <ProfCard label="MYERS-BRIGGS" accentColor={colors.pink} style={{ flex: 1, margin: 0 }} onPress={() => navigation.navigate('Onboard')}>
            <Text style={s.profVal}>{myers_briggs || '—'}</Text>
          </ProfCard>
        </View>

        {/* Interests */}
        {interests.length > 0 && (
          <ProfCard label="INTERESTS" accentColor={colors.cyan} onPress={() => navigation.navigate('Onboard')}>
            <View style={s.tagsWrap}>
              {interests.slice(0, 12).map(t => (
                <TagPill key={t} text={t} color={colors.cyan} style={{ marginRight: 4, marginBottom: 4 }} />
              ))}
            </View>
          </ProfCard>
        )}

        {/* Mission */}
        {mission ? (
          <ProfCard label="PERSONAL MISSION" accentColor={colors.amber} onPress={() => navigation.navigate('Onboard')}>
            <Text style={s.profVal}>{mission}</Text>
          </ProfCard>
        ) : null}

        {/* Priorities */}
        {priorities.length > 0 && (
          <ProfCard label="I WANT TO PRIORITIZE MEETING" accentColor="#6AAD00" onPress={() => navigation.navigate('Onboard')}>
            <View style={s.tagsWrap}>
              {priorities.map(p => (
                <TagPill key={p} text={p} color="#3D7A1F" bg="#E8F5DC" style={{ marginRight: 4, marginBottom: 4 }} />
              ))}
            </View>
          </ProfCard>
        )}

        <View style={{ height: spacing.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.light },
  pageHdr: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.lg, paddingBottom: spacing.sm },
  pageTitle: { fontSize: 22, fontWeight: font.bold, color: colors.darkText },
  editBtn: { backgroundColor: '#E8F5DC', borderRadius: radius.full, paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1.5, borderColor: '#A8D06E' },
  editBtnText: { fontSize: 11, fontWeight: font.bold, color: '#3D7A1F' },
  scroll: { paddingHorizontal: spacing.lg },
  avatarCard: { alignItems: 'center', marginBottom: spacing.sm, paddingVertical: spacing.xl },
  avatarWrap: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#E8F5DC', borderWidth: 2, borderColor: '#A8D06E', alignItems: 'center', justifyContent: 'center', marginBottom: spacing.sm },
  name: { fontSize: 20, fontWeight: font.bold, color: colors.darkText },
  sub: { fontSize: 12, color: colors.muted, marginTop: 3 },
  levelBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: spacing.sm, borderRadius: radius.full, paddingHorizontal: 12, paddingVertical: 4, borderWidth: 1, backgroundColor: '#E8F5DC' },
  levelText: { fontSize: 10, fontWeight: font.bold },
  xpCard: { marginBottom: spacing.sm },
  modeSection: { marginBottom: spacing.sm },
  modeLabel: { fontSize: 9, color: colors.muted, fontWeight: font.bold, letterSpacing: 1.2, marginBottom: spacing.sm },
  profCard: { backgroundColor: colors.white, borderRadius: radius.lg, borderWidth: 1.5, borderColor: colors.light3, overflow: 'hidden', marginBottom: spacing.sm },
  profAccent: { height: 3 },
  profInner: { padding: spacing.md },
  profLabel: { fontSize: 8, fontWeight: font.bold, letterSpacing: 1.5, marginBottom: 5 },
  profVal: { fontSize: 13, color: colors.darkText, lineHeight: 19 },
  tagsWrap: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 2 },
});
