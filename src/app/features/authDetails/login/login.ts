import { Component, OnInit, ViewChild, ChangeDetectorRef } from "@angular/core";
import { FormBuilder, FormGroup, FormControl, Validators, FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { Subscription, timer } from "rxjs";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";
import { AuthCaptcha } from "../auth-captcha/auth-captcha";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AuthCaptcha, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login implements OnInit {

  @ViewChild('ngOtpInput', { static: true }) ngOtpInput: any;

  loginForm!: FormGroup;
  userSubmitted = false;
  capchaIsValid = false;
  captchaInputValue: any = null;
  countDown: Subscription | undefined;
  otp!: string;
  inputDigitLeft = "Verify code";
  btnStatus = "btn-light";
  counter = 60;
  counterStoped = false;
  tick = 1000;
  invisibleMobileNumber: any;
  invisibleEmail: any;
  isMobileOptionSelected = false;
  isValidEmail = false;
  type = 'password';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.createLoginForm();
  }

  createLoginForm() {
    this.loginForm = this.fb.group({
      loginOption: ['emailId', [Validators.required]],
      email: [null, [Validators.required, Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.(com|co\\.in)$")]],
      mobileNumber: [null, [Validators.required, Validators.minLength(10), Validators.pattern("^((\\+91-?)|0)?[0-9]{10}$")]]
    });
  }

  get email() { return this.loginForm.get('email') as FormControl; }
  get mobileNumber() { return this.loginForm.get('mobileNumber') as FormControl; }
  get loginOption() { return this.loginForm.get('loginOption') as FormControl; }

  // ----------------------------
  // OTP Handling
  // ----------------------------
  public configOptions = {
    length: 6,
    inputClass: 'digit-otp',
    containerClass: 'd-flex justify-content-between'
  }

  onOtpChange(event: string) {
    this.otp = event;
    if (this.otp.length < this.configOptions.length) {
      this.inputDigitLeft = `${this.configOptions.length - this.otp.length} digits Left`;
      this.btnStatus = 'btn-light';
    } else {
      this.inputDigitLeft = "Login";
      this.btnStatus = 'btn-primary';
    }
  }

  // ----------------------------
  // Captcha Handling
  // ----------------------------
  checkCaptchaData($event: any) {
    this.capchaIsValid = $event.isCaptchaValid;
    this.captchaInputValue = $event.captchaValue;
  }

  checkLoginDisableButton() {
    return !this.capchaIsValid ||
      ((this.loginOption.value === 'mobileNumber' && (!this.mobileNumber.value || this.mobileNumber.invalid)) ||
       (this.loginOption.value === 'emailId' && (!this.email.value || this.email.invalid)));
  }

  // ----------------------------
  // Submit
  // ----------------------------
  onSubmit() {
    this.userSubmitted = true;

    if (this.capchaIsValid && (this.email.value || this.mobileNumber.value)) {
      const localuser = localStorage.getItem('userDetails');
      if (localuser) {
        this.getLoginOTP();
      } else {
        console.log('User not found. Sign up first!');
      }
    } else {
      console.log('Captcha or form invalid!');
    }
  }

  // ----------------------------
  // OTP / Countdown
  // ----------------------------
  countDownTimerStart() {
    this.countDown = timer(0, this.tick).subscribe(() => {
      --this.counter;
      if (this.counter < 0) {
        this.countDown?.unsubscribe();
        this.counter = 0;
        this.counterStoped = true;
        this.changeDetectorRef.detectChanges();
      }
    });
  }

  // ----------------------------
  // Reset Form
  // ----------------------------
  onReset() {
    this.userSubmitted = false;
    this.loginForm.reset();
  }

  // ----------------------------
  // Email / Mobile masking
  // ----------------------------
  getEmailLastTwoDigits() {
    if (this.email.value) {
      const [name, domain] = this.email.value.split('@');
      const invisibleEmail = `${name[0]}${'*'.repeat(name.length - 1)}@${domain}`;
      this.invisibleEmail = invisibleEmail;
      return invisibleEmail;
    }
    return null;
  }

  getMobileLastTwoDigits() {
    if (this.mobileNumber.value) {
      const invisibleMobileNumber = this.mobileNumber.value.slice(0, 2) +
        this.mobileNumber.value.slice(2).replace(/.(?=...)/g, '*');
      this.invisibleMobileNumber = invisibleMobileNumber;
      return invisibleMobileNumber;
    }
    return null;
  }

  // ----------------------------
  // Example login OTP fetch
  // ----------------------------
  getLoginOTP() {
    const localuser = localStorage.getItem('userDetails');
    if (localuser) {
      const user = JSON.parse(localuser);
      console.log('Send OTP to:', this.loginOption.value === 'emailId' ? this.email.value : this.mobileNumber.value);
      // TODO: call your service to send OTP
    }
  }

  // ----------------------------
  // Login Option Toggle
  // ----------------------------
  changeloginOption(event: any) {
    this.isMobileOptionSelected = event.target.value === 'mobileNumber';
  }

  checkValidEmail(event: string) {
    const emailPattern = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    this.isValidEmail = emailPattern.test(event);
    return this.isValidEmail;
  }

}