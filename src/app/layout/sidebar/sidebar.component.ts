import { Component, Input, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MaterialModule } from '../../shared/material.module';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, MaterialModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class SidebarComponent {

  @Input() isCollapsed = false;

  navLinks = [
    // { path: '/basic-info', label: 'Basic Info', icon: 'info' },
    { path: '/loa', label: 'Profile', icon: 'person' },
    { path: '/loan-type', label: 'Loans', icon: 'account_balance' },
  ];

  onLogout(): void {
    console.log('Logging out...');
  }
}