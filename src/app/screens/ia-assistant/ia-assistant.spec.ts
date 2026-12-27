import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IaAssistant } from './ia-assistant';
import { provideRouter } from '@angular/router';

describe('IaAssistant', () => {
  let component: IaAssistant;
  let fixture: ComponentFixture<IaAssistant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IaAssistant],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(IaAssistant);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
