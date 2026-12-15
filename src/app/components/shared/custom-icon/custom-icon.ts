import { Component, input } from '@angular/core';
import { NgClass } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

export type IconName =
  'north_east' | 'south_east' | 'compare_arrows' | 'savings' | 'warning' | 'target' | string;
export type IconVariant = 'success' | 'destructive' | 'primary' | 'accent';

const VARIANT_CLASSES: Record<IconVariant, { color: string; background: string }> = {
  success: { color: 'text-success', background: 'bg-success-soft' },
  destructive: { color: 'text-destructive', background: 'bg-destructive-soft' },
  primary: { color: 'text-primary!', background: 'bg-primary-soft' },
  accent: { color: 'text-accent', background: 'bg-accent-soft' },
};

@Component({
  imports: [MatIconModule, NgClass],
  selector: 'app-custom-icon',
  templateUrl: './custom-icon.html',
})
export class CustomIcon {
  name = input<IconName>('north_east');
  variant = input<IconVariant>('primary');
  useVariantClasses = input<boolean>(true);
  showBackground = input<boolean>(true);

  variantClasses(): string {
    return VARIANT_CLASSES[this.variant()].color;
  }

  backgroundClasses(): string {
    return VARIANT_CLASSES[this.variant()].background;
  }

  wrapperClasses(): string[] {
    if (!this.useVariantClasses()) {
      return [];
    }

    return [
      'size-10',
      'rounded-lg',
      this.variantClasses(),
      ...(this.showBackground() ? [this.backgroundClasses()] : []),
    ];
  }
}
