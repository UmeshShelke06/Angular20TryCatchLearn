import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatOptionModule } from '@angular/material/core';


import { MatAccordion, MatExpansionModule, MatExpansionPanel, MatExpansionPanelHeader } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';
import { AssociateItem } from '../../../shared/components/associate-item/associate-item';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { MatCard } from '@angular/material/card';

@Component({
  selector: 'app-associate-form',
  standalone: true,
  imports: [MatIconModule, MatOptionModule, MatExpansionModule, MatRadioButton, MatCard,
    MatInputModule, MatSelectModule, CommonModule, ReactiveFormsModule, MatRadioGroup,
    AssociateItem
  ],
  templateUrl: './associate-form.html',
  styleUrl: './associate-form.css',
})
export class AssociateForm implements OnInit {
  form!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {

  }

  ngOnInit() {

   this.form = this.fb.group({
      hasAssociate: [true, Validators.required],
      associates: this.fb.array([])
    });

    this.addAssociate(); // Add an initial associate

  }

  get associates(): FormArray<FormGroup> {
    return this.form.get('associates') as FormArray<FormGroup>;
  }

  addAssociate() {
    const group = this.fb.group({
      name: ['', Validators.required],
      type: ['concern', Validators.required],
      pan: [''],
      gstin: ['']
    });

    this.associates.push(group);
  }

  removeAssociate(index: number) {
    this.associates.removeAt(index);
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const rawData = this.form.getRawValue();

    const payload = {
      hasAssociate: rawData.hasAssociate,
      associateCount: rawData.associates?.length || 0,

      associates: (rawData.associates || []).map((item: any) => ({
        name: item.name?.trim(),
        type: item.type,
        pan: item.pan?.toUpperCase() || null,
        gstin: item.gstin?.toUpperCase() || null
      }))
    };

    console.log('✅ FINAL PAYLOAD:', payload);
  }

  navigateHome() {
    this.router.navigate(['/dashboard']);
  }

  navigateLoan() {
    this.router.navigate(['/loan-dashboard']);
  }
}