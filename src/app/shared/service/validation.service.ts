import { Injectable } from "@angular/core";
import { AbstractControl } from "@angular/forms";

@Injectable({ providedIn: 'root' })
export class ValidationService {

  getErrorMessage(control: AbstractControl | null, label: string): string {
    if (!control || !control.errors) return '';

    const errors = control.errors;

    const errorMap: any = {
      required: `${label} is required`,
      panInvalid: `Invalid PAN format`,
      panExists: `PAN already exists`,
      minlength: `${label} is too short`,
      maxlength: `${label} is too long`
    };

    return Object.keys(errors)
      .map(key => errorMap[key])
      .find(msg => msg) || `Invalid ${label}`;
  }
}