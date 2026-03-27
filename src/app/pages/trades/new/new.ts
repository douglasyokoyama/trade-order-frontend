import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import { CardModule } from 'primeng/card';
import { MessageModule } from 'primeng/message';
import { TradeOrders } from '../../../shared/services/trade-orders';
import { SelectModule } from 'primeng/select';

const MARKET_PRICES: Record<string, number> = {
  BTCUSD: 100150.4,
  EURUSD: 1.035,
  ETHUSD: 3310,
};

@Component({
  selector: 'app-new',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    ButtonModule,
    SelectModule,
    InputNumberModule,
    CardModule,
    MessageModule
  ],
  templateUrl: './new.html',
  styleUrl: './new.css',
})
export class New implements OnInit {
  orderForm!: FormGroup;
  pairs = Object.keys(MARKET_PRICES).map(p => ({ label: p, value: p }));
  sides = [
    { label: 'Buy', value: 'buy' },
    { label: 'Sell', value: 'sell' }
  ];
  types = [
    { label: 'Market', value: 'market' },
    { label: 'Limit', value: 'limit' },
    { label: 'Stop', value: 'stop' }
  ];

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly tradeService: TradeOrders
  ) {}

  ngOnInit(): void {
    this.orderForm = this.fb.group({
      pair: ['BTCUSD', Validators.required],
      side: ['buy', Validators.required],
      type: ['market', Validators.required],
      amount: [null, [Validators.required, Validators.min(0.01)]],
      price: [null]
    }, { validators: this.priceValidator });

    // Toggle price requirement based on type
    this.orderForm.get('type')?.valueChanges.subscribe(type => {
      const priceControl = this.orderForm.get('price');
      if (type === 'market') {
        priceControl?.clearValidators();
        priceControl?.setValue(null);
        priceControl?.disable();
      } else {
        priceControl?.setValidators([Validators.required, Validators.min(0.00001)]);
        priceControl?.enable();
      }
      priceControl?.updateValueAndValidity();
    });
  }

  priceValidator(control: AbstractControl): ValidationErrors | null {
    const side = control.get('side')?.value;
    const type = control.get('type')?.value;
    const pair = control.get('pair')?.value;
    const price = control.get('price')?.value;

    if (type === 'market' || !price || !pair) return null;

    const currentMarketPrice = MARKET_PRICES[pair];

    if (type === 'limit') {
      if (side === 'buy' && price >= currentMarketPrice) {
        return { priceError: `Buy limit must be lower than ${currentMarketPrice}` };
      }
      if (side === 'sell' && price <= currentMarketPrice) {
        return { priceError: `Sell limit must be higher than ${currentMarketPrice}` };
      }
    }

    if (type === 'stop') {
      if (side === 'buy' && price <= currentMarketPrice) {
        return { priceError: `Buy stop must be higher than ${currentMarketPrice}` };
      }
      if (side === 'sell' && price >= currentMarketPrice) {
        return { priceError: `Sell stop must be lower than ${currentMarketPrice}` };
      }
    }

    return null;
  }

  onSubmit(): void {
    if (this.orderForm.valid) {
      const payload = {
        ...this.orderForm.value,
        price: this.orderForm.value.type === 'market' ? MARKET_PRICES[this.orderForm.value.pair] : this.orderForm.value.price
      };

      this.tradeService.createTradeOrder(payload).subscribe(() => {
        this.router.navigate(['/trades']);
      });
    }
  }
}
