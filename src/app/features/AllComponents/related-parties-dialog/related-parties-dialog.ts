import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';

@Component({
  selector: 'app-related-parties-dialog',
  standalone: true,
  imports: [CommonModule,
    FormsModule,
    MatCheckboxModule,
    MatTableModule,
    MatPaginatorModule
  ],
  templateUrl: './related-parties-dialog.html',
  styleUrl: './related-parties-dialog.css',
})
export class RelatedPartiesDialog implements AfterViewInit {

  filterValue = '';
  selectedType = '';

  displayedColumns = ['select', 'sr', 'name', 'type'];

  dataSource = new MatTableDataSource<any>([
    { sr: 1, name: 'Hi-Tech Investment Castings Limited', type: 'Sales', selected: false },
    { sr: 2, name: 'Madhu Silica Pvt. Ltd.', type: 'Sales', selected: false },
    { sr: 3, name: 'Infiniti Retail Limited', type: 'Sales', selected: false },
    { sr: 4, name: 'Gautam Chitherbhai Gohel', type: 'Purchase', selected: false },
    { sr: 5, name: 'Hareshbhai Kanada', type: 'Purchase', selected: false },
    { sr: 6, name: 'Karbon Steelmart Pvt. Ltd.', type: 'Purchase', selected: false }
  ]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;

    // 🔥 Custom filter logic
    this.dataSource.filterPredicate = (data, filter) => {
      const search = filter.toLowerCase();

      const matchesSearch =
        data.name.toLowerCase().includes(search) ||
        data.type.toLowerCase().includes(search);

      const matchesType =
        !this.selectedType || data.type === this.selectedType;

      return matchesSearch && matchesType;
    };
  }

    applyFilter(value: string) {
    this.filterValue = value.trim().toLowerCase();
    this.dataSource.filter = this.filterValue;
  }

  /* 🎯 TYPE FILTER */
  filterByType(type: string) {
    this.selectedType = type;
    this.dataSource.filter = this.filterValue; // trigger filter
  }

  get data() {
    return this.dataSource.data;
  }


  isSomeSelected(): boolean {
    const count = this.data.filter(p => p.selected).length;
    return count > 0 && count < this.data.length;
  }

  noneSelected = false;

  /* Toggle single row */
  toggleRow(row: any) {
    row.selected = !row.selected;
    this.noneSelected = false;
  }

  /* Select All */
  toggleAll(checked: boolean) {
    const pageData = this.dataSource._pageData(this.dataSource.data);
    pageData.forEach(p => p.selected = checked);
  }

  /* All selected */
  isAllSelected(): boolean {
    return this.data.length > 0 && this.data.every(p => p.selected);
  }

  /* On checkbox change */
  onSelectionChange() {
    this.noneSelected = false;
  }

  /* Proceed */
  proceed() {
    const selected = this.noneSelected
      ? []
      : this.data.filter(p => p.selected);

    console.log('Selected:', selected);
  }
  
}
