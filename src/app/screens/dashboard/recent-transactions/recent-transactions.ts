import { Component } from '@angular/core';
import { TitlesComponent } from '../../../components/shared/titles-component/titles-component';
import { Link } from '../../../components/shared/link/link';
import { MatIcon } from '@angular/material/icon';
import { CurrencyPipe, DatePipe } from '@angular/common';
import {
  categories as transactionCategories,
  getTransactionNatureLabel,
  getTransactionStatusLabel,
  transactions,
} from '../../../../data/finance';

@Component({
  imports: [TitlesComponent, Link, MatIcon, DatePipe, CurrencyPipe],
  selector: 'app-recent-transactions',
  templateUrl: './recent-transactions.html',
})
export class RecentTransactions {
  readonly categories = transactionCategories;
  readonly transactionsList = transactions.slice(0, 6);
  readonly getTransactionNatureLabel = getTransactionNatureLabel;
  readonly getTransactionStatusLabel = getTransactionStatusLabel;
}
