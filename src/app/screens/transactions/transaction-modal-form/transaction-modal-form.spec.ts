import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, beforeEach, it, expect, vi } from 'vitest';
import { TransactionModalForm } from '../transaction-modal-form/transaction-modal-form';

describe('TransactionModalForm', () => {
  let component: TransactionModalForm;
  let fixture: ComponentFixture<TransactionModalForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransactionModalForm],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TransactionModalForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should mark required fields as touched when submitting an invalid form', () => {
    const createdSpy = vi.spyOn(component.transactionCreated, 'emit');
    const savedSpy = vi.spyOn(component.saved, 'emit');

    component.onSubmit();

    expect(component.form.invalid).toBe(true);
    expect(component.form.controls.description.touched).toBe(true);
    expect(component.form.controls.amount.touched).toBe(true);
    expect(createdSpy).not.toHaveBeenCalled();
    expect(savedSpy).not.toHaveBeenCalled();
  });

  it('should create a transaction and emit saved after a valid submission', () => {
    const createdSpy = vi.spyOn(component.transactionCreated, 'emit');
    const savedSpy = vi.spyOn(component.saved, 'emit');
    component.form.setValue({
      description: 'Salário',
      amount: '1250.50',
      date: '2026-10-22',
      category: 'salary',
      method: 'pix',
      type: 'income',
      nature: 'volatile',
    });

    component.onSubmit();

    expect(createdSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        description: 'Salário',
        amount: 1250.5,
        categoryId: 'salary',
        type: 'income',
        nature: 'volatile',
        method: 'pix',
        status: 'pending',
      }),
    );
    expect(savedSpy).toHaveBeenCalledOnce();
    expect(component.form.controls.description.value).toBe('');
  });

  it('should create an expense with a positive amount and reset the form', () => {
    const createdSpy = vi.spyOn(component.transactionCreated, 'emit');
    component.form.setValue({
      description: 'Aluguel',
      amount: '1500',
      date: '2026-10-22',
      category: 'housing',
      method: 'debit_card',
      type: 'expense',
      nature: 'fixed',
    });

    component.onSubmit();

    expect(createdSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        description: 'Aluguel',
        amount: 1500,
        categoryId: 'housing',
        type: 'expense',
        nature: 'fixed',
        method: 'debit_card',
        status: 'pending',
      }),
    );
    expect(component.form.getRawValue()).toEqual({
      description: '',
      amount: '',
      date: expect.any(String),
      category: 'housing',
      method: 'pix',
      type: 'expense',
      nature: 'fixed',
    });
  });

  it('should update an existing transaction while preserving its other fields', () => {
    const existingTransaction = {
      id: 'tx-existing',
      description: 'Aluguel',
      categoryId: 'housing',
      type: 'expense' as const,
      nature: 'fixed' as const,
      method: 'pix' as const,
      status: 'paid' as const,
      date: '2026-10-01',
      amount: 1500,
    };
    fixture.componentRef.setInput('transactionToEdit', existingTransaction);
    fixture.detectChanges();

    const updatedSpy = vi.spyOn(component.transactionUpdated, 'emit');
    component.form.patchValue({
      description: 'Aluguel atualizado',
      amount: '1600',
    });

    component.onSubmit();

    expect(updatedSpy).toHaveBeenCalledWith({
      ...existingTransaction,
      description: 'Aluguel atualizado',
      amount: 1600,
    });
  });

  it('should keep the positive amount when updating an existing income', () => {
    const existingTransaction = {
      id: 'tx-income',
      description: 'Salário',
      categoryId: 'salary',
      type: 'income' as const,
      nature: 'fixed' as const,
      method: 'pix' as const,
      status: 'paid' as const,
      date: '2026-10-01',
      amount: 1250,
    };
    fixture.componentRef.setInput('transactionToEdit', existingTransaction);
    fixture.detectChanges();

    const updatedSpy = vi.spyOn(component.transactionUpdated, 'emit');
    component.form.patchValue({
      amount: '1500',
      type: 'income',
    });

    component.onSubmit();

    expect(updatedSpy).toHaveBeenCalledWith({
      ...existingTransaction,
      amount: 1500,
      type: 'income',
    });
  });

  it('should populate the form from a transaction using the central model', () => {
    const transaction = {
      id: 'tx-freelance',
      description: 'Trabalho freelance',
      categoryId: 'freelance',
      type: 'income' as const,
      nature: 'volatile' as const,
      method: 'pix' as const,
      status: 'paid' as const,
      date: '2026-10-20',
      amount: 500,
    };

    fixture.componentRef.setInput('transactionToEdit', transaction);
    fixture.detectChanges();

    expect(component.form.controls.category.value).toBe('freelance');
    expect(component.form.controls.method.value).toBe('pix');
    expect(component.form.controls.nature.value).toBe('volatile');
  });

  it('should select transaction type and nature', () => {
    component.selectType('income');
    component.selectNature('volatile');

    expect(component.form.controls.type.value).toBe('income');
    expect(component.form.controls.nature.value).toBe('volatile');
  });

  it('should report only touched controls as having errors', () => {
    const description = component.form.controls.description;

    expect(component.hasError(description)).toBe(false);

    description.markAsTouched();

    expect(component.hasError(description)).toBe(true);
  });

  it('should return the appropriate validation messages', () => {
    const description = component.form.controls.description;
    const amount = component.form.controls.amount;
    const date = component.form.controls.date;

    description.markAsTouched();
    expect(component.getErrorMessage(description)).toBe('Campo obrigatório.');

    description.setValue('a');
    expect(component.getErrorMessage(description)).toBe('Informe pelo menos 2 caracteres.');

    description.setValue('Salário');
    amount.setValue('0');
    amount.markAsTouched();
    expect(component.getErrorMessage(amount)).toBe('Informe um valor maior que zero.');

    date.setErrors({ custom: true });
    date.markAsTouched();
    expect(component.getErrorMessage(date)).toBe('Valor inválido.');

    amount.markAsUntouched();
    expect(component.getErrorMessage(amount)).toBeNull();
  });

  it('should set an error when the submitted category is unknown', () => {
    const createdSpy = vi.spyOn(component.transactionCreated, 'emit');
    const savedSpy = vi.spyOn(component.saved, 'emit');
    component.form.setValue({
      description: 'Salário',
      amount: '1250.50',
      date: '2026-10-22',
      category: 'unknown-category',
      method: 'pix',
      type: 'income',
      nature: 'volatile',
    });

    component.onSubmit();

    expect(component.form.controls.category.errors).toEqual({ unknownOption: true });
    expect(component.form.controls.category.touched).toBe(true);
    expect(createdSpy).not.toHaveBeenCalled();
    expect(savedSpy).not.toHaveBeenCalled();
  });
});
