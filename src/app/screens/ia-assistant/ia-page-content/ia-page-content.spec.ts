import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { IaPageContent } from './ia-page-content';

describe('IaPageContent', () => {
  let component: IaPageContent;
  let fixture: ComponentFixture<IaPageContent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IaPageContent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(IaPageContent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should replace the prompt with the clicked suggestion', () => {
    fixture.detectChanges();

    const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
    const suggestionButtons = fixture.nativeElement.querySelectorAll(
      'section button',
    ) as NodeListOf<HTMLButtonElement>;

    suggestionButtons[0].click();
    fixture.detectChanges();

    expect(component.prompt()).toBe('Gastei 48 no almoço e 25 de Uber hoje, tudo no cartão');
    expect(textarea.value).toBe(component.prompt());

    suggestionButtons[1].click();
    fixture.detectChanges();

    expect(component.prompt()).toBe(
      'Recebi meu salário de 8.600 na conta corrente e paguei 2.150 de aluguel no Pix',
    );
    expect(textarea.value).toBe(component.prompt());
  });

  it('should update the prompt when typing in the textarea', () => {
    fixture.detectChanges();

    const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
    textarea.value = 'Texto digitado manualmente';
    textarea.dispatchEvent(new Event('input'));

    expect(component.prompt()).toBe('Texto digitado manualmente');
  });

  it('should ignore suggestion clicks whose current target is not a button', () => {
    component.prompt.set('Texto existente');
    const element = document.createElement('div');
    element.addEventListener('click', (event) => component.useSuggestion(event));

    element.click();

    expect(component.prompt()).toBe('Texto existente');
  });

  it('should set an empty prompt when the suggestion button has no text content', () => {
    const button = document.createElement('button');
    Object.defineProperty(button, 'textContent', {
      configurable: true,
      get: () => null,
    });
    button.addEventListener('click', (event) => component.useSuggestion(event));

    button.click();

    expect(component.prompt()).toBe('');
  });

  it('should ignore input events whose target is not a textarea', () => {
    component.prompt.set('Texto existente');
    const element = document.createElement('div');
    element.addEventListener('input', (event) => component.updatePrompt(event));

    element.dispatchEvent(new Event('input'));

    expect(component.prompt()).toBe('Texto existente');
  });
});
