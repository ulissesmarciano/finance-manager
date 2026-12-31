import { Component, effect, inject, input, output } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatInputModule } from '@angular/material/input';
import { Button } from '../../../components/shared/button/button';
import {
  InputComponent,
  SelectOption,
} from '../../../components/shared/input-component/input-component';
import {
  categories,
  isCategoryId,
  type PaymentMethod,
  type Transaction,
  type TransactionNature,
  type TransactionType,
} from '../../../../data/finance';
import { PAYMENT_METHOD_OPTIONS } from '../payment-methods';

const positiveAmountValidator: ValidatorFn = (control) => {
  if (control.value === '') {
    return null;
  }

  const amount = Number(control.value);
  return Number.isFinite(amount) && amount > 0 ? null : { positiveAmount: true };
};

@Component({
  imports: [Button, MatInputModule, ReactiveFormsModule, InputComponent, MatSnackBarModule],
  selector: 'app-transaction-modal-form',
  templateUrl: './transaction-modal-form.html',
})
export class TransactionModalForm {
  transactionToEdit = input<Transaction | null>(null);
  transactionCreated = output<Transaction>();
  transactionUpdated = output<Transaction>();
  saved = output<void>();

  readonly typeOptions: { value: TransactionType; label: string }[] = [
    { value: 'income', label: 'Receita' },
    { value: 'expense', label: 'Despesa' },
  ];

  readonly categoryOptions: SelectOption[] = [
    { value: 'salary', label: categories.salary.name },
    { value: 'housing', label: categories.housing.name },
    { value: 'food', label: categories.food.name },
    { value: 'freelance', label: categories.freelance.name },
    { value: 'transport', label: categories.transport.name },
    { value: 'leisure', label: categories.leisure.name },
    { value: 'investments', label: categories.investments.name },
  ];

  readonly paymentOptions = PAYMENT_METHOD_OPTIONS;

  readonly form = new FormGroup({
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
    amount: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, positiveAmountValidator],
    }),
    date: new FormControl(this.today(), {
      nonNullable: true,
      validators: [Validators.required],
    }),
    category: new FormControl('housing', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    method: new FormControl<PaymentMethod>(PAYMENT_METHOD_OPTIONS[0].value, {
      nonNullable: true,
      validators: [Validators.required],
    }),
    type: new FormControl<TransactionType>('expense', { nonNullable: true }),
    nature: new FormControl<TransactionNature>('fixed', { nonNullable: true }),
  });

  private readonly snackBar = inject(MatSnackBar);

  constructor() {
    effect(() => {
      const transaction = this.transactionToEdit();

      if (!transaction) {
        this.resetForm();
        return;
      }

      this.form.patchValue({
        description: transaction.description,
        amount: String(Math.abs(transaction.amount)),
        date: transaction.date,
        category: transaction.categoryId,
        method: transaction.method,
        type: transaction.type,
        nature: transaction.nature,
      });
    });
  }

  selectType(value: TransactionType): void {
    this.form.controls.type.setValue(value);
  }

  selectNature(value: TransactionNature): void {
    this.form.controls.nature.setValue(value);
  }

  hasError(control: AbstractControl): boolean {
    return control.invalid && control.touched;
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

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.snackBar.open('Preencha os campos obrigatórios.', 'Fechar', {
        duration: 3000,
        horizontalPosition: 'end',
        verticalPosition: 'top',
        panelClass: ['error-snackbar'],
      });
      return;
    }

    const values = this.form.getRawValue();
    if (!isCategoryId(values.category)) {
      this.form.controls.category.setErrors({ unknownOption: true });
      this.form.controls.category.markAsTouched();
      return;
    }

    const amount = Number(values.amount);
    const existing = this.transactionToEdit();
    const transaction: Transaction = existing
      ? {
          ...existing,
          description: values.description.trim(),
          categoryId: values.category,
          type: values.type,
          nature: values.nature,
          method: values.method,
          date: values.date,
          amount,
        }
      : {
          id: `tx-${Date.now()}-${crypto.randomUUID()}`,
          description: values.description.trim(),
          categoryId: values.category,
          type: values.type,
          nature: values.nature,
          method: values.method,
          status: 'pending',
          date: values.date,
          amount,
        };

    if (existing) {
      this.transactionUpdated.emit(transaction);
    } else {
      this.transactionCreated.emit(transaction);
    }

    this.snackBar.open(
      existing ? 'Transação atualizada com sucesso.' : 'Transação salva com sucesso.',
      '×',
      {
        duration: 3000,
        horizontalPosition: 'end',
        verticalPosition: 'top',
        panelClass: ['success-snackbar'],
      },
    );
    this.resetForm();
    this.saved.emit();
  }

  private resetForm(): void {
    this.form.reset({
      description: '',
      amount: '',
      date: this.today(),
      category: 'housing',
      method: PAYMENT_METHOD_OPTIONS[0].value,
      type: 'expense',
      nature: 'fixed',
    });
  }

  private today(): string {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 10);
  }
}
