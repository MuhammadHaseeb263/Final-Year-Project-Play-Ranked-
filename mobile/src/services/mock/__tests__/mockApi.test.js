/**
 * Characterisation tests for the auth and profile data layer (mock API).
 * Written BEFORE the v2.0 refactoring (SCRUM-38, SCRUM-39) and run unchanged after it,
 * to show that the behaviour did not change.
 */
import { before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { mockAuthApi, mockUserApi } from '../mockApi';
import { tokenStorage } from '../../storage/tokenStorage';

const DEMO = { email: 'ali.raza@gmail.com', password: 'Playranked@1', otp: '123456' };

async function rejectsWith(promise, code) {
  await assert.rejects(promise, (error) => error.code === code);
}

describe('register (US-01)', () => {
  it('creates a LOCAL account with a clean email and returns a session', async () => {
    const result = await mockAuthApi.register({ fullName: '  Sara Khan ', email: ' Sara.Khan@Gmail.com ', password: 'Strong@123', role: 'PLAYER' });
    assert.equal(result.user.email, 'sara.khan@gmail.com');
    assert.equal(result.user.fullName, 'Sara Khan');
    assert.equal(result.user.authProvider, 'LOCAL');
    assert.equal(result.user.profileCompleted, false);
    assert.equal(result.user.searchRadiusKm, 10);
    assert.equal('password' in result.user, false);
    assert.match(result.tokens.accessToken, /^mock-access\./);
  });
  it('rejects a duplicate email (any case / spaces) with a field error on "email"', async () => {
    await assert.rejects(
      mockAuthApi.register({ fullName: 'Ali', email: ' ALI.RAZA@gmail.com', password: 'Strong@123', role: 'PLAYER' }),
      (error) => error.code === 'EMAIL_TAKEN' && error.status === 409 && error.fieldErrors.email === 'An account with this email already exists',
    );
  });
});

describe('login (US-03)', () => {
  it('signs in the demo account, ignoring email case and spaces', async () => {
    const result = await mockAuthApi.login({ email: ' Ali.Raza@Gmail.com ', password: DEMO.password });
    assert.equal(result.user.username, 'ali.raza');
  });
  it('rejects a wrong password with one generic message and no field errors', async () => {
    await assert.rejects(
      mockAuthApi.login({ email: DEMO.email, password: 'wrong' }),
      (error) => error.code === 'INVALID_CREDENTIALS' && error.status === 401 && error.message === 'Incorrect email or password' && Object.keys(error.fieldErrors).length === 0,
    );
  });
  it('rejects an unknown email with the same generic message', async () => {
    await rejectsWith(mockAuthApi.login({ email: 'nobody@gmail.com', password: DEMO.password }), 'INVALID_CREDENTIALS');
  });
});

describe('Google sign-in (US-02, demo token)', () => {
  it('first sign-in creates a GOOGLE account, the second opens the same one', async () => {
    const first = await mockAuthApi.googleSignIn({ idToken: 'demo:ayesha.khan@gmail.com:Ayesha Khan' });
    const second = await mockAuthApi.googleSignIn({ idToken: 'demo:ayesha.khan@gmail.com:Ayesha Khan' });
    assert.equal(first.isNewUser, true);
    assert.equal(first.user.authProvider, 'GOOGLE');
    assert.equal(second.isNewUser, false);
    assert.equal(second.user.id, first.user.id);
  });
});

describe('password recovery (US-04)', () => {
  it('unknown email -> field error on "email"', async () => {
    await assert.rejects(
      mockAuthApi.requestPasswordReset({ email: 'nobody@gmail.com', method: 'OTP' }),
      (error) => error.code === 'EMAIL_NOT_FOUND' && error.fieldErrors.email === 'No account found with this email',
    );
  });
  it('wrong OTP -> INVALID_OTP', async () => {
    await rejectsWith(mockAuthApi.verifyResetOtp({ email: DEMO.email, otp: '000000' }), 'INVALID_OTP');
  });
  it('right OTP -> reset token -> new password works once, old one stops working', async () => {
    await mockAuthApi.requestPasswordReset({ email: 'sara.khan@gmail.com', method: 'OTP' });
    const { resetToken } = await mockAuthApi.verifyResetOtp({ email: 'sara.khan@gmail.com', otp: DEMO.otp });
    await mockAuthApi.resetPassword({ resetToken, password: 'Newpass@456' });
    await rejectsWith(mockAuthApi.resetPassword({ resetToken, password: 'Again@789' }), 'INVALID_RESET_TOKEN');
    await rejectsWith(mockAuthApi.login({ email: 'sara.khan@gmail.com', password: 'Strong@123' }), 'INVALID_CREDENTIALS');
    const result = await mockAuthApi.login({ email: 'sara.khan@gmail.com', password: 'Newpass@456' });
    assert.equal(result.user.email, 'sara.khan@gmail.com');
  });
});

describe('profile (US-05)', () => {
  before(async () => {
    const { tokens } = await mockAuthApi.login({ email: DEMO.email, password: DEMO.password });
    await tokenStorage.saveTokens(tokens);
  });
  it('getMe returns the signed-in user without the password', async () => {
    const me = await mockUserApi.getMe();
    assert.equal(me.email, DEMO.email);
    assert.equal('password' in me, false);
  });
  it('updateMe changes only the fields sent', async () => {
    const updated = await mockUserApi.updateMe({ bio: 'Padel every Sunday' });
    assert.equal(updated.bio, 'Padel every Sunday');
    assert.equal(updated.dateOfBirth, '2002-04-21');
  });
  it('rejects a username used by someone else with a field error', async () => {
    const other = await mockAuthApi.register({ fullName: 'Bilal', email: 'bilal@gmail.com', password: 'Strong@123', role: 'PLAYER' });
    await tokenStorage.saveTokens(other.tokens);
    await assert.rejects(
      mockUserApi.updateMe({ username: 'ali.raza' }),
      (error) => error.code === 'USERNAME_TAKEN' && error.fieldErrors.username === 'This username is taken',
    );
    assert.deepEqual(await mockUserApi.checkUsername('ali.raza'), { available: false });
    assert.deepEqual(await mockUserApi.checkUsername('bilal.new'), { available: true });
  });
  it('signed-out calls fail with UNAUTHORIZED', async () => {
    await tokenStorage.clear();
    await rejectsWith(mockUserApi.getMe(), 'UNAUTHORIZED');
  });
});
