import { Component, effect, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { InputComponent } from '../../../components/shared/input-component/input-component';

export interface GoalFormValue {
  id: string;
  name: string;
  targetDate: string;
  currentAmount: number;
  targetAmount: number;
}

const positiveAmountValidator: ValidatorFn = (control) => {
  if (control.value === '') {
    return null;
  }

  const amount = Number(control.value);
  return Number.isFinite(amount) && amount > 0 ? null : { positiveAmount: true };
};

@Component({
  imports: [FormsModule, ReactiveFormsModule, InputComponent],
  selector: 'app-goal-modal-form',
  templateUrl: './goal-modal-form.html',
})
export class GoalModalForm {
  goalToEdit = input<GoalFormValue | null>(null);
  goalCreated = output<GoalFormValue>();
  goalUpdated = output<GoalFormValue>();
  saved = output<void>();

  readonly goalForm = new FormGroup({
    goalName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
    goalAmount: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, positiveAmountValidator],
    }),
    savedAmount: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, positiveAmountValidator],
    }),
    date: new FormControl('', {
      nonNullable: true,
    }),
  });

  constructor() {
    effect(() => {
      const goal = this.goalToEdit();

      if (!goal) {
        this.resetForm();
        return;
      }

      this.goalForm.patchValue({
        goalName: goal.name,
        goalAmount: String(goal.targetAmount),
        savedAmount: String(goal.currentAmount),
        date: String(goal.targetDate),
      });
    });
  }

  hasError(control: AbstractControl): boolean {
    return control.invalid && control.touched;
  }

  onGoalSubmit(): void {
    if (this.goalForm.invalid) {
      this.goalForm.markAllAsTouched();
      return;
    }

    const values = this.goalForm.getRawValue();
    const goal: GoalFormValue = {
      id: this.goalToEdit()?.id || crypto.randomUUID(),
      name: values.goalName.trim(),
      targetDate: values.date,
      currentAmount: Number(values.savedAmount),
      targetAmount: Number(values.goalAmount),
    };

    if (this.goalToEdit()) {
      this.goalUpdated.emit(goal);
    } else {
      this.goalCreated.emit(goal);
    }

    this.resetForm();
    this.saved.emit();
  }

  private resetForm(): void {
    this.goalForm.reset({
      goalName: '',
      goalAmount: '',
      savedAmount: '',
      date: '',
    });
  }

  getErrorMessage(control: AbstractControl): string | null {
    if (!this.hasError(control)) {
      return null;
    }

    if (control.hasError('required')) {
      return 'Campo obrigatório.';
    }
    if (control.hasError('minlength')) {
      return 'Informe pelo menos 2 caracteres.';
    }
    if (control.hasError('positiveAmount')) {
      return 'Informe um valor maior que zero.';
    }

    return 'Valor inválido.';
  }
}
