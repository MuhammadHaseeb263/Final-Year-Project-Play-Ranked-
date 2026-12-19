import React, { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/ui/Icon';
import BottomSheet from '../../../components/ui/BottomSheet';
import SheetOption from '../../../components/ui/SheetOption';
import AppText from '../../../components/ui/AppText';
import Avatar from '../../../components/ui/Avatar';
import { config, isGoogleConfigured } from '../../../config/env';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import { spacing } from '../../../theme';

const GOOGLE_BLUE = '#4285F4';

WebBrowser.maybeCompleteAuthSession();

/**
 * "Continue with Google" (US-02). Two implementations behind one component:
 *  - RealGoogleButton: expo-auth-session, used when Google client IDs are configured.
 *  - DemoGoogleButton: a simulated account chooser, used in demo mode.
 * Either way the backend receives an idToken and creates or opens the account.
 * A cancelled attempt creates no account or session (AC-02).
 */
export default function GoogleSignInButton({ role, disabled }) {
  return isGoogleConfigured() ? <RealGoogleButton role={role} disabled={disabled} /> : <DemoGoogleButton role={role} disabled={disabled} />;
}

function GoogleLook({ onPress, loading, disabled }) {
  return (
    <Button
      title="Continue with Google"
      variant="light"
      onPress={onPress}
      loading={loading}
      disabled={disabled}
      leftElement={<Icon name="logo-google" size={20} color={GOOGLE_BLUE} />}
    />
  );
}

function useGoogleSession(role) {
  const { googleSignIn } = useAuth();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  const signIn = async (idToken) => {
    setLoading(true);
    try {
      const signedInUser = await googleSignIn({ idToken, role });
      showToast(`Signed in as ${signedInUser.fullName}`);
    } catch (error) {
      showToast(error.message, 'error');
      setLoading(false);
    }
  };
  return { signIn, loading };
}

function RealGoogleButton({ role, disabled }) {
  const { signIn, loading } = useGoogleSession(role);
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    webClientId: config.google.webClientId,
    androidClientId: config.google.androidClientId,
    iosClientId: config.google.iosClientId,
  });

  useEffect(() => {
    if (response?.type === 'success' && response.params.id_token) signIn(response.params.id_token);
    // signIn is recreated each render; only a new Google response should trigger it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [response]);

  return <GoogleLook onPress={() => promptAsync()} loading={loading} disabled={disabled || !request} />;
}

const DEMO_ACCOUNTS = [
  { fullName: 'Ali Raza', email: 'ali.raza@gmail.com' },
  { fullName: 'Ayesha Khan', email: 'ayesha.khan@gmail.com' },
];

function DemoGoogleButton({ role, disabled }) {
  const { signIn, loading } = useGoogleSession(role);
  const [open, setOpen] = useState(false);

  const choose = (account) => {
    setOpen(false);
    signIn(`demo:${account.email}:${account.fullName}`);
  };

  return (
    <>
      <GoogleLook onPress={() => setOpen(true)} loading={loading} disabled={disabled} />
      <BottomSheet visible={open} onClose={() => setOpen(false)} title="Choose an account">
        <AppText variant="caption" color="muted" style={styles.demoNote}>
          Demo mode: Google is simulated until client IDs are added to .env
        </AppText>
        {DEMO_ACCOUNTS.map((account) => (
          <SheetOption
            key={account.email}
            label={account.fullName}
            description={account.email}
            leftElement={<Avatar name={account.fullName} size={36} />}
            onPress={() => choose(account)}
          />
        ))}
        <SheetOption icon="close" label="Cancel" onPress={() => setOpen(false)} />
      </BottomSheet>
    </>
  );
}

const styles = StyleSheet.create({
  demoNote: { marginBottom: spacing.sm },
});
