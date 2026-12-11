import { FormControl, FormGroup } from '@angular/forms';

import { dateRangeValidator } from './cycle.validators';

function group(startDate: string, endDate: string) {
  return new FormGroup(
    { startDate: new FormControl(startDate), endDate: new FormControl(endDate) },
    { validators: dateRangeValidator },
  );
}

describe('dateRangeValidator', () => {
  it('accepte une fin postérieure au début', () => {
    expect(group('2027-01-04', '2027-02-12').valid).toBe(true);
  });

  it('accepte une fin égale au début', () => {
    expect(group('2027-01-04', '2027-01-04').valid).toBe(true);
  });

  it('refuse une fin antérieure au début', () => {
    expect(group('2027-02-12', '2027-01-04').hasError('dateRange')).toBe(true);
  });

  it('ne dit rien tant qu\'une date manque', () => {
    expect(group('2027-02-12', '').valid).toBe(true);
  });
});
