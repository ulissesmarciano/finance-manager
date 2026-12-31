import { Component, output } from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  imports: [MatDatepickerModule, MatFormFieldModule, MatInputModule],
  standalone: true,
  selector: 'app-date-range-picker',
  templateUrl: './date-range-picker.html',
})
export class DateRangePicker {
  startDate: Date | null = null;
  endDate: Date | null = null;

  readonly rangeChange = output<{ startDate: Date | null; endDate: Date | null }>();

  onStartDateChange(date: Date | null): void {
    this.startDate = date;
    this.rangeChange.emit({ startDate: this.startDate, endDate: this.endDate });
  }

  onEndDateChange(date: Date | null): void {
    this.endDate = date;
    this.rangeChange.emit({ startDate: this.startDate, endDate: this.endDate });
  }

  clearRange(): void {
    this.startDate = null;
    this.endDate = null;
    this.rangeChange.emit({ startDate: null, endDate: null });
  }
}
