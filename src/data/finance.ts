export type TransactionType = 'income' | 'expense';
export type TransactionNature = 'fixed' | 'volatile';
export type TransactionStatus = 'paid' | 'pending';
export type PaymentMethod = 'pix' | 'credit_card' | 'debit_card' | 'cash' | 'savings';

export const categories = {
  salary: { name: 'Salário', icon: 'account_balance_wallet' },
  housing: { name: 'Moradia', icon: 'home' },
  food: { name: 'Alimentação', icon: 'restaurant' },
  freelance: { name: 'Freelance', icon: 'account_balance_wallet' },
  transport: { name: 'Transporte', icon: 'directions_bus' },
  leisure: { name: 'Lazer', icon: 'movie' },
  investments: { name: 'Investimentos', icon: 'show_chart' },
} as const;

export type CategoryId = keyof typeof categories;

export const isCategoryId = (value: string): value is CategoryId =>
  Object.prototype.hasOwnProperty.call(categories, value);

export interface Transaction {
  id: string;
  date: string;
  description: string;
  categoryId: CategoryId;
  type: TransactionType;
  nature: TransactionNature;
  status: TransactionStatus;
  method: PaymentMethod;
  amount: number;
}

export interface MonthlyFlow {
  period: string;
  month: string;
  income: number;
  expenses: number;
}

export const currency = (value: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 2,
  }).format(value);

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).format(
    new Date(`${iso}T12:00:00`),
  );

export const getTransactionNatureLabel = (nature: string): string =>
  ({ fixed: 'Fixa', volatile: 'Variável' })[nature] ?? nature;

export const getTransactionStatusLabel = (status: string): string =>
  ({ paid: 'Pago', pending: 'Pendente' })[status] ?? status;

export const transactions: Transaction[] = [
  {
    id: 't1',
    date: '2026-08-24',
    description: 'Salário mensal',
    categoryId: 'salary',
    type: 'income',
    nature: 'fixed',
    status: 'paid',
    method: 'savings',
    amount: 8600,
  },
  {
    id: 't2',
    date: '2026-08-23',
    description: 'Aluguel do apartamento',
    categoryId: 'housing',
    type: 'expense',
    nature: 'fixed',
    status: 'paid',
    method: 'pix',
    amount: 2150,
  },
  {
    id: 't3',
    date: '2026-08-22',
    description: 'Supermercado',
    categoryId: 'food',
    type: 'expense',
    nature: 'volatile',
    status: 'paid',
    method: 'credit_card',
    amount: 312.4,
  },
  {
    id: 't4',
    date: '2026-08-21',
    description: 'Freelance de design',
    categoryId: 'freelance',
    type: 'income',
    nature: 'volatile',
    status: 'pending',
    method: 'pix',
    amount: 1450,
  },
  {
    id: 't5',
    date: '2026-08-20',
    description: 'Passe de metrô',
    categoryId: 'transport',
    type: 'expense',
    nature: 'fixed',
    status: 'paid',
    method: 'credit_card',
    amount: 96,
  },
  {
    id: 't6',
    date: '2026-08-19',
    description: 'Cinema e jantar',
    categoryId: 'leisure',
    type: 'expense',
    nature: 'volatile',
    status: 'paid',
    method: 'credit_card',
    amount: 128.9,
  },
  {
    id: 't7',
    date: '2026-08-18',
    description: 'Plano de saúde',
    categoryId: 'housing',
    type: 'expense',
    nature: 'fixed',
    status: 'pending',
    method: 'savings',
    amount: 410,
  },
  {
    id: 't8',
    date: '2026-08-16',
    description: 'Combustível',
    categoryId: 'transport',
    type: 'expense',
    nature: 'volatile',
    status: 'paid',
    method: 'pix',
    amount: 87.3,
  },
  {
    id: 't9',
    date: '2026-08-14',
    description: 'Dividendos',
    categoryId: 'investments',
    type: 'income',
    nature: 'volatile',
    status: 'paid',
    method: 'savings',
    amount: 620,
  },
  {
    id: 't10',
    date: '2026-08-12',
    description: 'Pacote de streaming',
    categoryId: 'leisure',
    type: 'expense',
    nature: 'fixed',
    status: 'paid',
    method: 'credit_card',
    amount: 44.9,
  },
  {
    id: 't11',
    date: '2026-08-10',
    description: 'Restaurante com a equipe',
    categoryId: 'food',
    type: 'expense',
    nature: 'volatile',
    status: 'pending',
    method: 'credit_card',
    amount: 176.2,
  },
  {
    id: 't12',
    date: '2026-08-08',
    description: 'Internet e contas',
    categoryId: 'housing',
    type: 'expense',
    nature: 'fixed',
    status: 'paid',
    method: 'pix',
    amount: 238,
  },
];

export const monthlyFlow: MonthlyFlow[] = [
  { period: '2026-03', month: 'Mar', income: 9200, expenses: 6100 },
  { period: '2026-04', month: 'Abr', income: 8800, expenses: 6540 },
  { period: '2026-05', month: 'Mai', income: 9700, expenses: 5980 },
  { period: '2026-06', month: 'Jun', income: 10250, expenses: 7120 },
  { period: '2026-07', month: 'Jul', income: 9900, expenses: 6480 },
  { period: '2026-08', month: 'Ago', income: 10670, expenses: 6870 },
];

