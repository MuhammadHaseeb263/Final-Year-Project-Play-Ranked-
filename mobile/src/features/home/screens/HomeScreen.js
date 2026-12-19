import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppText, Avatar, Button, Card, Icon, Screen } from '../../../components';
import QuickAction from '../components/QuickAction';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import { getSport } from '../../../constants/sports';
import { getFirstName, getGreeting } from '../../../utils/format';
import { ROUTES } from '../../../navigation/routes';
import { colors, gradients, radius, spacing } from '../../../theme';

const QUICK_ACTIONS = [
  { key: 'match', icon: 'flash-outline', label: 'Find match', accent: colors.lime, feature: 'Matchmaking' },
  { key: 'venue', icon: 'location-outline', label: 'Book venue', accent: colors.orange, feature: 'Venue booking' },
  { key: 'tournament', icon: 'trophy-outline', label: 'Tournaments', accent: colors.violet, feature: 'Tournaments' },
  { key: 'leaderboard', icon: 'podium-outline', label: 'Leaderboard', accent: colors.blue, feature: 'Leaderboards' },
];

/**
 * S13 Home, Epic 1 version: greeting, location, Play-now card and empty states.
 * Live match, rating and venue data arrive with later epics.
 */
export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const soon = (feature) => () => showToast(`${feature} arrives in a later epic`, 'info');
  const primarySport = user.sports[0] ? getSport(user.sports[0].sportId) : null;

  return (
    <Screen edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <AppText variant="body" color="secondary">
            {getGreeting()},
          </AppText>
          <AppText variant="h1">{getFirstName(user.fullName)} 👋</AppText>
          <Pressable style={styles.locationChip} onPress={soon('Changing location')}>
            <Icon name="location" size={14} color={colors.lime} />
            <AppText variant="caption" color="secondary">
              {user.location?.label || user.city}
            </AppText>
          </Pressable>
        </View>
        <Pressable onPress={() => navigation.navigate(ROUTES.PROFILE_TAB)} accessibilityLabel="Open profile">
          <Avatar uri={user.avatarUrl} name={user.fullName} size={48} ring />
        </Pressable>
      </View>

      <LinearGradient colors={gradients.voltRush} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.playCard}>
        <AppText variant="h2" color="onLime">
          Ready to play?
        </AppText>
        <AppText variant="body" color="onLime">
          Find {primarySport ? `a ${primarySport.name.toLowerCase()}` : 'an'} opponent near you within {user.searchRadiusKm} km.
        </AppText>
        <Button title="Play now" variant="light" icon="flash" fullWidth={false} onPress={() => navigation.navigate(ROUTES.PLAY)} style={styles.playButton} />
      </LinearGradient>

      <View style={styles.actions}>
        {QUICK_ACTIONS.map((action) => (
          <QuickAction key={action.key} icon={action.icon} label={action.label} accent={action.accent} onPress={soon(action.feature)} />
        ))}
      </View>

      <AppText variant="h3" style={styles.sectionTitle}>
        Upcoming
      </AppText>
      <Card style={styles.empty}>
        <Icon name="calendar-clear-outline" size={32} color={colors.textMuted} />
        <AppText variant="bodyMedium">No match scheduled</AppText>
        <AppText variant="caption" color="secondary" align="center">
          Find a player at your level and lock in a time.
        </AppText>
        <Button title="Find one" variant="secondary" onPress={() => navigation.navigate(ROUTES.PLAY)} />
      </Card>

      <AppText variant="h3" style={styles.sectionTitle}>
        Your rating
      </AppText>
      <Card style={styles.rating}>
        <View style={styles.ratingIcon}>
          <Icon name="stats-chart" size={22} color={colors.blue} />
        </View>
        <View style={styles.ratingText}>
          <AppText variant="bodyMedium">Unrated</AppText>
          <AppText variant="caption" color="secondary">
            Play your first verified match to get a rating.
          </AppText>
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', paddingTop: spacing.sm, marginBottom: spacing.lg },
  headerText: { gap: 2, flex: 1 },
  locationChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.border,
  },
  playCard: { borderRadius: radius.card, padding: spacing.lg, gap: spacing.xs },
  playButton: { marginTop: spacing.sm, alignSelf: 'flex-start' },
  actions: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  sectionTitle: { marginTop: spacing.lg, marginBottom: spacing.sm },
  empty: { alignItems: 'center', gap: spacing.xs, paddingVertical: spacing.lg },
  rating: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  ratingIcon: { width: 44, height: 44, borderRadius: 14, backgroundColor: `${colors.blue}22`, alignItems: 'center', justifyContent: 'center' },
  ratingText: { flex: 1, gap: 2 },
});
