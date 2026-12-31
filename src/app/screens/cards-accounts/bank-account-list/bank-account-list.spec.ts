import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BankAccountList } from './bank-account-list';

describe('BankAccountList', () => {
  let component: BankAccountList;
  let fixture: ComponentFixture<BankAccountList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankAccountList],
    }).compileComponents();

    fixture = TestBed.createComponent(BankAccountList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should use icons based on account type', () => {
    expect(component.getAccountIcon('Poupança')).toBe('savings');
    expect(component.getAccountIcon('Investimentos')).toBe('account_balance');
    expect(component.getAccountIcon('Corrente')).toBe('account_balance_wallet');
  });

  it('calculates the total balance and each account share', () => {
    fixture.componentRef.setInput('accounts', [
      { id: 'a1', name: 'Conta corrente', bank: 'Banco A', balance: 750, kind: 'Corrente' },
      { id: 'a2', name: 'Poupança', bank: 'Banco B', balance: 250, kind: 'Poupança' },
    ]);

    expect(component.totalBalance()).toBe(1000);
    expect(component.getShare(750)).toBe('75%');
    expect(component.getShare(250)).toBe('25%');
  });

  it('returns zero percent when the total balance is zero', () => {
    fixture.componentRef.setInput('accounts', [
      { id: 'a1', name: 'Conta corrente', bank: 'Banco A', balance: 0, kind: 'Corrente' },
    ]);

    expect(component.totalBalance()).toBe(0);
    expect(component.getShare(0)).toBe('0%');
  });

  it('formats balances as Brazilian reais', () => {
    expect(component.formatCurrency(1234.5).replace(/\s/g, ' ')).toBe('R$ 1.234,50');
  });
});
