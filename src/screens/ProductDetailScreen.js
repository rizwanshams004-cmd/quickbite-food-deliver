import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PrimaryButton from '../components/PrimaryButton';
import ScreenShell from '../components/ScreenShell';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { colors, radii, spacing, typography } from '../theme';
import { formatCurrency } from '../utils/formatters';

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(product.id);

  function handleAdd() {
    addItem(product);
    navigation.navigate('MainTabs', { screen: 'CartScreen' });
  }

  return (
    <ScreenShell>
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()} style={styles.iconButton}>
          <Ionicons name="arrow-back" size={22} color={colors.brand} />
        </Pressable>
        <Text style={styles.topTitle}>Details</Text>
        <Pressable onPress={() => toggleFavorite(product)} style={styles.iconButton}>
          <Ionicons name={favorite ? 'heart' : 'heart-outline'} size={22} color={favorite ? colors.coral : colors.brand} />
        </Pressable>
      </View>

      <Image source={{ uri: product.image }} style={styles.image} />

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <View style={styles.titleBlock}>
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.category}>{product.category}</Text>
          </View>
          <Text style={styles.price}>{formatCurrency(product.price)}</Text>
        </View>

        <View style={styles.metaGrid}>
          <Meta icon="star" value={product.rating} label="Rating" />
          <Meta icon="time" value={product.prepTime} label="Ready" />
          <Meta icon="flame" value={product.calories} label="Calories" />
        </View>

        <Text style={styles.sectionTitle}>{product.source ? `${product.source} Details` : 'About'}</Text>
        <Text style={styles.description}>{product.description}</Text>

        <PrimaryButton title="Add to cart" icon="cart-outline" onPress={handleAdd} style={styles.button} />
      </View>
    </ScreenShell>
  );
}

function Meta({ icon, value, label }) {
  return (
    <View style={styles.metaCard}>
      <Ionicons name={icon} size={18} color={colors.brand} />
      <Text style={styles.metaValue}>{value}</Text>
      <Text style={styles.metaLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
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
  image: {
    width: '100%',
    aspectRatio: 1.08,
    borderRadius: radii.card,
  },
  content: {
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  titleBlock: {
    flex: 1,
  },
  name: {
    color: colors.brandDark,
    fontFamily: typography.heading,
    fontSize: 30,
    lineHeight: 35,
    fontWeight: '800',
  },
  category: {
    color: colors.muted,
    fontFamily: typography.bodyStrong,
    marginTop: 4,
    fontWeight: '700',
  },
  price: {
    color: colors.brand,
    fontFamily: typography.bodyHeavy,
    fontSize: 24,
    fontWeight: '800',
  },
  metaGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  metaCard: {
    flex: 1,
    borderRadius: radii.card,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    alignItems: 'center',
    gap: 4,
  },
  metaValue: {
    color: colors.ink,
    fontFamily: typography.bodyHeavy,
    fontWeight: '800',
  },
  metaLabel: {
    color: colors.muted,
    fontFamily: typography.bodyStrong,
    fontSize: 12,
    fontWeight: '700',
  },
  sectionTitle: {
    color: colors.brandDark,
    fontFamily: typography.headingSoft,
    fontSize: 18,
    fontWeight: '800',
  },
  description: {
    color: colors.muted,
    fontFamily: typography.body,
    fontSize: 15,
    lineHeight: 23,
    fontWeight: '600',
  },
  button: {
    marginTop: spacing.sm,
  },
});
