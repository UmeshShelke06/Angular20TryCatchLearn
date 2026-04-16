import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthCaptchaService {
  
  captchSource = new BehaviorSubject(null);
  captchStatus = this.captchSource.asObservable();
  constructor() { }

  setCaptchaStatus(code: any) {
    this.captchSource.next(code);
  }
}
