import type { PaymentMethod } from '../../../data/finance';

export const PAYMENT_METHOD_LABELS: Readonly<Record<PaymentMethod, string>> = {
  pix: 'Pix',
  credit_card: 'Cartão de Crédito',
  debit_card: 'Cartão de Débito',
  cash: 'Dinheiro',
  savings: 'Poupança',
};

export const PAYMENT_METHOD_OPTIONS: { value: PaymentMethod; label: string }[] = [
  { value: 'pix', label: PAYMENT_METHOD_LABELS.pix },
  { value: 'credit_card', label: PAYMENT_METHOD_LABELS.credit_card },
  { value: 'debit_card', label: PAYMENT_METHOD_LABELS.debit_card },
  { value: 'cash', label: PAYMENT_METHOD_LABELS.cash },
  { value: 'savings', label: PAYMENT_METHOD_LABELS.savings },
];

const isPaymentMethod = (value: string): value is PaymentMethod =>
  Object.prototype.hasOwnProperty.call(PAYMENT_METHOD_LABELS, value);

export function getPaymentMethodLabel(paymentMethod: string): string {
  return isPaymentMethod(paymentMethod) ? PAYMENT_METHOD_LABELS[paymentMethod] : paymentMethod;
}
