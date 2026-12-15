import { Component, input, output } from '@angular/core';
import { TitlesComponent } from '../titles-component/titles-component';
import { MatIcon } from '@angular/material/icon';
import { Button } from '../button/button';

type EmptyStateType = 'transaction' | 'transaction-filter' | 'goals';

@Component({
  imports: [TitlesComponent, MatIcon, Button],
  selector: 'app-empty-state',
  templateUrl: './empty-state.html',
})
export class EmptyState {
  emptyStateType = input<EmptyStateType>('transaction');
  clicked = output<void>();
}
