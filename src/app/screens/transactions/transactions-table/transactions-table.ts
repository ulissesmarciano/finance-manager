import { Component, input, output } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { getPaymentMethodLabel } from '../payment-methods';
import { Button } from '../../../components/shared/button/button';
import {
  categories as transactionCategories,
  getTransactionNatureLabel,
  getTransactionStatusLabel,
  type Transaction,
} from '../../../../data/finance';

@Component({
  imports: [DatePipe, CurrencyPipe, Button],
  selector: 'app-transactions-table',
  templateUrl: './transactions-table.html',
})
export class TransactionsTable {
  transactions = input<Transaction[]>([]);
  editedRequest = output<Transaction>();
  deleteRequested = output<Transaction>();

  readonly categories = transactionCategories;
  readonly getTransactionNatureLabel = getTransactionNatureLabel;
  readonly getTransactionStatusLabel = getTransactionStatusLabel;
  readonly getPaymentMethodLabel = getPaymentMethodLabel;
}
