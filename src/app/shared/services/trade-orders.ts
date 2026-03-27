import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Trade } from '../../pages/trades/trades';
import { withApi } from '../interceptors/api.interceptor';

@Injectable({
  providedIn: 'root',
})
export class TradeOrders {
  private readonly apiUrl = 'trade-orders';

  constructor(private readonly http: HttpClient) {}

  getTradeOrders(skip?: number, take?: number): Observable<Trade[]> {
    let params = new HttpParams();

    if (skip !== undefined) params = params.set('skip', skip);
    if (take !== undefined) params = params.set('take', take);

    return this.http.get<Trade[]>(this.apiUrl, {
      params,
      context: withApi('trade_orders')
    });
  }

  getTradeOrderById(id: string): Observable<Trade> {
    return this.http.get<Trade>(`${this.apiUrl}/${id}`, {
      context: withApi('trade_orders')
    });
  }

  createTradeOrder(trade: Partial<Trade>): Observable<Trade> {
    return this.http.post<Trade>(this.apiUrl, trade, {
      context: withApi('trade_orders')
    });
  }

  updateTradeOrder(id: string, trade: Partial<Trade>): Observable<Trade> {
    return this.http.patch<Trade>(`${this.apiUrl}/${id}`, trade, {
      context: withApi('trade_orders')
    });
  }

  deleteTradeOrder(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, {
      context: withApi('trade_orders')
    });
  }
}
