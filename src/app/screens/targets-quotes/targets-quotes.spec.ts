import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect } from 'vitest';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { provideRouter } from '@angular/router';
import { By } from '@angular/platform-browser';
import { TargetsQuotes } from './targets-quotes';

import { GoalModalForm } from './goal-modal-form/goal-modal-form';
import { budgets, goals } from '../../../data/finance';

registerLocaleData(localePt, 'pt-BR');

describe('TargetsQuotes', () => {
  let component: TargetsQuotes;
  let fixture: ComponentFixture<TargetsQuotes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TargetsQuotes],
      providers: [provideRouter([])],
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

    expect(textContent).toContain(budgets[0].category);
    expect(textContent).toContain(goals[0].name);
    expect(
      fixture.nativeElement.querySelectorAll('app-card-component[type="budget"]'),
    ).toHaveLength(budgets.length);
  });

  it('should show when a goal has no target date', () => {
    component.data.update((data) => ({
      ...data,
      goals: [
        ...data.goals,
        {
          id: 'goal-without-date',
          name: 'Meta sem data',
          due: '',
          saved: 500,
          target: 1000,
        },
      ],
    }));
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Sem data alvo');
  });

  it('should calculate the goal card percentage from amounts submitted in the form', () => {
    component.goalModalState.open();
    fixture.detectChanges();

    const goalForm = fixture.debugElement.query(By.directive(GoalModalForm))
      .componentInstance as GoalModalForm;
    goalForm.goalForm.setValue({
      goalName: 'Meta percentual',
      goalAmount: '1000',
      savedAmount: '250',
      date: '',
    });
    goalForm.onGoalSubmit();
    fixture.detectChanges();

    const goalCards = fixture.nativeElement.querySelectorAll(
      'app-card-component',
    ) as NodeListOf<HTMLElement>;
    const goalCard = Array.from(goalCards).find((card) =>
      card.textContent?.includes('Meta percentual'),
    );

    expect(goalCard?.textContent).toContain('25% concluído');
  });

  it('should calculate summary values from all budgets and update when one is added', () => {
    expect(component.totalBudget()).toBe(8500);
    expect(component.spentToDate()).toBe(6694);
    expect(component.categoriesNearLimit()).toBe(3);

    component.data.update((data) => ({
      ...data,
      budgets: [...data.budgets, { category: 'Pets', spent: 180, limit: 200 }],
    }));
    fixture.detectChanges();

    expect(component.totalBudget()).toBe(8700);
    expect(component.spentToDate()).toBe(6874);
    expect(component.categoriesNearLimit()).toBe(4);
    expect(fixture.nativeElement.textContent).toContain(component.formatCurrency(8700));
    expect(fixture.nativeElement.textContent).toContain('Pets');
  });

  it('should update the selected budget while preserving its spent amount', () => {
    const original = component.data().budgets[0];

    component.onEditBudgetRequested(original);
    expect(component.editingBudget).toBe(original);
    expect(component.targetQuotesModalState.isOpen()).toBe(true);

    component.onBudgetUpdated({ category: 'Casa', spent: 6694, limit: 9000 });

    expect(component.data().budgets[0]).toEqual({
      category: 'Casa',
      spent: 6694,
      limit: 9000,
    });

    component.onModalClosed();
    expect(component.editingBudget).toBeNull();
    expect(component.targetQuotesModalState.isOpen()).toBe(false);
  });

  it('should clear the selected budget and open the modal when adding', () => {
    component.editingBudget = component.data().budgets[0];

    component.onAddRequested();

    expect(component.editingBudget).toBeNull();
    expect(component.targetQuotesModalState.isOpen()).toBe(true);
  });

  it('should add a new budget to the data', () => {
    const budget = { category: 'Pets', spent: 0, limit: 200 };

    component.onBudgetCreated(budget);

    expect(component.data().budgets).toContainEqual(budget);
  });

  it('should not update a budget when no budget is selected', () => {
    const originalBudgets = component.data().budgets;

    component.onBudgetUpdated({ category: 'Casa', spent: 6694, limit: 9000 });

    expect(component.data().budgets).toBe(originalBudgets);
  });

  it('should delete only the requested budget', () => {
    const budgetToDelete = component.data().budgets[0];

    component.onDeleteBudgetRequested(budgetToDelete);
    fixture.detectChanges();

    expect(component.data().budgets).not.toContain(budgetToDelete);
    expect(component.data().budgets).toHaveLength(budgets.length - 1);
    expect(
      fixture.nativeElement.querySelectorAll('app-card-component[type="budget"]'),
    ).toHaveLength(budgets.length - 1);
  });

  it('should open the edit quote modal when clicking the edit option', () => {
    const firstBudgetCard = fixture.nativeElement.querySelector(
      'app-card-component[type="budget"]',
    ) as HTMLElement;
    const optionsButton = firstBudgetCard.querySelector('app-button button') as HTMLButtonElement;

    optionsButton.click();
    fixture.detectChanges();

    const menu = firstBudgetCard.querySelector('[role="menu"]') as HTMLElement;
    const editButton = menu.querySelector('app-button button') as HTMLButtonElement;

    editButton.click();
    fixture.detectChanges();

    expect(component.targetQuotesModalState.isOpen()).toBe(true);
    expect(component.editingBudget).toBe(component.data().budgets[0]);
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('Editar orçamento');
  });
});
