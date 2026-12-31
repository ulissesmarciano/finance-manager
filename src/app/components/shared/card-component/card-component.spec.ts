import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, beforeEach, it, expect, vi } from 'vitest';
import { CardComponent } from './card-component';

describe('CardComponent', () => {
  let component: CardComponent;
  let fixture: ComponentFixture<CardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render summary values supplied by its caller', () => {
    fixture.componentRef.setInput('type', 'summary');
    fixture.componentRef.setInput('summaryValue', 'R$ 1.234,56');
    fixture.componentRef.setInput('summaryMetrics', [
      { label: 'Saldo investido', value: 'R$ 500,00' },
      { label: 'Saldo disponível', value: 'R$ 734,56' },
    ]);
    fixture.detectChanges();

    const textContent = fixture.nativeElement.textContent as string;

    expect(textContent).toContain('R$ 1.234,56');
    expect(textContent).toContain('Saldo investido');
    expect(textContent).toContain('R$ 500,00');
    expect(textContent).toContain('Saldo disponível');
    expect(textContent).toContain('R$ 734,56');
  });

  it('should open the budget options menu and emit the selected action', () => {
    fixture.componentRef.setInput('type', 'budget');
    fixture.componentRef.setInput('optionsIcon', 'more_vert');
    const editSpy = vi.fn();
    const deleteSpy = vi.fn();
    component.editRequested.subscribe(editSpy);
    component.deleteRequested.subscribe(deleteSpy);
    fixture.detectChanges();

    const optionsButton = fixture.nativeElement.querySelector(
      'app-button button',
    ) as HTMLButtonElement;
    optionsButton.click();
    fixture.detectChanges();

    const menu = fixture.nativeElement.querySelector('[role="menu"]') as HTMLElement;
    expect(menu.textContent).toContain('Editar');
    expect(menu.textContent).toContain('Excluir');

    const editOption = menu.querySelector('[role="menuitem"]') as HTMLButtonElement;
    editOption.click();
    fixture.detectChanges();

    expect(editSpy).toHaveBeenCalledOnce();
    expect(fixture.nativeElement.querySelector('[role="menu"]')).toBeNull();

    optionsButton.click();
    fixture.detectChanges();

    const deleteOption = fixture.nativeElement.querySelectorAll(
      '[role="menuitem"]',
    )[1] as HTMLButtonElement;
    deleteOption.click();
    fixture.detectChanges();

    expect(deleteSpy).toHaveBeenCalledOnce();
    expect(fixture.nativeElement.querySelector('[role="menu"]')).toBeNull();
  });

  it('should update the selected period', () => {
    component.selectPeriod('7-days');

    expect(component.selectedPeriod()).toBe('7-days');
  });

  it('should render metricTitle in the metric card', () => {
    fixture.componentRef.setInput('metricTitle', 'Emergency fund');
    fixture.detectChanges();

    const title = fixture.nativeElement.querySelector('app-metric p') as HTMLParagraphElement;

    expect(title.textContent).toBe('Emergency fund');
    expect(title.classList.contains('text-foreground')).toBe(true);
  });

  it('should pass the value range to the metric progress bar', () => {
    fixture.componentRef.setInput('barType', 'single-bar');
    fixture.componentRef.setInput('singleBarType', 'descending');
    fixture.componentRef.setInput('valueRange', { current: 3000, total: 5000 });
    fixture.componentRef.setInput('valueRangeDisplay', 'completion');
    fixture.detectChanges();

    const progressBar = fixture.nativeElement.querySelector(
      'app-progress-bar-component span',
    ) as HTMLSpanElement;

    expect(progressBar.style.width).toBe('60%');
    expect(progressBar.classList.contains('bg-primary')).toBe(true);
    expect(fixture.nativeElement.textContent).toContain('60% concluído');
  });

  it('should return the color at the requested donut index', () => {
    fixture.componentRef.setInput('donutChartData', {
      labels: ['Receitas'],
      datasets: [{ data: [100], backgroundColor: ['#00ff00'] }],
    });

    expect(component.getDonutColor(0)).toBe('#00ff00');
  });

  it('should return undefined when the donut index does not exist', () => {
    fixture.componentRef.setInput('donutChartData', {
      labels: [{ name: 'Receitas' }],
      datasets: [{ data: [100], backgroundColor: ['#00ff00'] }],
    });

    expect(component.getDonutColor(1)).toBeUndefined();
  });

  it('should return the shared donut color when backgroundColor is a string', () => {
    fixture.componentRef.setInput('donutChartData', {
      labels: ['Receitas'],
      datasets: [{ data: [100], backgroundColor: '#00ff00' }],
    });

    expect(component.getDonutColor(0)).toBe('#00ff00');
  });

  it('should return undefined when there is no donut background color', () => {
    expect(component.getDonutColor(0)).toBeUndefined();
  });

  it('should show the budget warning only when the percentage is greater than 80', () => {
    fixture.componentRef.setInput('type', 'budget');

    fixture.componentRef.setInput('chipPercentage', 80);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).not.toContain('Você está se aproximando do limite.');

    fixture.componentRef.setInput('chipPercentage', 81);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Você está se aproximando do limite.');

    fixture.componentRef.setInput('chipPercentage', null);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).not.toContain('Você está se aproximando do limite.');
  });

  it('should pass the value range to the single progress bar', () => {
    fixture.componentRef.setInput('type', 'budget');
    fixture.componentRef.setInput('barType', 'single-bar');
    fixture.componentRef.setInput('singleBarType', 'descending');
    fixture.componentRef.setInput('chipPercentage', 75);
    fixture.componentRef.setInput('valueRange', { current: 200, total: 1000 });
    fixture.detectChanges();

    const progressBar = fixture.nativeElement.querySelector(
      'app-progress-bar-component span',
    ) as HTMLSpanElement;

    expect(fixture.nativeElement.textContent).toContain('20% usado');
    expect(fixture.nativeElement.textContent).toContain('800,00');
    expect(fixture.nativeElement.textContent).toContain('restantes');
    expect(progressBar.classList.contains('bg-primary')).toBe(true);
  });

  it('should derive the budget warning from the value range without chipPercentage', () => {
    fixture.componentRef.setInput('type', 'budget');
    fixture.componentRef.setInput('barType', 'single-bar');
    fixture.componentRef.setInput('valueRange', { current: 810, total: 1000 });
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('81% usado');
    expect(fixture.nativeElement.textContent).toContain('Você está se aproximando do limite.');
  });

  it('should show zero percent on the budget chip when the range total is zero', () => {
    fixture.componentRef.setInput('type', 'budget');
    fixture.componentRef.setInput('valueRange', { current: 100, total: 0 });
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('0% usado');
  });

  it('should show the actual over-limit percentage without changing the bar style', () => {
    fixture.componentRef.setInput('type', 'budget');
    fixture.componentRef.setInput('barType', 'single-bar');
    fixture.componentRef.setInput('singleBarType', 'descending');
    fixture.componentRef.setInput('valueRange', { current: 1200, total: 1000 });
    fixture.detectChanges();

    const progressBar = fixture.nativeElement.querySelector(
      'app-progress-bar-component span',
    ) as HTMLSpanElement;

    expect(fixture.nativeElement.textContent).toContain('120% usado');
    expect(progressBar.style.width).toBe('100%');
    expect(progressBar.classList.contains('bg-destructive')).toBe(true);
  });
});
