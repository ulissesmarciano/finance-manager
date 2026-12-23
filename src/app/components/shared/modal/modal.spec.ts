import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, beforeEach, it, expect, vi } from 'vitest';
import { Modal } from './modal';

describe('Modal', () => {
  let component: Modal;
  let fixture: ComponentFixture<Modal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Modal],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Modal);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('title', 'Modal de teste');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit closed when Escape is pressed on the overlay', () => {
    const emitSpy = vi.spyOn(component.closed, 'emit');

    component.handleOverlayKeydown(new KeyboardEvent('keydown', { key: 'Escape' }));

    expect(emitSpy).toHaveBeenCalledOnce();
  });

  it('should not emit closed for other overlay keys', () => {
    const emitSpy = vi.spyOn(component.closed, 'emit');

    component.handleOverlayKeydown(new KeyboardEvent('keydown', { key: 'Enter' }));

    expect(emitSpy).not.toHaveBeenCalled();
  });

  it('should stop content keydown propagation and emit on Escape', () => {
    const emitSpy = vi.spyOn(component.closed, 'emit');
    const event = {
      key: 'Escape',
      stopPropagation: vi.fn(),
    } as unknown as KeyboardEvent;

    component.handleContentKeydown(event);

    expect(event.stopPropagation).toHaveBeenCalledOnce();
    expect(emitSpy).toHaveBeenCalledOnce();
  });

  it('should stop content keydown propagation without emitting for other keys', () => {
    const emitSpy = vi.spyOn(component.closed, 'emit');
    const event = {
      key: 'Enter',
      stopPropagation: vi.fn(),
    } as unknown as KeyboardEvent;

    component.handleContentKeydown(event);

    expect(event.stopPropagation).toHaveBeenCalledOnce();
    expect(emitSpy).not.toHaveBeenCalled();
  });

  it('should render the provided title and default footer actions', () => {
    fixture.componentRef.setInput('isOpen', true);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Modal de teste');
    expect(fixture.nativeElement.textContent).toContain('Cancelar');
    expect(fixture.nativeElement.textContent).toContain('Confirmar');
  });

  it('should emit confirmed when clicking the primary action', () => {
    const confirmedSpy = vi.spyOn(component.confirmed, 'emit');

    component.confirm();

    expect(confirmedSpy).toHaveBeenCalledOnce();
  });

  it('should not emit confirmed when the primary action is disabled', () => {
    const confirmedSpy = vi.spyOn(component.confirmed, 'emit');
    fixture.componentRef.setInput('confirmDisabled', true);

    component.confirm();

    expect(confirmedSpy).not.toHaveBeenCalled();
  });

  it('should emit closed when clicking cancel', () => {
    fixture.componentRef.setInput('isOpen', true);
    fixture.detectChanges();
    const closedSpy = vi.spyOn(component.closed, 'emit');
    const cancelButton = fixture.nativeElement.querySelector(
      'app-button button',
    ) as HTMLButtonElement;

    cancelButton.click();

    expect(closedSpy).toHaveBeenCalledOnce();
  });
});
