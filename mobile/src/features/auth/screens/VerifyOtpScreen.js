import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, Button, OtpInput, Screen, TopBar } from '../../../components';
import AuthHeader from '../components/AuthHeader';
import useCountdown from '../../../hooks/useCountdown';
import { useToast } from '../../../context/ToastContext';
import { authService } from '../../../services';
import { MOCK_OTP } from '../../../services/mock/mockApi';
import { config } from '../../../config/env';
import { formatCountdown, maskEmail } from '../../../utils/format';
import { ROUTES } from '../../../navigation/routes';
import { spacing } from '../../../theme';

/** S08 Verify OTP (US-04 step 2): 6-digit code, resend timer, red boxes on a wrong code. */
export default function VerifyOtpScreen({ navigation, route }) {
  const { email } = route.params;
  const { showToast } = useToast();
  const { remaining, isDone, restart } = useCountdown(config.otpResendSeconds);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [verifying, setVerifying] = useState(false);

  const changeOtp = (value) => {
    setOtp(value);
    if (error) setError('');
  };

  const verify = async () => {
    setVerifying(true);
    try {
      const { resetToken } = await authService.verifyResetOtp({ email, otp });
      navigation.replace(ROUTES.RESET_PASSWORD, { resetToken });
    } catch (verifyError) {
      setError(verifyError.message);
    } finally {
      setVerifying(false);
    }
  };

  const resend = async () => {
    try {
      await authService.requestPasswordReset({ email, method: 'OTP' });
      restart();
      setOtp('');
      showToast('A new code is on its way');
    } catch (resendError) {
      showToast(resendError.message, 'error');
    }
  };

  return (
    <Screen
      footer={
        <Button title="Verify" onPress={verify} loading={verifying} disabled={otp.length !== config.otpLength} />
      }
    >
      <TopBar onBack={navigation.goBack} />
      <AuthHeader title={`Enter the ${config.otpLength}-digit code`} subtitle={`Sent to ${maskEmail(email)}`} />
      <View style={styles.body}>
        <OtpInput value={otp} onChange={changeOtp} length={config.otpLength} error={Boolean(error)} />
        {error ? (
          <AppText variant="bodyMedium" color="error" align="center">
            {error}
          </AppText>
        ) : null}
        {isDone ? (
          <Pressable onPress={resend} hitSlop={10} style={styles.resend} accessibilityRole="button">
            <AppText variant="bodyMedium" color="lime">
              Resend code
            </AppText>
          </Pressable>
        ) : (
          <AppText variant="body" color="secondary" align="center">
            Resend code in {formatCountdown(remaining)}
          </AppText>
        )}
        {config.useMockApi && (
          <AppText variant="caption" color="muted" align="center">
            Demo code: {MOCK_OTP}
          </AppText>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { gap: spacing.lg },
  resend: { alignSelf: 'center' },
});
