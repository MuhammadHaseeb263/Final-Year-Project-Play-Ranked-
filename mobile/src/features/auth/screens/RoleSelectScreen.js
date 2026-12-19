import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Screen, TopBar } from '../../../components';
import AuthHeader from '../components/AuthHeader';
import RoleCard from '../components/RoleCard';
import { ROLE_OPTIONS } from '../../../constants/roles';
import { ROUTES } from '../../../navigation/routes';
import { spacing } from '../../../theme';

/** S04 Role Selection: Player / Tournament Organiser / Venue Vendor. Continue stays disabled until one is picked. */
export default function RoleSelectScreen({ navigation }) {
  const [role, setRole] = useState(null);

  return (
    <Screen
      footer={
        <Button title="Continue" disabled={!role} onPress={() => navigation.navigate(ROUTES.SIGN_UP, { role })} />
      }
    >
      <TopBar onBack={navigation.goBack} />
      <AuthHeader title="How will you use PlayRanked?" subtitle="Pick the role that fits you best. You can only have one role per account." />
      <View style={styles.list}>
        {ROLE_OPTIONS.map((option) => (
          <RoleCard key={option.value} option={option} selected={role === option.value} onPress={() => setRole(option.value)} />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.sm },
});
