import { useCallback } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { validateImageFile } from '../utils/validation';

/**
 * Picks a square profile photo from the camera or gallery.
 * Resolves to { file } on success, { error } for permission or type problems, or {} when cancelled.
 */
const PICKER_OPTIONS = { mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.8 };

export default function useImagePicker() {
  const pick = useCallback(async (source) => {
    const isCamera = source === 'camera';
    const permission = isCamera
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      return { error: `Allow ${isCamera ? 'camera' : 'photo'} access in Settings to set a picture` };
    }

    const result = isCamera
      ? await ImagePicker.launchCameraAsync(PICKER_OPTIONS)
      : await ImagePicker.launchImageLibraryAsync(PICKER_OPTIONS);
    if (result.canceled) return {};

    const [asset] = result.assets;
    const file = { uri: asset.uri, mimeType: asset.mimeType, fileName: asset.fileName };
    const error = validateImageFile(file);
    return error ? { error } : { file };
  }, []);

  return {
    takePhoto: useCallback(() => pick('camera'), [pick]),
    chooseFromGallery: useCallback(() => pick('gallery'), [pick]),
  };
}
