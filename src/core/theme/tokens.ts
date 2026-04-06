import { CategoryId } from '@/src/types/domain';

export const palette = {
  background: '#F6F1E8',
  backgroundAlt: '#E8DFCF',
  surface: '#FFFCF7',
  surfaceSoft: '#F8F1E6',
  surfaceTint: '#F1E6D6',
  text: '#1B2430',
  textSoft: '#5F6B7A',
  textMuted: '#8D97A6',
  primary: '#B58A52',
  primaryDark: '#7D5A2B',
  secondary: '#1F4D5C',
  accent: '#D9B26F',
  sky: '#9FBFD2',
  mint: '#B8D3C5',
  peach: '#E6C8AE',
  lavender: '#D7CCE3',
  blush: '#E7C5CB',
  border: '#DCCFBC',
  borderSoft: '#ECE1D1',
  success: '#2E8B57',
  warning: '#C98936',
  danger: '#C46A5A',
  info: '#547FA8',
  disabled: '#C7C0B5',
  overlay: 'rgba(27,36,48,0.08)',
  overlayStrong: 'rgba(27,36,48,0.16)',
  ink: '#10232D',
  glow: 'rgba(217,178,111,0.24)',
};

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
  giant: 52,
};

export const radii = {
  xs: 10,
  sm: 14,
  md: 18,
  lg: 22,
  xl: 28,
  bubble: 24,
  pill: 999,
};

export const typography = {
  hero: 28,
  pageTitle: 26,
  sectionTitle: 20,
  cardTitle: 17,
  body: 15,
  bodySmall: 14,
  caption: 12,
  word: 30,
};

export const textStyles = {
  hero: { fontSize: typography.hero, fontWeight: '900' as const, lineHeight: 34 },
  pageTitle: { fontSize: typography.pageTitle, fontWeight: '900' as const, lineHeight: 31 },
  sectionTitle: { fontSize: typography.sectionTitle, fontWeight: '800' as const, lineHeight: 25 },
  cardTitle: { fontSize: typography.cardTitle, fontWeight: '800' as const, lineHeight: 22 },
  body: { fontSize: typography.body, fontWeight: '600' as const, lineHeight: 22 },
  bodySmall: { fontSize: typography.bodySmall, fontWeight: '600' as const, lineHeight: 19 },
  caption: { fontSize: typography.caption, fontWeight: '700' as const, letterSpacing: 0.2 },
  word: { fontSize: typography.word, fontWeight: '900' as const, lineHeight: 36, letterSpacing: 0.3 },
};

export const shadows = {
  soft: {
    shadowColor: '#1B2430',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 2,
  },
  card: {
    shadowColor: '#1B2430',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.12,
    shadowRadius: 26,
    elevation: 4,
  },
  floating: {
    shadowColor: '#1B2430',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.16,
    shadowRadius: 28,
    elevation: 6,
  },
};

export const rewardColors = {
  star: '#F5C451',
  coin: '#3FB6AE',
  badge: '#F47C5C',
};

export const categoryThemes: Record<
  CategoryId,
  {
    primary: string;
    secondary: string;
    accent: string;
    text: string;
  }
> = {
  alphabet: { primary: '#9ABDD5', secondary: '#EDF4F8', accent: '#345E78', text: '#1B3344' },
  numbers: { primary: '#D0AE6B', secondary: '#FBF4E4', accent: '#8A6830', text: '#4C3918' },
  colors: { primary: '#D18C76', secondary: '#FBECE4', accent: '#954E3D', text: '#582C23' },
  animals: { primary: '#8BB89B', secondary: '#EDF6F0', accent: '#436B51', text: '#243C2D' },
  fruits: { primary: '#C68A9A', secondary: '#F9EAEF', accent: '#834A5B', text: '#4F2734' },
  family: { primary: '#B7A4C8', secondary: '#F2EEF7', accent: '#675176', text: '#3C3047' },
  school: { primary: '#96B9C8', secondary: '#EDF3F6', accent: '#426576', text: '#243A45' },
  body: { primary: '#CBA17B', secondary: '#FAF0E8', accent: '#8B5F38', text: '#4D301B' },
};

export function getCategoryTheme(categoryId: CategoryId) {
  return categoryThemes[categoryId];
}

export const navTheme = {
  dark: false,
  colors: {
    primary: palette.primary,
    background: palette.background,
    card: palette.surface,
    text: palette.text,
    border: palette.border,
    notification: palette.accent,
  },
  fonts: {
    regular: { fontFamily: 'System', fontWeight: '500' as const },
    medium: { fontFamily: 'System', fontWeight: '700' as const },
    bold: { fontFamily: 'System', fontWeight: '800' as const },
    heavy: { fontFamily: 'System', fontWeight: '900' as const },
  },
};
