import { StyleSheet, Text, View } from 'react-native';
import CartItemRow from '../components/CartItemRow';
import EmptyState from '../components/EmptyState';
import PrimaryButton from '../components/PrimaryButton';
import ScreenShell from '../components/ScreenShell';
import { useCart } from '../context/CartContext';
import { colors, radii, spacing, typography } from '../theme';
import { formatCurrency } from '../utils/formatters';

export default function CartScreen({ navigation }) {
  const { items, totals, increment, decrement, removeItem } = useCart();

  return (
    <ScreenShell>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>Your cart</Text>
        <Text style={styles.title}>{totals.count ? `${totals.count} items ready` : 'Cart is empty'}</Text>
      </View>

      {!items.length ? (
        <EmptyState
          icon="cart-outline"
          title="Nothing here yet"
          message="Add something delicious from the shop and it will show up here."
        />
      ) : (
        <>
          <View style={styles.list}>
            {items.map((item) => (
              <CartItemRow
                key={item.id}
                item={item}
                onIncrement={() => increment(item.id)}
                onDecrement={() => decrement(item.id)}
                onRemove={() => removeItem(item.id)}
              />
            ))}
          </View>

          <View style={styles.summary}>
            <SummaryRow label="Subtotal" value={formatCurrency(totals.subtotal)} />
            <SummaryRow label="Delivery" value={formatCurrency(totals.delivery)} />
            <View style={styles.divider} />
            <SummaryRow label="Total" value={formatCurrency(totals.total)} strong />
          </View>

          <PrimaryButton
            title="Checkout"
            icon="card-outline"
            onPress={() => navigation.navigate('CheckoutScreen')}
            style={styles.checkout}
          />
        </>
      )}
    </ScreenShell>
  );
}

function SummaryRow({ label, value, strong }) {
  return (
    <View style={styles.summaryRow}>
      <Text style={[styles.summaryLabel, strong && styles.strongLabel]}>{label}</Text>
      <Text style={[styles.summaryValue, strong && styles.strongValue]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.lg,
  },
  eyebrow: {
    color: colors.brand,
    fontFamily: typography.bodyHeavy,
    fontSize: 13,
    textTransform: 'uppercase',
    fontWeight: '800',
    letterSpacing: 0,
  },
  title: {
    color: colors.brandDark,
    fontFamily: typography.heading,
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '800',
    marginTop: spacing.xs,
  },
  list: {
    gap: spacing.sm,
  },
  summary: {
    marginTop: spacing.lg,
    borderRadius: radii.card,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    color: colors.muted,
    fontFamily: typography.bodyStrong,
    fontWeight: '700',
  },
  summaryValue: {
    color: colors.ink,
    fontFamily: typography.bodyHeavy,
    fontWeight: '800',
  },
  strongLabel: {
    color: colors.brandDark,
    fontSize: 17,
  },
  strongValue: {
    color: colors.brand,
    fontSize: 22,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.xs,
  },
  checkout: {
    marginTop: spacing.md,
  },
});
