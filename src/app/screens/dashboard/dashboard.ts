import { Component } from '@angular/core';
import { ChartConfiguration, ChartData } from 'chart.js';
import { CardComponent } from '../../components/shared/card-component/card-component';
import { RecentTransactions } from './recent-transactions/recent-transactions';
import {
  accountPerformance,
  categoryBreakdown,
  currency,
  getAccountBalanceSummary,
  getExpenseNatureBreakdown,
  getLatestMonthlySummary,
  monthlyFlow,
} from '../../../data/finance';

const formatNumber = (value: number): string =>
  new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 }).format(value);

@Component({
  imports: [CardComponent, RecentTransactions],
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  isModalOpen = false;

  readonly monthlySummary = getLatestMonthlySummary();
  readonly accountSummary = getAccountBalanceSummary();
  readonly expenseNatureBreakdown = getExpenseNatureBreakdown(this.monthlySummary.current.period);
  readonly accountSummaryMetrics = [
    { label: 'Saldo investido', value: currency(this.accountSummary.invested) },
    { label: 'Saldo disponível', value: currency(this.accountSummary.available) },
    {
      label: `Crescimento vs ${accountPerformance.comparisonMonth}`,
      value: `+${formatNumber(accountPerformance.monthlyGrowthPercent)}%`,
    },
  ];
  readonly incomeChangeValue = this.formatTrendValue(this.monthlySummary.incomeChangePercent);
  readonly expensesChangeValue = this.formatTrendValue(this.monthlySummary.expensesChangePercent);
  readonly savingsRateChangeValue = this.formatPointChange(
    this.monthlySummary.savingsRateChangePoints,
  );
  readonly incomeFoot = this.formatDifference(
    this.monthlySummary.current.income - this.monthlySummary.previous.income,
    this.monthlySummary.previous.month,
  );
  readonly expensesFoot = this.formatDifference(
    this.monthlySummary.current.expenses - this.monthlySummary.previous.expenses,
    this.monthlySummary.previous.month,
  );
  readonly savingsFoot = `${currency(this.monthlySummary.savings)} economizados em ${this.monthlySummary.current.month}`;
  readonly savingsRateValue = this.formatSavingsRate(this.monthlySummary.savingsRate);
  readonly categoryChartSubtitle = new Intl.DateTimeFormat('pt-BR', {
    month: 'long',
    year: 'numeric',
  })
    .format(new Date(`${this.monthlySummary.current.period}-01T12:00:00`))
    .replace(/^./, (letter) => letter.toLocaleUpperCase('pt-BR'));
  readonly monthlyChartData: ChartData<'bar'> = {
    labels: monthlyFlow.map((flow) => flow.month),
    datasets: [
      {
        label: 'Receitas',
        data: monthlyFlow.map((flow) => flow.income),
        backgroundColor: '#03A9F4',
      },
      {
        label: 'Despesas',
        data: monthlyFlow.map((flow) => flow.expenses),
        backgroundColor: '#F59E0B',
      },
    ],
  };
  readonly categoryChartData: ChartData<'doughnut'> = {
    labels: categoryBreakdown.map((category) => category.name),
    datasets: [
      {
        data: categoryBreakdown.map((category) => category.value),
        backgroundColor: ['#03A9F4', '#F59E0B', '#24B47E', '#9B5DE5'],
        borderColor: '#FFFFFF',
        borderWidth: 1,
        spacing: 4,
      },
    ],
  };
  readonly categoryChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: { display: false },
    },
  };
  readonly monthlyChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: { color: '#526987' },
      },
      y: {
        beginAtZero: true,
        max: 12000,
        ticks: {
          stepSize: 3000,
          color: '#526987',
          callback: (value) => `${Number(value) / 1000}k`,
        },
        grid: {
          color: '#e5edf6',
        },
        border: { display: false },
      },
    },
    datasets: {
      bar: {
        categoryPercentage: 0.68,
        barPercentage: 0.85,
        borderRadius: 6,
        borderSkipped: false,
      },
    },
  };

  openModal(): void {
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  formatCurrency(value: number): string {
    return currency(value);
  }

  getTrendIcon(value: number | null): 'north_east' | 'south_east' | null {
    return value === null ? null : value >= 0 ? 'north_east' : 'south_east';
  }

  formatTrendValue(value: number | null): string {
    return value === null ? '—' : `${formatNumber(Math.abs(value))}%`;
  }

  formatPointChange(value: number | null): string {
    return value === null ? '— pts' : `${formatNumber(Math.abs(value))} pts`;
  }

  formatSavingsRate(value: number | null): string {
    return value === null ? '—' : `${formatNumber(value)}%`;
  }

  formatDifference(difference: number, month: string): string {
    return `${currency(Math.abs(difference))} ${difference >= 0 ? 'a mais' : 'a menos'} que ${month}`;
  }
}
