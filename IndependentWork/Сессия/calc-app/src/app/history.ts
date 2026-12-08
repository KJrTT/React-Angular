import { Injectable } from '@angular/core';
import { NumberSymbol } from '../../node_modules/@angular/common/types/common';

export interface HistoryItem{
    id: number;
    expression: string;
    result: string;
};

@Injectable({ providedIn: 'root' })
export class HistoryService{
    private history: HistoryItem[] = [
        { id: 1, expression: '2 + 2', result: '4' },
        { id: 2, expression: '10 / 2', result: '5' }
      ];

    getHistory(): HistoryItem[]{
        return this.history;
    }

    addRecord(expression: string, result: string): void{
        this.history.push({
            id: Date.now(), expression, result
        });
    }

    clearHistory(): void{
        this.history= [];
    }
}