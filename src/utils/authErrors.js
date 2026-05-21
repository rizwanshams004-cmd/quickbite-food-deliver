export function getAuthErrorMessage(error) {
  const code = error?.code;

  switch (code) {
    case 'auth/operation-not-allowed':
      return 'Google sign-in is not enabled yet. Open Firebase Console > Authentication > Sign-in method, enable Google, then restart the app.';
    case 'auth/unauthorized-domain':
      return 'This domain is not allowed for Firebase Auth. Add localhost and your deployed domain in Firebase Console > Authentication > Settings > Authorized domains.';
    case 'auth/popup-blocked':
      return 'The Google popup was blocked. I will try the redirect sign-in flow instead.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in was closed before it finished.';
    case 'auth/cancelled-popup-request':
      return 'Another Google sign-in window is already open. Close it and try again.';
    case 'auth/account-exists-with-different-credential':
      return 'An account already exists with this email. Log in with the original method first, then connect Google from your profile.';
    case 'auth/invalid-credential':
      return 'Google returned an invalid credential. Check your Google OAuth client IDs and try again.';
    case 'auth/network-request-failed':
      return 'Network error while signing in. Check your connection and try again.';
    case 'auth/invalid-email':
      return 'Enter a valid email address.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-login-credentials':
      return 'Email or password is incorrect.';
    case 'auth/email-already-in-use':
      return 'This email already has an account. Log in instead.';
    case 'auth/weak-password':
      return 'Use at least 6 characters for your password.';
    default:
      return error?.message || 'Something went wrong. Please try again.';
  }
}

export function shouldFallbackToRedirect(error) {
  return ['auth/popup-blocked', 'auth/cancelled-popup-request'].includes(error?.code);
}
