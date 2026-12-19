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
