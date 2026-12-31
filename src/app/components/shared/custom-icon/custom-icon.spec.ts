import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect } from 'vitest';
import { CustomIcon } from './custom-icon';

describe('CustomIcon', () => {
  let component: CustomIcon;
  let fixture: ComponentFixture<CustomIcon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomIcon],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomIcon);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should use the selected palette independently of the icon name', () => {
    fixture.componentRef.setInput('name', 'north_east');
    fixture.componentRef.setInput('variant', 'success');
    fixture.detectChanges();

    expect(component.variantClasses()).toBe('text-success');
    expect(component.backgroundClasses()).toBe('bg-success-soft');

    fixture.componentRef.setInput('name', 'warning');
    fixture.componentRef.setInput('variant', 'accent');
    fixture.detectChanges();
    expect(component.variantClasses()).toBe('text-accent');
    expect(component.backgroundClasses()).toBe('bg-accent-soft');
  });

  it('should allow hiding the background while keeping the icon color', () => {
    fixture.componentRef.setInput('variant', 'success');
    fixture.componentRef.setInput('showBackground', false);
    fixture.detectChanges();

    const wrapper = fixture.nativeElement.querySelector('div') as HTMLDivElement;

    expect(wrapper.classList).toContain('text-success');
    expect(wrapper.classList).not.toContain('bg-success-soft');
  });

  it('should omit wrapper classes when variant classes are disabled', () => {
    fixture.componentRef.setInput('useVariantClasses', false);
    fixture.detectChanges();

    expect(component.wrapperClasses()).toEqual([]);
  });
});
