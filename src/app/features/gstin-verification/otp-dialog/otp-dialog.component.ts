import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

@Component({
  selector: 'app-otp-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatButtonModule, MatIconModule],
  templateUrl: './otp-dialog.component.html',
  styleUrls: ['./otp-dialog.component.css']
})
export class OtpDialogComponent implements OnInit {
  otpVerifyForm: FormGroup;
  canResend: boolean = false;
  timerDisplay: string = '60s';
  private timer: any;
  private countdown: number = 60;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<OtpDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { username: string },
    public router: Router
  ) {
    this.otpVerifyForm = this.fb.group({
      otp1: ['', [Validators.required, Validators.maxLength(1), Validators.pattern('^[0-9]$'), Validators.minLength(1), Validators.required]],
      otp2: ['', [Validators.required, Validators.maxLength(1), Validators.pattern('^[0-9]$'), Validators.minLength(1), Validators.required]],
      otp3: ['', [Validators.required, Validators.maxLength(1), Validators.pattern('^[0-9]$'), Validators.minLength(1), Validators.required]],
      otp4: ['', [Validators.required, Validators.maxLength(1), Validators.pattern('^[0-9]$'), Validators.minLength(1), Validators.required]],
      otp5: ['', [Validators.required, Validators.maxLength(1), Validators.pattern('^[0-9]$'), Validators.minLength(1), Validators.required]],
      otp6: ['', [Validators.required, Validators.maxLength(1), Validators.pattern('^[0-9]$'), Validators.minLength(1), Validators.required]]
    });
  }

  ngOnInit() {
    this.startTimer();
  }

  startTimer() {
    this.canResend = false;
    this.countdown = 60;
    this.timerDisplay = '60s';
    this.timer = setInterval(() => {
      this.countdown--;
      this.timerDisplay = this.countdown + 's';
      if (this.countdown <= 0) {
        this.canResend = true;
        clearInterval(this.timer);
      }
    }, 1000);
  }

  onOtpInput(event: any, nextInput?: HTMLInputElement, prevInput?: HTMLInputElement) {
    const input = event.target as HTMLInputElement;
    if (input.value && nextInput) {
      nextInput.focus();
    } else if (!input.value && prevInput && event.inputType === 'deleteContentBackward') {
      prevInput.focus();
    }
  }

  onVerify() {
    const otp = Object.values(this.otpVerifyForm.value).join('');
    if (otp.length === 6) {
      this.dialogRef.close(otp);
      this.dialogRef.close();
      this.router.navigate(['/basic-info']);
    }

  }

  resendOtp() {
    console.log('Resending OTP...');
    this.startTimer();
  }
}
