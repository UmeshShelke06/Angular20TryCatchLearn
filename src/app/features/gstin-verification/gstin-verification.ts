import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { GstCardComponent } from '../../shared/components/gst-card/gst-card.component';
import { OtpDialogComponent } from './otp-dialog/otp-dialog.component';
import { gstValidator } from '../../shared/validators/gst.validator';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-gstin-verification',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    GstCardComponent
  ],
  templateUrl: './gstin-verification.html',
  styleUrls: ['./gstin-verification.css']
})
export class GstinVerificationComponent {
  otpForm: FormGroup;
  showDetails: boolean = false;
  addGstDetails: boolean = false;
  selectedGstin: string = '24XXXXXXXXXXX1ZP';
  
  gstins = [
    { id: 1, state: 'Gujarat', number: '24XXXXXXXXXXX1ZP', isActive: true }
  ];

  constructor(
    private fb: FormBuilder,
    private dialog: MatDialog,
    private router: Router,
    private api: ApiService
  ) {
    this.otpForm = this.fb.group({
      gstin: ['', [Validators.required, gstValidator]],
      username: ['', Validators.required]
    });
  }

  onGetOtp() {
    if (this.otpForm.valid) {
      const dialogRef = this.dialog.open(OtpDialogComponent, {
        width: '450px',
        data: { username: this.otpForm.value.username },
        disableClose: true,
        panelClass: 'modern-otp-dialog'
      });

      dialogRef.afterClosed().subscribe(otp => {
        if (otp) {
          console.log('OTP Verified in Dialog:', otp);
          // Simulate fetching GST details
          this.showDetails = true;
          
          // Optionally, wait a bit then navigate to missing data
          // setTimeout(() => {
          //   this.router.navigate(['/gst-missing-data']);
          // }, 3000);
        }
      });
    }
  }

  onProceedToDashboard() {
    this.router.navigate(['/loan-dashboard']);
  }

  onProceedToMissingData() {
    this.router.navigate(['/gst-missing-data']);
  }

  onSubmitAll() {
    const payload = {
      selectedGstin: this.selectedGstin,
      gstins: this.gstins,
      showDetails: this.showDetails,
      formValues: this.otpForm.value
    };
    console.log('GSTIN Verification submit payload:', payload);

    if (this.otpForm.invalid) {
      console.warn('Form invalid; please fill all required fields.');
      this.otpForm.markAllAsTouched();
      return;
    }

    const endpoint = 'https://api.example.com/gstin-verification'; // Replace with real endpoint

    this.api.post(endpoint, payload).subscribe(response => {
      console.log('GSTIN Verification API response:', response);
      if (response) {
        this.router.navigate(['/loan-dashboard']);
      } else {
        console.error('No response for GSTIN submit, please retry');
      }
    });
  }

  addGstin() {
    this.addGstDetails = true;
    console.log('Opening add GSTIN modal...');
  }

  navigateHome() {
    this.router.navigate(['/loan-dashboard']);
  }

  navigateLoan() {
    this.router.navigate(['/loan-dashboard']);
  }
}
