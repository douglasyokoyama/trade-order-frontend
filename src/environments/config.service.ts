import { Injectable, signal } from '@angular/core';

export interface AppConfig {
  apis: {
    default: string;
    trade_orders: string;
    trade_orders_key: string;
  };
}

@Injectable({ providedIn: 'root' })
export class ConfigService {

  private readonly fallbackConfig: AppConfig = {
    apis: {
      default: 'http://localhost:3000',
      trade_orders: 'http://localhost:3000',
      trade_orders_key: ''
    }
  };

  private readonly configSignal = signal<AppConfig>(this.fallbackConfig);

  readonly config = this.configSignal.asReadonly();
}
