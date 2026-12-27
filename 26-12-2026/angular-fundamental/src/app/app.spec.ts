import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('calculates and displays a history item', () => {
    const fixture = TestBed.createComponent(App);
    fixture.componentInstance.firstNumber = 1;
    fixture.componentInstance.operator = '+';
    fixture.componentInstance.secondNumber = 1;

    fixture.componentInstance.calculate();
    fixture.detectChanges();

    const history = fixture.nativeElement.querySelector(
      'app-calculation-history',
    ) as HTMLElement;
    const result = fixture.nativeElement.querySelector('.result-value') as HTMLElement;
    expect(history.textContent).toContain('1 + 1 = 2');
    expect(result.textContent).toContain('= 2');
  });

  it('rejects division by zero without adding to history', () => {
    const fixture = TestBed.createComponent(App);
    fixture.componentInstance.firstNumber = 1;
    fixture.componentInstance.operator = '/';
    fixture.componentInstance.secondNumber = 0;

    fixture.componentInstance.calculate();
    fixture.detectChanges();

    expect(fixture.componentInstance.history).toHaveLength(0);
    expect(fixture.componentInstance.latestResult).toBeNull();
  });
});
