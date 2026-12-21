import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { toFormValues, toProfilePayload } from '../profileMapper';

describe('profileMapper', () => {
  it('maps API dates to the form format', () => {
    assert.equal(toFormValues({ dateOfBirth: '2002-04-21' }).dateOfBirth, '21/04/2002');
  });
  it('trims text and converts the date for the API', () => {
    const payload = toProfilePayload({ fullName: ' Ali Raza ', dateOfBirth: '21/04/2002' });
    assert.deepEqual(payload, { fullName: 'Ali Raza', dateOfBirth: '2002-04-21' });
  });
  it('leaves fields that were not changed out of a partial payload', () => {
    assert.deepEqual(toProfilePayload({ bio: ' Hi ' }), { bio: 'Hi' });
  });
});

describe('toFormValues defaults (characterisation, SCRUM-39)', () => {
  it('fills every field with its default when the user has no profile yet', () => {
    assert.deepEqual(toFormValues({}), {
      fullName: '',
      username: '',
      dateOfBirth: '',
      gender: '',
      city: '',
      bio: '',
      sports: [],
      availability: {},
      searchRadiusKm: 10,
      venuePreferences: [],
      location: null,
    });
  });
  it('treats null like a missing value', () => {
    const values = toFormValues({ bio: null, gender: null, searchRadiusKm: null, sports: null });
    assert.equal(values.bio, '');
    assert.equal(values.gender, '');
    assert.equal(values.searchRadiusKm, 10);
    assert.deepEqual(values.sports, []);
  });
  it('keeps real values, including 0-like ones', () => {
    const values = toFormValues({ fullName: 'Ali', searchRadiusKm: 25, bio: '', venuePreferences: ['INDOOR'] });
    assert.equal(values.fullName, 'Ali');
    assert.equal(values.searchRadiusKm, 25);
    assert.equal(values.bio, '');
    assert.deepEqual(values.venuePreferences, ['INDOOR']);
  });
});
