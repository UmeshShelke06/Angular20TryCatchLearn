import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-gst-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './gst-card.component.html',
  styleUrls: ['./gst-card.component.css']
})
export class GstCardComponent {
  @Input() state: string = '';
  @Input() gstin: string = '';
  @Input() isActive: boolean = false;
  @Input() isAddButton: boolean = false;
  @Output() cardClick = new EventEmitter<void>();

  onClick() {
    this.cardClick.emit();
  }
}
