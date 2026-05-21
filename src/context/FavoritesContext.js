import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const FavoritesContext = createContext(null);
const storageKey = 'quickbite:favorites';

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadFavorites() {
      try {
        const value = await AsyncStorage.getItem(storageKey);
        if (active) {
          setFavorites(value ? JSON.parse(value) : []);
        }
      } catch (error) {
        console.warn('Could not load favorites:', error?.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadFavorites();

    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(
    () => ({
      favorites,
      loading,
      addFavorite: async (food) => {
        if (favorites.some((item) => item.id === food.id)) return;
        await persistFavorites(setFavorites, [{ ...food, savedAt: new Date().toISOString() }, ...favorites]);
      },
      removeFavorite: async (foodId) => {
        await persistFavorites(setFavorites, favorites.filter((item) => item.id !== foodId));
      },
      toggleFavorite: async (food) => {
        const nextItems = favorites.some((item) => item.id === food.id)
          ? favorites.filter((item) => item.id !== food.id)
          : [{ ...food, savedAt: new Date().toISOString() }, ...favorites];
        await persistFavorites(setFavorites, nextItems);
      },
      isFavorite: (foodId) => favorites.some((item) => item.id === foodId),
      clearFavorites: async () => {
        await AsyncStorage.removeItem(storageKey);
        setFavorites([]);
      },
    }),
    [favorites, loading]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used inside FavoritesProvider.');
  }
  return context;
}

async function persistFavorites(setFavorites, nextItems) {
  setFavorites(nextItems);
  await AsyncStorage.setItem(storageKey, JSON.stringify(nextItems));
}
