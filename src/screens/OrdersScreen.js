import { useCallback, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { collection, deleteDoc, doc, getDocs, orderBy, query } from 'firebase/firestore';
import EmptyState from '../components/EmptyState';
import PrimaryButton from '../components/PrimaryButton';
import ScreenShell from '../components/ScreenShell';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/firebase';
import { colors, radii, spacing, typography } from '../theme';
import { formatCurrency, formatDateTime } from '../utils/formatters';

export default function OrdersScreen() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const orderQuery = query(collection(db, 'users', user.uid, 'orders'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(orderQuery);
      setOrders(snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() })));
    } catch (err) {
      setError(err.message || 'Could not load orders.');
    } finally {
      setLoading(false);
    }
  }, [user.uid]);

  async function handleDeleteOrder(orderId) {
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'orders', orderId));
      setOrders((current) => current.filter((order) => order.id !== orderId));
      Alert.alert('Order deleted', 'The order was removed from Firebase.');
    } catch (err) {
      const message = err.message || 'Could not delete order.';
      setError(message);
      Alert.alert('Delete failed', message);
    }
  }

  useFocusEffect(
    useCallback(() => {
      loadOrders();
    }, [loadOrders])
  );

  return (
    <ScreenShell>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>Orders</Text>
          <Text style={styles.title}>Your food trail</Text>
        </View>
        <PrimaryButton title="Refresh" icon="refresh-outline" variant="muted" onPress={loadOrders} loading={loading} style={styles.refresh} />
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {!orders.length && !loading ? (
        <EmptyState icon="receipt-outline" title="No orders yet" message="Your completed checkouts will appear here." />
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <OrderCard order={item} onDelete={() => handleDeleteOrder(item.id)} />
          )}
        />
      )}
    </ScreenShell>
  );
}

function OrderCard({ order, onDelete }) {
  const foodName = order.foodName || (order.items || []).map((item) => `${item.quantity}x ${item.name}`).join(', ');
  const quantity = order.quantity || (order.items || []).reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  const price = order.price || order.total || 0;

  return (
    <Pressable style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.statusPill}>
          <Ionicons name="time-outline" size={15} color={colors.accent} />
          <Text style={styles.statusText}>{order.status || 'Preparing'}</Text>
        </View>
        <Pressable onPress={onDelete} style={styles.deleteButton} hitSlop={10}>
          <Ionicons name="trash-outline" size={17} color={colors.coral} />
        </Pressable>
      </View>
      <Text style={styles.items} numberOfLines={2}>{foodName || 'Food order'}</Text>
      <View style={styles.detailGrid}>
        <OrderInfo label="Quantity" value={String(quantity)} />
        <OrderInfo label="Price" value={formatCurrency(price)} />
        <OrderInfo label="Order Time" value={formatDateTime(order.orderTime || order.createdAt)} />
      </View>
    </Pressable>
  );
}

function OrderInfo({ label, value }) {
  return (
    <View style={styles.infoBlock}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue} numberOfLines={2}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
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
    fontSize: 30,
    fontWeight: '800',
  },
  refresh: {
    minWidth: 112,
  },
  error: {
    color: colors.danger,
    fontFamily: typography.bodyStrong,
    marginBottom: spacing.md,
    fontWeight: '700',
  },
  list: {
    gap: spacing.sm,
  },
  card: {
    borderRadius: radii.card,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  deleteButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusPill: {
    borderRadius: radii.pill,
    backgroundColor: colors.brand,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statusText: {
    color: colors.accent,
    fontFamily: typography.bodyHeavy,
    fontWeight: '800',
    fontSize: 12,
  },
  date: {
    color: colors.muted,
    fontFamily: typography.bodyStrong,
    fontWeight: '700',
    fontSize: 12,
  },
  items: {
    color: colors.ink,
    fontFamily: typography.bodyStrong,
    lineHeight: 21,
    fontWeight: '700',
  },
  detailGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  infoBlock: {
    flex: 1,
    borderRadius: radii.button,
    backgroundColor: colors.backgroundSoft,
    padding: spacing.sm,
  },
  infoLabel: {
    color: colors.muted,
    fontFamily: typography.bodyStrong,
    fontSize: 11,
    fontWeight: '700',
  },
  infoValue: {
    color: colors.brandDark,
    fontFamily: typography.bodyHeavy,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 2,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    color: colors.muted,
    fontFamily: typography.bodyStrong,
    fontWeight: '700',
  },
  total: {
    color: colors.brand,
    fontFamily: typography.bodyHeavy,
    fontSize: 19,
    fontWeight: '800',
  },
});
