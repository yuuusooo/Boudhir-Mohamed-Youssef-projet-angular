import { AbstractControl, ValidationErrors } from '@angular/forms';

/** Échéance saisie ⇒ justification d'au moins 10 caractères (même règle que l'API). */
export function deadlineReasonValidator(group: AbstractControl): ValidationErrors | null {
  const { desiredDeadline, deadlineReason } = group.value;
  return desiredDeadline && deadlineReason.trim().length < 10 ? { deadlineReason: true } : null;
}
