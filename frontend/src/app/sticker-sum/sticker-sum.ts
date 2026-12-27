import { Component, computed, signal } from '@angular/core';
import { parseCalculatorField } from '../domain/calculator-input';
import { formatCad, perKgFrom } from '../domain/conversion';

/** With no price list, one typed sticker price is still turned into $/kg. It needs no connection (L2-046.6). */
@Component({
  selector: 'app-sticker-sum',
  templateUrl: './sticker-sum.html',
  styleUrl: './sticker-sum.scss',
})
export class StickerSum {
  protected readonly price = signal('');
  protected readonly per = signal<'lb' | '100g'>('lb');

  protected readonly result = computed(() => {
    if (!this.price().trim()) return null;
    const parsed = parseCalculatorField('price', this.price());
    return 'error' in parsed ? { error: parsed.error } : { perKg: formatCad(perKgFrom(parsed.value, this.per())) };
  });

  protected readonly error = computed(() => this.result()?.error ?? null);
}
