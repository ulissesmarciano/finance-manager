import { Component, effect, input, output } from '@angular/core';
import { InputComponent } from '../../../components/shared/input-component/input-component';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import type { BudgetCategory } from '../data/targets-quotes-data';

const positiveAmountValidator: ValidatorFn = (control) => {
  if (control.value === '') {
    return null;
  }

  const amount = Number(control.value);
  return Number.isFinite(amount) && amount > 0 ? null : { positiveAmount: true };
};

@Component({
  imports: [InputComponent, ReactiveFormsModule],
  selector: 'app-quote-modal-form',
  templateUrl: './quote-modal-form.html',
})
export class QuoteModalForm {
  budgetToEdit = input<BudgetCategory | null>(null);
  budgetCreated = output<BudgetCategory>();
  budgetUpdated = output<BudgetCategory>();
  saved = output<void>();

  readonly form = new FormGroup({
    category: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
    monthlyLimit: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, positiveAmountValidator],
    }),
  });

  constructor() {
    effect(() => {
      const budget = this.budgetToEdit();

      if (!budget) {
        this.resetForm();
        return;
      }

      this.form.patchValue({
        category: budget.category,
        monthlyLimit: String(budget.limit),
      });
    });
  }

  hasError(control: AbstractControl): boolean {
    return control.invalid && control.touched;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const values = this.form.getRawValue();
    const budget: BudgetCategory = {
      spent: this.budgetToEdit()?.spent ?? 0,
      category: values.category.trim(),
      limit: Number(values.monthlyLimit),
    };

    if (this.budgetToEdit()) {
      this.budgetUpdated.emit(budget);
    } else {
      this.budgetCreated.emit(budget);
    }

    this.resetForm();
    this.saved.emit();
  }

  private resetForm(): void {
    this.form.reset({
      category: '',
      monthlyLimit: '',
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
