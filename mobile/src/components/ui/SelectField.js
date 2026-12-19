import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import Icon from './Icon';
import TextField from './TextField';
import BottomSheet from './BottomSheet';
import SheetOption from './SheetOption';
import { colors, radius, sizes, spacing } from '../../theme';

/** Searchable dropdown that opens a bottom sheet (used for City on S10 and S46). */
export default function SelectField({ label, value, options, onChange, placeholder = 'Select', error, searchable = true }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () => options.filter((option) => option.toLowerCase().includes(query.trim().toLowerCase())),
    [options, query],
  );

  const choose = (option) => {
    onChange(option);
    setOpen(false);
    setQuery('');
  };

  return (
    <View style={styles.wrapper}>
      {label && (
        <AppText variant="label" color="secondary" style={styles.label}>
          {label}
        </AppText>
      )}
      <Pressable
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={label}
        style={[styles.field, error && { borderColor: colors.error }]}
      >
        <Icon name="location-outline" size={20} color={colors.textMuted} />
        <AppText variant="body" color={value ? 'primary' : 'muted'} style={styles.value}>
          {value || placeholder}
        </AppText>
        <Icon name="chevron-down" size={20} color={colors.textMuted} />
      </Pressable>
      {error ? (
        <AppText variant="caption" color="error" style={styles.error}>
          {error}
        </AppText>
      ) : null}

      <BottomSheet visible={open} onClose={() => setOpen(false)} title={label}>
        {searchable && (
          <TextField
            placeholder="Search"
            leftIcon="search"
            value={query}
            onChangeText={setQuery}
            style={styles.search}
          />
        )}
        <FlatList
          data={filtered}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <SheetOption label={item} selected={item === value} onPress={() => choose(item)} />
          )}
          ListEmptyComponent={
            <AppText variant="body" color="muted" align="center" style={styles.empty}>
              No matches for “{query}”
            </AppText>
          }
        />
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignSelf: 'stretch' },
  label: { marginBottom: spacing.xs },
  field: {
    height: sizes.inputHeight,
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface2,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  value: { flex: 1 },
  error: { marginTop: 6 },
  search: { marginBottom: spacing.sm },
  empty: { padding: spacing.lg },
});
