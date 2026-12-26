import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IaDrawerContent } from './ia-drawer-content';
import { provideRouter } from '@angular/router';

describe('IaDrawerContent', () => {
  let component: IaDrawerContent;
  let fixture: ComponentFixture<IaDrawerContent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IaDrawerContent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(IaDrawerContent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
