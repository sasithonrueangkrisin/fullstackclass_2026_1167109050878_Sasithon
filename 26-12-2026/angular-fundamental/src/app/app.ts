import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalculationHistory, type CalculationRecord } from './calculation-history';

@Component({
  imports: [FormsModule, CalculationHistory],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  firstNumber: number | null = null;
  operator = '+';
  secondNumber: number | null = null;
  history: CalculationRecord[] = [];
  latestResult: CalculationRecord | null = null;

  calculate(): void {
    this.latestResult = null;

    if (
      this.firstNumber === null ||
      this.secondNumber === null ||
      !Number.isFinite(this.firstNumber) ||
      !Number.isFinite(this.secondNumber)
    ) {
      return;
    }

    const first = this.firstNumber;
    const second = this.secondNumber;
    let result: number;
    switch (this.operator) {
      case '+':
        result = first + second;
        break;
      case '-':
        result = first - second;
        break;
      case '*':
        result = first * second;
        break;
      case '/':
        if (second === 0) {
          return;
        }
        result = first / second;
        break;
      default:
        return;
    }

    const calculation = {
      expression: `${first} ${this.operator} ${second}`,
      result,
    };
    this.latestResult = calculation;
    this.history = [calculation, ...this.history];
  }
}
