import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients, radii, spacing, typography } from '../theme';

export default function PrimaryButton({
  title,
  onPress,
  icon,
  loading = false,
  disabled = false,
  variant = 'primary',
  style,
}) {
  const isGhost = variant === 'ghost';
  const isMuted = variant === 'muted';
  const contentColor = isGhost ? colors.ink : colors.brandDark;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.pressable,
        isGhost && styles.ghostButton,
        isMuted && styles.mutedButton,
        (disabled || loading) && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      {isGhost || isMuted ? (
        <ButtonContent title={title} icon={icon} loading={loading} color={isMuted ? colors.cream : contentColor} />
      ) : (
        <LinearGradient colors={gradients.yellow} style={styles.gradient}>
          <ButtonContent title={title} icon={icon} loading={loading} color={contentColor} />
        </LinearGradient>
      )}
    </Pressable>
  );
}

function ButtonContent({ title, icon, loading, color }) {
  return (
    <View style={styles.content}>
      {loading ? (
        <ActivityIndicator color={color} />
      ) : (
        <>
          {icon ? <Ionicons name={icon} size={19} color={color} /> : null}
          <Text style={[styles.title, { color }]} numberOfLines={1} adjustsFontSizeToFit>
            {title}
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  pressable: {
    minHeight: 54,
    borderRadius: radii.button,
    overflow: 'hidden',
  },
  gradient: {
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  ghostButton: {
    minHeight: 54,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
  },
  mutedButton: {
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.brand,
  },
  content: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  title: {
    fontFamily: typography.bodyHeavy,
    fontSize: 16,
    fontWeight: '800',
  },
  disabled: {
    opacity: 0.5,
  },
  pressed: {
    transform: [{ scale: 0.98 }],
  },
});
