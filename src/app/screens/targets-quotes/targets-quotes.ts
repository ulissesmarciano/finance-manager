import { Component, computed, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { CardComponent } from '../../components/shared/card-component/card-component';
import { TitlesComponent } from '../../components/shared/titles-component/titles-component';
import { TARGETS_QUOTES_DATA, type TargetsQuotesData } from './data/targets-quotes-data';
import { EmptyState } from '../../components/shared/empty-state/empty-state';

@Component({
  imports: [CardComponent, TitlesComponent, DatePipe, EmptyState],
  selector: 'app-targets-quotes',
  templateUrl: './targets-quotes.html',
})
export class TargetsQuotes {
  readonly data = signal<TargetsQuotesData>(TARGETS_QUOTES_DATA);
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
}
