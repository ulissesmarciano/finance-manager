import { Component } from '@angular/core';
import { IaPageContent } from './ia-page-content/ia-page-content';

@Component({
  imports: [IaPageContent],
  selector: 'app-ia-assistant',
  templateUrl: './ia-assistant.html',
})
export class IaAssistant {}
