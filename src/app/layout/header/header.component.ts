import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../shared/material.module';
import { ThemeService } from '../../core/services/theme.service';
import { ThemeSelector } from '../../shared/components/theme-selector/theme-selector';
import { Language } from '../../core/services/language';
import { TranslateModule } from '@ngx-translate/core';
import { MatDialog } from '@angular/material/dialog';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, MaterialModule, TranslateModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  constructor(private dialog: MatDialog) { }


  @Output() toggleSidebar = new EventEmitter<void>();

  public themeService = inject(ThemeService);
  public languageService = inject(Language);

  openThemeDialog() {
    this.dialog.open(ThemeSelector, {
      width: '380px',
      maxWidth: '95vw',   // 🔥 prevents overflow on small screens
      position: {
        top: '70px',       // ✅ better than `top` (recommended API)
        left: 'calc(100% - 480px)' // 🔥 dynamic positioning based on viewport width
      },
      panelClass: 'theme-dialog',
      autoFocus: false,
      backdropClass: 'theme-backdrop' // optional
    });
  }

  notifications = [
    { id: 1, title: 'New loan request', time: '5 mins ago', icon: 'info', type: 'info' },
    { id: 2, title: 'Profile approved', time: '1 hour ago', icon: 'check_circle', type: 'success' },
    { id: 3, title: 'Pending documents', time: '2 hours ago', icon: 'warning', type: 'warning' }
  ];

  currentUser = {
    name: 'Gorakh',
    role: 'Senior Administrator',
    avatar: 'assets/images/avatar.png' // Fallback to icon if not exists
  };

}