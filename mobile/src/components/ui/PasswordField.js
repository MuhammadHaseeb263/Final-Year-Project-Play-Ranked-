import React, { forwardRef, useState } from 'react';
import { Pressable } from 'react-native';
import TextField from './TextField';
import Icon from './Icon';
import { colors } from '../../theme';

/** TextField with an eye toggle to show or hide the password. */
const PasswordField = forwardRef(function PasswordField(props, ref) {
  const [visible, setVisible] = useState(false);

  return (
    <TextField
      ref={ref}
      secureTextEntry={!visible}
      autoCapitalize="none"
      autoCorrect={false}
      textContentType="password"
      leftIcon="lock-closed-outline"
      rightElement={
        <Pressable
          onPress={() => setVisible((current) => !current)}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel={visible ? 'Hide password' : 'Show password'}
        >
          <Icon name={visible ? 'eye-off-outline' : 'eye-outline'} size={20} color={colors.textMuted} />
        </Pressable>
      }
      {...props}
    />
  );
});

export default PasswordField;
