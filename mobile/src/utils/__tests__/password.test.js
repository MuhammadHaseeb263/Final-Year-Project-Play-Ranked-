import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { getPasswordStrength, isStrongPassword } from '../password';

describe('password policy', () => {
  it('requires length, uppercase, number and symbol', () => {
    assert.equal(isStrongPassword('Playranked@1'), true);
    assert.equal(isStrongPassword('playranked@1'), false);
    assert.equal(isStrongPassword('Playranked1'), false);
    assert.equal(isStrongPassword('Pl@1'), false);
  });
  it('scores strength from 0 to 4', () => {
    assert.equal(getPasswordStrength('').label, '');
    assert.equal(getPasswordStrength('abc').score, 0);
    assert.equal(getPasswordStrength('Playranked@1').score, 4);
    assert.equal(getPasswordStrength('Playranked@1').label, 'Strong');
  });
});
