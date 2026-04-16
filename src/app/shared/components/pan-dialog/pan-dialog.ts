import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  AbstractControl,
  ValidationErrors,
  ReactiveFormsModule
} from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { ValidationService } from '../../service/validation.service';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { panValidator } from '../../validators/pan.validator';
import { panExistsValidator } from '../../async-validators/async-validators';
import { Router } from '@angular/router';


@Component({
  selector: 'app-pan-dialog',
  standalone: true,
  imports : [MatFormFieldModule, MatInputModule, CommonModule, ReactiveFormsModule],
  templateUrl: './pan-dialog.html',
  styleUrl: './pan-dialog.css',
})
export class PanDialog implements OnInit {

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<PanDialog>,
    public validation: ValidationService,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  private initForm() {
    this.form = this.fb.group({
      pan: [
        '',
        {
          validators: [Validators.required, panValidator],
          asyncValidators: [panExistsValidator()],
          updateOn: 'change'
        }
      ]
    });

    // 🔥 Smart debounce validation
    this.panControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(() => {
        this.panControl.markAsTouched();
        this.panControl.updateValueAndValidity({ onlySelf: true });
      });
  }

  get panControl() {
    return this.form.get('pan')!;
  }

  // 🔥 Auto uppercase (best version)
  toUpperCase(event: Event) {
    const input = event.target as HTMLInputElement;
    const value = input.value.toUpperCase();

    if (value !== this.panControl.value) {
      this.panControl.setValue(value, { emitEvent: false });
    }
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.dialogRef.close(this.panControl.value);
  }
}