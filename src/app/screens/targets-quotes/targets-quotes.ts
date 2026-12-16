import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { CardComponent } from '../../components/shared/card-component/card-component';
import { TitlesComponent } from '../../components/shared/titles-component/titles-component';
import { TARGETS_QUOTES_DATA, type TargetsQuotesData } from './data/targets-quotes-data';
import { EmptyState } from '../../components/shared/empty-state/empty-state';
import { Modal } from '../../components/shared/modal/modal';
import { TargetQuotesModalState } from './target-quotes-modal-state';
import { QuoteModalForm } from './quote-modal-form/quote-modal-form';

@Component({
  imports: [CardComponent, TitlesComponent, DatePipe, EmptyState, Modal, QuoteModalForm],
  selector: 'app-targets-quotes',
  templateUrl: './targets-quotes.html',
})
export class TargetsQuotes {
  readonly targetQuotesModalState = inject(TargetQuotesModalState);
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
