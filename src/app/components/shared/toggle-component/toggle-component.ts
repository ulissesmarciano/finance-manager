import { Component, model } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-toggle-component',
  templateUrl: './toggle-component.html',
})
export class ToggleComponent {
  checked = model(false);

  onChange(event: Event): void {
    this.checked.set((event.target as HTMLInputElement).checked);
  }
}
