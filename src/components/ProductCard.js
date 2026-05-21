import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, shadow, spacing, typography } from '../theme';
import { formatCurrency } from '../utils/formatters';

export default function ProductCard({ product, onPress, onAdd, favorite = false, onToggleFavorite }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.tag}>
        <Text style={styles.tagText}>{product.tag}</Text>
      </View>
      {onToggleFavorite ? (
        <Pressable
          onPress={(event) => {
            event.stopPropagation?.();
            onToggleFavorite();
          }}
          style={styles.favoriteButton}
          hitSlop={10}
        >
          <Ionicons name={favorite ? 'heart' : 'heart-outline'} size={18} color={favorite ? colors.coral : colors.brand} />
        </Pressable>
      ) : null}
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={1}>{product.name}</Text>
        <View style={styles.metaRow}>
          <Ionicons name="star" size={14} color={colors.amber} />
          <Text style={styles.meta}>{product.rating}</Text>
          <Text style={styles.dot}>-</Text>
          <Text style={styles.meta}>{product.prepTime}</Text>
        </View>
        <View style={styles.footer}>
          <Text style={styles.price}>{formatCurrency(product.price)}</Text>
          <Pressable onPress={onAdd} style={styles.addButton} hitSlop={10}>
            <Ionicons name="add" size={22} color={colors.accent} />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    minHeight: 246,
    borderRadius: radii.card,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    ...shadow,
  },
  pressed: {
    transform: [{ scale: 0.98 }],
  },
  image: {
    width: '100%',
    height: 118,
  },
  tag: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    borderRadius: radii.pill,
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  favoriteButton: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  tagText: {
    color: colors.brandDark,
    fontFamily: typography.bodyHeavy,
    fontSize: 11,
    fontWeight: '800',
  },
  body: {
    flex: 1,
    padding: spacing.sm,
    gap: 7,
  },
  name: {
    color: colors.ink,
    fontFamily: typography.headingSoft,
    fontSize: 15,
    fontWeight: '800',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  meta: {
    color: colors.muted,
    fontFamily: typography.bodyStrong,
    fontSize: 12,
    fontWeight: '700',
  },
  dot: {
    color: colors.border,
    fontWeight: '800',
  },
  footer: {
    marginTop: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    color: colors.brand,
    fontFamily: typography.bodyHeavy,
    fontSize: 17,
    fontWeight: '800',
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
