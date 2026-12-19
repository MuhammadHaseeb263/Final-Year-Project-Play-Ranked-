import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  validateDateOfBirth,
  validateEditProfileForm,
  validateEmail,
  validateFullName,
  validateImageFile,
  validateLoginForm,
  validateSignUpForm,
  validateUsername,
} from '../validation';

const TODAY = new Date(2026, 11, 19);

describe('validateEmail', () => {
  it('accepts a normal address', () => assert.equal(validateEmail('ali.raza@gmail.com'), ''));
  it('requires a value', () => assert.equal(validateEmail('  '), 'Email is required'));
  it('rejects a malformed address', () => assert.equal(validateEmail('ali@'), 'Enter a valid email'));
});

describe('validateFullName', () => {
  it('accepts letters, spaces and dots', () => assert.equal(validateFullName('M. Ali Raza'), ''));
  it('rejects a single letter', () => assert.notEqual(validateFullName('A'), ''));
  it('rejects digits', () => assert.notEqual(validateFullName('Ali 123'), ''));
});

describe('validateUsername', () => {
  it('accepts lowercase, dots and underscores', () => assert.equal(validateUsername('ali_raza.10'), ''));
  it('rejects uppercase and spaces', () => {
    assert.notEqual(validateUsername('Ali'), '');
    assert.notEqual(validateUsername('ali raza'), '');
  });
  it('rejects names shorter than 3', () => assert.notEqual(validateUsername('al'), ''));
});

describe('validateDateOfBirth', () => {
  it('accepts a valid adult date', () => assert.equal(validateDateOfBirth('21/04/2002', TODAY), ''));
  it('rejects the wrong format', () => assert.equal(validateDateOfBirth('2002-04-21', TODAY), 'Use the format DD/MM/YYYY'));
  it('rejects dates that do not exist', () => assert.equal(validateDateOfBirth('31/02/2002', TODAY), 'Enter a real date'));
  it('rejects future dates', () => assert.match(validateDateOfBirth('01/01/2030', TODAY), /future/));
  it('requires age 13 or more', () => {
    assert.match(validateDateOfBirth('20/12/2013', TODAY), /at least 13/);
    assert.equal(validateDateOfBirth('19/12/2013', TODAY), '');
  });
});

describe('validateImageFile (AC-05)', () => {
  it('accepts JPG and PNG', () => {
    assert.equal(validateImageFile({ mimeType: 'image/jpeg' }), '');
    assert.equal(validateImageFile({ uri: 'file:///photo.PNG' }), '');
  });
  it('rejects other types', () => {
    assert.equal(validateImageFile({ mimeType: 'image/gif' }), 'Only JPG or PNG allowed');
    assert.equal(validateImageFile({ uri: 'file:///doc.pdf' }), 'Only JPG or PNG allowed');
  });
  it('treats no file as valid (picture is optional)', () => assert.equal(validateImageFile(null), ''));
});

describe('form validators', () => {
  it('sign-up form returns no errors for valid input', () => {
    const errors = validateSignUpForm({
      fullName: 'Ali Raza',
      email: 'ali@gmail.com',
      password: 'Playranked@1',
      confirmPassword: 'Playranked@1',
      acceptedTerms: true,
    });
    assert.deepEqual(errors, {});
  });
  it('sign-up form flags mismatch and missing terms', () => {
    const errors = validateSignUpForm({
      fullName: 'Ali Raza',
      email: 'ali@gmail.com',
      password: 'Playranked@1',
      confirmPassword: 'Playranked@2',
      acceptedTerms: false,
    });
    assert.deepEqual(Object.keys(errors).sort(), ['acceptedTerms', 'confirmPassword']);
  });
  it('login form only requires a password, not a strong one', () => {
    assert.deepEqual(validateLoginForm({ email: 'ali@gmail.com', password: 'x' }), {});
  });
  it('edit profile needs at least one sport', () => {
    const errors = validateEditProfileForm({
      fullName: 'Ali Raza',
      username: 'ali.raza',
      dateOfBirth: '21/04/2002',
      gender: 'MALE',
      city: 'Gulberg, Lahore',
      bio: '',
      sports: [],
    });
    assert.deepEqual(errors, { sports: 'Pick at least one sport' });
  });
  it('edit profile rejects a bio over 150 characters', () => {
    const errors = validateEditProfileForm({
      fullName: 'Ali Raza',
      username: 'ali.raza',
      dateOfBirth: '21/04/2002',
      gender: 'MALE',
      city: 'Lahore',
      bio: 'x'.repeat(151),
      sports: [{ sportId: 'padel', skillLevel: 'PRO' }],
    });
    assert.ok(errors.bio);
  });
});
