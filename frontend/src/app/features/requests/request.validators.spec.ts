import { FormControl, FormGroup } from '@angular/forms';

import { deadlineReasonValidator } from './request.validators';

function validate(desiredDeadline: string, deadlineReason: string) {
  return deadlineReasonValidator(
    new FormGroup({
      desiredDeadline: new FormControl(desiredDeadline),
      deadlineReason: new FormControl(deadlineReason),
    }),
  );
}

describe('deadlineReasonValidator', () => {
  it('accepte une demande sans échéance', () => {
    expect(validate('', '')).toBeNull();
  });

  it('refuse une échéance avec une justification trop courte', () => {
    expect(validate('2027-01-15', '   court   ')).toEqual({ deadlineReason: true });
  });

  it('accepte une échéance justifiée', () => {
    expect(validate('2027-01-15', 'Audit client en janvier')).toBeNull();
  });
});
