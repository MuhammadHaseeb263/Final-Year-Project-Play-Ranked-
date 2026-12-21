import { toProfilePayload } from './profileMapper';
import { hasChanges } from '../../utils/profile';

/**
 * The one way a profile is saved, used by Edit Profile (S46) and Profile Setup step 3 (S12):
 * send the changed fields (if any), then the new picture (if any), and return the updated user.
 *
 * @param {{ updateMe: Function, uploadAvatar: Function }} api  where to save (AuthContext or userService)
 * @param {{ changes?: object, avatarFile?: object|null }} update
 */
export async function persistProfile(api, { changes = {}, avatarFile = null }) {
  let updatedUser = null;
  if (hasChanges(changes)) updatedUser = await api.updateMe(toProfilePayload(changes));
  if (avatarFile) updatedUser = await api.uploadAvatar(avatarFile);
  return updatedUser;
}
