import { Routes } from '@angular/router';
import { Trades } from './pages/trades/trades';
import { New } from './pages/trades/new/new';
import { Detail } from './pages/trades/detail/detail';

export const routes: Routes = [
    { path: 'trades', component: Trades },
    { path: 'trades/new', component: New },
    { path: 'trades/:id', component: Detail },
    { path: '', redirectTo: '/trades', pathMatch: 'full' },
    { path: '**', redirectTo: '/trades' }
];
