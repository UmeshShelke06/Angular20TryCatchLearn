import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FileUploadComponent } from "../../shared/components/file-upload/file-upload";
import { DropdownSearchComponent } from "../../shared/components/dropdown-search/dropdown-search.component";

@Component({
  selector: 'app-bank-details',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    FileUploadComponent,
    DropdownSearchComponent
],
  templateUrl: './bank-details.html',
  styleUrls: ['./bank-details.css']
})
export class BankDetailsComponent {
  showResults: boolean = false;
  isConfirmed: boolean = false;
  selectedAccount: string = '146XXXXXXXXX94';

  yearsOptions = [
    { value: '2020', label: '2020' },
    { value: '2021', label: '2021' },
    { value: '2022', label: '2022' },
    { value: '2023', label: '2023' },
  ];

  monthsOptions = [
    { value: '1', label: 'January' },
    { value: '2', label: 'February' },
    { value: '3', label: 'March' }, 
    { value: '4', label: 'April' },
    { value: '5', label: 'May' },
    { value: '6', label: 'June' },
    { value: '7', label: 'July' },
    { value: '8', label: 'August' },
    { value: '9', label: 'September' },
    { value: '10', label: 'October' },
    { value: '11', label: 'November' },
    { value: '12', label: 'December' },
  ];

  constructor(private router: Router) { }

  onAddAccount() {
     this.showResults = false;

    console.log('Adding a new bank account...');
   
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      console.log('File selected:', file.name);
    }
  }

  onSubmit() {
     this.showResults = true;
    console.log('Processing bank details...');

  }

  onProceed() {
    if (this.isConfirmed) {
      console.log('Proceeding with confirmed bank details...');
      this.router.navigate(['/loan-dashboard']);
    }
  }

  onCancel() {
    this.showResults = false;
    this.isConfirmed = false;
  }

  navigateHome() {
    this.router.navigate(['/loan-dashboard']);
  }

  navigateLoan() {
    this.router.navigate(['/loan-dashboard']);
  }
}
