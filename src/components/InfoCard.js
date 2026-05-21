import { StyleSheet, Text, View } from 'react-native';
import { colors, radii, shadow, spacing, typography } from '../theme';

export default function InfoCard({ title, value, caption, accent = colors.brand, children, style }) {
  return (
    <View style={[styles.card, style]}>
      <View style={[styles.accent, { backgroundColor: accent }]} />
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {value ? <Text style={styles.value}>{value}</Text> : null}
      {caption ? <Text style={styles.caption}>{caption}</Text> : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.card,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.md,
    overflow: 'hidden',
    ...shadow,
  },
  accent: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  title: {
    color: colors.muted,
    fontFamily: typography.bodyHeavy,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0,
    marginBottom: spacing.xs,
  },
  value: {
    color: colors.brandDark,
    fontFamily: typography.headingSoft,
    fontSize: 22,
    fontWeight: '800',
  },
  caption: {
    color: colors.muted,
    fontFamily: typography.body,
    fontSize: 13,
    lineHeight: 19,
    marginTop: spacing.xs,
  },
});
