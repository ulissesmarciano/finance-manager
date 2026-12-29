import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect } from 'vitest';
import { Transactions } from './transactions';
import { provideNativeDateAdapter } from '@angular/material/core';
import { provideRouter } from '@angular/router';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { TransactionModalState } from './transaction-modal-state';
import { MatSnackBar } from '@angular/material/snack-bar';
import type { Transaction } from './transactions-data';

registerLocaleData(localePt, 'pt-BR');

const testTransaction: Transaction = {
  id: 'tx-test-design',
  icon: 'account_balance_wallet',
  description: 'Freelance de design',
  category: 'Salário',
  type: 'income',
  nature: 'Variável',
  paymentMethod: 'pix',
  status: 'Pago',
  date: '2026-08-21',
  amount: 850,
};

describe('Transactions', () => {
  let component: Transactions;
  let fixture: ComponentFixture<Transactions>;

  const seedTransaction = (): void => {
    component.onTransactionCreated({ ...testTransaction });
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Transactions],
      providers: [provideRouter([]), provideNativeDateAdapter()],
    }).compileComponents();

    fixture = TestBed.createComponent(Transactions);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the table when transactions are available', () => {
    seedTransaction();

    expect(fixture.nativeElement.querySelector('app-transactions-table')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('app-empty-state')).toBeNull();
  });

  it('should render the filter empty state when no transactions match the filters', () => {
    seedTransaction();
    component.onFiltersChange({
      type: 'income',
      nature: 'Fixa',
      paymentMethod: 'pix',
    });
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('app-transactions-table')).toBeNull();
    expect(fixture.nativeElement.querySelector('app-empty-state').textContent).toContain(
      'Nada encontrado',
    );
  });

  it('should clear filters from the empty state and show the transactions again', () => {
    seedTransaction();
    component.onFiltersChange({
      type: 'income',
      nature: 'Fixa',
      paymentMethod: 'pix',
    });
    fixture.detectChanges();

    const clearFiltersButton = fixture.nativeElement.querySelector(
      'app-empty-state app-button button',
    ) as HTMLButtonElement;
    clearFiltersButton.click();
    fixture.detectChanges();

    expect(component.filteredTransactions().length).toBeGreaterThan(0);
    expect(fixture.nativeElement.querySelector('app-transactions-table')).toBeTruthy();
  });

  it('should render the transaction empty state when all transactions are deleted', () => {
    seedTransaction();
    const snackBar = TestBed.inject(MatSnackBar);

    for (const transaction of [...component.filteredTransactions()]) {
      component.onDeleteRequested(transaction);
      snackBar.dismiss();
    }
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('app-transactions-table')).toBeNull();
    expect(fixture.nativeElement.querySelector('app-empty-state').textContent).toContain(
      'Nenhuma transação neste mês',
    );
  });

  it('should open the add transaction modal when clicking the add button', () => {
    const addButton = fixture.nativeElement.querySelector(
      'button[aria-label="Adicionar transação"]',
    ) as HTMLButtonElement;

    addButton.click();
    fixture.detectChanges();

    expect(component.transactionModalState.isOpen()).toBe(true);
    expect(component.editingTransaction).toBeNull();
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).toBeTruthy();
  });

  it('should open the edit transaction modal when clicking an edit button', () => {
    seedTransaction();
    const editButton = fixture.nativeElement.querySelector(
      'app-button[aria-label="Editar transação"] button',
    ) as HTMLButtonElement | null;

    expect(editButton).not.toBeNull();

    editButton!.click();
    fixture.detectChanges();

    expect(component.transactionModalState.isOpen()).toBe(true);
    expect(component.editingTransaction).toBeTruthy();
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).toBeTruthy();
  });

  it('should render and close the add transaction modal on the transactions page', () => {
    const modalState = TestBed.inject(TransactionModalState);
    modalState.open();
    fixture.detectChanges();

    const closeButton = fixture.nativeElement.querySelector(
      'app-modal button',
    ) as HTMLButtonElement;
    expect(closeButton).toBeTruthy();

    closeButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[role="dialog"]')).toBeNull();
  });

  it('should filter transactions by type, nature, and payment method', () => {
    seedTransaction();
    component.onFiltersChange({
      type: 'income',
      nature: 'all',
      paymentMethod: 'all',
    });
    expect(
      component.filteredTransactions().every((transaction) => transaction.type === 'income'),
    ).toBe(true);
    component.onFiltersChange({
      type: 'all',
      nature: 'Fixa',
      paymentMethod: 'all',
    });
    expect(
      component.filteredTransactions().every((transaction) => transaction.nature === 'Fixa'),
    ).toBe(true);
    component.onFiltersChange({
      type: 'all',
      nature: 'all',
      paymentMethod: 'pix',
    });
    expect(
      component.filteredTransactions().every((transaction) => transaction.paymentMethod === 'pix'),
    ).toBe(true);
    component.onFiltersChange({
      type: 'income',
      nature: 'Variável',
      paymentMethod: 'pix',
    });
    expect(component.filteredTransactions().map((transaction) => transaction.id)).toContain(
      testTransaction.id,
    );
    component.onFiltersChange({
      type: 'income',
      nature: 'Fixa',
      paymentMethod: 'pix',
    });
    expect(component.filteredTransactions()).toEqual([]);
  });

  it('should filter transactions by date range', () => {
    seedTransaction();

    component.onFiltersChange({
      type: 'all',
      nature: 'all',
      paymentMethod: 'all',
      startDate: new Date(2026, 7, 20),
      endDate: new Date(2026, 7, 22),
    });

    expect(component.filteredTransactions().map((transaction) => transaction.id)).toContain(
      testTransaction.id,
    );

    component.onFiltersChange({
      type: 'all',
      nature: 'all',
      paymentMethod: 'all',
      startDate: new Date(2026, 8, 1),
      endDate: new Date(2026, 8, 30),
    });

    expect(component.filteredTransactions()).toEqual([]);
  });

  it('should add a newly created transaction to the table', () => {
    component.onTransactionCreated({
      id: 'tx-new',
      icon: 'account_balance_wallet',
      description: 'Nova transação',
      category: 'Moradia',
      type: 'expense',
      nature: 'Fixa',
      paymentMethod: 'pix',
      status: 'Pendente',
      date: '2026-10-22',
      amount: -25,
    });

    expect(component.filteredTransactions()[0].id).toBe('tx-new');
  });

  it('should update a transaction and reapply the active filters', () => {
    seedTransaction();
    component.onFiltersChange({
      type: 'income',
      nature: 'all',
      paymentMethod: 'all',
    });

    const existing = component
      .filteredTransactions()
      .find((transaction) => transaction.id === testTransaction.id);

    expect(existing).toBeDefined();

    if (!existing) {
      throw new Error('Expected the transaction to exist in the filtered list');
    }

    component.onTransactionUpdated({
      ...existing,
      description: 'Freelance atualizado',
      type: 'expense',
    });

    expect(
      component.filteredTransactions().some((transaction) => transaction.id === existing.id),
    ).toBe(false);

    component.onFiltersChange({
      type: 'all',
      nature: 'all',
      paymentMethod: 'all',
    });

    expect(
      component.filteredTransactions().find((transaction) => transaction.id === existing.id),
    ).toMatchObject({
      description: 'Freelance atualizado',
      type: 'expense',
    });
  });

  it('should restore a deleted transaction when the snackbar action is clicked', async () => {
    seedTransaction();
    const originalTransactions = [...component.filteredTransactions()];
    const transactionToDelete = originalTransactions[0];

    component.onDeleteRequested(transactionToDelete);
    fixture.detectChanges();

    expect(component.filteredTransactions()).not.toContain(transactionToDelete);

    const undoButton = document.body.querySelector(
      '.mat-mdc-snack-bar-action',
    ) as HTMLButtonElement | null;
    expect(undoButton).not.toBeNull();

    undoButton!.click();
    await fixture.whenStable();
    expect(component.filteredTransactions()).toEqual(originalTransactions);
    expect(fixture.nativeElement.querySelector('tbody').textContent).toContain(
      transactionToDelete.description,
    );
  });

  it('should ignore a delete request for a transaction that is not in the list', () => {
    seedTransaction();
    const originalTransactions = [...component.filteredTransactions()];
    const unknownTransaction = {
      ...originalTransactions[0],
      id: 'tx-unknown',
    };

    component.onDeleteRequested(unknownTransaction);

    expect(component.filteredTransactions()).toEqual(originalTransactions);
  });

  it('should not restore a transaction if another with the same id already exists', async () => {
    seedTransaction();
    const transactionToDelete = component.filteredTransactions()[0];

    component.onDeleteRequested(transactionToDelete);
    component.onTransactionCreated({
      ...transactionToDelete,
      description: 'Transação recriada',
    });

    const undoButton = document.body.querySelector(
      '.mat-mdc-snack-bar-action',
    ) as HTMLButtonElement | null;
    expect(undoButton).not.toBeNull();

    undoButton!.click();
    await fixture.whenStable();

    expect(
      component.filteredTransactions().filter((item) => item.id === transactionToDelete.id),
    ).toEqual([{ ...transactionToDelete, description: 'Transação recriada' }]);
  });
});
