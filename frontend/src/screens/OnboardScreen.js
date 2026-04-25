import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView,
  TextInput, TouchableOpacity, ActivityIndicator, Alert,
} from 'react-native';
import { colors, spacing, radius, font, ONBOARDING_DATA, PRIORITY_OPTIONS } from '../data/theme';
import { ChipSelector, PrimaryBtn, GhostBtn, ModeToggle, LeafIcon } from '../components/UI';
import { createUser } from '../data/api';
import { useApp } from '../data/AppContext';

function calcAge(dob) {
  if (!dob) return null;
  const d = new Date(dob);
  const now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  if (now.getMonth() < d.getMonth() || (now.getMonth() === d.getMonth() && now.getDate() < d.getDate())) age--;
  return age;
}

const TOTAL_STEPS = 7;

function ProgressBar({ step }) {
  return (
    <View style={s.progWrap}>
      <View style={[s.progFill, { width: `${(step / TOTAL_STEPS) * 100}%` }]} />
    </View>
  );
}

function StepHeader({ step, label, title, subtitle, onBack, accentColor }) {
  return (
    <View>
      <View style={s.stepNav}>
        <TouchableOpacity onPress={onBack}>
          <Text style={s.backBtn}>← back</Text>
        </TouchableOpacity>
        <Text style={s.stepCount}>{step} of {TOTAL_STEPS}</Text>
      </View>
      <ProgressBar step={step} />
      <View style={s.stepHead}>
        <Text style={[s.stepLabel, { color: accentColor || colors.lime }]}>{label}</Text>
        <Text style={s.stepTitle}>{title}</Text>
        {subtitle && <Text style={s.stepSub}>{subtitle}</Text>}
      </View>
    </View>
  );
}

