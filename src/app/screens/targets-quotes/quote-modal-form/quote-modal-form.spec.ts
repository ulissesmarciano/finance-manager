import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect, vi } from 'vitest';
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

  it('should populate and emit an edited budget', () => {
    fixture.componentRef.setInput('budgetToEdit', {
      category: 'Moradia',
      spent: 6694,
      limit: 8500,
    });
    fixture.detectChanges();

    expect(component.form.controls.category.value).toBe('Moradia');
    expect(component.form.controls.monthlyLimit.value).toBe('8500');

    const updatedSpy = vi.fn();
    component.budgetUpdated.subscribe(updatedSpy);
    component.form.controls.category.setValue('Casa');
    component.form.controls.monthlyLimit.setValue('9000');
    component.onSubmit();

    expect(updatedSpy).toHaveBeenCalledWith({
      category: 'Casa',
      spent: 6694,
      limit: 9000,
    });
  });

  it('should emit and reset a new budget', () => {
    const createdSpy = vi.fn();
    const savedSpy = vi.fn();
    component.budgetCreated.subscribe(createdSpy);
    component.saved.subscribe(savedSpy);

    component.form.setValue({
      category: ' Pets ',
      monthlyLimit: '200',
    });
    component.onSubmit();

    expect(createdSpy).toHaveBeenCalledWith({
      category: 'Pets',
      spent: 0,
      limit: 200,
    });
    expect(savedSpy).toHaveBeenCalledOnce();
    expect(component.form.controls.category.value).toBe('');
    expect(component.form.controls.monthlyLimit.value).toBe('');
  });

  it('should return the required field error message', () => {
    const control = component.form.controls.category;
    control.markAsTouched();

    expect(component.getErrorMessage(control)).toBe('Campo obrigatório.');
  });

  it('should return the minimum length error message', () => {
    const control = component.form.controls.category;
    control.setValue('A');
    control.markAsTouched();

    expect(component.getErrorMessage(control)).toBe('Informe pelo menos 2 caracteres.');
  });

  it('should return the positive amount error message', () => {
    const control = component.form.controls.monthlyLimit;
    control.setValue('0');
    control.markAsTouched();

    expect(component.getErrorMessage(control)).toBe('Informe um valor maior que zero.');
  });

  it('should return the generic error message for unknown validation errors', () => {
    const control = component.form.controls.category;
    control.setErrors({ unknownError: true });
    control.markAsTouched();

    expect(component.getErrorMessage(control)).toBe('Valor inválido.');
  });

  it('should not return an error message when the control is valid or untouched', () => {
    expect(component.getErrorMessage(component.form.controls.category)).toBeNull();
  });
});
