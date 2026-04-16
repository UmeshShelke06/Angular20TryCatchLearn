import { AbstractControl, ValidationErrors } from '@angular/forms';

export function gstValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;

  const value = control.value.toUpperCase();

  // ✅ GSTIN Regex (India standard)
  const gstRegex =
    /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

  return gstRegex.test(value) ? null : { gstInvalid: true };
}