import { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import BrandMark from '../components/BrandMark';
import CategoryPill from '../components/CategoryPill';
import ProductCard from '../components/ProductCard';
import RestaurantCard from '../components/RestaurantCard';
import SearchBar from '../components/SearchBar';
import ScreenShell from '../components/ScreenShell';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { fallbackFoodItems, fallbackRestaurants, fetchFoodItems, fetchRestaurants } from '../services/foodApi';
import { colors, gradients, radii, spacing, typography } from '../theme';

export default function HomeScreen({ navigation }) {
  const { profile, user } = useAuth();
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [foods, setFoods] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadApiData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [foodItems, restaurantItems] = await Promise.all([fetchFoodItems(), fetchRestaurants()]);
      setFoods(foodItems);
      setRestaurants(restaurantItems);
    } catch (err) {
      setFoods(fallbackFoodItems());
      setRestaurants(fallbackRestaurants());
      setError(err.message || 'API data could not be loaded. Showing offline foods.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadApiData();
  }, [loadApiData]);

  const categories = useMemo(() => {
    const values = foods.map((food) => food.category).filter(Boolean);
    return ['All', ...Array.from(new Set(values))];
  }, [foods]);

  const visibleFoods = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    return foods.filter((food) => {
      const categoryMatch = category === 'All' || food.category === category;
      const queryMatch = !cleanQuery || `${food.name} ${food.description} ${food.category}`.toLowerCase().includes(cleanQuery);
      return categoryMatch && queryMatch;
    });
  }, [foods, category, query]);

  const featured = visibleFoods[0] || foods[0];
  const displayName = profile?.displayName || user?.displayName || 'QuickBite user';

  return (
    <ScreenShell>
      <View style={styles.header}>
        <BrandMark size="sm" />
        <Pressable style={styles.locationChip} onPress={loadApiData}>
          <Ionicons name="refresh" size={15} color={colors.brand} />
          <Text style={styles.locationText}>API Sync</Text>
        </Pressable>
      </View>

      <Text style={styles.greeting}>Hi {displayName}</Text>
      <Text style={styles.email}>{user?.email || 'Dashboard'}</Text>
      <Text style={styles.title}>QuickBite Dashboard</Text>

      <SearchBar value={query} onChangeText={setQuery} placeholder="Search meals from API" />

      <LinearGradient colors={gradients.greenCard} style={styles.heroCard}>
        <View style={styles.heroText}>
          <Text style={styles.heroLabel}>TheMealDB API</Text>
          <Text style={styles.heroTitle}>{featured?.name || 'Fresh meals loading'}</Text>
          <Text style={styles.heroCopy}>{featured ? `${featured.category} - ${featured.prepTime}` : 'Please wait'}</Text>
        </View>
        {featured?.image ? <Image source={{ uri: featured.image }} style={styles.heroImage} /> : null}
      </LinearGradient>

      {loading ? (
        <View style={styles.loadingRow}>
          <ActivityIndicator color={colors.brand} />
          <Text style={styles.loadingText}>Loading food and restaurant APIs</Text>
        </View>
      ) : null}

      {error ? (
        <View style={styles.errorBox}>
          <Ionicons name="warning-outline" size={17} color={colors.coral} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}

      <FlatList
        data={categories}
        keyExtractor={(item) => item}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categories}
        renderItem={({ item }) => (
          <CategoryPill label={item} active={category === item} onPress={() => setCategory(item)} />
        )}
      />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Partner restaurants</Text>
        <Text style={styles.sectionCount}>{restaurants.length} live</Text>
      </View>
      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.restaurantList}
        renderItem={({ item }) => <RestaurantCard restaurant={item} />}
      />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Food API menu</Text>
        <Text style={styles.sectionCount}>{visibleFoods.length} items</Text>
      </View>

      <FlatList
        data={visibleFoods}
        keyExtractor={(item) => item.id}
        numColumns={2}
        scrollEnabled={false}
        columnWrapperStyle={styles.productRow}
        contentContainerStyle={styles.productList}
        ListEmptyComponent={
          !loading ? <Text style={styles.emptyText}>No foods match your search.</Text> : null
        }
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            favorite={isFavorite(item.id)}
            onToggleFavorite={() => toggleFavorite(item)}
            onPress={() => navigation.navigate('ProductDetailScreen', { product: item })}
            onAdd={() => addItem(item)}
          />
        )}
      />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  locationChip: {
    height: 38,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: spacing.md,
  },
  locationText: {
    color: colors.brand,
    fontFamily: typography.bodyHeavy,
    fontWeight: '800',
  },
  greeting: {
    color: colors.muted,
    fontFamily: typography.bodyStrong,
    fontSize: 15,
    fontWeight: '700',
  },
  email: {
    color: colors.brand,
    fontFamily: typography.bodyStrong,
    fontSize: 13,
    marginTop: 2,
  },
  title: {
    color: colors.brandDark,
    fontFamily: typography.heading,
    fontSize: 34,
    lineHeight: 39,
    fontWeight: '800',
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  heroCard: {
    minHeight: 154,
    borderRadius: radii.card,
    overflow: 'hidden',
    flexDirection: 'row',
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  heroText: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.xs,
  },
  heroLabel: {
    color: colors.accent,
    fontFamily: typography.bodyHeavy,
    fontWeight: '800',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0,
  },
  heroTitle: {
    color: colors.cream,
    fontFamily: typography.headingSoft,
    fontSize: 22,
    lineHeight: 27,
    fontWeight: '800',
  },
  heroCopy: {
    color: '#D7EBCF',
    fontFamily: typography.bodyStrong,
    fontWeight: '700',
  },
  heroImage: {
    width: 118,
    height: 118,
    borderRadius: 59,
    alignSelf: 'center',
  },
  loadingRow: {
    borderRadius: radii.card,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  loadingText: {
    color: colors.muted,
    fontFamily: typography.bodyStrong,
    fontWeight: '700',
  },
  errorBox: {
    borderRadius: radii.card,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  errorText: {
    flex: 1,
    color: colors.coral,
    fontFamily: typography.bodyStrong,
    fontWeight: '700',
  },
  categories: {
    gap: spacing.sm,
    paddingVertical: spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    color: colors.brandDark,
    fontFamily: typography.headingSoft,
    fontSize: 21,
    fontWeight: '800',
  },
  sectionCount: {
    color: colors.muted,
    fontFamily: typography.bodyStrong,
    fontWeight: '700',
  },
  restaurantList: {
    gap: spacing.sm,
    paddingBottom: spacing.sm,
  },
  productList: {
    rowGap: spacing.md,
  },
  productRow: {
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  emptyText: {
    color: colors.muted,
    fontFamily: typography.bodyStrong,
    textAlign: 'center',
    paddingVertical: spacing.xl,
  },
});
