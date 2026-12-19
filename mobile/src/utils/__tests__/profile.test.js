import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { diffChanges, formatDateInput, toggleSlot } from '../profile';

describe('profile helpers', () => {
  it('toggles availability slots and drops empty days', () => {
    const on = toggleSlot({}, 'sat', 'morning');
    assert.deepEqual(on, { sat: ['morning'] });
    assert.deepEqual(toggleSlot(on, 'sat', 'morning'), {});
  });
  it('formats typed digits as DD/MM/YYYY', () => {
    assert.equal(formatDateInput('2104'), '21/04');
    assert.equal(formatDateInput('21a04-20021'), '21/04/2002');
  });
  it('returns only changed fields', () => {
    const original = { fullName: 'Ali', bio: '', sports: [{ sportId: 'padel' }] };
    const edited = { fullName: 'Ali', bio: 'Hi', sports: [{ sportId: 'padel' }] };
    assert.deepEqual(diffChanges(original, edited, ['fullName', 'bio', 'sports']), { bio: 'Hi' });
  });
});
