import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import EmptyState from '../components/EmptyState';
import ProductCard from '../components/ProductCard';
import PrimaryButton from '../components/PrimaryButton';
import ScreenShell from '../components/ScreenShell';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { colors, spacing, typography } from '../theme';

export default function FavoritesScreen({ navigation }) {
  const { addItem } = useCart();
  const { clearFavorites, favorites, isFavorite, removeFavorite } = useFavorites();

  async function handleClearAll() {
    if (!favorites.length) return;
    await clearFavorites();
    Alert.alert('Favorites cleared', 'All saved foods were removed from local storage.');
  }

  return (
    <ScreenShell>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>AsyncStorage</Text>
          <Text style={styles.title}>Favorite foods</Text>
        </View>
        <Text style={styles.count}>{favorites.length}</Text>
      </View>

      {!favorites.length ? (
        <EmptyState
          icon="heart-outline"
          title="No favorites yet"
          message="Tap the heart on any food card to save it locally. Favorites remain after app restart."
        />
      ) : (
        <>
          <PrimaryButton
            title="Clear All Favorites"
            icon="trash-outline"
            variant="ghost"
            onPress={handleClearAll}
            style={styles.clearButton}
          />
          <FlatList
            data={favorites}
            keyExtractor={(item) => item.id}
            numColumns={2}
            scrollEnabled={false}
            columnWrapperStyle={styles.productRow}
            contentContainerStyle={styles.productList}
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                favorite={isFavorite(item.id)}
                onToggleFavorite={() => removeFavorite(item.id)}
                onPress={() => navigation.navigate('ProductDetailScreen', { product: item })}
                onAdd={() => addItem(item)}
              />
            )}
          />
        </>
      )}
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
  eyebrow: {
    color: colors.brand,
    fontFamily: typography.bodyHeavy,
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0,
  },
  title: {
    color: colors.brandDark,
    fontFamily: typography.heading,
    fontSize: 31,
    fontWeight: '800',
  },
  count: {
    color: colors.brandDark,
    fontFamily: typography.heading,
    fontSize: 32,
    fontWeight: '800',
  },
  clearButton: {
    marginBottom: spacing.md,
  },
  productList: {
    rowGap: spacing.md,
  },
  productRow: {
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
});
