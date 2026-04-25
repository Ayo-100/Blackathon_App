import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { colors, spacing, radius, font } from '../data/theme';
import { Avatar, PrimaryBtn, GhostBtn, LightCard } from '../components/UI';
import { useApp } from '../data/AppContext';

export default function PostEventScreen({ route, navigation }) {
  const { event, metPeople = [] } = route.params || {};
  const { gainXP } = useApp();
  const [ratings, setRatings] = useState({});
  const [added] = useState(metPeople);

  function rate(userId, stars) {
    setRatings(prev => ({ ...prev, [userId]: stars }));
  }

  function finish() {
    gainXP(150);
    navigation.navigate('Garden');
  }

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={s.hero}>
          <Text style={s.heroIcon}>🌱</Text>
          <Text style={s.heroTitle}>you're back.{'\n'}how'd it go?</Text>
          <Text style={s.heroSub}>{event?.title || 'the event'}</Text>
          <View style={s.xpBadge}>
            <Text style={s.xpBadgeText}>+150 xp · {added.length > 0 ? `${added.length} seed${added.length > 1 ? 's' : ''} planted` : '2 seeds planted'}</Text>
          </View>
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>WHO DID YOU CONNECT WITH?</Text>
          {added.length > 0 ? added.map((m, i) => {
            const avColors = [colors.violet, colors.pink, colors.cyan, colors.amber];
            const col = avColors[m.user.id % avColors.length];
            const r = ratings[m.user.id] || 0;
            return (
              <LightCard key={m.user.id} style={s.metCard}>
                <Avatar initials={m.user.name.slice(0,2).toUpperCase()} color={col} size={32} />
                <View style={s.metInfo}><Text style={s.metName}>{m.user.name}</Text><Text style={s.metSub}>rate the vibe</Text></View>
                <View style={s.stars}>
                  {[1,2,3,4,5].map(star => (
                    <TouchableOpacity key={star} onPress={() => rate(m.user.id, star)}>
                      <Text style={[s.star, star <= r && { color: colors.amber }]}>✦</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </LightCard>
            );
          }) : (
            // Default mock if no metPeople passed
            [{ user:{ id:2, name:'Jordan' }, score:92 }, { user:{ id:3, name:'Zara' }, score:88 }].map((m, i) => {
              const avColors = [colors.violet, colors.pink];
              const col = avColors[i];
              const r = ratings[m.user.id] || 0;
              return (
                <LightCard key={m.user.id} style={s.metCard}>
                  <Avatar initials={m.user.name.slice(0,2).toUpperCase()} color={col} size={32} />
                  <View style={s.metInfo}><Text style={s.metName}>{m.user.name}</Text><Text style={s.metSub}>rate the vibe</Text></View>
                  <View style={s.stars}>
                    {[1,2,3,4,5].map(star => (
                      <TouchableOpacity key={star} onPress={() => rate(m.user.id, star)}>
                        <Text style={[s.star, star <= r && { color: colors.amber }]}>✦</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </LightCard>
              );
            })
          )}
          <TouchableOpacity style={s.addCard}>
            <Text style={s.addText}>+ add someone you met</Text>
          </TouchableOpacity>
        </View>

        <View style={s.section}>
          <Text style={s.sectionTitle}>MISSED CONNECTIONS</Text>
          <LightCard style={[s.metCard, { borderColor: 'rgba(255,107,157,0.3)', backgroundColor: 'rgba(255,107,157,0.03)' }]}>
            <Avatar initials="TK" color={colors.cyan} size={32} />
            <View style={s.metInfo}><Text style={s.metName}>Theo</Text><Text style={s.metSub}>you didn't get to meet</Text></View>
            <TouchableOpacity style={s.suggestBtn}>
              <Text style={s.suggestBtnText}>suggest meetup</Text>
            </TouchableOpacity>
          </LightCard>
        </View>

        <View style={s.btnSection}>
          <PrimaryBtn label="add to my garden 🌱" onPress={finish} color={colors.lime} />
          <View style={{ height: spacing.sm }} />
          <GhostBtn label="skip for now" onPress={() => navigation.navigate('Events')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.light },
  hero: { backgroundColor: colors.light2, padding: spacing.xl, alignItems: 'center', borderBottomWidth: 1.5, borderBottomColor: colors.light3 },
  heroIcon: { fontSize: 36, marginBottom: spacing.sm },
  heroTitle: { fontSize: 22, fontWeight: font.bold, color: colors.darkText, textAlign: 'center', lineHeight: 30 },
  heroSub: { fontSize: 12, color: colors.muted, marginTop: 4 },
  xpBadge: { marginTop: spacing.md, backgroundColor: '#E8F5DC', borderRadius: radius.full, paddingHorizontal: spacing.md, paddingVertical: 5, borderWidth: 1.5, borderColor: '#A8D06E' },
  xpBadgeText: { fontSize: 11, color: '#3D7A1F', fontWeight: font.bold },
  section: { padding: spacing.lg, gap: spacing.sm },
  sectionTitle: { fontSize: 9, color: colors.muted, fontWeight: font.bold, letterSpacing: 1.5 },
  metCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: 0 },
  metInfo: { flex: 1 },
  metName: { fontSize: 13, fontWeight: font.bold, color: colors.darkText },
  metSub: { fontSize: 10, color: colors.muted, marginTop: 1 },
  stars: { flexDirection: 'row', gap: 3 },
  star: { fontSize: 14, color: colors.light3 },
  addCard: { borderRadius: radius.lg, borderWidth: 1.5, borderStyle: 'dashed', borderColor: 'rgba(200,245,60,0.5)', paddingVertical: spacing.md, alignItems: 'center', backgroundColor: 'rgba(200,245,60,0.04)' },
  addText: { fontSize: 13, color: '#3D7A1F', fontWeight: font.semi },
  suggestBtn: { backgroundColor: 'rgba(255,107,157,0.12)', borderRadius: radius.sm, paddingHorizontal: 10, paddingVertical: 5, borderWidth: 1, borderColor: 'rgba(255,107,157,0.3)' },
  suggestBtnText: { fontSize: 10, color: colors.pink, fontWeight: font.bold },
  btnSection: { padding: spacing.lg, paddingBottom: spacing.xxl },
});
