import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CalcPage } from './calc-page';

describe('CalcPage', () => {
  let component: CalcPage;
  let fixture: ComponentFixture<CalcPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalcPage],
    }).compileComponents();

    fixture = TestBed.createComponent(CalcPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
