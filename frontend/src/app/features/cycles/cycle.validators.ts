import { AbstractControl, ValidationErrors } from '@angular/forms';

/** Date de fin postérieure ou égale à la date de début (même règle que l'API). */
export function dateRangeValidator(group: AbstractControl): ValidationErrors | null {
  const { startDate, endDate } = group.value;
  return startDate && endDate && endDate < startDate ? { dateRange: true } : null;
}
