import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { Page } from './page';

@Component({
  standalone: true,
  template: '',
})
class AssistantRoute {}

describe('Page', () => {
  let component: Page;

  beforeEach(async () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string): MediaQueryList => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    await TestBed.configureTestingModule({
      imports: [Page],
      providers: [provideRouter([{ path: 'assistant', component: AssistantRoute }])],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Page);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the sidebar', () => {
    const fixture = TestBed.createComponent(Page);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const sidebar = compiled.querySelector('aside');

    expect(sidebar).toBeTruthy();
  });

  it('should render the app menu', () => {
    const fixture = TestBed.createComponent(Page);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const menu = compiled.querySelector('app-menu');

    expect(menu).toBeTruthy();
  });

  it('should render the main content area', () => {
    const fixture = TestBed.createComponent(Page);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const main = compiled.querySelector('main');

    expect(main).toBeTruthy();
  });

  it('should contain a router outlet', () => {
    const fixture = TestBed.createComponent(Page);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const routerOutlet = compiled.querySelector('router-outlet');

    expect(routerOutlet).toBeTruthy();
  });

  it('should open the ia drawer when clicking the button', () => {
    const fixture = TestBed.createComponent(Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
    const addButton = fixture.nativeElement.querySelector(
      'app-button[aria-label="Abrir assistente IA"] button',
    ) as HTMLButtonElement;

    addButton.click();
    fixture.detectChanges();

    expect(component.iaDrawerState.isOpen()).toBe(true);
    expect(fixture.nativeElement.querySelector('app-drawer aside')).toBeTruthy();
  });

  it('should close the ia drawer when onDrawerClosed is called', () => {
    const fixture = TestBed.createComponent(Page);
    component = fixture.componentInstance;
    component.iaDrawerState.open();

    component.onDrawerClosed();

    expect(component.iaDrawerState.isOpen()).toBe(false);
  });

  it('should hide the assistant button after navigating to the assistant route', async () => {
    const fixture = TestBed.createComponent(Page);
    component = fixture.componentInstance;
    fixture.detectChanges();

    await TestBed.inject(Router).navigateByUrl('/assistant');
    fixture.detectChanges();

    expect(component.isAssistantRoute()).toBe(true);
    expect(
      fixture.nativeElement.querySelector('app-button[aria-label="Abrir assistente IA"]'),
    ).toBeNull();
  });
});
