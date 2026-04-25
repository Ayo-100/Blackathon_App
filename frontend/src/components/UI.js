import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, TextInput } from 'react-native';
import Svg, { Path, Line } from 'react-native-svg';
import { colors, spacing, radius, font } from '../data/theme';

// ── Leaf Icon ─────────────────────────────────────────────────
export function LeafIcon({ size = 32, light = false }) {
  const c1 = light ? '#3D7A1F' : colors.lime;
  const c2 = light ? 'rgba(61,122,31,0.35)' : 'rgba(200,245,60,0.35)';
  const stroke = light ? colors.light : colors.bg;
  return (
    <Svg width={size * 0.9} height={size} viewBox="0 0 50 56" fill="none">
      <Path d="M24 6 C30 6 42 16 42 30 C42 40 34 50 24 50 L24 6Z" fill={c1} />
      <Path d="M24 6 C18 6 6 16 6 30 C6 40 14 50 24 50 L24 6Z" fill={c2} />
      <Line x1="24" y1="8" x2="24" y2="50" stroke={stroke} strokeWidth="2.5" />
      <Line x1="24" y1="18" x2="38" y2="24" stroke={stroke} strokeWidth="1.5" opacity="0.7" />
      <Line x1="24" y1="28" x2="39" y2="32" stroke={stroke} strokeWidth="1.5" opacity="0.7" />
    </Svg>
  );
}

// ── Primary Button ────────────────────────────────────────────
export function PrimaryBtn({ label, onPress, color, style }) {
  const bg = color || colors.lime;
  const textColor = bg === colors.lime ? colors.bg : colors.white;
  return (
    <TouchableOpacity style={[s.primaryBtn, { backgroundColor: bg }, style]} onPress={onPress} activeOpacity={0.85}>
      <Text style={[s.primaryBtnText, { color: textColor }]}>{label}</Text>
    </TouchableOpacity>
  );
}

// ── Ghost Button ──────────────────────────────────────────────
export function GhostBtn({ label, onPress, style }) {
  return (
    <TouchableOpacity style={[s.ghostBtn, style]} onPress={onPress} activeOpacity={0.85}>
      <Text style={s.ghostBtnText}>{label}</Text>
    </TouchableOpacity>
  );
}

