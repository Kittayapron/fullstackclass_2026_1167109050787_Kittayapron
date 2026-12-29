import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should calculate and add a result to history', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    app.firstNumber = 1;
    app.operator = '+';
    app.secondNumber = 1;
    app.calculate();

    expect(app.results.length).toBe(1);
    expect(app.results[0].result).toBe(2);
  });

  it('should render a calculation in the history component', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    app.firstNumber = 2;
    app.operator = '+';
    app.secondNumber = 3;
    app.calculate();
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('2 + 3 = 5');
  });
});
