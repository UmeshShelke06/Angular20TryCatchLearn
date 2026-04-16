import { AbstractControl, ValidationErrors } from '@angular/forms';

export function dateValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;

  const value = control.value;
  const dateRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

  if (!dateRegex.test(value)) {
    return { dateInvalid: true };
  }

  const [day, month, year] = value.split('/').map(Number);
  const date = new Date(year, month - 1, day);

  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return { dateInvalid: true };
  }

  // Check if future date (for DOB)
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (date > today) {
    return { futureDate: true };
  }

  return null;
}