import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import Icon from './Icon';
import { getInitials } from '../../utils/format';
import { colors, fontFamily } from '../../theme';

/**
 * Round avatar: photo, or initials when there is no photo.
 * `dashed` shows the empty upload state (S10); `onEdit` adds the camera badge.
 */
export default function Avatar({ uri, name = '', size = 40, ring = false, dashed = false, onEdit }) {
  const content = uri ? (
    <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 2 }} />
  ) : dashed ? (
    <Icon name="person-outline" size={size * 0.4} color={colors.lime} />
  ) : (
    <AppText style={{ fontFamily: fontFamily.headingBold, fontSize: size * 0.36, color: colors.onLime }}>
      {getInitials(name) || '?'}
    </AppText>
  );

  const avatar = (
    <View
      style={[
        styles.base,
        { width: size, height: size, borderRadius: size / 2 },
        !uri && !dashed && styles.initialsBackground,
        dashed && styles.dashed,
        ring && styles.ring,
      ]}
    >
      {content}
      {onEdit && (
        <View style={styles.badge}>
          <Icon name="camera" size={16} color={colors.onLime} />
        </View>
      )}
    </View>
  );

  if (!onEdit) return avatar;
  return (
    <Pressable onPress={onEdit} accessibilityRole="button" accessibilityLabel="Change profile picture">
      {avatar}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface2 },
  initialsBackground: { backgroundColor: colors.lime },
  dashed: { borderWidth: 2, borderStyle: 'dashed', borderColor: colors.lime },
  ring: { borderWidth: 3, borderColor: colors.lime },
  badge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.lime,
    borderWidth: 3,
    borderColor: colors.midnight,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
