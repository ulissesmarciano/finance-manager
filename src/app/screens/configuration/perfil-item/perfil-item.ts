import { Component, input } from '@angular/core';
import { ToggleComponent } from '../../../components/shared/toggle-component/toggle-component';

@Component({
  imports: [ToggleComponent],
  selector: 'app-perfil-item',
  templateUrl: './perfil-item.html',
})
export class PerfilItem {
  label = input<string | null>(null);
  value = input<string | null>(null);
}
