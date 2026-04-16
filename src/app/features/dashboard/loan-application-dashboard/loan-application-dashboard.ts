import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-loan-application-dashboard',
  imports: [CommonModule],
  templateUrl: './loan-application-dashboard.html',
  styleUrl: './loan-application-dashboard.css',
})
export class LoanApplicationDashboard {

constructor(private router: Router) {}

  // ✅ Dynamic sections
  sections = [
    {
      title: 'GST Details',
      icon: '📊',
      route: '/gstin-verification',
      status: 'pending'
    },
    {
      title: 'Income Tax Return',
      icon: '📄',
      route: '/itr-details',
      status: 'pending'
    },
    {
      title: 'Bank Statement',
      icon: '🏦',
      route: '/bank-details',
      status: 'pending'
    },
    {
      title: 'Key Person Details',
      icon: '👤',
      route: '/key-person',
      status: 'pending'
    },
    {
      title: 'Associate Concern / Corporate Guarantee Details',
      icon: '🏢',
      route: '/associate-form',
      status: 'pending'
    },
    {
      title: 'One Form',
      icon: '📝',
      route: '/one-form',
      status: 'pending'
    },
     {
      title: 'Upload Documents',
      icon: '📁',
      route: '/upload-doc',
      status: 'pending'
    }
  ];

  // ✅ Navigation
  openSection(section: any) {
    this.router.navigate([section.route]);
  }

}
