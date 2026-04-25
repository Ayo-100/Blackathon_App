import React, { useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView,
  TouchableOpacity, Animated,
} from 'react-native';
import Svg, { Path, Line } from 'react-native-svg';
import { colors, spacing, radius, font, getLevel } from '../data/theme';
import { useApp } from '../data/AppContext';

function LeafLogo({ size = 34 }) {
  return (
    <Svg width={size * 0.9} height={size} viewBox="0 0 50 56" fill="none">
      <Path d="M24 6 C30 6 42 16 42 30 C42 40 34 50 24 50 L24 6Z" fill="#0D0D18" />
      <Path d="M24 6 C18 6 6 16 6 30 C6 40 14 50 24 50 L24 6Z" fill="#0D0D18" opacity="0.45" />
      <Line x1="24" y1="8" x2="24" y2="50" stroke="#C8F53C" strokeWidth="2.5" />
      <Line x1="24" y1="18" x2="38" y2="24" stroke="#C8F53C" strokeWidth="1.5" opacity="0.7" />
      <Line x1="24" y1="28" x2="39" y2="32" stroke="#C8F53C" strokeWidth="1.5" opacity="0.7" />
    </Svg>
  );
}

function AnimCard({ delay, accentColor, label, children }) {
  const anim = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.spring(anim,  { toValue: 1, useNativeDriver: true, tension: 80, friction: 8 }),
        Animated.spring(scale, { toValue: 1, useNativeDriver: true, tension: 80, friction: 8 }),
      ]),
    ]).start();
  }, []);

  return (
    <Animated.View style={[s.card, { opacity: anim, transform: [{ scale }] }]}>
      <View style={[s.cardAccent, { backgroundColor: accentColor }]} />
      <View style={s.cardInner}>
        <Text style={[s.cardLabel, { color: accentColor }]}>{label}</Text>
        {children}
      </View>
    </Animated.View>
  );
}

function FadeView({ delay, children, style }) {
  const anim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(14)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.timing(anim,       { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 0, duration: 500, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  return (
    <Animated.View style={[{ opacity: anim, transform: [{ translateY }] }, style]}>
      {children}
    </Animated.View>
  );
}

function XPBar({ delay }) {
  const width = useRef(new Animated.Value(0)).current;
  const anim  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(delay),
      Animated.parallel([
        Animated.timing(anim,  { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(width, { toValue: 50, duration: 900, useNativeDriver: false }),
      ]),
    ]).start();
  }, []);

  return (
    <Animated.View style={{ opacity: anim }}>
      <View style={s.xpRow}>
        <Text style={s.xpLabel}>0 xp · seedling</Text>
        <Text style={s.xpBonus}>+50 xp for completing profile</Text>
      </View>
      <View style={s.xpTrack}>
        <Animated.View style={[s.xpFill, { width: width.interpolate({ inputRange: [0, 50], outputRange: ['0%', '50%'] }) }]} />
      </View>
    </Animated.View>
  );
}