export const categoryBreakdown = [
  { name: 'Moradia', value: 2798, color: 'var(--color-chart-1)' },
  { name: 'Alimentação', value: 1488, color: 'var(--color-chart-2)' },
  { name: 'Transporte', value: 983, color: 'var(--color-chart-3)' },
  { name: 'Lazer', value: 673, color: 'var(--color-chart-4)' },
];

export interface CreditCard {
  id: string;
  issuerCode: string;
  label: string;
  brand: string;
  last4: string;
  balance: number;
  limit: number;
  due: string;
}

export const creditCards: CreditCard[] = [
  {
    id: 'c1',
    issuerCode: 'bradesco',
    label: 'Bradesco',
    brand: 'Visa',
    last4: '4821',
    balance: 1840.5,
    limit: 6000,
    due: '12 set',
  },
  {
    id: 'c2',
    issuerCode: 'picpay',
    label: 'PicPay',
    brand: 'Mastercard',
    last4: '9930',
    balance: 820.15,
    limit: 2500,
    due: '04 set',
  },
  {
    id: 'c3',
    issuerCode: 'inter',
    label: 'Inter',
    brand: 'Amex',
    last4: '1207',
    balance: 2310,
    limit: 3000,
    due: '30 ago',
  },
  {
    id: 'c4',
    issuerCode: 'itau',
    label: 'Itaú',
    brand: 'Elo',
    last4: '1207',
    balance: 2810,
    limit: 3000,
    due: '30 ago',
  },
  {
    id: 'c5',
    issuerCode: 'banco-do-brasil',
    label: 'Banco do Brasil',
    brand: 'Visa',
    last4: '1207',
    balance: 3000,
    limit: 3000,
    due: '30 ago',
  },
];

export const accounts = [
  {
    id: 'a1',
    name: 'Conta Corrente Principal',
    bank: 'Nova Bank',
    balance: 12480.32,
    kind: 'Corrente',
  },
  { id: 'a2', name: 'Reserva de Emergência', bank: 'Nova Bank', balance: 21500, kind: 'Poupança' },
  {
    id: 'a3',
    name: 'Caixinha de Viagem',
    bank: 'Sky Credit Union',
    balance: 4320.75,
    kind: 'Poupança',
  },
  {
    id: 'a4',
    name: 'Caixa de Investimentos',
    bank: 'Meridian',
    balance: 8790.4,
    kind: 'Corretora',
  },
];

export const accountPerformance = {
  comparisonMonth: 'Jul',
  monthlyGrowthPercent: 6.4,
} as const;

export interface BudgetCategory {
  category: string;
  spent: number;
  limit: number;
}

export const budgets = [
  { category: 'Moradia', spent: 2798, limit: 3000 },
  { category: 'Alimentação', spent: 1488, limit: 1600 },
  { category: 'Transporte', spent: 983, limit: 1500 },
  { category: 'Lazer', spent: 673, limit: 700 },
  { category: 'Saúde', spent: 240, limit: 900 },
  { category: 'Compras', spent: 512, limit: 800 },
];

export const goals = [
  { id: 'g1', name: 'Reserva de Emergência', saved: 21500, target: 30000, due: 'Dez 2026' },
  { id: 'g2', name: 'Viagem ao Japão', saved: 4320, target: 9000, due: 'Mar 2027' },
  { id: 'g3', name: 'Carro Novo', saved: 11200, target: 28000, due: 'Ago 2027' },
];

export const getAccountBalanceSummary = () => {
  const invested = accounts
    .filter((account) => account.kind === 'Corretora')
    .reduce((total, account) => total + account.balance, 0);
  const total = accounts.reduce((sum, account) => sum + account.balance, 0);

  return {
    total,
    invested,
    available: total - invested,
  };
};

export const getLatestMonthlySummary = () => {
  const current = monthlyFlow[monthlyFlow.length - 1];
  const previous = monthlyFlow[monthlyFlow.length - 2];

  if (!current || !previous) {
    throw new Error('É necessário ter pelo menos dois meses no fluxo financeiro.');
  }

  const percentageChange = (value: number, previousValue: number): number | null =>
    previousValue === 0 ? null : ((value - previousValue) / previousValue) * 100;
  const savingsRate = (flow: MonthlyFlow): number | null =>
    flow.income === 0 ? null : ((flow.income - flow.expenses) / flow.income) * 100;

  const currentSavingsRate = savingsRate(current);
  const previousSavingsRate = savingsRate(previous);

  return {
    current,
    previous,
    savings: current.income - current.expenses,
    savingsRate: currentSavingsRate,
    incomeChangePercent: percentageChange(current.income, previous.income),
    expensesChangePercent: percentageChange(current.expenses, previous.expenses),
    savingsRateChangePoints:
      currentSavingsRate === null || previousSavingsRate === null
        ? null
        : currentSavingsRate - previousSavingsRate,
  };
};

export const getExpenseNatureBreakdown = (period: string) => {
  const expenses = transactions.filter(
    (transaction) => transaction.type === 'expense' && transaction.date.startsWith(period),
  );
  const fixed = expenses
    .filter((transaction) => transaction.nature === 'fixed')
    .reduce((total, transaction) => total + Math.abs(transaction.amount), 0);
  const variable = expenses
    .filter((transaction) => transaction.nature === 'volatile')
    .reduce((total, transaction) => total + Math.abs(transaction.amount), 0);
  const total = fixed + variable;
  const fixedPercent = total === 0 ? 0 : Math.round((fixed / total) * 100);

  return {
    fixedPercent,
    variablePercent: total === 0 ? 0 : 100 - fixedPercent,
  };
};
