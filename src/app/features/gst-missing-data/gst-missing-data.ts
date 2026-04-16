import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

@Component({
  selector: 'app-gst-missing-data',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './gst-missing-data.html',
  styleUrls: ['./gst-missing-data.css']
})
export class GstMissingDataComponent implements OnInit {
  gstForm: FormGroup;
  totalSales: number = 0;

  constructor(private fb: FormBuilder, private router: Router) {
    this.gstForm = this.fb.group({
      missingMonths: this.fb.array([])
    });
  }

  ngOnInit(): void {
    this.initMissingMonths();
    this.calculateTotalSales();
    
    // Subscribe to form changes to update total sales
    this.gstForm.get('missingMonths')?.valueChanges.subscribe(() => {
      this.calculateTotalSales();
    });
  }

  get missingMonths(): FormArray {
    return this.gstForm.get('missingMonths') as FormArray;
  }

  private initMissingMonths(): void {
    const months = [
      { name: 'Apr 2023', amount: 10000 },
      { name: 'May 2023', amount: 5000 },
      { name: 'Jun 2023', amount: 0 },
      { name: 'Jul 2023', amount: 0 }
    ];

    months.forEach(m => {
      this.missingMonths.push(this.fb.group({
        monthName: [m.name],
        amount: [m.amount, [Validators.required, Validators.min(0)]]
      }));
    });
  }

  private calculateTotalSales(): void {
    const months = this.missingMonths.value;
    this.totalSales = months.reduce((acc: number, curr: any) => acc + (Number(curr.amount) || 0), 0);
  }

  onProceed(): void {
    if (this.gstForm.valid) {
      console.log('Proceeding with GST data:', this.gstForm.value);
      // Navigate to basic-info or next step
      this.router.navigate(['/basic-info']);
    }
  }
}
