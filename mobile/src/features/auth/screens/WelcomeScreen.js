import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppText, Button, CourtPattern, Logo, Screen } from '../../../components';
import GoogleSignInButton from '../components/GoogleSignInButton';
import { useToast } from '../../../context/ToastContext';
import { ROLES } from '../../../constants/roles';
import { ROUTES } from '../../../navigation/routes';
import { colors, spacing } from '../../../theme';

/** S03 Welcome: floodlit hero, Google / Create account / Log in, staff link. */
export default function WelcomeScreen({ navigation }) {
  const { showToast } = useToast();

  return (
    <Screen
      scroll={false}
      background={
        <View style={StyleSheet.absoluteFill}>
          <LinearGradient colors={[colors.blue, colors.violet, colors.midnight]} locations={[0, 0.35, 0.75]} style={StyleSheet.absoluteFill} />
          <CourtPattern opacity={0.12} />
          <LinearGradient colors={['rgba(11,16,32,0)', colors.midnight]} locations={[0.25, 0.7]} style={StyleSheet.absoluteFill} />
        </View>
      }
      footer={
        <>
          <GoogleSignInButton role={ROLES.PLAYER} />
          <Button title="Create account" onPress={() => navigation.navigate(ROUTES.ROLE_SELECT)} />
          <Button title="I already have an account" variant="ghost" onPress={() => navigation.navigate(ROUTES.LOGIN)} />
          <AppText variant="caption" color="muted" align="center">
            By continuing you agree to <AppText variant="caption" color="secondary" style={styles.underline}>Terms</AppText> &{' '}
            <AppText variant="caption" color="secondary" style={styles.underline}>Privacy</AppText>
          </AppText>
          <Pressable
            onPress={() => showToast('Admin sign-in is part of EP-10 (Admin)', 'info')}
            style={styles.staffLink}
            accessibilityRole="link"
          >
            <AppText variant="caption" color="muted">
              Staff / Admin sign in
            </AppText>
          </Pressable>
        </>
      }
    >
      <View style={styles.top}>
        <Logo size={36} wordmarkSize={20} direction="row" />
      </View>
      <View style={styles.headline}>
        <AppText variant="display">Your next match is one tap away.</AppText>
        <AppText variant="body" color="secondary">
          Find nearby players at your level, book a venue together and climb the Lahore rankings.
        </AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { alignItems: 'flex-start', marginTop: spacing.sm },
  headline: { flex: 1, justifyContent: 'flex-end', gap: spacing.sm, paddingBottom: spacing.lg },
  underline: { textDecorationLine: 'underline' },
  staffLink: { alignSelf: 'center', paddingVertical: spacing.xxs },
});
