import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TableLazyLoadEvent, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { TradeOrders } from '../../shared/services/trade-orders';

export interface Trade {
  id: string;
  side: 'buy' | 'sell';
  type: 'limit' | 'market' | 'stop';
  amount: number;
  price: number;
  status: 'open' | 'cancelled' | 'executed';
  pair: string;
  createdAt: Date;
  updatedAt: Date;
}

@Component({
  selector: 'app-trades',
  imports: [CommonModule, RouterModule, ButtonModule, TableModule, TagModule],
  templateUrl: './trades.html',
  styleUrl: './trades.css',
})
export class Trades implements OnInit {
  private readonly tradeOrderService = inject(TradeOrders);

  protected readonly trades = signal<Trade[]>([]);
  protected readonly totalRecords = signal(0);
  protected readonly loading = signal(false);
  protected readonly rows = 10;

  ngOnInit(): void {
    this.loadTrades({
      first: 0,
      rows: this.rows,
      sortField: undefined,
    });
  }

  loadTrades(event: TableLazyLoadEvent) {
    this.loading.set(true);

    const skip = event.first ?? 0;
    const take = event.rows ?? this.rows;

    this.tradeOrderService.getTradeOrders(skip, take).subscribe({
      next: (data) => {
        this.trades.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  getSeverity(status: string) {
    switch (status) {
      case 'executed': return 'success';
      case 'open': return 'info';
      case 'cancelled': return 'danger';
      default: return 'secondary';
    }
  }
}
