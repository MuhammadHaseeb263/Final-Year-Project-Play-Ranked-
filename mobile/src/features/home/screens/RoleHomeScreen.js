import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Avatar, Button, Icon, Screen } from '../../../components';
import { useAuth } from '../../../context/AuthContext';
import { getRoleOption } from '../../../constants/roles';
import { roleAccent, spacing } from '../../../theme';

/**
 * Landing screen for Tournament Organisers and Venue Vendors. Their dashboards are
 * EP-07 and EP-06; Epic 1 only proves the account and role work end to end.
 */
export default function RoleHomeScreen() {
  const { user, logout } = useAuth();
  const role = getRoleOption(user.role);
  const accent = roleAccent[user.role];

  return (
    <Screen scroll={false} footer={<Button title="Log out" variant="secondary" icon="log-out-outline" onPress={logout} />}>
      <View style={styles.center}>
        <Avatar uri={user.avatarUrl} name={user.fullName} size={88} ring />
        <AppText variant="h2" align="center">
          Welcome, {user.fullName}
        </AppText>
        <View style={[styles.rolePill, { borderColor: accent }]}>
          <Icon name={role.icon} size={16} color={accent} />
          <AppText variant="label" color={accent}>
            {role.title}
          </AppText>
        </View>
        <AppText variant="body" color="secondary" align="center">
          Your {role.title.toLowerCase()} dashboard is coming in a later release. Your account is ready.
        </AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.sm, paddingHorizontal: spacing.md },
  rolePill: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: spacing.sm, paddingVertical: 6, borderRadius: 999, borderWidth: 1 },
});
