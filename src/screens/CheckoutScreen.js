import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import LoadingOverlay from '../components/LoadingOverlay';
import PrimaryButton from '../components/PrimaryButton';
import ScreenShell from '../components/ScreenShell';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { db } from '../services/firebase';
import { colors, radii, spacing, typography } from '../theme';
import { formatCurrency } from '../utils/formatters';

export default function CheckoutScreen({ navigation }) {
  const { user, profile } = useAuth();
  const { items, totals, clearCart } = useCart();
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on delivery');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function placeOrder() {
    setError('');
    if (!items.length) {
      setError('Your cart is empty.');
      return;
    }
    if (!address.trim()) {
      setError('Add a delivery address.');
      return;
    }

    setLoading(true);
    try {
      const order = {
        status: 'Preparing',
        customerName: profile?.displayName || user?.displayName || 'QuickBite user',
        customerEmail: user?.email || null,
        foodName: items.map((item) => `${item.quantity}x ${item.name}`).join(', '),
        quantity: totals.count,
        price: totals.total,
        orderTime: serverTimestamp(),
        address: address.trim(),
        notes: notes.trim(),
        paymentMethod,
        items: items.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        subtotal: totals.subtotal,
        delivery: totals.delivery,
        total: totals.total,
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, 'users', user.uid, 'orders'), order);
      clearCart();
      Alert.alert('Order placed', 'Your food is being prepared.');
      navigation.navigate('MainTabs', { screen: 'OrdersScreen' });
    } catch (err) {
      setError(err.message || 'Could not place order.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScreenShell>
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()} style={styles.iconButton}>
          <Ionicons name="arrow-back" size={22} color={colors.brand} />
        </Pressable>
        <Text style={styles.topTitle}>Checkout</Text>
        <View style={styles.iconButton}>
          <Ionicons name="shield-checkmark-outline" size={22} color={colors.brand} />
        </View>
      </View>

      <Text style={styles.title}>Delivery details</Text>
      <TextInput
        value={address}
        onChangeText={setAddress}
        placeholder="Street, building, apartment"
        placeholderTextColor={colors.muted}
        multiline
        style={[styles.input, styles.addressInput]}
      />
      <TextInput
        value={notes}
        onChangeText={setNotes}
        placeholder="Add delivery notes"
        placeholderTextColor={colors.muted}
        style={styles.input}
      />

      <Text style={styles.sectionTitle}>Payment</Text>
      <View style={styles.paymentRow}>
        {['Cash on delivery', 'Card at door'].map((method) => (
          <Pressable
            key={method}
            onPress={() => setPaymentMethod(method)}
            style={[styles.paymentPill, paymentMethod === method && styles.activePayment]}
          >
            <Text style={[styles.paymentText, paymentMethod === method && styles.activePaymentText]}>
              {method}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Order summary</Text>
        {items.map((item) => (
          <View key={item.id} style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>{item.quantity} x {item.name}</Text>
            <Text style={styles.summaryValue}>{formatCurrency(item.price * item.quantity)}</Text>
          </View>
        ))}
        <View style={styles.divider} />
        <View style={styles.summaryRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatCurrency(totals.total)}</Text>
        </View>
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <PrimaryButton title="Place order" icon="checkmark-circle-outline" onPress={placeOrder} loading={loading} style={styles.button} />
      <LoadingOverlay visible={loading} message="Placing your order" />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topTitle: {
    color: colors.brandDark,
    fontFamily: typography.bodyHeavy,
    fontSize: 16,
    fontWeight: '800',
  },
  title: {
    color: colors.brandDark,
    fontFamily: typography.heading,
    fontSize: 30,
    fontWeight: '800',
    marginBottom: spacing.md,
  },
  input: {
    minHeight: 56,
    borderRadius: radii.card,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.ink,
    fontFamily: typography.bodyStrong,
    paddingHorizontal: spacing.md,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  addressInput: {
    minHeight: 92,
    paddingTop: spacing.md,
    textAlignVertical: 'top',
  },
  sectionTitle: {
    color: colors.brandDark,
    fontFamily: typography.headingSoft,
    fontSize: 18,
    fontWeight: '800',
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  paymentRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  paymentPill: {
    flex: 1,
    minHeight: 48,
    borderRadius: radii.card,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  activePayment: {
    backgroundColor: colors.brand,
    borderColor: colors.brand,
  },
  paymentText: {
    color: colors.muted,
    fontFamily: typography.bodyHeavy,
    textAlign: 'center',
    fontWeight: '800',
  },
  activePaymentText: {
    color: colors.accent,
  },
  summary: {
    borderRadius: radii.card,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  summaryTitle: {
    color: colors.brandDark,
    fontFamily: typography.headingSoft,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: spacing.xs,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  summaryLabel: {
    flex: 1,
    color: colors.muted,
    fontFamily: typography.bodyStrong,
    fontWeight: '700',
  },
  summaryValue: {
    color: colors.ink,
    fontFamily: typography.bodyHeavy,
    fontWeight: '800',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.xs,
  },
  totalLabel: {
    color: colors.brandDark,
    fontFamily: typography.bodyHeavy,
    fontSize: 17,
    fontWeight: '800',
  },
  totalValue: {
    color: colors.brand,
    fontFamily: typography.bodyHeavy,
    fontSize: 22,
    fontWeight: '800',
  },
  error: {
    color: colors.danger,
    fontFamily: typography.bodyStrong,
    marginTop: spacing.md,
    fontWeight: '700',
  },
  button: {
    marginTop: spacing.md,
  },
});
