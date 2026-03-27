import { TestBed } from '@angular/core/testing';

import { TradeOrders } from './trade-orders';

describe('TradeOrders', () => {
  let service: TradeOrders;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TradeOrders);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
