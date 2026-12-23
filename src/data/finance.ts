export type TxType = 'income' | 'expense';
export type TxNature = 'fixed' | 'volatile';
export type TxStatus = 'paid' | 'pending';
export type PaymentMethod = 'Pix' | 'Cartão de Crédito' | 'Poupança';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  type: TxType;
  nature: TxNature;
  status: TxStatus;
  method: PaymentMethod;
  amount: number;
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

export const transactions: Transaction[] = [
  {
    id: 't1',
    date: '2026-08-24',
    description: 'Salário mensal',
    category: 'Salário',
    type: 'income',
    nature: 'fixed',
    status: 'paid',
    method: 'Poupança',
    amount: 8600,
  },
  {
    id: 't2',
    date: '2026-08-23',
    description: 'Aluguel do apartamento',
    category: 'Moradia',
    type: 'expense',
    nature: 'fixed',
    status: 'paid',
    method: 'Pix',
    amount: 2150,
  },
  {
    id: 't3',
    date: '2026-08-22',
    description: 'Supermercado',
    category: 'Alimentação',
    type: 'expense',
    nature: 'volatile',
    status: 'paid',
    method: 'Cartão de Crédito',
    amount: 312.4,
  },
  {
    id: 't4',
    date: '2026-08-21',
    description: 'Freelance de design',
    category: 'Freelance',
    type: 'income',
    nature: 'volatile',
    status: 'pending',
    method: 'Pix',
    amount: 1450,
  },
  {
    id: 't5',
    date: '2026-08-20',
    description: 'Passe de metrô',
    category: 'Transporte',
    type: 'expense',
    nature: 'fixed',
    status: 'paid',
    method: 'Cartão de Crédito',
    amount: 96,
  },
  {
    id: 't6',
    date: '2026-08-19',
    description: 'Cinema e jantar',
    category: 'Lazer',
    type: 'expense',
    nature: 'volatile',
    status: 'paid',
    method: 'Cartão de Crédito',
    amount: 128.9,
  },
  {
    id: 't7',
    date: '2026-08-18',
    description: 'Plano de saúde',
    category: 'Moradia',
    type: 'expense',
    nature: 'fixed',
    status: 'pending',
    method: 'Poupança',
    amount: 410,
  },
  {
    id: 't8',
    date: '2026-08-16',
    description: 'Combustível',
    category: 'Transporte',
    type: 'expense',
    nature: 'volatile',
    status: 'paid',
    method: 'Pix',
    amount: 87.3,
  },
  {
    id: 't9',
    date: '2026-08-14',
    description: 'Dividendos',
    category: 'Investimentos',
    type: 'income',
    nature: 'volatile',
    status: 'paid',
    method: 'Poupança',
    amount: 620,
  },
  {
    id: 't10',
    date: '2026-08-12',
    description: 'Pacote de streaming',
    category: 'Lazer',
    type: 'expense',
    nature: 'fixed',
    status: 'paid',
    method: 'Cartão de Crédito',
    amount: 44.9,
  },
  {
    id: 't11',
    date: '2026-08-10',
    description: 'Restaurante com a equipe',
    category: 'Alimentação',
    type: 'expense',
    nature: 'volatile',
    status: 'pending',
    method: 'Cartão de Crédito',
    amount: 176.2,
  },
  {
    id: 't12',
    date: '2026-08-08',
    description: 'Internet e contas',
    category: 'Moradia',
    type: 'expense',
    nature: 'fixed',
    status: 'paid',
    method: 'Pix',
    amount: 238,
  },
];

export const monthlyFlow = [
  { month: 'Mar', income: 9200, expenses: 6100 },
  { month: 'Abr', income: 8800, expenses: 6540 },
  { month: 'Mai', income: 9700, expenses: 5980 },
  { month: 'Jun', income: 10250, expenses: 7120 },
  { month: 'Jul', income: 9900, expenses: 6480 },
  { month: 'Ago', income: 10670, expenses: 6870 },
];

export const categoryBreakdown = [
  { name: 'Moradia', value: 2798, color: 'var(--color-chart-1)' },
  { name: 'Alimentação', value: 1488, color: 'var(--color-chart-2)' },
  { name: 'Transporte', value: 983, color: 'var(--color-chart-3)' },
  { name: 'Lazer', value: 673, color: 'var(--color-chart-4)' },
];

export const creditCards = [
  {
    id: 'c1',
    label: 'FinFlow Platinum',
    brand: 'Visa',
    last4: '4821',
    balance: 1840.5,
    limit: 6000,
    due: '12 set',
    gradient: 'from-primary to-[oklch(0.52_0.16_262)]',
  },
  {
    id: 'c2',
    label: 'Recompensas Diárias',
    brand: 'Mastercard',
    last4: '9930',
    balance: 620.15,
    limit: 2500,
    due: '04 set',
    gradient: 'from-[oklch(0.28_0.05_265)] to-[oklch(0.42_0.07_250)]',
  },
  {
    id: 'c3',
    label: 'Viagem Amber',
    brand: 'Amex',
    last4: '1207',
    balance: 2310,
    limit: 3000,
    due: '30 ago',
    gradient: 'from-accent to-[oklch(0.66_0.16_45)]',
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

export const budgets = [
  { category: 'Moradia', spent: 2798, limit: 3000 },
  { category: 'Alimentação', spent: 1488, limit: 1600 },
  { category: 'Transporte', spent: 983, limit: 1500 },
  { category: 'Lazer', spent: 673, limit: 700 },
  { category: 'Saúde', spent: 240, limit: 900 },
  { category: 'Compras', spent: 512, limit: 800 },
];

export const goals = [
  { name: 'Reserva de Emergência', saved: 21500, target: 30000, due: 'Dez 2026' },
  { name: 'Viagem ao Japão', saved: 4320, target: 9000, due: 'Mar 2027' },
  { name: 'Carro Novo', saved: 11200, target: 28000, due: 'Ago 2027' },
];
