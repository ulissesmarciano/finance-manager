import { Component, input, output } from '@angular/core';
import { TitlesComponent } from '../titles-component/titles-component';
import { Button } from '../button/button';

@Component({
  imports: [TitlesComponent, Button],
  selector: 'app-drawer',
  templateUrl: './drawer.html',
})
export class Drawer {
  isOpen = input(false);
  drawerTitle = input<string | null>(null);
  drawerSubtitle = input<string | null>(null);
  closedDrawer = output<void>();

  handleOverlayKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.closeDrawer();
    }
  }

  handleContentKeydown(event: KeyboardEvent): void {
    event.stopPropagation();

    if (event.key === 'Escape') {
      this.closeDrawer();
    }
  }

  closeDrawer(): void {
    this.closedDrawer.emit();
  }
}
