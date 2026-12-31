import { Component, computed, input } from '@angular/core';
import { CustomIcon } from '../../../components/shared/custom-icon/custom-icon';
import type { IconName } from '../../../components/shared/custom-icon/custom-icon';
import { TitlesComponent } from '../../../components/shared/titles-component/titles-component';

// type BankAccountType = 'Corrente' | 'Poupança' | 'Caixinha' | 'Investimentos';

interface BankAccount {
  id: string;
  name: string;
  bank: string;
  balance: number;
  kind: string;
}

@Component({
  imports: [CustomIcon, TitlesComponent],
  selector: 'app-bank-account-list',
  templateUrl: './bank-account-list.html',
})
export class BankAccountList {
  totalValue = input<number>();
  accounts = input<BankAccount[]>([]);

  readonly totalBalance = computed(() =>
    this.accounts().reduce((total, account) => total + account.balance, 0),
  );

  getShare(balance: number): string {
    const total = this.totalBalance();
    return `${total === 0 ? 0 : Math.round((balance / total) * 100)}%`;
  }

  private readonly currencyFormatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  formatCurrency(value: number): string {
    return this.currencyFormatter.format(value);
  }

  getAccountIcon(accountType: string): IconName {
    if (accountType === 'Poupança') {
      return 'savings';
    }

    if (accountType === 'Investimentos') {
      return 'account_balance';
    }

    return 'account_balance_wallet';
  }
}
