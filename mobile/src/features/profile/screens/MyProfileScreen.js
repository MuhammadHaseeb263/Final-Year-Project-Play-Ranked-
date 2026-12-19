import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText, Avatar, Card, ConfirmDialog, Icon, Screen } from '../../../components';
import ProfileMenuItem from '../components/ProfileMenuItem';
import SportRatingCard from '../components/SportRatingCard';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import { ROUTES } from '../../../navigation/routes';
import { colors, radius, spacing } from '../../../theme';

const STATS = [
  { key: 'played', label: 'Played' },
  { key: 'won', label: 'Won' },
  { key: 'winRate', label: 'Win rate' },
];

/** S45 My Profile: header, sport rating cards, stats and menu. Match data arrives with EP-02/EP-04. */
export default function MyProfileScreen({ navigation }) {
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const [confirmLogout, setConfirmLogout] = useState(false);
  const insets = useSafeAreaInsets();
  const soon = (feature) => () => showToast(`${feature} arrives in a later epic`, 'info');

  return (
    // The gradient header runs under the status bar, so the screen handles the top inset itself.
    <Screen padded={false} edges={[]}>
      <LinearGradient colors={[colors.violet, colors.midnight]} style={[styles.header, { paddingTop: insets.top }]}>
        <View style={styles.headerActions}>
          <Pressable onPress={soon('Settings')} hitSlop={10} accessibilityLabel="Settings">
            <Icon name="settings-outline" />
          </Pressable>
          <Pressable onPress={() => navigation.navigate(ROUTES.EDIT_PROFILE)} hitSlop={10} accessibilityLabel="Edit profile">
            <Icon name="create-outline" />
          </Pressable>
        </View>
        <Avatar uri={user.avatarUrl} name={user.fullName} size={96} ring />
        <AppText variant="h2">{user.fullName}</AppText>
        <AppText variant="body" color="secondary">
          @{user.username} · {user.city}
        </AppText>
        {user.bio ? (
          <AppText variant="body" color="secondary" align="center" style={styles.bio}>
            {user.bio}
          </AppText>
        ) : null}
      </LinearGradient>

      <View style={styles.body}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.ratings}>
          {user.sports.map((sport) => (
            <SportRatingCard key={sport.sportId} sportId={sport.sportId} skillLevel={sport.skillLevel} />
          ))}
        </ScrollView>

        <View style={styles.stats}>
          {STATS.map((stat) => (
            <Card key={stat.key} style={styles.statTile}>
              <AppText variant="number" style={styles.statNumber}>
                {stat.key === 'winRate' ? '–' : 0}
              </AppText>
              <AppText variant="caption" color="secondary">
                {stat.label}
              </AppText>
            </Card>
          ))}
        </View>

        <Card style={styles.menu}>
          <ProfileMenuItem icon="create-outline" label="Edit profile" onPress={() => navigation.navigate(ROUTES.EDIT_PROFILE)} />
          <ProfileMenuItem icon="people-outline" label="Friends" onPress={soon('Friends')} />
          <ProfileMenuItem icon="time-outline" label="Match History" onPress={soon('Match history')} />
          <ProfileMenuItem icon="calendar-outline" label="My Bookings" onPress={soon('Bookings')} />
          <ProfileMenuItem icon="log-out-outline" label="Log out" destructive onPress={() => setConfirmLogout(true)} />
        </Card>
      </View>

      <ConfirmDialog
        visible={confirmLogout}
        title="Log out?"
        message="You'll need to sign in again to find matches."
        confirmLabel="Log out"
        destructive
        onCancel={() => setConfirmLogout(false)}
        onConfirm={() => {
          setConfirmLogout(false);
          logout();
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', gap: spacing.xs, paddingHorizontal: spacing.screenX, paddingBottom: spacing.lg },
  headerActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: spacing.md, alignSelf: 'stretch', paddingVertical: spacing.sm },
  bio: { marginTop: spacing.xxs },
  body: { gap: spacing.md, paddingHorizontal: spacing.screenX },
  ratings: { gap: spacing.sm },
  stats: { flexDirection: 'row', gap: spacing.sm },
  statTile: { flex: 1, alignItems: 'center', paddingVertical: spacing.sm },
  statNumber: { fontSize: 32, lineHeight: 36, color: colors.lime },
  menu: { padding: 0, overflow: 'hidden', borderRadius: radius.card },
});
