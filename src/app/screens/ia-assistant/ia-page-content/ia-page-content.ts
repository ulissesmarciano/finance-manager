import { Component, signal } from '@angular/core';
import { Button } from '../../../components/shared/button/button';
import { TitlesComponent } from '../../../components/shared/titles-component/titles-component';
import { CustomIcon } from '../../../components/shared/custom-icon/custom-icon';

@Component({
  imports: [Button, TitlesComponent, CustomIcon],
  selector: 'app-ia-page-content',
  templateUrl: './ia-page-content.html',
})
export class IaPageContent {
  prompt = signal('');

  useSuggestion(event: MouseEvent): void {
    const button = event.currentTarget;

    if (button instanceof HTMLButtonElement) {
      this.prompt.set(button.textContent?.trim() ?? '');
    }
  }

  updatePrompt(event: Event): void {
    const textarea = event.target;

    if (textarea instanceof HTMLTextAreaElement) {
      this.prompt.set(textarea.value);
    }
  }
}
