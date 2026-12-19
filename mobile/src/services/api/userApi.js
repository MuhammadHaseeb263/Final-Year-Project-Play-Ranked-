import { httpClient } from './httpClient';

/** Profile endpoints (backend module: src/modules/users). US-05. */
export const userApi = {
  getMe: () => httpClient.get('/users/me').then((r) => r.data.user),

  /** Partial update; send only the fields that changed. */
  updateMe: (changes) => httpClient.patch('/users/me', changes).then((r) => r.data.user),

  checkUsername: (username) =>
    httpClient.get('/users/username-availability', { params: { username } }).then((r) => r.data),

  /** file = { uri, mimeType, fileName } from expo-image-picker. Returns the updated user. */
  uploadAvatar: (file) => {
    const form = new FormData();
    form.append('avatar', { uri: file.uri, type: file.mimeType, name: file.fileName ?? 'avatar.jpg' });
    return httpClient
      .post('/users/me/avatar', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      .then((r) => r.data.user);
  },
};
