import { Component } from '@angular/core';
import { InputComponent } from '../../../components/shared/input-component/input-component';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';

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

  hasError(control: AbstractControl): boolean {
    return control.invalid && control.touched;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
    }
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
