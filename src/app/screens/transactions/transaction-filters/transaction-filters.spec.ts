import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNativeDateAdapter } from '@angular/material/core';
import { TransactionFilters, type TransactionFiltersState } from './transaction-filters';
import { provideRouter } from '@angular/router';

describe('TransactionFilters', () => {
  let component: TransactionFilters;
  let fixture: ComponentFixture<TransactionFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransactionFilters],
      providers: [provideRouter([]), provideNativeDateAdapter()],
    }).compileComponents();

    fixture = TestBed.createComponent(TransactionFilters);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit the selected type', () => {
    const emitted: TransactionFiltersState[] = [];
    component.filtersChange.subscribe((filters) => emitted.push(filters));

    component.selectType('income');

    expect(emitted).toEqual([
      { type: 'income', nature: 'all', paymentMethod: 'all', startDate: null, endDate: null },
    ]);
  });

  it('should emit the selected nature', () => {
    const emitted: TransactionFiltersState[] = [];
    component.filtersChange.subscribe((filters) => emitted.push(filters));

    component.selectNature('fixed');

    expect(emitted).toEqual([
      { type: 'all', nature: 'fixed', paymentMethod: 'all', startDate: null, endDate: null },
    ]);
  });

  it('should emit the selected payment method', () => {
    const emitted: TransactionFiltersState[] = [];
    component.filtersChange.subscribe((filters) => emitted.push(filters));

    component.selectPaymentMethod('pix');

    expect(emitted).toEqual([
      { type: 'all', nature: 'all', paymentMethod: 'pix', startDate: null, endDate: null },
    ]);
  });

  it('should emit the selected date range', () => {
    const emitted: TransactionFiltersState[] = [];
    component.filtersChange.subscribe((filters) => emitted.push(filters));
    const startDate = new Date(2026, 7, 20);
    const endDate = new Date(2026, 7, 22);

    component.onDateRangeChange({ startDate, endDate });

    expect(emitted.at(-1)?.startDate).toBe(startDate);
    expect(emitted.at(-1)?.endDate).toBe(endDate);
  });

  it('should clear all selected filters', () => {
    const emitted: TransactionFiltersState[] = [];
    component.filtersChange.subscribe((filters) => emitted.push(filters));

    component.selectType('income');
    component.selectNature('fixed');
    component.selectPaymentMethod('pix');
    component.clearFilters();

    expect(component.selectedType).toBe('all');
    expect(component.selectedNature).toBe('all');
    expect(component.selectedPaymentMethod).toBe('all');
    expect(emitted.at(-1)).toEqual({
      type: 'all',
      nature: 'all',
      paymentMethod: 'all',
      startDate: null,
      endDate: null,
    });
  });
});
