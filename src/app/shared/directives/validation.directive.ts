import {
  Directive,
  ElementRef,
  Input,
  OnInit,
  Renderer2
} from '@angular/core';
import { NgControl } from '@angular/forms';
import { ValidationService } from '../service/validation.service';

@Directive({
  selector: '[appValidation]',
  standalone : true
})
export class Validation implements OnInit{


  @Input('appValidation') label: string = '';

  private errorElement!: HTMLElement;

  constructor(
    private el: ElementRef,
    private control: NgControl,
    private renderer: Renderer2,
    private validation: ValidationService
  ) {}

  ngOnInit() {

    // 🔥 create error element
    this.errorElement = this.renderer.createElement('div');
    this.renderer.addClass(this.errorElement, 'form-error');

    this.renderer.appendChild(
      this.el.nativeElement.parentElement,
      this.errorElement
    );

    // 🔥 listen to changes
    this.control.statusChanges?.subscribe(() => {
      this.updateError();
    });

    this.control.valueChanges?.subscribe(() => {
      this.updateError();
    });
  }

  private updateError() {
    const control = this.control.control;

    if (!control) return;

    if ((control.dirty || control.touched) && control.invalid) {

      const message = this.validation.getErrorMessage(control, this.label);

      this.renderer.setProperty(this.errorElement, 'innerText', message);

      this.renderer.setStyle(this.errorElement, 'display', 'block');

      this.renderer.setStyle(this.el.nativeElement, 'border-color', '#ef4444');

    } else {
      this.renderer.setStyle(this.errorElement, 'display', 'none');
      this.renderer.removeStyle(this.el.nativeElement, 'border-color');
    }
  }
}
