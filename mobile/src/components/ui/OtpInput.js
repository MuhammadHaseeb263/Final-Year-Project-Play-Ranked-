import React, { useRef } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import AppText from './AppText';
import { colors, fontFamily, radius } from '../../theme';

/**
 * Six OTP boxes (52x60, radius 14) backed by one hidden TextInput, which keeps paste and
 * SMS/email autofill working. The focused box has a lime border; error turns all boxes red.
 */
export default function OtpInput({ value, onChange, length = 6, error = false, autoFocus = true }) {
  const inputRef = useRef(null);
  const digits = value.split('');

  const handleChange = (text) => onChange(text.replace(/\D/g, '').slice(0, length));

  return (
    <Pressable onPress={() => inputRef.current?.focus()} accessibilityLabel="One-time code">
      <View style={styles.row}>
        {Array.from({ length }, (_, index) => {
          const isActive = index === Math.min(digits.length, length - 1);
          const borderColor = error ? colors.error : isActive ? colors.lime : colors.border;
          return (
            <View key={index} style={[styles.box, { borderColor }]}>
              <AppText variant="h2" style={styles.digit}>
                {digits[index] ?? ''}
              </AppText>
            </View>
          );
        })}
      </View>
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={handleChange}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="one-time-code"
        maxLength={length}
        autoFocus={autoFocus}
        style={styles.hiddenInput}
        caretHidden
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  box: {
    width: 52,
    height: 60,
    borderRadius: radius.input,
    borderWidth: 1.5,
    backgroundColor: colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  digit: { fontFamily: fontFamily.headingBold },
  hiddenInput: { position: 'absolute', opacity: 0, width: 1, height: 1 },
});
