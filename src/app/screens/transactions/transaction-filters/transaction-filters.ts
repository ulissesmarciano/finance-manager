import { Component, output, ViewChild } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { DateRangePicker } from '../../../components/shared/date-range-picker/date-range-picker';
import { MatInputModule } from '@angular/material/input';
import { Button } from '../../../components/shared/button/button';
import { PAYMENT_METHOD_OPTIONS } from '../payment-methods';
import type { PaymentMethod, TransactionNature } from '../../../../data/finance';

export interface TransactionFiltersState {
  type: 'all' | 'income' | 'expense';
  nature: 'all' | TransactionNature;
  paymentMethod: 'all' | PaymentMethod;
  startDate?: Date | null;
  endDate?: Date | null;
}

@Component({
  imports: [DateRangePicker, MatIcon, MatInputModule, Button],
  selector: 'app-transaction-filters',
  templateUrl: './transaction-filters.html',
})
export class TransactionFilters {
  readonly filtersChange = output<TransactionFiltersState>();
  @ViewChild(DateRangePicker) private dateRangePicker!: DateRangePicker;

  readonly typeOptions: { value: TransactionFiltersState['type']; label: string }[] = [
    { value: 'all', label: 'Todas' },
    { value: 'income', label: 'Receita' },
    { value: 'expense', label: 'Despesa' },
  ];
  selectedType: TransactionFiltersState['type'] = 'all';

  readonly natureOptions: { value: TransactionFiltersState['nature']; label: string }[] = [
    { value: 'all', label: 'Todas' },
    { value: 'fixed', label: 'Fixa' },
    { value: 'volatile', label: 'Variável' },
  ];
  selectedNature: TransactionFiltersState['nature'] = 'all';

  readonly paymentMethodOptions: { value: 'all' | PaymentMethod; label: string }[] = [
    { value: 'all', label: 'Todas' },
    ...PAYMENT_METHOD_OPTIONS,
  ];
  selectedPaymentMethod: TransactionFiltersState['paymentMethod'] = 'all';
  startDate: Date | null = null;
  endDate: Date | null = null;

  selectType(value: TransactionFiltersState['type']): void {
    this.selectedType = value;
    this.emitFilters();
  }

  selectNature(value: TransactionFiltersState['nature']): void {
    this.selectedNature = value;
    this.emitFilters();
  }

  selectPaymentMethod(value: TransactionFiltersState['paymentMethod']): void {
    this.selectedPaymentMethod = value;
    this.emitFilters();
  }

  onDateRangeChange(range: { startDate: Date | null; endDate: Date | null }): void {
    this.startDate = range.startDate;
    this.endDate = range.endDate;
    this.emitFilters();
  }

  clearFilters(): void {
    this.selectedType = 'all';
    this.selectedNature = 'all';
    this.selectedPaymentMethod = 'all';
    this.startDate = null;
    this.endDate = null;
    this.dateRangePicker?.clearRange();
    this.emitFilters();
  }

  private emitFilters(): void {
    this.filtersChange.emit({
      type: this.selectedType,
      nature: this.selectedNature,
      paymentMethod: this.selectedPaymentMethod,
      startDate: this.startDate,
      endDate: this.endDate,
    });
  }
}
