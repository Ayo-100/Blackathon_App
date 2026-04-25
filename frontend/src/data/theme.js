export const colors = {
  // Dark backgrounds
  bg: '#0D0D18', bg2: '#13131F', bg3: '#1C1C2E', bg4: '#252538',
  // Accents
  lime: '#C8F53C', violet: '#7B61FF', pink: '#FF6B9D',
  cyan: '#00D4FF', amber: '#FFB347', green: '#00FF88',
  // Light backgrounds
  light: '#F5F9F0', light2: '#EEF5E8', light3: '#DDE8D5',
  // Text
  white: '#FFFFFF', muted: '#8AA87A', darkText: '#1A2E0D',
  // Semantic
  border: 'rgba(255,255,255,0.1)',
  borderLight: '#DDE8D5',
  soil: '#7A4F2E', soilDark: '#6B4226',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };
export const radius  = { sm: 8, md: 12, lg: 16, xl: 24, full: 999 };
export const font    = { light: '300', regular: '400', medium: '500', semi: '600', bold: '700' };

export const LEVELS = [
  { name: 'seedling',    minXp: 0,    color: '#8AA87A' },
  { name: 'fresh cut',   minXp: 100,  color: '#C8F53C' },
  { name: 'in bloom',    minXp: 300,  color: '#C8F53C' },
  { name: 'well rooted', minXp: 600,  color: '#7B61FF' },
  { name: 'perennial',   minXp: 1000, color: '#FF6B9D' },
  { name: 'rare flower', minXp: 1500, color: '#FFB347' },
  { name: 'evergreen',   minXp: 2500, color: '#00D4FF' },
];

export function getLevel(xp = 0) {
  let level = LEVELS[0];
  for (const l of LEVELS) { if (xp >= l.minXp) level = l; }
  const idx  = LEVELS.indexOf(level);
  const next = LEVELS[idx + 1];
  const progress = next ? (xp - level.minXp) / (next.minXp - level.minXp) : 1;
  return { ...level, idx, next, progress, xp };
}

export const CATEGORY_COLORS = {
  'Networking':     { color: '#6AAD00', bg: '#F6FDE8', dark: '#C8F53C', darkBg: 'rgba(200,245,60,0.1)'  },
  'Arts & Culture': { color: '#CC3D72', bg: '#FFF0F5', dark: '#FF6B9D', darkBg: 'rgba(255,107,157,0.1)' },
  'Music':          { color: '#0099BB', bg: '#E8FAFE', dark: '#00D4FF', darkBg: 'rgba(0,212,255,0.1)'   },
  'Food':           { color: '#B85A00', bg: '#FFF4E8', dark: '#FFB347', darkBg: 'rgba(255,179,71,0.1)'  },
  'Tech':           { color: '#4A2ECC', bg: '#EEF0FF', dark: '#7B61FF', darkBg: 'rgba(123,97,255,0.1)'  },
  'default':        { color: '#8AA87A', bg: '#F5F9F0', dark: '#8AA87A', darkBg: 'rgba(138,168,122,0.1)' },
};

export const PRIORITY_OPTIONS = [
  'people of color',
  'LGBTQ+',
  'disabled folks',
  'compatible vibes',
  'shared interests',
  'shared lifestyle',
  'shared work & ambition',
  'all are welcome',
];

export const ONBOARDING_DATA = {
  pronouns:   ['she/her','he/him','they/them','she/they','he/they','any'],
  sexuality:  ['straight','gay','lesbian','bisexual','pansexual','asexual','queer','prefer not to say'],
  energy:     ['introvert','extrovert','ambivert'],
  recharge:   ['alone time','small groups','big social settings','nature','movement'],
  love:       ['words of affirmation','acts of service','gift giving','quality time','physical touch'],
  zodiac:     ['♈ Aries','♉ Taurus','♊ Gemini','♋ Cancer','♌ Leo','♍ Virgo','♎ Libra','♏ Scorpio','♐ Sagittarius','♑ Capricorn','♒ Aquarius','♓ Pisces'],
  mbti:       ['INTJ','INTP','ENTJ','ENTP','INFJ','INFP','ENFJ','ENFP','ISTJ','ISFJ','ESTJ','ESFJ','ISTP','ISFP','ESTP','ESFP'],
  cityTime:   ['just moved','0–6 months','6–12 months','1–2 years','2+ years'],
  kids:       ['have kids','no kids','open to it'],
  pets:       ['dog person','cat person','both','neither'],
  drink:      ['yes','socially','rarely','never'],
  smoke:      ['yes','socially','420 friendly','never'],
  fitness:    ['very active','somewhat active','working on it','not my thing'],
  industry:   ['tech','healthcare','finance','education','creative','nonprofit','government','legal','other'],
  work:       ['remote','hybrid','in-office','entrepreneur','freelance','student'],
  ambition:   ['building an empire','steady and stable','passion-driven','still figuring it out'],
  role:       ['the planner','the hype person','the listener','the instigator','the vibe checker'],
  music:      ['jazz','afrobeats','hip hop','R&B','gospel','house','pop','rock','indie','classical'],
  arts:       ['painting','photography','film','dance','theatre','poetry','writing','fashion'],
  outdoors:   ['hiking','running','cycling','gym','sports','yoga','parks','beach'],
  food:       ['cooking','foodie/restaurants','bar hopping','dinner parties','live music','staying in'],
  mind:       ['reading','podcasts','gaming','creating content','building things','learning/courses'],
};
