import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, BottomSheet, Chip, SheetOption } from '../../../components';
import SkillLevelRow from './SkillLevelRow';
import useSportsSelection from '../hooks/useSportsSelection';
import { getSport, SPORTS } from '../../../constants/sports';
import { spacing } from '../../../theme';

/** S46: favourite sports as removable chips + skill rows, with an "Add sport" chip. */
export default function SportChipsEditor({ sports, onChange, error }) {
  const [adding, setAdding] = useState(false);
  const { isSelected, toggle, setSkill } = useSportsSelection(sports, onChange);
  const available = SPORTS.filter((sport) => !isSelected(sport.id));

  const add = (sportId) => {
    toggle(sportId);
    setAdding(false);
  };

  return (
    <View style={styles.container}>
      <AppText variant="label" color="secondary">
        Favourite sports
      </AppText>
      <View style={styles.chips}>
        {sports.map((sport) => (
          <SelectedSportChip key={sport.sportId} sportId={sport.sportId} onRemove={() => toggle(sport.sportId)} />
        ))}
        {available.length > 0 && <Chip label="Add sport" icon="add" onPress={() => setAdding(true)} />}
      </View>
      {error ? (
        <AppText variant="caption" color="error">
          {error}
        </AppText>
      ) : null}
      {sports.map((sport) => (
        <SkillLevelRow key={sport.sportId} sportId={sport.sportId} skillLevel={sport.skillLevel} onChange={(level) => setSkill(sport.sportId, level)} />
      ))}
      <BottomSheet visible={adding} onClose={() => setAdding(false)} title="Add a sport">
        {available.map((sport) => (
          <SheetOption key={sport.id} icon={sport.icon} label={sport.name} onPress={() => add(sport.id)} />
        ))}
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
});

function SelectedSportChip({ sportId, onRemove }) {
  const { name, icon } = getSport(sportId);
  return <Chip label={name} icon={icon} selected onRemove={onRemove} />;
}
