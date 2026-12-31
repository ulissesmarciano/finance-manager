import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreditCardComponent } from './credit-card-component';

describe('CreditCardComponent', () => {
  let component: CreditCardComponent;
  let fixture: ComponentFixture<CreditCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreditCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CreditCardComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('calculates the used limit percentage from the card balance and limit', () => {
    fixture.componentRef.setInput('limit', 6000);
    fixture.componentRef.setInput('balance', 1840.5);

    expect(component.limitPercent).toBeCloseTo(30.7);
  });

  it('returns zero when the card limit is zero', () => {
    fixture.componentRef.setInput('limit', 0);
    fixture.componentRef.setInput('balance', 100);

    expect(component.limitPercent).toBe(0);
  });

  it('uses zero as the balance when balance is missing', () => {
    fixture.componentRef.setInput('limit', 6000);

    expect(component.limitPercent).toBe(0);
  });
});