export default function OnboardScreen({ navigation }) {
  const { setProfile } = useApp();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  // ── Form state ────────────────────────────────────────────
  const [name, setName]     = useState('');
  const [dob, setDob]       = useState('');
  const [pronouns, setPronouns]     = useState([]);
  const [sexuality, setSexuality]   = useState([]);
  const [energy, setEnergy]         = useState([]);
  const [recharge, setRecharge]     = useState([]);
  const [love, setLove]             = useState([]);
  const [zodiac, setZodiac]         = useState([]);
  const [mbti, setMbti]             = useState([]);
  const [cityTime, setCityTime]     = useState([]);
  const [kids, setKids]             = useState([]);
  const [pets, setPets]             = useState([]);
  const [drink, setDrink]           = useState([]);
  const [smoke, setSmoke]           = useState([]);
  const [fitness, setFitness]       = useState([]);
  const [industry, setIndustry]     = useState([]);
  const [work, setWork]             = useState([]);
  const [ambition, setAmbition]     = useState([]);
  const [role, setRole]             = useState([]);
  const [music, setMusic]           = useState([]);
  const [arts, setArts]             = useState([]);
  const [outdoors, setOutdoors]     = useState([]);
  const [food, setFood]             = useState([]);
  const [mind, setMind]             = useState([]);
  const [mission, setMission]       = useState('');
  const [priorities, setPriorities] = useState([]);
  const [mode, setMode]             = useState('community');

  function toggle(setter, val, multi = true) {
    setter(prev => {
      if (!multi) return prev.includes(val) ? [] : [val];
      return prev.includes(val) ? prev.filter(x => x !== val) : [...prev, val];
    });
  }

  // ── Submit ────────────────────────────────────────────────
  async function handleSubmit() {
    setSubmitting(true);
    const age = calcAge(dob);
    const interests = [...music, ...arts, ...outdoors, ...food, ...mind];

    const profile = {
      name: name || 'Anonymous',
      age,
      date_of_birth: dob,
      city: 'Philadelphia, PA',
      bio: mission || `${name} is new to Philly and looking to connect.`,
      pronouns:        pronouns[0] || null,
      sexuality:       sexuality[0] || null,
      energy:          energy[0]   || null,
      recharge,
      love_language:   love[0]     || null,
      zodiac:          zodiac[0]   || null,
      myers_briggs:    mbti[0]     || null,
      city_duration:   cityTime[0] || null,
      children:        kids[0]     || null,
      pets:            pets[0]     || null,
      drinking:        drink[0]    || null,
      smoking:         smoke[0]    || null,
      fitness:         fitness[0]  || null,
      industry,
      work_style:      work[0]     || null,
      career_ambition: ambition[0] || null,
      group_role:      role[0]     || null,
      interests,
      priorities,
      mode,
      profile_image:   null,
      mission,
    };

    try {
      await createUser(profile);
    } catch (e) {
      console.warn('Could not post to backend, saving locally');
    }

    setProfile(profile);
    setSubmitting(false);
    navigation.replace('Welcome');
  }

  const next = () => setStep(s => Math.min(s + 1, TOTAL_STEPS));
  const back = () => {
    if (step === 1) navigation.goBack();
    else setStep(s => s - 1);
  };

  // ── Steps ─────────────────────────────────────────────────
  return (
    <SafeAreaView style={s.safe}>
      {step === 1 && (
        <View style={s.flex}>
          <StepHeader step={1} label="LET'S START" title={'what should we\ncall you?'} onBack={back} accentColor={colors.lime} />
          <ScrollView style={s.body} contentContainerStyle={s.bodyContent}>
            <Text style={s.fieldLabel}>YOUR NAME</Text>
            <TextInput value={name} onChangeText={setName} placeholder="your name" placeholderTextColor="rgba(255,255,255,0.25)" style={s.textInput} />
            <Text style={s.fieldLabel}>DATE OF BIRTH</Text>
            <TextInput value={dob} onChangeText={setDob} placeholder="YYYY-MM-DD" placeholderTextColor="rgba(255,255,255,0.25)" style={s.textInput} keyboardType="numbers-and-punctuation" />
            {dob && calcAge(dob) != null && calcAge(dob) > 0 ? (
              <Text style={s.agePreview}>age: {calcAge(dob)}</Text>
            ) : null}
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>PRONOUNS</Text>
            <ChipSelector options={ONBOARDING_DATA.pronouns} selected={pronouns} onToggle={(v) => toggle(setPronouns, v, false)} />
          </ScrollView>
          <View style={s.footer}><PrimaryBtn label="continue →" onPress={next} color={colors.lime} /></View>
        </View>
      )}

      {step === 2 && (
        <View style={s.flex}>
          <StepHeader step={2} label="IDENTITY" title={'tell us about\nyourself'} subtitle="helps us match you with the right people" onBack={back} accentColor={colors.violet} />
          <ScrollView style={s.body} contentContainerStyle={s.bodyContent}>
            <Text style={s.fieldLabel}>SEXUALITY</Text>
            <ChipSelector options={ONBOARDING_DATA.sexuality} selected={sexuality} onToggle={(v) => toggle(setSexuality, v, false)} />
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>ENERGY</Text>
            <ChipSelector options={ONBOARDING_DATA.energy} selected={energy} onToggle={(v) => toggle(setEnergy, v, false)} />
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>HOW YOU RECHARGE</Text>
            <ChipSelector options={ONBOARDING_DATA.recharge} selected={recharge} onToggle={(v) => toggle(setRecharge, v)} />
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>LOVE LANGUAGE</Text>
            <ChipSelector options={ONBOARDING_DATA.love} selected={love} onToggle={(v) => toggle(setLove, v, false)} />
          </ScrollView>
          <View style={s.footer}><PrimaryBtn label="continue →" onPress={next} color={colors.violet} /></View>
        </View>
      )}

      {step === 3 && (
        <View style={s.flex}>
          <StepHeader step={3} label="YOUR VIBE" title={"what's your\ncosmic signature?"} onBack={back} accentColor={colors.pink} />
          <ScrollView style={s.body} contentContainerStyle={s.bodyContent}>
            <Text style={s.fieldLabel}>ZODIAC SIGN</Text>
            <ChipSelector options={ONBOARDING_DATA.zodiac} selected={zodiac} onToggle={(v) => toggle(setZodiac, v, false)} />
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>MYERS-BRIGGS</Text>
            <ChipSelector options={ONBOARDING_DATA.mbti} selected={mbti} onToggle={(v) => toggle(setMbti, v, false)} />
          </ScrollView>
          <View style={s.footer}><PrimaryBtn label="continue →" onPress={next} color={colors.pink} /></View>
        </View>
      )}

      {step === 4 && (
        <View style={s.flex}>
          <StepHeader step={4} label="LIFESTYLE" title={"how do you\nlive your life?"} onBack={back} accentColor={colors.amber} />
          <ScrollView style={s.body} contentContainerStyle={s.bodyContent}>
            <Text style={s.fieldLabel}>HOW LONG IN THIS CITY</Text>
            <ChipSelector options={ONBOARDING_DATA.cityTime} selected={cityTime} onToggle={(v) => toggle(setCityTime, v, false)} />
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>CHILDREN</Text>
            <ChipSelector options={ONBOARDING_DATA.kids} selected={kids} onToggle={(v) => toggle(setKids, v, false)} />
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>PETS</Text>
            <ChipSelector options={ONBOARDING_DATA.pets} selected={pets} onToggle={(v) => toggle(setPets, v, false)} />
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>DRINKING</Text>
            <ChipSelector options={ONBOARDING_DATA.drink} selected={drink} onToggle={(v) => toggle(setDrink, v, false)} />
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>SMOKING / WEED</Text>
            <ChipSelector options={ONBOARDING_DATA.smoke} selected={smoke} onToggle={(v) => toggle(setSmoke, v, false)} />
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>FITNESS LEVEL</Text>
            <ChipSelector options={ONBOARDING_DATA.fitness} selected={fitness} onToggle={(v) => toggle(setFitness, v, false)} />
          </ScrollView>
          <View style={s.footer}><PrimaryBtn label="continue →" onPress={next} color={colors.amber} /></View>
        </View>
      )}

      {step === 5 && (
        <View style={s.flex}>
          <StepHeader step={5} label="WORK & AMBITION" title={"what are you\nbuilding?"} onBack={back} accentColor={colors.cyan} />
          <ScrollView style={s.body} contentContainerStyle={s.bodyContent}>
            <Text style={s.fieldLabel}>INDUSTRY</Text>
            <ChipSelector options={ONBOARDING_DATA.industry} selected={industry} onToggle={(v) => toggle(setIndustry, v)} />
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>WORK STYLE</Text>
            <ChipSelector options={ONBOARDING_DATA.work} selected={work} onToggle={(v) => toggle(setWork, v, false)} />
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>CAREER AMBITION</Text>
            <ChipSelector options={ONBOARDING_DATA.ambition} selected={ambition} onToggle={(v) => toggle(setAmbition, v, false)} />
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>YOUR GROUP ROLE</Text>
            <ChipSelector options={ONBOARDING_DATA.role} selected={role} onToggle={(v) => toggle(setRole, v, false)} />
          </ScrollView>
          <View style={s.footer}><PrimaryBtn label="continue →" onPress={next} color={colors.cyan} /></View>
        </View>
      )}

      {step === 6 && (
        <View style={s.flex}>
          <StepHeader step={6} label="INTERESTS" title={"what lights\nyou up?"} subtitle="pick up to 10" onBack={back} accentColor={colors.lime} />
          <ScrollView style={s.body} contentContainerStyle={s.bodyContent}>
            <Text style={s.fieldLabel}>🎵 MUSIC</Text>
            <ChipSelector options={ONBOARDING_DATA.music} selected={music} onToggle={(v) => toggle(setMusic, v)} />
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>🎨 ARTS & CULTURE</Text>
            <ChipSelector options={ONBOARDING_DATA.arts} selected={arts} onToggle={(v) => toggle(setArts, v)} />
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>🌿 OUTDOORS & FITNESS</Text>
            <ChipSelector options={ONBOARDING_DATA.outdoors} selected={outdoors} onToggle={(v) => toggle(setOutdoors, v)} />
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>🍽 FOOD & NIGHTLIFE</Text>
            <ChipSelector options={ONBOARDING_DATA.food} selected={food} onToggle={(v) => toggle(setFood, v)} />
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>🧠 MIND & CREATIVITY</Text>
            <ChipSelector options={ONBOARDING_DATA.mind} selected={mind} onToggle={(v) => toggle(setMind, v)} />
          </ScrollView>
          <View style={s.footer}><PrimaryBtn label="continue →" onPress={next} color={colors.lime} /></View>
        </View>
      )}

      {step === 7 && (
        <View style={s.flex}>
          <StepHeader step={7} label="ALMOST THERE" title={"one last thing —\nyour mission."} subtitle="what are you looking for in this city?" onBack={back} accentColor={colors.lime} />
          <ScrollView style={s.body} contentContainerStyle={s.bodyContent}>
            <TextInput
              value={mission}
              onChangeText={setMission}
              placeholder="I want to build real connections, find my crew, and actually show up in person..."
              placeholderTextColor="rgba(255,255,255,0.25)"
              style={[s.textInput, s.textArea]}
              multiline
              numberOfLines={4}
            />
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>I WANT TO PRIORITIZE MEETING</Text>
            <ChipSelector options={PRIORITY_OPTIONS} selected={priorities} onToggle={(v) => toggle(setPriorities, v)} />
            <Text style={[s.fieldLabel, { marginTop: spacing.lg }]}>I'M HERE FOR</Text>
            <ModeToggle mode={mode} onChange={setMode} />
          </ScrollView>
          <View style={s.footer}>
            {submitting ? (
              <View style={[s.loadBtn]}><ActivityIndicator color={colors.bg} /></View>
            ) : (
              <PrimaryBtn label="plant my roots →" onPress={handleSubmit} color={colors.lime} />
            )}
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  stepNav: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: spacing.sm },
  backBtn: { fontSize: 13, color: 'rgba(255,255,255,0.4)' },
  stepCount: { fontSize: 11, color: 'rgba(255,255,255,0.3)' },
  progWrap: { height: 3, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 2, marginHorizontal: spacing.lg },
  progFill: { height: 3, backgroundColor: colors.lime, borderRadius: 2 },
  stepHead: { padding: spacing.lg, paddingTop: spacing.xl },
  stepLabel: { fontSize: 11, fontWeight: font.bold, letterSpacing: 1, marginBottom: 8 },
  stepTitle: { fontSize: 26, fontWeight: font.bold, color: colors.white, lineHeight: 34, marginBottom: 6 },
  stepSub: { fontSize: 13, color: 'rgba(255,255,255,0.4)' },
  body: { flex: 1 },
  bodyContent: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl },
  fieldLabel: { fontSize: 11, color: 'rgba(255,255,255,0.4)', fontWeight: font.bold, letterSpacing: 0.8, marginBottom: spacing.sm },
  textInput: { backgroundColor: colors.bg2, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', borderRadius: radius.lg, padding: spacing.md, fontSize: 15, color: colors.white, marginBottom: spacing.md },
  textArea: { height: 90, textAlignVertical: 'top' },
  agePreview: { fontSize: 12, color: colors.lime, marginTop: -spacing.sm, marginBottom: spacing.sm },
  footer: { padding: spacing.lg, paddingBottom: spacing.xl },
  loadBtn: { backgroundColor: colors.lime, borderRadius: radius.lg, paddingVertical: 15, alignItems: 'center' },
});
