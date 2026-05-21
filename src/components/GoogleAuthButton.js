import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import PrimaryButton from './PrimaryButton';
import { useAuth } from '../context/AuthContext';
import { getAuthErrorMessage, shouldFallbackToRedirect } from '../utils/authErrors';

WebBrowser.maybeCompleteAuthSession();

const fallbackWebClientId = 'missing-google-client-id.apps.googleusercontent.com';

export default function GoogleAuthButton({ onError }) {
  const { loginWithGooglePopup, loginWithGoogleRedirect, loginWithGoogleToken } = useAuth();
  const [loading, setLoading] = useState(false);
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest(
    {
      webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || fallbackWebClientId,
      iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || fallbackWebClientId,
      androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID || fallbackWebClientId,
      selectAccount: true,
    },
    {
      scheme: process.env.EXPO_PUBLIC_APP_SCHEME || 'quickbite',
    }
  );

  useEffect(() => {
    async function finishGoogleLogin() {
      if (response?.type !== 'success') return;

      try {
        setLoading(true);
        await loginWithGoogleToken({
          idToken: response.params?.id_token,
          accessToken: response.params?.access_token,
        });
      } catch (error) {
        onError?.(getAuthErrorMessage(error));
      } finally {
        setLoading(false);
      }
    }

    finishGoogleLogin();
  }, [response, loginWithGoogleToken, onError]);

  async function handlePress() {
    onError?.('');
    setLoading(true);
    try {
      if (Platform.OS === 'web' && !process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID) {
        try {
          await loginWithGooglePopup();
        } catch (error) {
          if (shouldFallbackToRedirect(error)) {
            onError?.(getAuthErrorMessage(error));
            await loginWithGoogleRedirect();
            return;
          }
          throw error;
        }
        return;
      }

      if (Platform.OS !== 'web' && !platformGoogleClientId()) {
        throw new Error('Add your Google iOS or Android client ID to .env before using native Google sign-in.');
      }

      await promptAsync();
    } catch (error) {
      onError?.(getAuthErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <PrimaryButton
      title="Continue with Google"
      icon="logo-google"
      variant="ghost"
      loading={loading}
      disabled={!request && Platform.OS !== 'web'}
      onPress={handlePress}
    />
  );
}

function platformGoogleClientId() {
  if (Platform.OS === 'ios') return process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;
  if (Platform.OS === 'android') return process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID;
  return process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
}
