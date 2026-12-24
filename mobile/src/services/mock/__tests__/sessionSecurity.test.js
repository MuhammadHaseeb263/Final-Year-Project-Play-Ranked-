/** SCRUM-27 acceptance tests on the mock API: lockout after 5 failed logins, 60-minute access tokens. */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { mockAuthApi, mockUserApi } from '../mockApi';
import { clock } from '../clock';
import { tokenStorage } from '../../storage/tokenStorage';
import { withTokenRefresh } from '../../session/withTokenRefresh';

const MIN = 60000;
let time = Date.now();
clock.now = () => time;
const advance = (ms) => { time += ms; };
const DEMO = { email: 'ali.raza@gmail.com', password: 'Playranked@1' };

describe('AC-2: lock after 5 failed logins for 15 minutes', () => {
  it('5 wrong passwords lock the account, even the right password is refused, with a generic message', async () => {
    for (let i = 0; i < 5; i++) await assert.rejects(mockAuthApi.login({ email: DEMO.email, password: 'nope' }), (e) => e.code === 'INVALID_CREDENTIALS');
    await assert.rejects(mockAuthApi.login(DEMO), (e) => e.code === 'ACCOUNT_LOCKED' && e.status === 429 && e.message === 'Too many attempts. Try again in 15 minutes.');
  });
  it('the email is locked however it is typed', async () => {
    await assert.rejects(mockAuthApi.login({ email: ' ALI.RAZA@gmail.com ', password: DEMO.password }), (e) => e.code === 'ACCOUNT_LOCKED');
  });
  it('after 15 minutes the right password works again', async () => {
    advance(15 * MIN);
    const { user } = await mockAuthApi.login(DEMO);
    assert.equal(user.email, DEMO.email);
  });
});

describe('AC-1: access token expires after 60 minutes and can be renewed', () => {
  it('a token works for 60 minutes, then calls fail with TOKEN_EXPIRED', async () => {
    const { tokens } = await mockAuthApi.login(DEMO);
    await tokenStorage.saveTokens(tokens);
    advance(59 * MIN);
    assert.equal((await mockUserApi.getMe()).email, DEMO.email);
    advance(2 * MIN);
    await assert.rejects(mockUserApi.getMe(), (e) => e.status === 401 && e.code === 'TOKEN_EXPIRED');
  });
  it('withTokenRefresh renews the pair once and retries the call', async () => {
    let expired = 0;
    const userService = withTokenRefresh(mockUserApi, { refresh: mockAuthApi.refresh, onExpired: () => { expired += 1; } });
    const me = await userService.getMe();
    assert.equal(me.email, DEMO.email);
    assert.equal(expired, 0);
    const { accessToken } = await tokenStorage.getTokens();
    assert.ok(Number(accessToken.split('.')[2]) > time);
  });
  it('if renewing fails, tokens are cleared and the user is signed out', async () => {
    let expired = 0;
    const userService = withTokenRefresh(mockUserApi, { refresh: mockAuthApi.refresh, onExpired: () => { expired += 1; } });
    await tokenStorage.saveTokens({ accessToken: 'mock-access.u1.0', refreshToken: 'bad-token' });
    await assert.rejects(userService.getMe(), (e) => e.code === 'TOKEN_EXPIRED');
    assert.equal(expired, 1);
    assert.deepEqual(await tokenStorage.getTokens(), { accessToken: null, refreshToken: null });
  });
});
