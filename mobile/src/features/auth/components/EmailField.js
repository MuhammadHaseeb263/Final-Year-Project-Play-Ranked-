import React, { forwardRef } from 'react';
import { TextField } from '../../../components';

/**
 * The email input used by Login (S06), Sign Up (S05) and Forgot Password (S07).
 * One place for its label, icon, keyboard and autofill settings; any TextField prop can override them.
 */
const EmailField = forwardRef(function EmailField(props, ref) {
  return (
    <TextField
      ref={ref}
      label="Email"
      placeholder="ali.raza@gmail.com"
      leftIcon="mail-outline"
      keyboardType="email-address"
      autoCapitalize="none"
      textContentType="emailAddress"
      {...props}
    />
  );
});

export default EmailField;
