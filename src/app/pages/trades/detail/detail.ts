import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { TradeOrders } from '../../../shared/services/trade-orders';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    CardModule,
    ButtonModule,
    InputTextModule,
    InputNumberModule,
    SelectModule,
    TagModule,
    ToastModule,
    ConfirmDialogModule
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly tradeService = inject(TradeOrders);
  private readonly messageService = inject(MessageService);
  private readonly confirmationService = inject(ConfirmationService);

  protected readonly loading = signal(true);
  protected readonly tradeId = this.route.snapshot.paramMap.get('id');

  protected orderForm: FormGroup = this.fb.group({
    pair: [{ value: '', disabled: true }],
    side: [{ value: '', disabled: true }],
    type: [{ value: '', disabled: true }],
    status: [{ value: '', disabled: true }],
    amount: [null, [Validators.required, Validators.min(0.01)]],
    price: [null],
    createdAt: [{ value: null, disabled: true }],
    updatedAt: [{ value: null, disabled: true }]
  });

  ngOnInit(): void {
    if (this.tradeId) {
      this.tradeService.getTradeOrderById(this.tradeId).subscribe({
        next: (trade) => {
          this.orderForm.patchValue(trade);
          this.loading.set(false);
        },
        error: () => this.router.navigate(['/trades'])
      });
    }
  }

  onUpdate(): void {
    if (this.orderForm.valid && this.tradeId) {
      this.tradeService.updateTradeOrder(this.tradeId, this.orderForm.value).subscribe(() => {
        this.messageService.add({ severity: 'success', summary: 'Updated', detail: 'Trade order updated successfully' });
      });
    }
  }

  onDelete(): void {
    this.confirmationService.confirm({
      message: 'Are you sure you want to delete this trade order?',
      header: 'Delete Confirmation',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        if (this.tradeId) {
          this.tradeService.deleteTradeOrder(this.tradeId).subscribe(() => {
            this.router.navigate(['/trades']);
          });
        }
      }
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
