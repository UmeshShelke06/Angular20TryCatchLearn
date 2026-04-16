import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-associate-item',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './associate-item.html',
  styleUrl: './associate-item.css',
})
export class AssociateItem {

   @Input({ required: true }) group!: FormGroup;
  @Output() remove = new EventEmitter<void>();

  
}

