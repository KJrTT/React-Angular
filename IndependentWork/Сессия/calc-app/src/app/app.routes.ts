import { Routes } from '@angular/router';
import { CalcPageComponent } from './calc-page/calc-page';
import { HistoryPageComponent } from './history-page/history-page';

export const routes: Routes = [
  { path: 'calc', component: CalcPageComponent },
  { path: 'history', component: HistoryPageComponent },
  { path: '', redirectTo: '/calc', pathMatch: 'full' },
  { path: '**', redirectTo: '/calc' }
];