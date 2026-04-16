import { AbstractControl, AsyncValidatorFn } from '@angular/forms';
import { of, delay, map, switchMap } from 'rxjs';

export function panExistsValidator(): AsyncValidatorFn {
  return (control: AbstractControl) => {
    if (!control.value) return of(null);

    const existingPans = ['ABCDE1234F'];

    return of(control.value).pipe(
      delay(500), // debounce-like behavior
      switchMap((value: string) =>
        of(existingPans.includes(value.toUpperCase())
          ? { panExists: true }
          : null
        )
      )
    );
  };
}