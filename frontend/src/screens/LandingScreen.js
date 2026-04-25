import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import Svg, { Path, Line } from 'react-native-svg';
import { colors, spacing, radius, font } from '../data/theme';
import { ModeToggle, PrimaryBtn } from '../components/UI';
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

function SmallLeaf() {
  return (
    <Svg width="11" height="13" viewBox="0 0 50 56" fill="none">
      <Path d="M24 6 C30 6 42 16 42 30 C42 40 34 50 24 50 L24 6Z" fill="#B8A8FF" />
      <Path d="M24 6 C18 6 6 16 6 30 C6 40 14 50 24 50 L24 6Z" fill="#B8A8FF" opacity="0.4" />
      <Line x1="24" y1="8" x2="24" y2="50" stroke="#0D0D18" strokeWidth="2.5" />
      <Line x1="24" y1="18" x2="38" y2="24" stroke="#0D0D18" strokeWidth="1.5" opacity="0.7" />
    </Svg>
  );
}

export default function LandingScreen({ navigation }) {
  const { profile } = useApp();
  const [mode, setMode] = useState('community');

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={s.hero}>
          <View style={s.ring1}>
            <View style={s.ring2}>
              <View style={s.core}>
                <LeafLogo size={26} />
              </View>
            </View>
          </View>
          <Text style={s.wordmark}>roots.</Text>
          <Text style={s.headline}>
            plant your roots.{'\n'}
            <Text style={{ color: colors.lime }}>grow your community.</Text>
          </Text>
          <Text style={s.tagline}>meet your people in person.</Text>
        </View>

        {/* Mode */}
        <View style={s.section}>
          <View style={s.modeLabelRow}>
            <View style={s.modeDot} />
            <Text style={s.modeLabel}>MODE</Text>
          </View>
          <ModeToggle mode={mode} onChange={setMode} />
        </View>

        {/* Buttons */}
        <View style={s.btns}>
          <PrimaryBtn
            label="find events near me"
            onPress={() => navigation.navigate('Events')}
            color={colors.lime}
          />
          <View style={{ height: spacing.sm }} />
          {/* Violet profile button */}
          <TouchableOpacity
            style={s.profileBtn}
            onPress={() => navigation.navigate(profile ? 'Profile' : 'Onboard')}
            activeOpacity={0.85}
          >
            <SmallLeaf />
            <Text style={s.profileBtnText}>
              {profile ? 'my profile' : 'build my profile'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { flexGrow: 1 },
  hero: {
    backgroundColor: colors.bg2, paddingTop: 52, paddingBottom: spacing.xxl,
    alignItems: 'center', borderBottomWidth: 0.5, borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  ring1: {
    width: 96, height: 96, borderRadius: 48,
    borderWidth: 1, borderColor: 'rgba(200,245,60,0.2)',
    alignItems: 'center', justifyContent: 'center', marginBottom: spacing.lg,
  },
  ring2: {
    width: 66, height: 66, borderRadius: 33,
    borderWidth: 1, borderColor: 'rgba(123,97,255,0.35)',
    alignItems: 'center', justifyContent: 'center',
  },
  core: {
    width: 42, height: 42, borderRadius: 21, backgroundColor: colors.lime,
    alignItems: 'center', justifyContent: 'center',
  },
  wordmark: { fontSize: 34, fontWeight: font.bold, color: colors.white, letterSpacing: -0.5, marginBottom: 6 },
  headline: { fontSize: 17, fontWeight: font.light, color: colors.white, textAlign: 'center', lineHeight: 26, marginBottom: 6 },
  tagline: { fontSize: 12, color: 'rgba(255,255,255,0.3)', fontStyle: 'italic' },
  section: { padding: spacing.lg },
  modeLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: spacing.sm },
  modeDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: colors.lime },
  modeLabel: { fontSize: 9, color: 'rgba(255,255,255,0.3)', fontWeight: font.bold, letterSpacing: 1.2 },
  btns: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xxl },
  profileBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, borderWidth: 1.5, borderColor: colors.violet,
    borderRadius: radius.lg, paddingVertical: 14,
    backgroundColor: 'transparent',
  },
  profileBtnText: { fontSize: 13, fontWeight: font.semi, color: '#B8A8FF' },
});
