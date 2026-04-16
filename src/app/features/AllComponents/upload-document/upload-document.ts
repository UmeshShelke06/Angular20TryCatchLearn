import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatAccordion, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle } from '@angular/material/expansion';
import { FileUploadComponent } from '../../../shared/components/file-upload/file-upload';
import { CommonModule } from '@angular/common';
import { MatFormField } from '@angular/material/select';
import { MatInput } from '@angular/material/input';
import { Router } from '@angular/router';

@Component({
  selector: 'app-upload-document',
  imports: [ReactiveFormsModule, MatExpansionPanel, MatExpansionPanelHeader,
    MatExpansionPanelTitle, MatAccordion, FileUploadComponent,CommonModule, MatFormField, MatInput
  ],
  templateUrl: './upload-document.html',
  styleUrl: './upload-document.css',
})
export class UploadDocument implements OnInit{


   form!: FormGroup;

  constructor(private fb: FormBuilder, public router : Router) {


  }


  ngOnInit(){
        this.form = this.fb.group({

      quotation: [null, Validators.required],

      entity: this.fb.group({
        entityDoc: [null, Validators.required],
        entityPhoto: [null, Validators.required]
      }),

      kycList: this.fb.array([this.createKyc()]),

      udyam: [null, Validators.required]
    });
  }

  createKyc(): FormGroup {
    debugger
    return this.fb.group({
      kycType: ['', Validators.required],
      kycNumber: ['', Validators.required],
      kycFile: [null, Validators.required],
      socialFile: [null],
      photo: [null, Validators.required]
    });
  }

  get kycList(): FormArray {
    return this.form.get('kycList') as FormArray;
  }

  addKyc() {
    this.kycList.push(this.createKyc());
  }

setFile(path: string, file: File | null) {
  const control = this.form.get(path);

  if (!control) return;

  control.setValue(file);

  if (file) {
    control.markAsTouched();
  } else {
    control.reset(); // 🔥 important when removed
  }
}

removeKyc(index: number) {
  this.kycList.removeAt(index);
}

setKycFile(index: number, controlName: string, file: File | null) {
  const group = this.kycList.at(index);

  const control = group.get(controlName);

  if (!control) return;

  control.setValue(file);

  if (file) {
    control.markAsTouched();
  } else {
    control.reset(); // 🔥 important
  }
}

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    console.log(this.form.value);
  }

    navigateHome() {
    this.router.navigate(['/loan-dashboard']);
  }

  navigateLoan() {
    this.router.navigate(['/loan-dashboard']);
  }
}
