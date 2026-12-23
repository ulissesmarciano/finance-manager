import { Component, input, output } from '@angular/core';
import { Button } from '../button/button';
import { TitlesComponent } from '../titles-component/titles-component';
import { CustomIcon } from '../custom-icon/custom-icon';

@Component({
  imports: [Button, TitlesComponent, CustomIcon],
  selector: 'app-modal',
  templateUrl: './modal.html',
})
export class Modal {
  isOpen = input(false);
  title = input.required<string>();
  subtitle = input('');
  cancelLabel = input('Cancelar');
  confirmLabel = input('Confirmar');
  confirmDisabled = input(false);
  closed = output<void>();
  confirmed = output<void>();
  confirmIcon = input<string | null>(null);
  modalIcon = input<string | null>(null);

  handleOverlayKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.close();
    }
  }

  handleContentKeydown(event: KeyboardEvent): void {
    event.stopPropagation();

    if (event.key === 'Escape') {
      this.close();
    }
  }

  close(): void {
    this.closed.emit();
  }

  confirm(): void {
    if (!this.confirmDisabled()) {
      this.confirmed.emit();
    }
  }
}
