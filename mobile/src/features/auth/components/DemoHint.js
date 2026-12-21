import React from 'react';
import { AppText } from '../../../components';
import { config } from '../../../config/env';

/** Small grey hint shown only in demo mode (mock API), e.g. the demo account or OTP. */
export default function DemoHint({ children }) {
  if (!config.useMockApi) return null;
  return (
    <AppText variant="caption" color="muted" align="center">
      {children}
    </AppText>
  );
}
