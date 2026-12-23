import { Component, inject } from '@angular/core';
import { Button } from '../../components/shared/button/button';
import { TargetQuotesModalState } from './target-quotes-modal-state';

@Component({
  imports: [Button],
  selector: 'app-targets-quotes-header-actions',
  templateUrl: './targets-quotes-header-actions.html',
})
export class TargetQuotesHeaderActions {
  readonly targetQuotesModalState = inject(TargetQuotesModalState);
}
