import { Injectable, signal } from '@angular/core';

/** Which offer's proof has been asked for. One dialog serves every view (L2-029). */
@Injectable({ providedIn: 'root' })
export class PriceSourceStore {
  private readonly id = signal<string | null>(null);
  readonly offerId = this.id.asReadonly();

  open(offerId: string): void {
    this.id.set(offerId);
  }

  close(): void {
    this.id.set(null);
  }
}
