import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HistoryService, HistoryItem } from '../history';

@Component({
  selector: 'app-history-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './history-page.html',
  styleUrls: ['./history-page.css']
})

export class HistoryPageComponent {
  history: HistoryItem[] = [];

  constructor(private historyService: HistoryService) {
    this.history = this.historyService.getHistory();
  }

  clear() {
    this.historyService.clearHistory();
    this.history = []; 
  }
}