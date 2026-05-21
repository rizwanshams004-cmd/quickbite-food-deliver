import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ScreenShell from '../components/ScreenShell';
import { colors, spacing } from '../theme';

export default function SplashScreen() {
  return (
    <ScreenShell scroll={false} contentContainerStyle={styles.container}>
      <View style={styles.logo}>
        <Ionicons name="leaf" size={42} color={colors.accent} />
      </View>
      <Text style={styles.title}>QuickBite</Text>
      <Text style={styles.subtitle}>Fresh food, fast checkout.</Text>
      <ActivityIndicator color={colors.brand} style={styles.loader} />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  logo: {
    width: 92,
    height: 92,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brand,
  },
  title: {
    color: colors.brand,
    fontSize: 40,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    textAlign: 'center',
  },
  loader: {
    marginTop: spacing.lg,
  },
});
