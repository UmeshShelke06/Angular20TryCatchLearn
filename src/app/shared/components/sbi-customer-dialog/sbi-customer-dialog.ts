import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { OtpDialogComponent } from '../../../features/gstin-verification/otp-dialog/otp-dialog.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sbi-customer-dialog',
  standalone: true,
  imports: [CommonModule,
    FormsModule,
    MatButtonModule,
    MatInputModule],
  templateUrl: './sbi-customer-dialog.html',
  styleUrl: './sbi-customer-dialog.css',
})
export class SbiCustomerDialog {

isExistingCustomer: boolean | null = null;
  otp: string = '';

  constructor(private dialogRef: MatDialogRef<SbiCustomerDialog>, 
    private dialog: MatDialog, public router: Router) 
  {}

  selectOption(value: boolean) {
    debugger
    this.isExistingCustomer = value;
    if (value === true) {
      this.onGetOtp();
      this.dialogRef.close();
    } else {
      this.dialogRef.close();
    }
    
  }

    onGetOtp() {
      const dialogRef = this.dialog.open(OtpDialogComponent, {
        width: '450px',
        disableClose: true,
        panelClass: 'modern-otp-dialog'
      });

      dialogRef.afterClosed().subscribe(otp => {
        if (otp) {
          console.log('OTP Verified in Dialog:', otp);
        }
      });
    }

  proceed() {
    if (this.isExistingCustomer === false) {
      // New customer
      this.dialogRef.close();
    }

    if (this.isExistingCustomer === true && this.otp.length === 6) {
      // Existing + OTP
      this.dialogRef.close({
        type: 'EXISTING',
        otp: this.otp
      });
      this.router.navigate(['/loan-dashboard']);
      return;
    }
  }

}
