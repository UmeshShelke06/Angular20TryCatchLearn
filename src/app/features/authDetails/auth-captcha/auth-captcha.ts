import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, Validators, ValidatorFn, AbstractControl, ValidationErrors, ReactiveFormsModule } from '@angular/forms';
import { AuthCaptchaService } from '../services/auth-captcha.service';
import { CommonModule } from '@angular/common';

interface captchDataArgs {
  captchaValue: string,
  isCaptchaValid: boolean
}

@Component({
  selector: 'app-auth-captcha',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './auth-captcha.html',
  styleUrl: './auth-captcha.css',
})
export class AuthCaptcha implements OnInit {

@Input("config") config: any = {
    type: 1,
    length: 6,
    cssClass: "custom",
    back: {
      stroke: "#2F9688",
      solid: "#f2efd2",
    },
    font: {
      color: "#000000",
      size: "75px",
    },
  };

  @Output() captchaData = new EventEmitter<captchDataArgs>();

  formResetClicked: boolean = false;

  captch_input: any = null;
  code: any = null;
  resultCode: any = null;
  captchInputValue: any = null;
  checkCaptchaValue: boolean = false;
  captchaValid: boolean = false;
  captchaForm: any;

  constructor(private fb: FormBuilder) {

  }

  ngOnInit(): void {
    this.createCaptcha();
    this.createCaptchaForm();
  }

  createCaptchaForm() {
    this.captchaForm = this.fb.group({
      captchaValue: ['', [Validators.required, Validators.maxLength(6), this.checkValidCaptchaValue()]]
    });



  }



  checkValidCaptchaValue(): ValidatorFn {
    return (control: AbstractControl) => {
      if (control.value === null) {
        //this.captchaValid = true;
        return null;
      }
      else {
        this.captchInputValue = control.value;
        return control.value === this.resultCode ? this.captchaIsValid() : this.captchaIsNotValid()
      }
    }
  }

  captchaIsValid(): ValidationErrors | null {
    const captchData: captchDataArgs = {
      captchaValue: this.captchInputValue,
      isCaptchaValid: true
    }

    this.captchaData.emit(captchData);
    return null;
  }

  captchaIsNotValid(): ValidationErrors | null {
    const captchData: captchDataArgs = {
      captchaValue: this.captchInputValue,
      isCaptchaValid: false
    }
    this.captchaData.emit(captchData);
    return { invalidCaptcha: true }
  }






  // Function to check if captcha input is correct
  checkCaptcha() {
    if (this.captch_input === this.resultCode) {
      this.checkCaptchaValue = true;
      return true;
    } else {
      this.checkCaptchaValue = false;
      return false;
    }
    // return true;
    // Implement captcha validation logic
  }

  // Function to create a new captcha
  createCaptcha() {
    switch (this.config.type) {
      case 1: // only alpha numaric degits to type
        let char =
          Math.random()
            .toString(24)
            .substring(2, this.config.length) +
          Math.random().toString(24).substring(2, 4);
        this.code = this.resultCode = char.toUpperCase();
        break;
      case 2: // solve the calculation
      // let num1 = Math.floor(Math.random() * 99);
      // let num2 = Math.floor(Math.random() * 9);
      // let operators = ['+','-'];
      // let operator = operators[(Math.floor(Math.random() * operators.length))];
      // //this.code =  num1+operator+num2+'=?';
      // //this.resultCode = (operator == '+')? (num1+num2):(num1-num2);
      // break;
    }
    setTimeout(() => {
      let captcahCanvas: any = document.getElementById("captcahCanvas");
      var ctx = captcahCanvas.getContext("2d");
      ctx.fillStyle = this.config.back.solid;
      ctx.fillRect(0, 0, captcahCanvas.width, captcahCanvas.height);

      ctx.beginPath();

      captcahCanvas.style.letterSpacing = 15 + "px";
      ctx.font = this.config.font.size + " " + this.config.font.family;
      ctx.fillStyle = this.config.font.color;
      ctx.textBaseline = "middle";
      ctx.fillText(this.code, 40, 50);
      if (this.config.back.stroke) {
        ctx.strokeStyle = this.config.back.stroke;
        for (var i = 0; i < 150; i++) {
          ctx.moveTo(Math.random() * 300, Math.random() * 300);
          ctx.lineTo(Math.random() * 300, Math.random() * 300);
        }
        ctx.stroke();
      }

      // this.captchaCode.emit(char);
    }, 100);
    // Generate captcha code and render it on canvas
  }

  // Function to reload captcha
  reloadCaptcha(): void {
    this.createCaptcha();
    this.captchaForm.reset();
    // Reload captcha by generating a new code
  }

}
