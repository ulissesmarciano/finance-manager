import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { CardComponent } from '../../components/shared/card-component/card-component';
import { TitlesComponent } from '../../components/shared/titles-component/titles-component';

import { EmptyState } from '../../components/shared/empty-state/empty-state';
import { Modal } from '../../components/shared/modal/modal';
import { TargetQuotesModalState } from './target-quotes-modal-state';
import { QuoteModalForm } from './quote-modal-form/quote-modal-form';
import { Button } from '../../components/shared/button/button';
import { GoalModalForm } from './goal-modal-form/goal-modal-form';
import { GoalModalState } from './goal-modal-state';
import { budgets, goals, type BudgetCategory } from '../../../data/finance';
import type { GoalFormValue } from './goal-modal-form/goal-modal-form';

@Component({
  imports: [
    CardComponent,
    TitlesComponent,
    DatePipe,
    EmptyState,
    Modal,
    QuoteModalForm,
    GoalModalForm,
    Button,
  ],
  selector: 'app-targets-quotes',
  templateUrl: './targets-quotes.html',
})
export class TargetsQuotes {
  readonly data = signal({ budgets, goals });
  readonly goalModalState = inject(GoalModalState);
  readonly targetQuotesModalState = inject(TargetQuotesModalState);
  editingBudget: BudgetCategory | null = null;
  readonly totalBudget = computed(() =>
    this.data().budgets.reduce((total, budget) => total + budget.limit, 0),
  );
  readonly spentToDate = computed(() =>
    this.data().budgets.reduce((total, budget) => total + budget.spent, 0),
  );
  readonly categoriesNearLimit = computed(
    () =>
      this.data().budgets.filter((budget) => budget.limit > 0 && budget.spent / budget.limit >= 0.8)
        .length,
  );
  private readonly currencyFormatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  formatCurrency(value: number): string {
    return this.currencyFormatter.format(value);
  }

  onAddRequested(): void {
    this.editingBudget = null;
    this.targetQuotesModalState.open();
  }

  onEditBudgetRequested(budget: BudgetCategory): void {
    this.editingBudget = budget;
    this.targetQuotesModalState.open();
  }

  onModalClosed(): void {
    this.targetQuotesModalState.close();
    this.goalModalState.close();
    this.editingBudget = null;
  }

  onBudgetCreated(budget: BudgetCategory): void {
    this.data.update((data) => ({
      ...data,
      budgets: [...data.budgets, budget],
    }));
  }

  onGoalCreated(goal: GoalFormValue): void {
    this.data.update((data) => ({
      ...data,
      goals: [
        ...data.goals,
        {
          id: goal.id,
          name: goal.name,
          due: goal.targetDate,
          saved: goal.currentAmount,
          target: goal.targetAmount,
        },
      ],
    }));
  }

  onBudgetUpdated(updated: BudgetCategory): void {
    const previousCategory = this.editingBudget?.category;

    if (!previousCategory) {
      return;
    }

    this.data.update((data) => ({
      ...data,
      budgets: data.budgets.map((budget) =>
        budget.category === previousCategory ? updated : budget,
      ),
    }));
  }

  onDeleteBudgetRequested(budget: BudgetCategory): void {
    this.data.update((data) => ({
      ...data,
      budgets: data.budgets.filter((item) => item.category !== budget.category),
    }));
  }
}
