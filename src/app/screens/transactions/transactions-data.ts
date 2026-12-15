import transactionsData from './data/recent-transactions.json';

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

export const TRANSACTIONS = transactionsData as Transaction[];
