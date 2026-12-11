import { Component, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

export type IconName =
  'north_east' | 'south_east' | 'compare_arrows' | 'savings' | 'warning' | 'target' | string;

@Component({
  imports: [MatIconModule],
  selector: 'app-custom-icon',
  templateUrl: './custom-icon.html',
})
export class CustomIcon {
  @Input() name: IconName = 'north_east';
  @Input() useVariantClasses = true;

  variantClasses(): string {
    const variants: Record<IconName, string> = {
      north_east:
        'flex size-10 items-center justify-center rounded-lg bg-success-soft text-success',
      south_east:
        'flex size-10 items-center justify-center rounded-lg bg-destructive-soft text-destructive',
      compare_arrows:
        'flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary',
      savings: 'flex size-10 items-center justify-center rounded-lg bg-accent-soft text-accent',
      warning: 'flex size-10 items-center justify-center rounded-lg bg-accent-soft text-accent',
      target: 'flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary!',
      person: 'flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary!',
      language: 'flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary!',
      notifications:
        'flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary!',
      lock: 'flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary!',
    };

    return variants[this.name];
  }
}
