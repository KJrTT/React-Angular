import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-keypad',
  standalone: true,
  templateUrl: './keypad.html',
  styleUrls: ['./keypad.css']
})

export class KeypadComponent {
  keys = ['7','8','9','/','4','5','6','*','1','2','3','-','0','.','=','+','C'];
  
  @Output() keyPress = new EventEmitter<string>();

  onKey(key: string){
    this.keyPress.emit(key);
  }
}