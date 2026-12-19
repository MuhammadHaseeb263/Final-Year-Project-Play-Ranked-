import React, { forwardRef, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import AppText from './AppText';
import Icon from './Icon';
import { colors, fontFamily, radius, sizes, spacing } from '../../theme';

/**
 * Labelled text input with default / focus / filled / error states (design system 4.5).
 * Extra props (keyboardType, autoCapitalize, onSubmitEditing...) go straight to TextInput.
 */
const TextField = forwardRef(function TextField(
  { label, error, helper, leftIcon, prefix, rightElement, multiline, style, testID, ...inputProps },
  ref,
) {
  const [focused, setFocused] = useState(false);
  const borderColor = error ? colors.error : focused ? colors.lime : colors.border;

  return (
    <View style={[styles.wrapper, style]}>
      {label && (
        <AppText variant="label" color="secondary" style={styles.label}>
          {label}
        </AppText>
      )}
      <View style={[styles.field, multiline && styles.multilineField, { borderColor }]}>
        {leftIcon && <Icon name={leftIcon} size={20} color={colors.textMuted} />}
        {prefix && (
          <AppText variant="bodyMedium" color="muted">
            {prefix}
          </AppText>
        )}
        <TextInput
          ref={ref}
          testID={testID}
          placeholderTextColor={colors.textMuted}
          selectionColor={colors.lime}
          style={[styles.input, multiline && styles.multilineInput]}
          multiline={multiline}
          accessibilityLabel={label}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...inputProps}
        />
        {rightElement}
      </View>
      {error ? (
        <View style={styles.messageRow}>
          <Icon name="alert-circle" size={14} color={colors.error} />
          <AppText variant="caption" color="error">
            {error}
          </AppText>
        </View>
      ) : (
        helper && (
          <AppText variant="caption" color="muted" style={styles.helper}>
            {helper}
          </AppText>
        )
      )}
    </View>
  );
});

export default TextField;

const styles = StyleSheet.create({
  wrapper: { alignSelf: 'stretch' },
  label: { marginBottom: spacing.xs },
  field: {
    height: sizes.inputHeight,
    borderRadius: radius.input,
    borderWidth: 1,
    backgroundColor: colors.surface2,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  multilineField: { height: 104, alignItems: 'flex-start', paddingVertical: spacing.sm },
  input: {
    flex: 1,
    color: colors.text,
    fontFamily: fontFamily.body,
    fontSize: 15,
    height: '100%',
  },
  multilineInput: { textAlignVertical: 'top' },
  messageRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 },
  helper: { marginTop: 6 },
});
