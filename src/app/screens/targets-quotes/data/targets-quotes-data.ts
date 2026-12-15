export interface BudgetCategory {
  category: string;
  spent: number;
  limit: number;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetDate: string;
  currentAmount: number;
  targetAmount: number;
}

export interface TargetsQuotesData {
  budgets: BudgetCategory[];
  goals: SavingsGoal[];
}

export const TARGETS_QUOTES_DATA: TargetsQuotesData = {
  budgets: [
    { category: 'Moradia', spent: 6694, limit: 8500 },
    { category: 'Transporte', spent: 1250, limit: 1500 },
    { category: 'Saúde', spent: 900, limit: 1000 },
    { category: 'Compras', spent: 300, limit: 500 },
  ],
  goals: [
    {
      id: 'emergency-reserve',
      name: 'Reserva de emergência',
      targetDate: '2006-12-01',
      currentAmount: 3000,
      targetAmount: 5000,
    },
    {
      id: 'japan-trip',
      name: 'Viagem ao Japão',
      targetDate: '2007-06-01',
      currentAmount: 10000,
      targetAmount: 20000,
    },
    {
      id: 'new-car',
      name: 'Carro novo',
      targetDate: '2008-12-01',
      currentAmount: 90000,
      targetAmount: 100000,
    },
  ],
};
