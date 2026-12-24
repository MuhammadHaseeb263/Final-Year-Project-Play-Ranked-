/**
 * SCRUM-26: registration (US-01 / AC-01) – validation rules and account creation.
 * Valid details create an account; invalid or missing details give a message under the field.
 */
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { validateSignUpForm } from '../../../utils/validation';
import { mockAuthApi } from '../../../services/mock/mockApi';

const valid = { fullName: 'Zain Ahmed', email: 'zain@gmail.com', password: 'Strong@123', confirmPassword: 'Strong@123', acceptedTerms: true };
const errorsFor = (changes) => validateSignUpForm({ ...valid, ...changes });

describe('sign-up validation rules (AC-01)', () => {
  it('1. valid details pass', () => assert.deepEqual(errorsFor({}), {}));
  it('2. missing full name', () => assert.equal(errorsFor({ fullName: '  ' }).fullName, 'Full name is required'));
  it('3. full name with digits', () => assert.ok(errorsFor({ fullName: 'Zain 2' }).fullName));
  it('4. missing email', () => assert.equal(errorsFor({ email: '' }).email, 'Email is required'));
  for (const bad of ['zain', 'zain@', 'zain@gmail', 'zain gmail.com', '@gmail.com']) {
    it(`5. malformed email "${bad}"`, () => assert.equal(errorsFor({ email: bad }).email, 'Enter a valid email'));
  }
  for (const [why, weak] of [['too short', 'Ab@1'], ['no uppercase', 'strong@123'], ['no number', 'Strong@abc'], ['no symbol', 'Strong123']]) {
    it(`6. weak password: ${why}`, () => assert.equal(errorsFor({ password: weak, confirmPassword: weak }).password, 'Password does not meet all the rules'));
  }
  it("7. passwords don't match", () => assert.equal(errorsFor({ confirmPassword: 'Strong@124' }).confirmPassword, "Passwords don't match"));
  it('8. terms not accepted', () => assert.ok(errorsFor({ acceptedTerms: false }).acceptedTerms));
});

describe('account creation (AC-01)', () => {
  it('9. valid details create one PLAYER account and sign it in', async () => {
    const { user, tokens } = await mockAuthApi.register({ fullName: 'Zain Ahmed', email: 'zain@gmail.com', password: 'Strong@123', role: 'PLAYER' });
    assert.equal(user.role, 'PLAYER');
    assert.ok(tokens.accessToken && tokens.refreshToken);
  });
  it('10. the same email again (any case) is refused and no second account is made', async () => {
    await assert.rejects(mockAuthApi.register({ fullName: 'Z', email: 'ZAIN@gmail.com', password: 'Strong@123', role: 'PLAYER' }), (e) => e.code === 'EMAIL_TAKEN');
    const { user } = await mockAuthApi.login({ email: 'zain@gmail.com', password: 'Strong@123' });
    assert.equal(user.fullName, 'Zain Ahmed');
  });
  it('11. the password is never returned to the app', async () => {
    const { user } = await mockAuthApi.register({ fullName: 'Hina', email: 'hina@gmail.com', password: 'Strong@123', role: 'ORGANIZER' });
    assert.equal('password' in user, false);
    assert.equal(user.role, 'ORGANIZER');
  });
});
