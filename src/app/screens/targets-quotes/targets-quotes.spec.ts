import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect } from 'vitest';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { TargetsQuotes } from './targets-quotes';
import { TARGETS_QUOTES_DATA } from './data/targets-quotes-data';

registerLocaleData(localePt, 'pt-BR');

describe('TargetsQuotes', () => {
  let component: TargetsQuotes;
  let fixture: ComponentFixture<TargetsQuotes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TargetsQuotes],
    }).compileComponents();

    fixture = TestBed.createComponent(TargetsQuotes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render budget categories and savings goals from its data', () => {
    const textContent = fixture.nativeElement.textContent;

    expect(textContent).toContain(TARGETS_QUOTES_DATA.budgets[0].category);
    expect(textContent).toContain(TARGETS_QUOTES_DATA.goals[0].name);
    expect(
      fixture.nativeElement.querySelectorAll('app-card-component[type="budget"]'),
    ).toHaveLength(TARGETS_QUOTES_DATA.budgets.length);
  });

  it('should calculate summary values from all budgets and update when one is added', () => {
    expect(component.totalBudget()).toBe(11500);
    expect(component.spentToDate()).toBe(9144);
    expect(component.categoriesNearLimit()).toBe(2);

    component.data.update((data) => ({
      ...data,
      budgets: [...data.budgets, { category: 'Pets', spent: 180, limit: 200 }],
    }));
    fixture.detectChanges();

    expect(component.totalBudget()).toBe(11700);
    expect(component.spentToDate()).toBe(9324);
    expect(component.categoriesNearLimit()).toBe(3);
    expect(fixture.nativeElement.textContent).toContain(component.formatCurrency(11700));
    expect(fixture.nativeElement.textContent).toContain('Pets');
  });
});
