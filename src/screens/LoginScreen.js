import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import BrandMark from '../components/BrandMark';
import GoogleAuthButton from '../components/GoogleAuthButton';
import PrimaryButton from '../components/PrimaryButton';
import ScreenShell from '../components/ScreenShell';
import { useAuth } from '../context/AuthContext';
import { colors, radii, spacing, typography } from '../theme';
import { getAuthErrorMessage } from '../utils/authErrors';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLogin() {
    setError('');
    if (!email.trim() || !password) {
      const message = 'Enter your email and password.';
      setError(message);
      Alert.alert('Validation error', message);
      return;
    }
    setLoading(true);
    try {
      await login(email, password);
      Alert.alert('Login successful', 'Welcome back to QuickBite.');
    } catch (err) {
      const message = getAuthErrorMessage(err);
      setError(message);
      Alert.alert('Login failed', message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScreenShell contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <BrandMark size="sm" />
        <Text style={styles.eyebrow}>Welcome back</Text>
        <Text style={styles.title}>Log in to QuickBite</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          placeholderTextColor={colors.muted}
          autoCapitalize="none"
          keyboardType="email-address"
          style={styles.input}
        />
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Password"
          placeholderTextColor={colors.muted}
          secureTextEntry
          style={styles.input}
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <PrimaryButton title="Log in" icon="log-in-outline" loading={loading} onPress={handleLogin} />
        <GoogleAuthButton onError={setError} />
        <PrimaryButton
          title="Create a new account"
          icon="person-add-outline"
          variant="ghost"
          onPress={() => navigation.navigate('RegisterScreen')}
        />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    gap: spacing.xl,
  },
  header: {
    gap: spacing.sm,
  },
  eyebrow: {
    color: colors.brand,
    fontFamily: typography.bodyHeavy,
    fontWeight: '800',
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 0,
  },
  title: {
    color: colors.brandDark,
    fontFamily: typography.heading,
    fontSize: 34,
    fontWeight: '800',
  },
  form: {
    gap: spacing.md,
  },
  input: {
    minHeight: 56,
    borderRadius: radii.card,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    color: colors.ink,
    fontFamily: typography.bodyStrong,
    paddingHorizontal: spacing.md,
    fontSize: 16,
    fontWeight: '700',
  },
  error: {
    color: colors.danger,
    fontFamily: typography.bodyStrong,
    lineHeight: 20,
    fontWeight: '700',
  },
});
