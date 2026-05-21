import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import BrandMark from '../components/BrandMark';
import PrimaryButton from '../components/PrimaryButton';
import ScreenShell from '../components/ScreenShell';
import { colors, gradients, radii, spacing, typography } from '../theme';

export default function OnboardingScreen({ navigation }) {
  return (
    <ScreenShell scroll={false} contentContainerStyle={styles.container}>
      <BrandMark />

      <LinearGradient colors={gradients.greenCard} style={styles.panel}>
        <View style={styles.iconCircle}>
          <Ionicons name="cart" size={38} color={colors.accent} />
        </View>
        <Text style={styles.title}>QuickBite food delivery for every craving.</Text>
        <Text style={styles.copy}>Create an account, browse API-powered meals, save favorites locally, and place Firebase orders in a clean mobile flow.</Text>
        <View style={styles.featureRow}>
          <View style={styles.featurePill}><Text style={styles.featureText}>Fast</Text></View>
          <View style={styles.featurePill}><Text style={styles.featureText}>Fresh</Text></View>
          <View style={styles.featurePill}><Text style={styles.featureText}>Secure</Text></View>
        </View>
      </LinearGradient>

      <View style={styles.actions}>
        <PrimaryButton
          title="Start shopping"
          icon="arrow-forward-outline"
          onPress={() => navigation.navigate('RegisterScreen')}
        />
        <PrimaryButton
          title="I already have an account"
          icon="log-in-outline"
          variant="ghost"
          onPress={() => navigation.navigate('LoginScreen')}
        />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    gap: spacing.lg,
  },
  panel: {
    borderRadius: radii.card,
    borderWidth: 1,
    borderColor: colors.brandDark,
    padding: spacing.xl,
    gap: spacing.md,
  },
  iconCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: 'rgba(247,217,23,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: colors.cream,
    fontFamily: typography.heading,
    fontSize: 32,
    fontWeight: '800',
  },
  copy: {
    color: '#D9EBD0',
    fontFamily: typography.body,
    fontSize: 16,
    lineHeight: 24,
  },
  featureRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  featurePill: {
    borderRadius: radii.pill,
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  featureText: {
    color: colors.brandDark,
    fontFamily: typography.bodyHeavy,
    fontWeight: '800',
  },
  actions: {
    gap: spacing.sm,
  },
});
