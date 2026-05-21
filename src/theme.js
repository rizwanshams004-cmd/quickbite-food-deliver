import { Platform } from 'react-native';

export const colors = {
  ink: '#102014',
  muted: '#627063',
  background: '#F8F7EC',
  backgroundSoft: '#FFFBEA',
  surface: '#FFFFFF',
  surfaceElevated: '#F2F0DF',
  border: '#E2DFC9',
  brand: '#00551C',
  brandDark: '#003E14',
  accent: '#F7D917',
  accentSoft: '#FFF3A6',
  leaf: '#2BA84A',
  coral: '#EC6A45',
  amber: '#F2B84B',
  blue: '#4F7CAC',
  cream: '#F8F7EC',
  danger: '#F87171',
};

export const gradients = {
  app: ['#F8F7EC', '#FFFBEA', '#F4F1DC'],
  hero: ['#00551C', '#008A31'],
  yellow: ['#F7D917', '#FFE967'],
  card: ['#FFFFFF', '#FFFBEA'],
  greenCard: ['#00551C', '#003E14'],
};

export const spacing = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 44,
};

export const radii = {
  card: 18,
  button: 14,
  pill: 999,
};

export const layout = {
  maxContentWidth: 480,
};

export const typography = {
  brand: 'Fredoka_700Bold',
  heading: 'Fredoka_700Bold',
  headingSoft: 'Fredoka_600SemiBold',
  body: 'Nunito_400Regular',
  bodyStrong: 'Nunito_700Bold',
  bodyHeavy: 'Nunito_800ExtraBold',
};

export const shadow = Platform.select({
  web: {
    boxShadow: '0 10px 18px rgba(0,0,0,0.22)',
  },
  default: {
    shadowColor: '#000',
    shadowOpacity: 0.22,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
});
