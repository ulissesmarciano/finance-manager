import { Component, input } from '@angular/core';

export interface Card {
  name: CardName;
  flag: CardFlag;
  number: string;
  expirationDate: string;
  cardBalance?: number;
  cardLimit: number;
}

type CardName = 'Bradesco' | 'PicPay' | 'Inter' | 'Caixa';
type CardFlag = 'Visa' | 'Mastercard' | 'Elo' | 'American Express' | 'Hipercard';

@Component({
  selector: 'app-credit-card-component',
  templateUrl: './credit-card-component.html',
})
export class CreditCardComponent {
  cardNumber = input<string>();
  brand = input<string>();
  due = input<string>();
  gradient = input<string>();
  cardName = input<string>();
  balance = input<number>();
  limit = input<number>();

  get limitPercent(): number {
    const limit = this.limit() ?? 0;
    if (limit <= 0) {
      return 0;
    }

    const percentage = ((this.balance() ?? 0) / limit) * 100;
    return Math.round(Math.min(Math.max(percentage, 0), 100) * 10) / 10;
  }

  private readonly currencyFormatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  formatCurrency(value: number): string {
    return this.currencyFormatter.format(value);
  }

  cardLimitRangeColor(limitPercentValue: number): string {
    if (limitPercentValue <= 0) {
      return 'bg-transparent';
    } else if (limitPercentValue > 80 && limitPercentValue < 100) {
      return 'bg-accent';
    } else if (limitPercentValue === 100) {
      return 'bg-destructive';
    }
    return 'bg-primary';
  }
}
