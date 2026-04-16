import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

// ✅ CORRECT MATERIAL IMPORTS
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

@Component({
  selector: 'app-one-form',
  standalone: true,
  templateUrl: './one-form.html',
  styleUrls: ['./one-form.css'],
  imports: [
    ReactiveFormsModule,

    // ✅ MATERIAL MODULES
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatRadioModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule
  ]
})
export class OneForm implements OnInit {

  // form!: FormGroup;

  displayedColumns = ['sr', 'name', 'amount', 'type'];

  existingLoans = [
    { name: 'HDFC Bank', amount: '5,00,000', type: 'Term Loan' },
    { name: 'SBI', amount: '3,00,000', type: 'CC' }
  ];

  constructor(private fb: FormBuilder, public router : Router) {
    // ✅ CREATE FORM (IMPORTANT)

  }

  ngOnInit() {
    // this.form = this.fb.group({

      
    //   guarantorName: [''],
    //   address1: [''],
    //   pincode: [''],
    //   country: [''],
    //   state: [''],
    //   city: [''],
    //   district: [''],
    //   netWorth: [''],
    
    //   msme: ['']
    // });
  }

  addLoan() {
    console.log('Add loan clicked');
  }

    navigateHome() {
    this.router.navigate(['/loan-dashboard']);
  }

  navigateLoan() {
    this.router.navigate(['/loan-dashboard']);
  }
}