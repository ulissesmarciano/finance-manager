import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect } from 'vitest';
import { Dashboard } from './dashboard';
import { provideRouter } from '@angular/router';
import { provideNativeDateAdapter } from '@angular/material/core';

registerLocaleData(localePt, 'pt-BR');

describe('Dashboard', () => {
  let component: Dashboard;
  let fixture: ComponentFixture<Dashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [provideRouter([]), provideNativeDateAdapter()],
    }).compileComponents();

    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open and close the modal', () => {
    expect(component.isModalOpen).toBe(false);

    component.openModal();
    expect(component.isModalOpen).toBe(true);

    component.closeModal();
    expect(component.isModalOpen).toBe(false);
  });

  it('should format monthly chart axis values in thousands', () => {
    const callback = component.monthlyChartOptions?.scales?.['y']?.ticks?.callback;

    expect(callback).toBeDefined();
    expect(Reflect.apply(callback!, undefined, [3000, 0, []])).toBe('3k');
  });

  it('should format monthly dashboard summaries from mock data', () => {
    expect(component.incomeFoot).toContain('a mais que Jul');
    expect(component.expensesFoot).toContain('a mais que Jul');
    expect(component.savingsFoot).toContain('3.800,00');
    expect(component.savingsRateValue).toBe('35,6%');
    expect(component.savingsRateChangeValue).toBe('1,1 pts');
    expect(component.categoryChartSubtitle).toBe('Agosto de 2026');
  });

  it('should handle positive, negative, and unavailable trend values', () => {
    expect(component.formatTrendValue(-7.8)).toBe('7,8%');
    expect(component.formatTrendValue(null)).toBe('—');
    expect(component.formatPointChange(-2.1)).toBe('2,1 pts');
    expect(component.formatPointChange(null)).toBe('— pts');
    expect(component.formatSavingsRate(35.6)).toBe('35,6%');
    expect(component.formatSavingsRate(null)).toBe('—');

    expect(component.getTrendIcon(0)).toBe('north_east');
    expect(component.getTrendIcon(-1)).toBe('south_east');
    expect(component.getTrendIcon(null)).toBeNull();

    expect(component.formatDifference(-1234.5, 'Jul')).toContain('a menos que Jul');
    expect(component.formatDifference(1234.5, 'Jul')).toContain('a mais que Jul');
  });
});
