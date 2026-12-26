import { Component, signal } from '@angular/core';
import { Button } from '../../button/button';
import { TitlesComponent } from '../../titles-component/titles-component';
import { CustomIcon } from '../../custom-icon/custom-icon';

@Component({
  imports: [Button, TitlesComponent, CustomIcon],
  selector: 'app-ia-drawer-content',
  templateUrl: './ia-drawer-content.html',
})
export class IaDrawerContent {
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
