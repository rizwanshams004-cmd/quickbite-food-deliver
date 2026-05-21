import { useCallback, useState } from 'react';
import { Alert, Image, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { collection, getDocs } from 'firebase/firestore';
import BrandMark from '../components/BrandMark';
import InfoCard from '../components/InfoCard';
import PrimaryButton from '../components/PrimaryButton';
import ScreenShell from '../components/ScreenShell';
import { useAuth } from '../context/AuthContext';
import { db } from '../services/firebase';
import { colors, radii, spacing, typography } from '../theme';

export default function ProfileScreen() {
  const { user, profile, logout } = useAuth();
  const [ordersCount, setOrdersCount] = useState(0);
  const [error, setError] = useState('');

  const loadStats = useCallback(async () => {
    setError('');
    try {
      const snapshot = await getDocs(collection(db, 'users', user.uid, 'orders'));
      setOrdersCount(snapshot.size);
    } catch (err) {
      setError(err.message || 'Could not load profile stats.');
    }
  }, [user.uid]);

  useFocusEffect(
    useCallback(() => {
      loadStats();
    }, [loadStats])
  );

  const displayName = profile?.displayName || user?.displayName || 'QuickBite user';

  async function handleLogout() {
    await logout();
    Alert.alert('Logged out', 'You have signed out of QuickBite.');
  }

  return (
    <ScreenShell>
      <View style={styles.brandRow}>
        <BrandMark />
      </View>

      <View style={styles.profileCard}>
        {profile?.photoURL || user?.photoURL ? (
          <Image source={{ uri: profile?.photoURL || user.photoURL }} style={styles.avatarImage} />
        ) : (
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{getInitials(displayName)}</Text>
          </View>
        )}
        <Text style={styles.name}>{displayName}</Text>
        <Text style={styles.email}>{user?.email || 'Google account'}</Text>
      </View>

      <View style={styles.statsGrid}>
        <InfoCard title="Orders" value={String(ordersCount)} accent={colors.brand} style={styles.statCard} />
        <InfoCard title="Member" value="Fresh" accent={colors.coral} style={styles.statCard} />
      </View>

      <View style={styles.settingsCard}>
        <Text style={styles.sectionTitle}>Account</Text>
        <Text style={styles.settingText}>Provider: {profile?.provider || user?.providerData?.[0]?.providerId || 'password'}</Text>
        <Text style={styles.settingText}>Firebase project: moodbeats-e1a61</Text>
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <PrimaryButton title="Logout" icon="log-out-outline" variant="muted" onPress={handleLogout} style={styles.logout} />
    </ScreenShell>
  );
}

function getInitials(value = '') {
  const parts = String(value).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'AC';
  return parts.slice(0, 2).map((part) => part[0]?.toUpperCase()).join('');
}

const styles = StyleSheet.create({
  brandRow: {
    marginBottom: spacing.lg,
  },
  profileCard: {
    borderRadius: radii.card,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImage: {
    width: 88,
    height: 88,
    borderRadius: 44,
  },
  avatarText: {
    color: colors.accent,
    fontFamily: typography.heading,
    fontSize: 28,
    fontWeight: '800',
  },
  name: {
    color: colors.brandDark,
    fontFamily: typography.heading,
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
  },
  email: {
    color: colors.muted,
    fontFamily: typography.bodyStrong,
    fontWeight: '700',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  statCard: {
    flex: 1,
  },
  settingsCard: {
    borderRadius: radii.card,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  sectionTitle: {
    color: colors.brandDark,
    fontFamily: typography.headingSoft,
    fontSize: 18,
    fontWeight: '800',
  },
  settingText: {
    color: colors.muted,
    fontFamily: typography.bodyStrong,
    fontWeight: '700',
  },
  error: {
    color: colors.danger,
    fontFamily: typography.bodyStrong,
    marginTop: spacing.md,
    fontWeight: '700',
  },
  logout: {
    marginTop: spacing.lg,
  },
});
