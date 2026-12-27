import { Component, DestroyRef, inject, signal } from '@angular/core';
import { Menu } from '../menu/menu';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Logo } from '../logo/logo';
import { Button } from '../button/button';
import { Link } from '../link/link';
import { Header } from '../header/header';
import { Drawer } from '../drawer/drawer';
import { IaPageContent } from '../../../screens/ia-assistant/ia-page-content/ia-page-content';
import { IaDrawerState } from '../../../screens/ia-assistant/ia-page-content/ia-page-state';

@Component({
  imports: [Menu, RouterOutlet, Logo, Button, Link, Header, Drawer, IaPageContent],
  selector: 'app-page',
  templateUrl: './page.html',
})
export class Page {
  private readonly destroyRef = inject(DestroyRef);
  readonly isMd = signal(false);
  readonly iaDrawerState = inject(IaDrawerState);
  private readonly router = inject(Router);
  readonly isAssistantRoute = signal(false);

  constructor() {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const update = () => this.isMd.set(mediaQuery.matches);

    update();
    mediaQuery.addEventListener('change', update);

    this.destroyRef.onDestroy(() => {
      mediaQuery.removeEventListener('change', update);
    });

    const updateAssistantRoute = (url: string) => {
      const primaryPath = this.router
        .parseUrl(url)
        .root.children['primary']?.segments.map((segment) => segment.path)
        .join('/');

      this.isAssistantRoute.set(primaryPath === 'assistant');
    };

    updateAssistantRoute(this.router.url);

    const routerEvents = this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        updateAssistantRoute(event.urlAfterRedirects);
      }
    });

    this.destroyRef.onDestroy(() => routerEvents.unsubscribe());
  }

  onDrawerClosed(): void {
    this.iaDrawerState.close();
  }
}
