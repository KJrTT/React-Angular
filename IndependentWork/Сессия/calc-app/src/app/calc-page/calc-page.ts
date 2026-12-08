import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DisplayComponent } from '../display/display';
import { KeypadComponent } from '../keypad/keypad';
import { HistoryService } from '../history';

@Component({
  selector: 'app-calc-page',
  standalone: true,
  imports: [DisplayComponent, KeypadComponent, RouterLink],
  templateUrl: './calc-page.html',
  styleUrls: ['./calc-page.css']
})

export class CalcPageComponent{
  displayValue = '0';
  currentInput = "";
  previousValue: number | null = null;
  operator: string | null = null;
  waitingForOperand = false;
  validationMessage = '';

  constructor(private historyService: HistoryService) {}

  handleKey(key: string){
    this.validationMessage = "";

    if (key >= "0" && key <= "9" || key == "."){
      this.inputDigit(key);
    }
    else if (key === "C"){
      this.clearAll();
    }
    else if (key === "="){
      this.calculate();
    }
    else if (["+", "-", "*", "/"].includes(key)){
      this.chooseOperator(key);
    }
  }

  private inputDigit(digit: string) {
    if (this.waitingForOperand) {
      this.currentInput = digit === '.' ? '0.' : digit;
      this.waitingForOperand = false;
    } else {
      if (digit === '.' && this.currentInput.includes('.')) return;
      this.currentInput = this.currentInput === '0' && digit !== '.' 
        ? digit 
        : this.currentInput + digit;
    }
    this.updateDisplay(); // <--- Изменено здесь
  }

  private chooseOperator(op: string) {
    const inputValue = parseFloat(this.currentInput || '0');
    
    if (this.previousValue === null) {
      this.previousValue = inputValue;
    } else if (this.operator && !this.waitingForOperand) {
      const result = this.performCalculation(this.previousValue, inputValue, this.operator);
      if (result === null) return;
      this.previousValue = result;
    }
    
    this.operator = op;
    this.waitingForOperand = true;
    this.currentInput = String(this.previousValue);
    this.updateDisplay(); 
  }


  private calculate() {
    if (this.previousValue === null || this.operator === null) {
      this.validationMessage = 'Введите два числа и операцию';
      return;
    }
  
    const secondValue = parseFloat(this.currentInput || '0');
    const result = this.performCalculation(this.previousValue, secondValue, this.operator);
    
    if (result === null) return;
  
    const expression = `${this.previousValue} ${this.operator} ${secondValue}`;
    this.historyService.addRecord(expression, String(result));
    this.displayValue = String(result); 

    this.previousValue = null;
    this.operator = null;
    this.currentInput = String(result);
    this.waitingForOperand = true;
  }

  private performCalculation(a: number, b: number, op: string): number | null {
    let result: number;
    switch (op) {
      case '+': result = a + b; break;
      case '-': result = a - b; break;
      case '*': result = a * b; break;
      case '/':
        if (b === 0) {
          this.displayValue = "Ошибка";
          this.validationMessage = "Деление на ноль невозможно";
          this.resetAfterError();
          return null;
        }
        result = a / b;
        break;
      default: return null;
    }
    return result;
  }

  private resetAfterError(){
    this.previousValue = null;
    this.operator = null;
    this.currentInput = "";
    this.waitingForOperand = true;

  }

  private clearAll() {
    this.displayValue = '0';
    this.currentInput = '';
    this.previousValue = null;
    this.operator = null;
    this.waitingForOperand = false;
    this.validationMessage = '';
  }

  private updateDisplay() {
    if (this.waitingForOperand && this.previousValue !== null && this.operator !== null) {
      this.displayValue = `${this.previousValue} ${this.operator}`;
    } 
    else if (this.previousValue !== null && this.operator !== null) {
      this.displayValue = `${this.previousValue} ${this.operator} ${this.currentInput}`;
    } 
    else {
      this.displayValue = this.currentInput || '0';
    }
  }
}