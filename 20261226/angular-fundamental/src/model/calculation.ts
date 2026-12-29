export interface CalculationResult {
  id: number;
  firstNumber: number;
  operator: '+' | '-' | '*' | '/';
  secondNumber: number;
  result: number;
}
