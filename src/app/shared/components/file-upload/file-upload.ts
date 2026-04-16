import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-file-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './file-upload.html',
  styleUrls: ['./file-upload.css']
})
export class FileUploadComponent {

  // ✅ Inputs
  @Input() label: string = '';
  @Input() required: boolean = false;

  // ✅ Output (allow null also)
  @Output() fileChange = new EventEmitter<File | null>();

  file: File | null = null;
  error: string = '';

  // 🔥 FILE SELECT
  onFileSelect(event: Event) {
    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) return;

    this.processFile(input.files[0]);
  }

  // 🔥 DRAG SUPPORT
  onDragOver(event: DragEvent) {
    event.preventDefault();
  }

  onDrop(event: DragEvent) {
    event.preventDefault();

    const file = event.dataTransfer?.files[0];
    if (file) this.processFile(file);
  }

  // 🔥 COMMON HANDLER
  processFile(file: File) {

    // size validation
    if (file.size > 5 * 1024 * 1024) {
      this.error = 'File must be less than 5MB';
      this.file = null;
      this.fileChange.emit(null);
      return;
    }

    // type validation
    const allowed = ['application/pdf', 'image/png', 'image/jpeg'];

    if (!allowed.includes(file.type)) {
      this.error = 'Only PDF, JPG, PNG allowed';
      this.file = null;
      this.fileChange.emit(null);
      return;
    }

    this.file = file;
    this.error = '';
    this.fileChange.emit(file);
  }

  // 🔥 REMOVE
  removeFile(event: Event) {
    event.stopPropagation();

    this.file = null;
    this.error = '';
    this.fileChange.emit(null);
  }
}