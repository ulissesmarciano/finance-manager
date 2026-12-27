import { describe, expect, it } from 'vitest';
import {
  getAccountBalanceSummary,
  getExpenseNatureBreakdown,
  getLatestMonthlySummary,
} from './finance';

describe('finance mock aggregations', () => {
  it('sums account balances into total, invested, and available amounts', () => {
    expect(getAccountBalanceSummary()).toEqual({
      total: 47091.47,
      invested: 8790.4,
      available: 38301.07,
    });
  });

  it('derives the latest monthly totals and changes from monthly flow data', () => {
    const summary = getLatestMonthlySummary();

    expect(summary.current.period).toBe('2026-08');
    expect(summary.savings).toBe(3800);
    expect(summary.savingsRate).toBeCloseTo(35.6, 1);
    expect(summary.incomeChangePercent).toBeCloseTo(7.8, 1);
    expect(summary.expensesChangePercent).toBeCloseTo(6, 0);
    expect(summary.savingsRateChangePoints).toBeCloseTo(1.1, 1);
  });

  it('calculates the fixed and variable expense split for a month', () => {
    expect(getExpenseNatureBreakdown('2026-08')).toEqual({
      fixedPercent: 81,
      variablePercent: 19,
    });
  });

  it('returns a zero split when the selected month has no expenses', () => {
    expect(getExpenseNatureBreakdown('2026-01')).toEqual({
      fixedPercent: 0,
      variablePercent: 0,
    });
  });
});
