import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { Router } from '@angular/router';
import { MatExpansionModule, MatAccordion } from '@angular/material/expansion';

@Component({
  selector: 'app-basic-info',
  standalone: true,
  imports: [ 
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatExpansionModule
  ],
  templateUrl: './basic-info.html',
  styleUrl: './basic-info.css',
})
export class BasicInfo implements OnInit {
  @ViewChild(MatAccordion) accordion!: MatAccordion;
  basicInfoForm!: FormGroup;

  states = ['Maharashtra', 'Gujarat', 'Karnataka', 'Delhi'];
  citiesMap: any = {
    Maharashtra: ['Mumbai', 'Pune', 'Nagpur'],
    Gujarat: ['Ahmedabad', 'Surat', 'Vadodara'],
    Karnataka: ['Bengaluru', 'Mysuru', 'Hubli'],
    Delhi: ['New Delhi', 'North Delhi']
  };

  addressesMap: any = {
    'Mumbai': ['Nariman Point, Mumbai', 'Andheri East, Mumbai'],
    'Pune': ['Hinjewadi, Pune', 'Shivaji Nagar, Pune'],
    'Ahmedabad': ['Satellite, Ahmedabad', 'SG Highway, Ahmedabad'],
    'Bengaluru': ['MG Road, Bengaluru', 'Whitefield, Bengaluru'],
  };

  cities: string[] = [];
  addresses: string[] = [];
  totalLoanAmount: number = 0;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit() {
    this.initForm();
    this.setupValueChanges();
    this.loadDraft();
  }

  initForm() {
    this.basicInfoForm = this.fb.group({
      confirmDetails: this.fb.group({
        isRegular: ['yes', Validators.required],
        isMSME: ['yes', Validators.required]
      }),
      journeyType: ['new', Validators.required],
      branchSelection: this.fb.group({
        state: ['', Validators.required],
        city: ['', Validators.required],
        address: ['', Validators.required]
      }),
      productTypes: this.fb.group({
        ccOD: [false],
        termLoan: [false],
        lcBG: [false],
        anyOther: [false],
        anyOtherSpecify: ['']
      }),
      loanAmounts: this.fb.group({
        ccODAmount: [0],
        termLoanAmount: [0],
        lcBGAmount: [0],
        anyOtherAmount: [0]
      }),
      businessDetails: this.fb.group({
        name: ['', Validators.required],
        incorporationDate: ['', Validators.required]
      }),
      termLoanDetails: this.fb.array([])
    });
  }

  get termLoanDetails(): FormArray {
    return this.basicInfoForm.get('termLoanDetails') as FormArray;
  }

  createTermLoanRow(): FormGroup {
    return this.fb.group({
      assetType: ['', Validators.required],
      vendorName: ['', Validators.required],
      loanPurpose: ['', Validators.required],
      projectCost: [0, [Validators.required, Validators.min(1)]],
      promoterContribution: [0, Validators.required]
    });
  }

  addTermLoanRow() {
    this.termLoanDetails.push(this.createTermLoanRow());
  }

  removeTermLoanRow(index: number) {
    this.termLoanDetails.removeAt(index);
  }

  setupValueChanges() {
    // State -> City
    this.basicInfoForm.get('branchSelection.state')?.valueChanges.subscribe(state => {
      this.cities = this.citiesMap[state] || [];
      this.basicInfoForm.get('branchSelection.city')?.patchValue('');
      this.addresses = [];
    });

    // City -> Address
    this.basicInfoForm.get('branchSelection.city')?.valueChanges.subscribe(city => {
      this.addresses = this.addressesMap[city] || [];
      this.basicInfoForm.get('branchSelection.address')?.patchValue('');
    });

    // Calculate Total Loan Amount
    this.basicInfoForm.get('loanAmounts')?.valueChanges.subscribe(amounts => {
      this.totalLoanAmount = (Number(amounts.ccODAmount) || 0) + 
                            (Number(amounts.termLoanAmount) || 0) + 
                            (Number(amounts.lcBGAmount) || 0) + 
                            (Number(amounts.anyOtherAmount) || 0);
    });

    // Toggle Term Loan Details Row
    this.basicInfoForm.get('productTypes.termLoan')?.valueChanges.subscribe(isTermLoan => {
      if (isTermLoan && this.termLoanDetails.length === 0) {
        this.addTermLoanRow();
      } else if (!isTermLoan) {
        while (this.termLoanDetails.length) {
          this.termLoanDetails.removeAt(0);
        }
      }
    });

    // Auto-save to localStorage
    this.basicInfoForm.valueChanges.subscribe(value => {
      localStorage.setItem('loanDraft', JSON.stringify(value));
    });
  }

  loadDraft() {
    const data = localStorage.getItem('loanDraft');
    if (data) {
      const parsed = JSON.parse(data);
      
      // Handle FormArray specifically
      if (parsed.termLoanDetails?.length) {
        parsed.termLoanDetails.forEach(() => this.addTermLoanRow());
      }
      
      this.basicInfoForm.patchValue(parsed);
    }
  }

  submit() {
    if (this.basicInfoForm.valid) {
      console.log('Final Submission Data:', this.basicInfoForm.value);
      localStorage.removeItem('loanDraft');
      alert('Form Submitted Successfully!');
      this.router.navigate(['/loan-dashboard']);
    } else {
      this.basicInfoForm.markAllAsTouched();
      alert('Please fill all required fields correctly.');
    }
  }

  onBack() {
    console.log('Back clicked');
  }
}

