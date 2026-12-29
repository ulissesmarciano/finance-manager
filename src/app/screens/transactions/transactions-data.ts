import { categories, transactions as centralTransactions } from '../../../data/finance';

export type TransactionType = 'income' | 'expense';
export type TransactionNature = 'Fixa' | 'Variável';
export type TransactionStatus = 'Pago' | 'Pendente';

export interface Transaction {
  id: string;
  icon: string;
  description: string;
  category: string;
  type: TransactionType;
  nature: TransactionNature;
  paymentMethod: string;
  status: TransactionStatus;
  date: string;
  amount: number;
}

const paymentMethodByLabel: Record<string, string> = {
  Pix: 'pix',
  'Cartão de Crédito': 'credit_card',
  'Cartão de Débito': 'debit_card',
  Dinheiro: 'cash',
  Poupança: 'savings',
};

export const TRANSACTIONS: Transaction[] = centralTransactions.map((transaction) => ({
  id: transaction.id,
  icon: categories[transaction.categoryId].icon,
  description: transaction.description,
  category: categories[transaction.categoryId].name,
  type: transaction.type,
  nature: transaction.nature === 'fixed' ? 'Fixa' : 'Variável',
  paymentMethod: paymentMethodByLabel[transaction.method] ?? transaction.method,
  status: transaction.status === 'paid' ? 'Pago' : 'Pendente',
  date: transaction.date,
  amount: Math.abs(transaction.amount),
}));
