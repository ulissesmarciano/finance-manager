import { Component, inject, signal, ViewChild } from '@angular/core';
import {
  TransactionFilters,
  type TransactionFiltersState,
} from './transaction-filters/transaction-filters';
import { TransactionsTable } from './transactions-table/transactions-table';
import { transactions as seedTransactions, type Transaction } from '../../../data/finance';
import { Modal } from '../../components/shared/modal/modal';
import { TransactionModalForm } from './transaction-modal-form/transaction-modal-form';
import { TransactionModalState } from './transaction-modal-state';
import { MatIcon } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { EmptyState } from '../../components/shared/empty-state/empty-state';

@Component({
  imports: [
    TransactionFilters,
    TransactionsTable,
    EmptyState,
    Modal,
    TransactionModalForm,
    MatIcon,
    MatSnackBarModule,
  ],
  selector: 'app-transactions',
  templateUrl: './transactions.html',
})
export class Transactions {
  readonly transactionModalState = inject(TransactionModalState);
  @ViewChild(TransactionFilters) private transactionFilters!: TransactionFilters;
  private transactions: Transaction[] = [...seedTransactions];
  hasTransactions = signal(this.transactions.length > 0);
  private activeFilters: TransactionFiltersState = {
    type: 'all',
    nature: 'all',
    paymentMethod: 'all',
    startDate: null,
    endDate: null,
  };
  filteredTransactions = signal<Transaction[]>([...this.transactions]);
  editingTransaction: Transaction | null = null;

  onFiltersChange(filters: TransactionFiltersState): void {
    this.activeFilters = filters;
    this.applyFilters();
  }

  clearFilters(): void {
    this.transactionFilters.clearFilters();
  }

  onAddRequested(): void {
    this.editingTransaction = null;
    this.transactionModalState.open();
  }

  onEditRequested(transaction: Transaction): void {
    this.editingTransaction = transaction;
    this.transactionModalState.open();
  }

  onModalClosed(): void {
    this.transactionModalState.close();
    this.editingTransaction = null;
  }

  onTransactionCreated(transaction: Transaction): void {
    this.transactions = [transaction, ...this.transactions];
    this.applyFilters();
  }

  onTransactionUpdated(updated: Transaction): void {
    this.transactions = this.transactions.map((transaction) =>
      transaction.id === updated.id ? updated : transaction,
    );

    this.applyFilters();
  }

  onDeleteRequested(transaction: Transaction): void {
    const deletedIndex = this.transactions.findIndex((item) => item.id === transaction.id);

    if (deletedIndex === -1) {
      return;
    }

    this.transactions = this.transactions.filter((item) => item.id !== transaction.id);
    const snackBarRef = this.snackBar.open('Transação excluída', 'Desfazer', {
      duration: 5000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: ['success-snackbar'],
    });
    snackBarRef.onAction().subscribe(() => {
      if (this.transactions.some((item) => item.id === transaction.id)) {
        return;
      }

      this.transactions = [
        ...this.transactions.slice(0, deletedIndex),
        transaction,
        ...this.transactions.slice(deletedIndex),
      ];
      this.applyFilters();
    });
    this.applyFilters();
  }

  private readonly snackBar = inject(MatSnackBar);

  private applyFilters(): void {
    this.hasTransactions.set(this.transactions.length > 0);
    this.filteredTransactions.set(
      this.transactions.filter((transaction) => {
        const matchesType =
          this.activeFilters.type === 'all' || transaction.type === this.activeFilters.type;
        const matchesNature =
          this.activeFilters.nature === 'all' || transaction.nature === this.activeFilters.nature;
        const matchesPaymentMethod =
          this.activeFilters.paymentMethod === 'all' ||
          transaction.method === this.activeFilters.paymentMethod;
        const transactionDate = transaction.date;
        const matchesStartDate =
          !this.activeFilters.startDate ||
          transactionDate >= this.toDateKey(this.activeFilters.startDate);
        const matchesEndDate =
          !this.activeFilters.endDate ||
          transactionDate <= this.toDateKey(this.activeFilters.endDate);

        return (
          matchesType && matchesNature && matchesPaymentMethod && matchesStartDate && matchesEndDate
        );
      }),
    );
  }

  private toDateKey(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
