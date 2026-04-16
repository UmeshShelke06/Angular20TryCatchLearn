import { AbstractControl, ValidationErrors } from '@angular/forms';

export function panValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;

  const value = control.value.toUpperCase();
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

  return panRegex.test(value) ? null : { panInvalid: true };
}