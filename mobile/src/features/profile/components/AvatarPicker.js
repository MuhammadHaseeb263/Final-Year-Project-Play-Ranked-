import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Avatar, BottomSheet, SheetOption } from '../../../components';
import useImagePicker from '../../../hooks/useImagePicker';
import { spacing } from '../../../theme';

/**
 * Avatar with camera badge -> bottom sheet (Take photo / Choose from gallery / Remove).
 * Rejects anything that is not JPG or PNG with "Only JPG or PNG allowed" (AC-05).
 * onChange receives a file { uri, mimeType, fileName } or null when removed.
 */
export default function AvatarPicker({ uri, name, onChange, size = 112 }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');
  const { takePhoto, chooseFromGallery } = useImagePicker();

  const run = (action) => async () => {
    setOpen(false);
    const result = await action();
    setError(result.error ?? '');
    if (result.file) onChange(result.file);
  };

  const remove = () => {
    setOpen(false);
    setError('');
    onChange(null);
  };

  return (
    <View style={styles.container}>
      <Avatar uri={uri} name={name} size={size} dashed={!uri} onEdit={() => setOpen(true)} />
      {error ? (
        <AppText variant="caption" color="error" align="center">
          {error}
        </AppText>
      ) : null}
      <BottomSheet visible={open} onClose={() => setOpen(false)} title="Profile photo">
        <SheetOption icon="camera-outline" label="Take photo" onPress={run(takePhoto)} />
        <SheetOption icon="images-outline" label="Choose from gallery" onPress={run(chooseFromGallery)} />
        {uri && <SheetOption icon="trash-outline" label="Remove" destructive onPress={remove} />}
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: spacing.xs },
});