export default function WelcomeScreen({ navigation }) {
  const { profile, gainXP } = useApp();
  const level = getLevel(0);

  useEffect(() => {
    // Give XP for completing profile after animations settle
    const t = setTimeout(() => gainXP(50), 2200);
    return () => clearTimeout(t);
  }, []);

  const interests = profile?.interests?.slice(0, 5) || ['tech', 'music', 'food'];
  const priorities = profile?.priorities?.slice(0, 2) || ['people of color'];

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView
        contentContainerStyle={s.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <FadeView delay={200} style={s.header}>
          <Text style={s.unlockLabel}>PROFILE UNLOCKED</Text>
          <Text style={s.welcomeTitle}>
            welcome,{'\n'}{profile?.name || 'friend'}.
          </Text>
        </FadeView>

        {/* Avatar + check */}
        <FadeView delay={500} style={s.avatarRow}>
          <View style={s.ring1}>
            <View style={s.ring2}>
              <View style={s.core}>
                <LeafLogo size={34} />
              </View>
            </View>
            {/* Check badge */}
            <View style={s.checkBadge}>
              <Text style={s.checkMark}>✓</Text>
            </View>
          </View>
        </FadeView>

        {/* Level badge */}
        <FadeView delay={700} style={s.levelRow}>
          <View style={s.levelBadge}>
            <View style={[s.levelDot, { backgroundColor: level.color }]} />
            <Text style={[s.levelName, { color: level.color }]}>seedling</Text>
            <Text style={s.levelArrow}>→</Text>
            <Text style={s.levelNext}>fresh cut at 100xp</Text>
          </View>
        </FadeView>

        {/* Section label */}
        <FadeView delay={700} style={s.sectionLabelWrap}>
          <Text style={s.sectionLabel}>YOUR PROFILE</Text>
        </FadeView>

        {/* Cards snap in */}
        <AnimCard delay={600} accentColor="#6AAD00" label="VIBE">
          <Text style={s.cardVal}>{profile?.mission || profile?.bio || `${profile?.name || 'You'} is looking to connect.`}</Text>
        </AnimCard>

        <View style={s.halfRow}>
          <AnimCard delay={850} accentColor={colors.violet} label="ZODIAC" style={{ flex: 1 }}>
            <Text style={s.cardVal}>{profile?.zodiac || '—'}</Text>
          </AnimCard>
          <AnimCard delay={1050} accentColor={colors.pink} label="MYERS-BRIGGS" style={{ flex: 1 }}>
            <Text style={s.cardVal}>{profile?.myers_briggs || '—'}</Text>
          </AnimCard>
        </View>

        <AnimCard delay={1250} accentColor={colors.cyan} label="INTERESTS">
          <View style={s.tagsRow}>
            {interests.map(t => (
              <View key={t} style={s.tag}>
                <Text style={s.tagText}>{t}</Text>
              </View>
            ))}
          </View>
        </AnimCard>

        <AnimCard delay={1450} accentColor={colors.amber} label="MISSION">
          <Text style={s.cardVal}>{profile?.mission || 'Looking to find my people.'}</Text>
        </AnimCard>

        <AnimCard delay={1650} accentColor="#6AAD00" label="PRIORITIZE MEETING">
          <View style={s.tagsRow}>
            {priorities.map(p => (
              <View key={p} style={s.tagGreen}>
                <Text style={s.tagGreenText}>{p}</Text>
              </View>
            ))}
          </View>
        </AnimCard>

        {/* XP bar */}
        <View style={s.xpSection}>
          <XPBar delay={2100} />
        </View>

        {/* CTA */}
        <FadeView delay={2500} style={s.ctaWrap}>
          <TouchableOpacity
            style={s.cta}
            onPress={() => navigation.replace('MainTabs')}
            activeOpacity={0.88}
          >
            <Text style={s.ctaText}>explore events near me →</Text>
          </TouchableOpacity>
        </FadeView>

      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.lg, paddingBottom: spacing.xxl },
  header: { marginBottom: spacing.xl, paddingTop: spacing.md },
  unlockLabel: { fontSize: 10, color: colors.lime, fontWeight: font.bold, letterSpacing: 1.5, marginBottom: 8 },
  welcomeTitle: { fontFamily: 'serif', fontSize: 28, color: colors.white, lineHeight: 36 },
  avatarRow: { alignItems: 'center', marginBottom: spacing.lg },
  ring1: {
    width: 80, height: 80, borderRadius: 40,
    borderWidth: 1.5, borderColor: 'rgba(200,245,60,0.3)',
    alignItems: 'center', justifyContent: 'center', position: 'relative',
  },
  ring2: {
    width: 56, height: 56, borderRadius: 28,
    borderWidth: 1, borderColor: 'rgba(123,97,255,0.4)',
    alignItems: 'center', justifyContent: 'center',
  },
  core: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center',
  },
  checkBadge: {
    position: 'absolute', bottom: -4, right: -4,
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: colors.lime, borderWidth: 2, borderColor: colors.bg,
    alignItems: 'center', justifyContent: 'center',
  },
  checkMark: { fontSize: 12, color: colors.bg, fontWeight: font.bold, lineHeight: 14 },
  levelRow: { alignItems: 'center', marginBottom: spacing.lg },
  levelBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: 'rgba(138,168,122,0.1)', borderRadius: radius.full,
    paddingHorizontal: 14, paddingVertical: 5,
    borderWidth: 1.5, borderColor: 'rgba(138,168,122,0.25)',
  },
  levelDot: { width: 5, height: 5, borderRadius: 3 },
  levelName: { fontSize: 10, fontWeight: font.bold },
  levelArrow: { fontSize: 10, color: 'rgba(255,255,255,0.2)' },
  levelNext: { fontSize: 10, color: 'rgba(200,245,60,0.5)', fontWeight: font.semi },
  sectionLabelWrap: { marginBottom: spacing.sm },
  sectionLabel: { fontSize: 9, color: 'rgba(255,255,255,0.25)', fontWeight: font.bold, letterSpacing: 1.5 },
  card: {
    backgroundColor: colors.bg2, borderRadius: radius.lg,
    borderWidth: 0.5, borderColor: 'rgba(255,255,255,0.08)',
    overflow: 'hidden', marginBottom: spacing.sm,
  },
  cardAccent: { height: 3 },
  cardInner: { padding: spacing.sm },
  cardLabel: { fontSize: 8, fontWeight: font.bold, letterSpacing: 1.5, marginBottom: 4 },
  cardVal: { fontSize: 12, color: colors.white, lineHeight: 18 },
  halfRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.sm },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginTop: 2 },
  tag: { backgroundColor: 'rgba(0,212,255,0.1)', borderRadius: radius.full, paddingHorizontal: 8, paddingVertical: 3 },
  tagText: { fontSize: 10, color: colors.cyan, fontWeight: font.semi },
  tagGreen: { backgroundColor: '#E8F5DC', borderRadius: radius.full, paddingHorizontal: 8, paddingVertical: 3 },
  tagGreenText: { fontSize: 10, color: '#3D7A1F', fontWeight: font.semi },
  xpSection: { marginVertical: spacing.md },
  xpRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  xpLabel: { fontSize: 9, color: 'rgba(255,255,255,0.3)' },
  xpBonus: { fontSize: 9, color: colors.lime, fontWeight: font.bold },
  xpTrack: { height: 6, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden' },
  xpFill: { height: 6, backgroundColor: colors.lime, borderRadius: 3 },
  ctaWrap: { marginTop: spacing.sm },
  cta: {
    backgroundColor: colors.lime, borderRadius: radius.lg,
    paddingVertical: 15, alignItems: 'center',
  },
  ctaText: { fontSize: 14, fontWeight: font.bold, color: colors.bg },
});
