import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect } from 'vitest';
import { CardsAccounts } from './cards-accounts';
import { provideRouter } from '@angular/router';

describe('CardsAccounts', () => {
  let component: CardsAccounts;
  let fixture: ComponentFixture<CardsAccounts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardsAccounts],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CardsAccounts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should select the credit card type', () => {
    component.selectType('account-balance');
    expect(component.selectedType).toBe('account-balance');
  });

  it('uses the issuer gradient and falls back for unknown issuers', () => {
    expect(component.gradientForIssuer('BRADESCO')).toBe('from-red-600 to-red-800');
    expect(component.gradientForIssuer('unknown-bank')).toBe(component.defaultCardGradient);
  });

  it('builds one doughnut dataset from the account balances', () => {
    expect(component.donutChartData.labels).toEqual(
      component.accounts.map((account) => account.name),
    );
    expect(component.donutChartData.datasets).toHaveLength(1);
    expect(component.donutChartData.datasets[0].data).toEqual(
      component.accounts.map((account) => account.balance),
    );
  });
});
