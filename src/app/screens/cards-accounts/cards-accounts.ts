import { Component } from '@angular/core';
import { Button } from '../../components/shared/button/button';
import { CreditCardComponent } from './credit-card-component/credit-card-component';
import { BankAccountList } from './bank-account-list/bank-account-list';
import { CardComponent } from '../../components/shared/card-component/card-component';
import { ChartConfiguration, ChartData } from 'chart.js';
import { accounts, creditCards, currency } from '../../../data/finance';

export interface CardAccountsState {
  type: 'credit-card' | 'account-balance';
  icon?: 'credit_card' | 'account_balance';
}

@Component({
  imports: [Button, CreditCardComponent, BankAccountList, CardComponent],
  selector: 'app-cards-accounts',
  templateUrl: './cards-accounts.html',
})
export class CardsAccounts {
  readonly typeOptions: { value: CardAccountsState['type']; label: string; icon: string }[] = [
    { value: 'credit-card', label: 'Cartão de Crédito', icon: 'credit_card' },
    { value: 'account-balance', label: 'Contas e Poupança', icon: 'account_balance' },
  ];

  readonly categoryChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: { display: false },
    },
  };

  readonly creditCards = creditCards;
  readonly defaultCardGradient = 'from-primary to-[oklch(0.52_0.16_262)]';
  readonly cardGradients: Partial<Record<string, string>> = {
    bradesco: 'from-red-600 to-red-800',
    picpay: 'from-green-600 to-green-800',
    inter: 'from-orange-500 to-orange-700',
    itau: 'from-orange-500 to-blue-700',
    'banco-do-brasil': 'from-blue-700 to-yellow-500',
    santander: 'from-red-700 to-red-500',
    nubank: 'from-violet-700 to-purple-500',
    caixa: 'from-blue-700 to-sky-500',
    c6: 'from-neutral-800 to-neutral-950',
    sicredi: 'from-green-700 to-lime-500',
    sicoob: 'from-emerald-700 to-green-500',
  };

  readonly accounts = accounts;
  readonly donutChartItems = this.accounts.map((account) => ({
    name: account.name,
    value: currency(account.balance),
  }));
  readonly donutChartData: ChartData<'doughnut'> = {
    labels: this.accounts.map((account) => account.name),
    datasets: [
      {
        data: this.accounts.map((account) => account.balance),
        backgroundColor: ['#03A9F4', '#F59E0B', '#24B47E', '#9B5DE5'],
        borderColor: '#FFFFFF',
        borderWidth: 1,
        spacing: 4,
      },
    ],
  };

  readonly accountsList = this.accounts.map((account) => ({
    id: account.id,
    name: account.name,
    bank: account.bank,
    balance: account.balance,
    kind: account.kind,
  }));

  gradientForIssuer(issuerCode: string): string {
    return this.cardGradients[issuerCode.trim().toLowerCase()] ?? this.defaultCardGradient;
  }

  selectedType: CardAccountsState['type'] = 'credit-card';

  selectType(value: CardAccountsState['type']): void {
    this.selectedType = value;
  }
}
