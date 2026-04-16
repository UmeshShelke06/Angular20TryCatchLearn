import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { FileUploadComponent } from "../../shared/components/file-upload/file-upload";

@Component({
  selector: 'app-itr-details',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    FileUploadComponent
],
  templateUrl: './itr-details.html',
  styleUrls: ['./itr-details.css']
})
export class ItrDetailsComponent {
  
  // File names for each Financial Year
  fileName2223: string = '';
  fileName2122: string = '';
  fileName2021: string = '';

  // Error messages
  error2223: string = '';
  error2122: string = '';
  error2021: string = '';

  private readonly MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
  private readonly ALLOWED_TYPES = ['application/pdf'];

  constructor(private router: Router) {}

  /**
   * Handles file selection for different financial years
   * @param event File input change event
   * @param fy Financial year identifier ('2223', '2122', '2021')
   */
  onFileSelected(event: any, fy: string): void {
    const file: File = event.target.files[0];
    if (file) {
      this.processFile(file, fy);
    }
  }

  /**
   * Validates the uploaded file
   * @param file The file to validate
   * @returns Object with isValid boolean and error message
   */
  private validateFile(file: File): { isValid: boolean; error: string } {
    // Check file type
    if (!this.ALLOWED_TYPES.includes(file.type) && !file.name.toLowerCase().endsWith('.pdf')) {
      return { isValid: false, error: 'Only PDF files are allowed.' };
    }

    // Check file size
    if (file.size > this.MAX_FILE_SIZE) {
      return { isValid: false, error: 'File size must be less than 10MB.' };
    }

    // Check if file is empty or too small (basic corruption check)
    if (file.size === 0) {
      return { isValid: false, error: 'The file appears to be empty or corrupted.' };
    }

    return { isValid: true, error: '' };
  }

  /**
   * Handles drag over event
   * @param event Drag event
   */
  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    (event.target as HTMLElement).classList.add('drag-over');
  }

  /**
   * Handles drag leave event
   * @param event Drag event
   */
  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    (event.target as HTMLElement).classList.remove('drag-over');
  }

  /**
   * Handles drop event
   * @param event Drop event
   * @param fy Financial year
   */
  onDrop(event: DragEvent, fy: string): void {
    event.preventDefault();
    event.stopPropagation();
    (event.target as HTMLElement).classList.remove('drag-over');

    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      const file = files[0];
      this.processFile(file, fy);
    }
  }

  /**
   * Processes the selected or dropped file
   * @param file The file to process
   * @param fy Financial year
   */
  private processFile(file: File, fy: string): void {
    const validation = this.validateFile(file);
    if (validation.isValid) {
      const fileName = file.name;
      
      switch (fy) {
        case '2223':
          this.fileName2223 = fileName;
          this.error2223 = '';
          break;
        case '2122':
          this.fileName2122 = fileName;
          this.error2122 = '';
          break;
        case '2021':
          this.fileName2021 = fileName;
          this.error2021 = '';
          break;
      }
    } else {
      switch (fy) {
        case '2223':
          this.fileName2223 = '';
          this.error2223 = validation.error;
          break;
        case '2122':
          this.fileName2122 = '';
          this.error2122 = validation.error;
          break;
        case '2021':
          this.fileName2021 = '';
          this.error2021 = validation.error;
          break;
      }
    }
  }

  onCancel(): void {
    this.router.navigate(['/loan-dashboard']);
  }

  onProceed(): void {
    if (this.fileName2223) {
      console.log('Proceeding with ITR data:', {
        fy2223: this.fileName2223,
        fy2122: this.fileName2122,
        fy2021: this.fileName2021
      });
      // Navigate to basic-info or the next mandatory step
      this.router.navigate(['/basic-info']);
    }
  }
    navigateHome() {
    this.router.navigate(['/loan-dashboard']);
  }

  navigateLoan() {
    this.router.navigate(['/loan-dashboard']);
  }
}
