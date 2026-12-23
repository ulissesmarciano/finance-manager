import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TransactionsTable } from './transactions-table';
import { provideRouter } from '@angular/router';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import type { Transaction } from '../transactions-data';

registerLocaleData(localePt, 'pt-BR');

const testTransactions: Transaction[] = [
  {
    id: 'tx-credit-card',
    icon: 'shopping_cart',
    description: 'Compra no cartão',
    category: 'Lazer',
    type: 'expense',
    nature: 'Variável',
    paymentMethod: 'credit_card',
    status: 'Pago',
    date: '2026-08-21',
    amount: -120,
  },
  {
    id: 'tx-cash',
    icon: 'payments',
    description: 'Compra em dinheiro',
    category: 'Alimentação',
    type: 'expense',
    nature: 'Variável',
    paymentMethod: 'cash',
    status: 'Pago',
    date: '2026-08-22',
    amount: -25,
  },
];

describe('TransactionsTable', () => {
  let component: TransactionsTable;
  let fixture: ComponentFixture<TransactionsTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransactionsTable],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TransactionsTable);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('transactions', testTransactions);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show translated payment methods', () => {
    const tableText = fixture.nativeElement.textContent;

    expect(tableText).toContain('FORMA');
    expect(tableText).toContain('Cartão de Crédito');
    expect(tableText).toContain('Dinheiro');
  });

  it('should expose the payment method label helper', () => {
    expect(component.getPaymentMethodLabel('pix')).toBe('Pix');
  });
});
