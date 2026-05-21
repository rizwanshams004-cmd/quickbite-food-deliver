import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, spacing, typography } from '../theme';

export default function RestaurantCard({ restaurant }) {
  return (
    <View style={styles.card}>
      <View style={styles.iconWrap}>
        <Ionicons name="restaurant" size={20} color={colors.accent} />
      </View>
      <Text style={styles.name} numberOfLines={1}>{restaurant.name}</Text>
      <Text style={styles.address} numberOfLines={2}>{restaurant.address}</Text>
      <View style={styles.metaRow}>
        <Ionicons name="star" size={13} color={colors.amber} />
        <Text style={styles.meta}>{restaurant.rating}</Text>
        <Text style={styles.dot}>-</Text>
        <Text style={styles.meta}>{restaurant.openingHours}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 214,
    borderRadius: radii.card,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.md,
    gap: spacing.xs,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  name: {
    color: colors.brandDark,
    fontFamily: typography.headingSoft,
    fontSize: 16,
    fontWeight: '800',
  },
  address: {
    color: colors.muted,
    fontFamily: typography.body,
    fontSize: 13,
    lineHeight: 18,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  meta: {
    color: colors.ink,
    fontFamily: typography.bodyStrong,
    fontSize: 12,
    fontWeight: '700',
  },
  dot: {
    color: colors.border,
    fontFamily: typography.bodyHeavy,
  },
});
