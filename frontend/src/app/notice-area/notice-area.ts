import { Component, inject, signal } from '@angular/core';
import { CompareStore } from '../compare/compare-store';
import { listaCodec } from '../core/codecs';
import { DeviceStorage } from '../core/device-storage';

/** Says once which stored choices had to be put back to their defaults (L2-041). */
@Component({
  selector: 'app-notice-area',
  templateUrl: './notice-area.html',
  styleUrl: './notice-area.scss',
})
export class NoticeArea {
  private readonly storage = inject(DeviceStorage);
  protected readonly dismissed = signal(false);
  protected readonly message = this.describe();
  /** Saved offers that have left the price list (L2-024.5). */
  protected readonly dropped = inject(CompareStore).dropped;
  protected readonly droppedDismissed = signal(false);

  private describe(): string {
    const { reset } = this.storage;
    if (!reset.length) return '';
    const sentences = reset.map((codec) => `Your ${codec.name} could not be read, so ${codec.reset}.`);
    if (!reset.includes(listaCodec) && this.storage.holds(listaCodec)) sentences.push('Your list is unchanged.');
    return sentences.join(' ');
  }
}
