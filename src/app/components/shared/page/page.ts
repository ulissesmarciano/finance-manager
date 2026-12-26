import { Component, DestroyRef, inject, signal } from '@angular/core';
import { Menu } from '../menu/menu';
import { RouterOutlet } from '@angular/router';
import { Logo } from '../logo/logo';
import { Button } from '../button/button';
import { Link } from '../link/link';
import { Header } from '../header/header';
import { Drawer } from '../drawer/drawer';
import { IaDrawerContent } from './ia-drawer-content/ia-drawer-content';
import { IaDrawerState } from './ia-drawer-content/ia-drawer-state';

@Component({
  imports: [Menu, RouterOutlet, Logo, Button, Link, Header, Drawer, IaDrawerContent],
  selector: 'app-page',
  templateUrl: './page.html',
})
export class Page {
  private readonly destroyRef = inject(DestroyRef);
  readonly isMd = signal(false);
  readonly iaDrawerState = inject(IaDrawerState);

  constructor() {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const update = () => this.isMd.set(mediaQuery.matches);

    update();
    mediaQuery.addEventListener('change', update);

    this.destroyRef.onDestroy(() => {
      mediaQuery.removeEventListener('change', update);
    });
  }

  onDrawerClosed(): void {
    this.iaDrawerState.close();
  }
}
