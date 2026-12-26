import { Component } from '@angular/core';
import { Button } from '../../button/button';
import { TitlesComponent } from '../../titles-component/titles-component';
import { CustomIcon } from '../../custom-icon/custom-icon';

@Component({
  imports: [Button, TitlesComponent, CustomIcon],
  selector: 'app-ia-drawer-content',
  templateUrl: './ia-drawer-content.html',
})
export class IaDrawerContent {}
