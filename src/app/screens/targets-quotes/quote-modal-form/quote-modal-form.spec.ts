import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuoteModalForm } from './quote-modal-form';

describe('QuoteModalForm', () => {
  let component: QuoteModalForm;
  let fixture: ComponentFixture<QuoteModalForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuoteModalForm],
    }).compileComponents();

    fixture = TestBed.createComponent(QuoteModalForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should mark the form controls as touched when submitting an invalid form', () => {
    component.onSubmit();

    expect(component.form.controls.category.touched).toBe(true);
    expect(component.form.controls.monthlyLimit.touched).toBe(true);
  });
});
