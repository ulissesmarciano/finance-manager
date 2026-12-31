import { Component, input, output, signal } from '@angular/core';
import { Metric } from './metric/metric';
import { DateRangePicker } from '../date-range-picker/date-range-picker';
import { Button } from '../button/button';
import { CustomIcon, type IconName, type IconVariant } from '../custom-icon/custom-icon';
import { BarChart } from './bar-chart/bar-chart';
import { ChartConfiguration, ChartData } from 'chart.js';
import { DoughnutChart } from './doughnut-chart/doughnut-chart';
import { MatIcon } from '@angular/material/icon';
import { ChipComponent } from './chip-component/chip-component';
import {
  getValueRangePercentage,
  ProgressBarComponent,
  type ValueRange,
  type ValueRangeDisplay,
} from './progress-bar-component/progress-bar-component';

type CardType = 'summary' | 'period' | 'metrics' | 'budget' | 'chart' | 'donut-chart';
type Period = 'this-month' | '7-days' | '30-days' | 'this-year';
type BarType = 'single-bar' | 'versus-bar';
type MetricChipType = 'metricChipComponent' | 'infoChipComponent' | 'percentageChipComponent';

interface DonutChartItem {
  name: string;
  value: string;
}

interface SummaryMetric {
  label: string;
  value: string;
}

@Component({
  imports: [
    Metric,
    DateRangePicker,
    Button,
    CustomIcon,
    BarChart,
    DoughnutChart,
    ChipComponent,
    MatIcon,
    ProgressBarComponent,
  ],
  selector: 'app-card-component',
  templateUrl: './card-component.html',
})
export class CardComponent {
  type = input<CardType>('metrics');
  topIcon = input<IconName | null>(null);
  topIconVariant = input<IconVariant>('primary');
  barType = input<BarType | null>(null);
  leftIcon = input<IconName | null>(null);
  metricChipType = input<MetricChipType>('metricChipComponent');
  metricChipIcon = input<'north_east' | 'south_east' | null>(null);
  versusPercentage = input<number>(0);
  metricChipValue = input<string>('');
  metricTitle = input<string>('');
  summaryValue = input<string>('');
  summaryMetrics = input<SummaryMetric[]>([]);
  metricLabel = input<string>('');
  title = input<string>('');
  value = input<string>('');
  foot = input<string>('');
  chartTitle = input<string>('');
  chartSubtitle = input<string>('');
  chartData = input<ChartData<'bar'>>({ labels: [], datasets: [] });
  chartOptions = input<ChartConfiguration<'bar'>['options']>({});
  donutChartData = input<ChartData<'doughnut'>>({ labels: [], datasets: [] });
  donutChartOptions = input<ChartConfiguration<'doughnut'>['options']>({});
  donutChartItems = input<DonutChartItem[]>([]);
  budgetChipName = input<string>('');
  valueRange = input<ValueRange | null>(null);
  valueRangeDisplay = input<ValueRangeDisplay>('amounts');
  chipPercentage = input<number | null>(null);
  donutChartType = input<'default' | 'custom'>('default');
  progressBarPercentage = input<number>(0);
  singleBarType = input<'growing' | 'descending'>('growing');
  optionsIcon = input<boolean | null>(null);
  editRequested = output<void>();
  deleteRequested = output<void>();

  selectedPeriod = signal<Period>('this-month');
  optionsMenuOpen = signal(false);

  selectPeriod(period: Period) {
    this.selectedPeriod.set(period);
  }

  toggleOptionsMenu() {
    this.optionsMenuOpen.update((isOpen) => !isOpen);
  }

  requestEdit() {
    this.optionsMenuOpen.set(false);
    this.editRequested.emit();
  }

  requestDelete() {
    this.optionsMenuOpen.set(false);
    this.deleteRequested.emit();
  }

  budgetPercentage(): number | null {
    const range = this.valueRange();

    return range === null ? this.chipPercentage() : getValueRangePercentage(range);
  }

  budgetChipIndicator(): number | null {
    const range = this.valueRange();

    if (range !== null) {
      return range.total <= 0 ? 0 : Math.round((range.current / range.total) * 100);
    }

    const percentage = this.budgetPercentage();

    return percentage === null ? null : Math.round(percentage);
  }

  getDonutColor(index: number): string | undefined {
    const colors = this.donutChartData().datasets[0]?.backgroundColor;

    if (Array.isArray(colors)) {
      const color = colors[index];
      return typeof color === 'string' ? color : undefined;
    }

    return typeof colors === 'string' ? colors : undefined;
  }
}
