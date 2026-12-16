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
      category: 'wage',
      paymentMethod: 'pix',
      type: 'income',
      nature: 'Variável',
    });

    component.onSubmit();

    expect(createdSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        description: 'Salário',
        amount: 1250.5,
        category: 'Salário',
        type: 'income',
        nature: 'Variável',
        paymentMethod: 'pix',
        status: 'Pendente',
      }),
    );
    expect(savedSpy).toHaveBeenCalledOnce();
    expect(component.form.controls.description.value).toBe('');
  });

  it('should create an expense with a negative amount and reset the form', () => {
    const createdSpy = vi.spyOn(component.transactionCreated, 'emit');
    component.form.setValue({
      description: 'Aluguel',
      amount: '1500',
      date: '2026-10-22',
      category: 'home',
      paymentMethod: 'debit_card',
      type: 'expense',
      nature: 'Fixa',
    });

    component.onSubmit();

    expect(createdSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        description: 'Aluguel',
        amount: -1500,
        category: 'Moradia',
        type: 'expense',
        nature: 'Fixa',
        paymentMethod: 'debit_card',
        status: 'Pendente',
      }),
    );
    expect(component.form.getRawValue()).toEqual({
      description: '',
      amount: '',
      date: expect.any(String),
      category: 'home',
      paymentMethod: 'pix',
      type: 'expense',
      nature: 'Fixa',
    });
  });

  it('should update an existing transaction while preserving its other fields', () => {
    const existingTransaction = {
      id: 'tx-existing',
      icon: 'home',
      description: 'Aluguel',
      category: 'Moradia',
      type: 'expense' as const,
      nature: 'Fixa' as const,
      paymentMethod: 'pix' as const,
      status: 'Pago' as const,
      date: '2026-10-01',
      amount: -1500,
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
      amount: -1600,
    });
  });

  it('should keep the positive amount when updating an existing income', () => {
    const existingTransaction = {
      id: 'tx-income',
      icon: 'account_balance_wallet',
      description: 'Salário',
      category: 'Salário',
      type: 'income' as const,
      nature: 'Fixa' as const,
      paymentMethod: 'pix' as const,
      status: 'Pago' as const,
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

  it('should keep an unknown category when editing a transaction', () => {
    const transaction = {
      id: 'tx-freelance',
      icon: 'account_balance_wallet',
      description: 'Trabalho freelance',
      category: 'Freelance',
      type: 'income' as const,
      nature: 'Variável' as const,
      paymentMethod: 'pix' as const,
      status: 'Pago' as const,
      date: '2026-10-20',
      amount: 500,
    };

    fixture.componentRef.setInput('transactionToEdit', transaction);
    fixture.detectChanges();

    expect(component.form.controls.category.value).toBe('Freelance');
    expect(component.categoryOptions).toContainEqual({
      value: 'Freelance',
      label: 'Freelance',
    });
  });

  it('should select transaction type and nature', () => {
    component.selectType('income');
    component.selectNature('Variável');

    expect(component.form.controls.type.value).toBe('income');
    expect(component.form.controls.nature.value).toBe('Variável');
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
      paymentMethod: 'pix',
      type: 'income',
      nature: 'Variável',
    });

    component.onSubmit();

    expect(component.form.controls.category.errors).toEqual({ unknownOption: true });
    expect(component.form.controls.category.touched).toBe(true);
    expect(createdSpy).not.toHaveBeenCalled();
    expect(savedSpy).not.toHaveBeenCalled();
  });
});
