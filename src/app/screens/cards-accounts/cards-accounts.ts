import { Component, OnInit } from '@angular/core';
import { Button } from '../../components/shared/button/button';
import { Card, CreditCardComponent } from './credit-card-component/credit-card-component';
import { BankAccountList } from './bank-account-list/bank-account-list';
import { CardComponent } from '../../components/shared/card-component/card-component';
import { ChartConfiguration } from 'chart.js';
import { creditCards } from '../../../data/finance';

export interface CardAccountsState {
  type: 'credit-card' | 'account-balance';
  icon?: 'credit_card' | 'account_balance';
}

@Component({
  imports: [Button, CreditCardComponent, BankAccountList, CardComponent],
  selector: 'app-cards-accounts',
  templateUrl: './cards-accounts.html',
})
export class CardsAccounts implements OnInit {
  readonly typeOptions: { value: CardAccountsState['type']; label: string; icon: string }[] = [
    { value: 'credit-card', label: 'Cartão de Crédito', icon: 'credit_card' },
    { value: 'account-balance', label: 'Contas e Poupança', icon: 'account_balance' },
  ];

  readonly creditCard1: Card = {
    name: 'Bradesco',
    flag: 'Visa',
    number: '•••• 4821',
    expirationDate: '12 set',
    cardLimit: 6000,
    cardBalance: 1840.5,
  };

  readonly creditCard2: Card = {
    name: 'PicPay',
    flag: 'Mastercard',
    number: '•••• 5678',
    expirationDate: '25 out',
    cardLimit: 5000,
    cardBalance: 2500,
  };

  readonly creditCard3: Card = {
    name: 'Inter',
    flag: 'American Express',
    number: '•••• 9012',
    expirationDate: '15 nov',
    cardLimit: 7000,
    cardBalance: 6500,
  };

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

  gradientForIssuer(issuerCode: string): string {
    return this.cardGradients[issuerCode.trim().toLowerCase()] ?? this.defaultCardGradient;
  }

  selectedType: CardAccountsState['type'] = 'credit-card';

  selectType(value: CardAccountsState['type']): void {
    this.selectedType = value;
  }

  ngOnInit(): void {}
}
