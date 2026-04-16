import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DashboardCardComponent } from '../../../shared/components/dashboard-card/dashboard-card.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, DashboardCardComponent, MatButtonModule, MatIconModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  
  dashboardCards = [
    { id: 'gst', title: 'GST Details', icon: 'receipt_long', isComplete: true },
    { id: 'it', title: 'Income Tax Return', icon: 'description', isComplete: false },
    { id: 'bank', title: 'Bank Statement', icon: 'account_balance', isComplete: false },
    { id: 'key-person', title: 'Key Person Details', icon: 'person', isComplete: false },
    { id: 'associate', title: 'Associate Concern / Corporate Guarantee Details', icon: 'business', isComplete: false },
    { id: 'one-form', title: 'One Form', icon: 'assignment', isComplete: false }
  ];

  constructor(private router: Router) {}

  onCardClick(cardId: string) {
    if (cardId === 'gst') {
       this.router.navigate(['/gstin-verification']);
    } else if (cardId === 'it' || cardId === 'bank') {
       this.router.navigate(['/basic-info']);
    }
    console.log('Navigating to:', cardId);
  }
}