// ── Wave Button ───────────────────────────────────────────────
export function WaveBtn({ onPress, sent, style }) {
  return (
    <TouchableOpacity
      style={[s.waveBtn, sent && s.waveBtnSent, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[s.waveBtnText, sent && { color: '#3D7A1F' }]}>
        {sent ? 'waved! 👋' : 'wave 👋'}
      </Text>
    </TouchableOpacity>
  );
}

// ── Card ──────────────────────────────────────────────────────
export function DarkCard({ children, style }) {
  return <View style={[s.darkCard, style]}>{children}</View>;
}
export function LightCard({ children, style }) {
  return <View style={[s.lightCard, style]}>{children}</View>;
}

// ── Avatar ────────────────────────────────────────────────────
export function Avatar({ initials, color, size = 36 }) {
  return (
    <View style={[s.avatar, { width: size, height: size, borderRadius: size / 2, backgroundColor: color }]}>
      <Text style={[s.avatarText, { fontSize: size * 0.3 }]}>{initials}</Text>
    </View>
  );
}

// ── Section Label ─────────────────────────────────────────────
export function SectionLabel({ text, color, style }) {
  return (
    <Text style={[s.sectionLabel, color ? { color } : {}, style]}>
      {text.toUpperCase()}
    </Text>
  );
}

// ── Tag Pill ──────────────────────────────────────────────────
export function TagPill({ text, color, bg, style }) {
  return (
    <View style={[s.tagPill, { backgroundColor: bg || `${color}18`, borderColor: `${color}40` }, style]}>
      <Text style={[s.tagPillText, { color }]}>{text}</Text>
    </View>
  );
}

// ── Mode Toggle ───────────────────────────────────────────────
export function ModeToggle({ mode, onChange }) {
  const opts = [
    { key: 'community', label: '✦ community', color: colors.lime },
    { key: 'business',  label: '◈ business',  color: colors.violet },
    { key: 'romance',   label: '◎ romance',   color: colors.pink },
  ];
  return (
    <View style={s.modeRow}>
      {opts.map(o => (
        <TouchableOpacity
          key={o.key}
          style={[s.modePill, mode === o.key && { borderColor: o.color, backgroundColor: `${o.color}12` }]}
          onPress={() => onChange(o.key)}
          activeOpacity={0.8}
        >
          <Text style={[s.modePillText, mode === o.key && { color: o.color }]}>{o.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

// ── XP Bar ────────────────────────────────────────────────────
export function XPBar({ xp, nextXp, progress, color }) {
  return (
    <View>
      <View style={s.xpRow}>
        <Text style={s.xpLabel}>{xp} xp{nextXp ? ` · next: ${nextXp} xp` : ''}</Text>
        <Text style={[s.xpVal, { color: color || colors.lime }]}>
          {nextXp ? `+${nextXp - xp} to go` : 'max level!'}
        </Text>
      </View>
      <View style={s.xpTrack}>
        <View style={[s.xpFill, { width: `${Math.round(progress * 100)}%`, backgroundColor: color || colors.lime }]} />
      </View>
    </View>
  );
}

// ── Loading ───────────────────────────────────────────────────
export function LoadingView() {
  return (
    <View style={s.loading}>
      <ActivityIndicator color={colors.lime} />
    </View>
  );
}

// ── Chip Selector ─────────────────────────────────────────────
export function ChipSelector({ options, selected, onToggle, multi = true, dark = true }) {
  return (
    <View style={s.chipWrap}>
      {options.map(opt => {
        const on = selected.includes(opt);
        return (
          <TouchableOpacity
            key={opt}
            style={[
              s.chip,
              dark ? s.chipDark : s.chipLight,
              on && (dark ? s.chipDarkOn : s.chipLightOn),
            ]}
            onPress={() => onToggle(opt, multi)}
            activeOpacity={0.8}
          >
            <Text style={[s.chipText, dark ? s.chipTextDark : s.chipTextLight, on && (dark ? s.chipTextDarkOn : s.chipTextLightOn)]}>
              {opt}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  primaryBtn: { borderRadius: radius.lg, paddingVertical: 15, alignItems: 'center' },
  primaryBtnText: { fontSize: 14, fontWeight: font.semi },
  ghostBtn: { borderRadius: radius.lg, paddingVertical: 15, alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.06)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)' },
  ghostBtnText: { fontSize: 14, fontWeight: font.medium, color: colors.white },
  waveBtn: { borderWidth: 1.5, borderColor: 'rgba(123,97,255,0.4)', borderRadius: radius.sm, paddingHorizontal: 12, paddingVertical: 5 },
  waveBtnSent: { borderColor: '#A8D06E', backgroundColor: '#E8F5DC' },
  waveBtnText: { fontSize: 11, fontWeight: font.bold, color: colors.violet },
  darkCard: { backgroundColor: colors.bg2, borderRadius: radius.lg, borderWidth: 0.5, borderColor: 'rgba(255,255,255,0.08)', padding: spacing.md },
  lightCard: { backgroundColor: colors.white, borderRadius: radius.lg, borderWidth: 1.5, borderColor: colors.light3, padding: spacing.md, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 2 } },
  avatar: { alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.bg, fontWeight: font.bold },
  sectionLabel: { fontSize: 9, color: colors.muted, letterSpacing: 1.2, fontWeight: font.bold, marginBottom: spacing.xs },
  tagPill: { borderRadius: radius.full, paddingHorizontal: 10, paddingVertical: 3, borderWidth: 0.5, marginRight: 4, marginBottom: 4 },
  tagPillText: { fontSize: 10, fontWeight: font.semi },
  modeRow: { flexDirection: 'row', gap: spacing.sm },
  modePill: { flex: 1, paddingVertical: 10, borderRadius: radius.md, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', alignItems: 'center' },
  modePillText: { fontSize: 10, fontWeight: font.bold, color: 'rgba(255,255,255,0.3)' },
  xpRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  xpLabel: { fontSize: 9, color: colors.muted },
  xpVal: { fontSize: 9, fontWeight: font.bold },
  xpTrack: { height: 8, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 4, overflow: 'hidden' },
  xpFill: { height: 8, borderRadius: 4 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderRadius: radius.full, paddingHorizontal: 14, paddingVertical: 8, borderWidth: 1.5 },
  chipDark: { backgroundColor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.15)' },
  chipLight: { backgroundColor: colors.white, borderColor: colors.light3 },
  chipDarkOn: { backgroundColor: 'rgba(123,97,255,0.12)', borderColor: colors.violet },
  chipLightOn: { backgroundColor: '#E8F5DC', borderColor: '#3D7A1F' },
  chipText: { fontSize: 11, fontWeight: font.semi },
  chipTextDark: { color: 'rgba(255,255,255,0.5)' },
  chipTextLight: { color: colors.muted },
  chipTextDarkOn: { color: colors.violet },
  chipTextLightOn: { color: '#3D7A1F' },
});
