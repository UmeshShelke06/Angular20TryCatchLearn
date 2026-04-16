import {Component,Input,OnInit,forwardRef,ChangeDetectionStrategy} from '@angular/core';
import {ControlValueAccessor,NG_VALUE_ACCESSOR,FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';


export interface DropdownOption {
  value: any;
  label: string;
}

@Component({
  selector: 'app-dropdown-search',
  standalone: true,
  templateUrl: './dropdown-search.component.html',
  styleUrls: ['./dropdown-search.component.css'],
    imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule   // ✅ MUST BE HERE
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => DropdownSearchComponent),
    multi: true
  }]
})
export class DropdownSearchComponent implements OnInit, ControlValueAccessor {

  @Input() options: DropdownOption[] = [];
  @Input() placeholder = 'Select';
  @Input() multiple = false;

  // ✅ Separate controls
  searchCtrl = new FormControl('');
  value: any = this.multiple ? [] : null;

  filtered: DropdownOption[] = [];
  open = false;

  onChange = (_: any) => {};
  onTouched = () => {};

  ngOnInit() {
    this.filtered = this.options;

    this.searchCtrl.valueChanges
      .pipe(debounceTime(200), distinctUntilChanged())
      .subscribe(val => {
        const search = (val || '').toLowerCase();

        this.filtered = this.options.filter(o =>
          o.label.toLowerCase().includes(search)
        );
      });
  }

  toggle() {
    this.open = !this.open;
  }

  trackByValue(index: number, item: DropdownOption) {
  return item.value;
}

  select(option: DropdownOption) {
    if (this.multiple) {
      const index = this.value.indexOf(option.value);

      if (index > -1) {
        this.value = this.value.filter((v: any) => v !== option.value);
      } else {
        this.value = [...this.value, option.value];
      }
    } else {
      this.value = option.value;
      this.open = false;
    }

    this.onChange(this.value);
    this.onTouched();
  }

  clear() {
    this.value = this.multiple ? [] : null;
    this.onChange(this.value);
  }

  // ControlValueAccessor
  writeValue(val: any) {
    this.value = val || (this.multiple ? [] : null);
  }

  registerOnChange(fn: any) { this.onChange = fn; }
  registerOnTouched(fn: any) { this.onTouched = fn; }

  // UI Helpers
  isSelected(val: any): boolean {
    return this.multiple
      ? this.value.includes(val)
      : this.value === val;
  }

  getSelectedLabels(): string {
    if (!this.value) return '';

    if (this.multiple) {
      return this.options
        .filter(o => this.value.includes(o.value))
        .map(o => o.label)
        .join(', ');
    }

    return this.options.find(o => o.value === this.value)?.label || '';
  }
}