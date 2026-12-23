import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect, vi } from 'vitest';
import { GoalModalForm } from './goal-modal-form';

describe('GoalModalForm', () => {
  let component: GoalModalForm;
  let fixture: ComponentFixture<GoalModalForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GoalModalForm],
    }).compileComponents();

    fixture = TestBed.createComponent(GoalModalForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should mark invalid fields as touched and not emit a saved goal', () => {
    const createdSpy = vi.fn();
    const savedSpy = vi.fn();
    component.goalCreated.subscribe(createdSpy);
    component.saved.subscribe(savedSpy);

    component.onGoalSubmit();

    expect(Object.values(component.goalForm.controls).every((control) => control.touched)).toBe(
      true,
    );
    expect(createdSpy).not.toHaveBeenCalled();
    expect(savedSpy).not.toHaveBeenCalled();
  });

  it('should return the matching validation message for touched controls', () => {
    const nameControl = component.goalForm.controls.goalName;
    const amountControl = component.goalForm.controls.goalAmount;
    const dateControl = component.goalForm.controls.date;

    expect(component.getErrorMessage(nameControl)).toBeNull();

    nameControl.markAsTouched();
    expect(component.getErrorMessage(nameControl)).toBe('Campo obrigatório.');

    nameControl.setValue('A');
    expect(component.getErrorMessage(nameControl)).toBe('Informe pelo menos 2 caracteres.');

    amountControl.setValue('0');
    amountControl.markAsTouched();
    expect(component.getErrorMessage(amountControl)).toBe('Informe um valor maior que zero.');

    dateControl.setErrors({ invalidDate: true });
    dateControl.markAsTouched();
    expect(component.getErrorMessage(dateControl)).toBe('Valor inválido.');
  });

  it('should save the entered amount when creating a goal', () => {
    const createdSpy = vi.fn();
    component.goalCreated.subscribe(createdSpy);
    component.goalForm.setValue({
      goalName: 'Reserva',
      goalAmount: '5000',
      savedAmount: '1200',
      date: '2026-12-23',
    });

    component.onGoalSubmit();

    expect(createdSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Reserva',
        targetAmount: 5000,
        currentAmount: 1200,
      }),
    );
  });

  it('should allow creating a goal without a target date', () => {
    const createdSpy = vi.fn();
    component.goalCreated.subscribe(createdSpy);
    component.goalForm.setValue({
      goalName: 'Reserva',
      goalAmount: '5000',
      savedAmount: '1200',
      date: '',
    });

    component.onGoalSubmit();

    expect(createdSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        targetDate: '',
      }),
    );
  });

  it('should save the changed amount when editing a goal', () => {
    const updatedSpy = vi.fn();
    component.goalUpdated.subscribe(updatedSpy);
    fixture.componentRef.setInput('goalToEdit', {
      id: 'goal-1',
      name: 'Reserva',
      targetDate: '2026-12-23',
      currentAmount: 1000,
      targetAmount: 5000,
    });
    fixture.detectChanges();
    component.goalForm.controls.savedAmount.setValue('1500');

    component.onGoalSubmit();

    expect(updatedSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        id: 'goal-1',
        currentAmount: 1500,
      }),
    );
  });
});
