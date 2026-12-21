import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { persistProfile } from '../persistProfile';

/** A fake api that records what it was asked to do. */
function fakeApi() {
  const calls = [];
  return {
    calls,
    updateMe: async (body) => { calls.push(['updateMe', body]); return { id: 'u1', ...body }; },
    uploadAvatar: async (file) => { calls.push(['uploadAvatar', file.uri]); return { id: 'u1', avatarUrl: file.uri }; },
  };
}

describe('persistProfile (SCRUM-39)', () => {
  it('sends only the mapped changes, then the picture, and returns the last result', async () => {
    const api = fakeApi();
    const result = await persistProfile(api, { changes: { bio: ' Hi ', dateOfBirth: '21/04/2002' }, avatarFile: { uri: 'file:///me.png' } });
    assert.deepEqual(api.calls, [['updateMe', { bio: 'Hi', dateOfBirth: '2002-04-21' }], ['uploadAvatar', 'file:///me.png']]);
    assert.equal(result.avatarUrl, 'file:///me.png');
  });
  it('skips updateMe when nothing changed', async () => {
    const api = fakeApi();
    await persistProfile(api, { avatarFile: { uri: 'file:///me.png' } });
    assert.deepEqual(api.calls.map(([name]) => name), ['uploadAvatar']);
  });
  it('does nothing and returns null with no changes and no picture', async () => {
    const api = fakeApi();
    assert.equal(await persistProfile(api, {}), null);
    assert.equal(api.calls.length, 0);
  });
});
