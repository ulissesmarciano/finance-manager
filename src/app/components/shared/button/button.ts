import { Component, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterLinkActive } from '@angular/router';

type ButtonVariant = 'primary' | 'secondary' | 'secondary-soft' | 'third' | 'success';
type Label = string | null;
type ButtonSize = 'sm' | 'md' | 'lg';
type ButtonType = 'button' | 'submit' | 'reset';

@Component({
  imports: [MatIconModule, RouterLink, RouterLinkActive],
  selector: 'app-button',
  templateUrl: './button.html',
})
export class Button {
  clicked = output<void>();
  variant = input<ButtonVariant>('primary');
  activeVariant = input<ButtonVariant | null>(null);
  contentAlign = input<'start' | 'center'>('center');
  icon = input<string | null>(null);
  label = input<Label>(null);
  size = input<ButtonSize>('md');
  route = input<string>();
  type = input<ButtonType>('button');
  disabled = input<boolean>(false);
  outlined = input<boolean>(false);
  hoverColor = input<string | null>(null);

  variantClasses(variant: ButtonVariant = this.variant()): string {
    const variants: Record<ButtonVariant, string> = {
      primary:
        'bg-button-primary text-primary-foreground py-3-sm font-semibold px-4 hover:translate-y-up-1',
      secondary: 'bg-button-secondary py-3-sm font-semibold px-4',
      'secondary-soft': 'bg-button-secondary-soft py-3-sm font-semibold px-4',
      third: 'text-muted-foreground py-3-sm font-semibold px-4',
      success:
        'bg-button-success text-primary-foreground py-3-sm font-semibold px-4 hover:translate-y-up-1',
    };

    return variants[variant];
  }

  outlinedClasses(): string {
    if (!this.outlined()) {
      return '';
    }
    return 'border border-border';
  }

  hoverColorClasses(): string {
    switch (this.hoverColor()) {
      case 'secondary':
        return 'hover:bg-button-secondary-hover';
      case 'accent':
        return 'hover:bg-button-accent';
      case 'destructive-soft':
        return 'hover:bg-button-destructive-soft';
      default:
        return '';
    }
  }

  sizeClasses(): string {
    const sizes: Record<ButtonSize, string> = {
      sm: 'text-12',
      md: 'text-14',
      lg: 'text-16',
    };

    return sizes[this.size()];
  }

  iconSizeClasses(): string {
    const sizes: Record<ButtonSize, string> = {
      sm: 'size-4! text-14!',
      md: 'size-5-sm! text-18!',
      lg: 'size-6! text-20!',
    };

    return sizes[this.size()];
  }
}
