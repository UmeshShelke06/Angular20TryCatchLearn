import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-associate-concern',
  imports: [MatRadioButton, MatIcon,MatRadioGroup],
  templateUrl: './add-associate-concern.html',
  styleUrl: './add-associate-concern.css',
})
export class AddAssociateConcern {

  constructor(public router: Router) { }

  addAssociate() {
    debugger
    this.router.navigate(['/associate-form']);

}
}
