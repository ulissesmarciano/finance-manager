import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Drawer } from './drawer';
import { provideRouter } from '@angular/router';

describe('Drawer', () => {
  let component: Drawer;
  let fixture: ComponentFixture<Drawer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Drawer],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Drawer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit closedDrawer when Escape is pressed on the overlay', () => {
    const emitSpy = vi.spyOn(component.closedDrawer, 'emit');

    component.handleOverlayKeydown(new KeyboardEvent('keydown', { key: 'Escape' }));

    expect(emitSpy).toHaveBeenCalledOnce();
  });

  it('should not emit closedDrawer for other overlay keys', () => {
    const emitSpy = vi.spyOn(component.closedDrawer, 'emit');

    component.handleOverlayKeydown(new KeyboardEvent('keydown', { key: 'Enter' }));

    expect(emitSpy).not.toHaveBeenCalled();
  });

  it('should stop content keydown propagation and emit on Escape', () => {
    const emitSpy = vi.spyOn(component.closedDrawer, 'emit');
    const event = {
      key: 'Escape',
      stopPropagation: vi.fn(),
    } as unknown as KeyboardEvent;

    component.handleContentKeydown(event);

    expect(event.stopPropagation).toHaveBeenCalledOnce();
    expect(emitSpy).toHaveBeenCalledOnce();
  });

  it('should stop content keydown propagation without emitting for other keys', () => {
    const emitSpy = vi.spyOn(component.closedDrawer, 'emit');
    const event = {
      key: 'Enter',
      stopPropagation: vi.fn(),
    } as unknown as KeyboardEvent;

    component.handleContentKeydown(event);

    expect(event.stopPropagation).toHaveBeenCalledOnce();
    expect(emitSpy).not.toHaveBeenCalled();
  });
});
