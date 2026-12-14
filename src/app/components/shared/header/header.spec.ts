import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Header } from './header';
import { BreakpointObserver, BreakpointState } from '@angular/cdk/layout';
import { Subject } from 'rxjs';

@Component({ template: '' })
class HeaderRouteStub {}

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;
  let breakpointChanges: Subject<BreakpointState>;

  beforeEach(async () => {
    breakpointChanges = new Subject<BreakpointState>();
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [
        provideRouter([
          {
            path: 'parent',
            children: [
              {
                path: 'child',
                component: HeaderRouteStub,
                data: {
                  header: {
                    title: 'Transações',
                    subtitle: 'Acompanhe seus lançamentos',
                  },
                },
              },
            ],
          },
        ]),
        {
          provide: BreakpointObserver,
          useValue: { observe: () => breakpointChanges.asObservable() },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update its content from the deepest active route', async () => {
    await TestBed.inject(Router).navigateByUrl('/parent/child');
    fixture.detectChanges();

    expect(component.content()).toEqual({
      title: 'Transações',
      subtitle: 'Acompanhe seus lançamentos',
    });
  });

  it('uses xlg at the lg breakpoint and lg below it', () => {
    breakpointChanges.next({
      matches: true,
      breakpoints: { '(min-width: 1024px)': true },
    });
    expect(component.titleSize()).toBe('xlg');

    breakpointChanges.next({
      matches: false,
      breakpoints: { '(min-width: 1024px)': false },
    });
    expect(component.titleSize()).toBe('lg');
  });
});
