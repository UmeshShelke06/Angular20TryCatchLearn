import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatRadioModule } from '@angular/material/radio';
import { MatIconModule } from '@angular/material/icon';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-theme-selector',
  standalone: true,
  imports: [CommonModule, MatRadioModule, MatIconModule],
  templateUrl: './theme-selector.html',
  styleUrls: ['./theme-selector.css']
})
export class ThemeSelector {

  constructor(public themeService: ThemeService) {}

  themes = [
    { name: 'SBI Blue', value: 'blue-theme', color: '#1a237e', secondary: '#283593' },
    { name: 'Eco Green', value: 'green-theme', color: '#2e7d32', secondary: '#388e3c' },
    { name: 'Royal Purple', value: 'purple-theme', color: '#6a1b9a', secondary: '#7b1fa2' },
    { name: 'Ocean Teal', value: 'teal-theme', color: '#00695c', secondary: '#00796b' },
    { name: 'Midnight', value: 'dark-theme', color: '#212121', secondary: '#424242' }
  ];

  changeTheme(theme: string) {
    this.themeService.setTheme(theme);
  }

}