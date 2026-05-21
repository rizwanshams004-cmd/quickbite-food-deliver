import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, spacing, typography } from '../theme';
import { formatCurrency } from '../utils/formatters';

export default function CartItemRow({ item, onIncrement, onDecrement, onRemove }) {
  return (
    <View style={styles.row}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.price}>{formatCurrency(item.price)}</Text>
        <View style={styles.controls}>
          <Pressable onPress={onDecrement} style={styles.qtyButton}>
            <Ionicons name="remove" size={16} color={colors.brand} />
          </Pressable>
          <Text style={styles.qty}>{item.quantity}</Text>
          <Pressable onPress={onIncrement} style={styles.qtyButton}>
            <Ionicons name="add" size={16} color={colors.brand} />
          </Pressable>
        </View>
      </View>
      <Pressable onPress={onRemove} style={styles.remove}>
        <Ionicons name="trash-outline" size={19} color={colors.coral} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    borderRadius: radii.card,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.sm,
    flexDirection: 'row',
    gap: spacing.sm,
  },
  image: {
    width: 78,
    height: 78,
    borderRadius: 14,
  },
  body: {
    flex: 1,
    gap: 5,
  },
  name: {
    color: colors.ink,
    fontFamily: typography.headingSoft,
    fontSize: 15,
    fontWeight: '800',
  },
  price: {
    color: colors.brand,
    fontFamily: typography.bodyHeavy,
    fontWeight: '800',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 2,
  },
  qtyButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qty: {
    color: colors.ink,
    fontFamily: typography.bodyHeavy,
    minWidth: 18,
    textAlign: 'center',
    fontWeight: '800',
  },
  remove: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
