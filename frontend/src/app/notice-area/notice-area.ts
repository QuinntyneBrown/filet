import { Component, computed, inject, signal } from '@angular/core';
import { CatalogRepository } from '../catalog/catalog-repository';
import { CompareStore } from '../compare/compare-store';
import { listaCodec } from '../core/codecs';
import { DeviceStorage } from '../core/device-storage';
import { isCatalogStale } from '../domain/offer-status';
import { longDate } from '../offer-row/offer-view';
import { TimeStore } from '../time/time-store';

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

  private readonly repository = inject(CatalogRepository);
  private readonly time = inject(TimeStore);
  /** The date the data was last verified, while it needs checking; it cannot be dismissed (L2-030.4). */
  protected readonly staleSince = computed(() => {
    const state = this.repository.state();
    if (state.kind !== 'ready') return null;
    const { metadata, offers } = state.catalog;
    return isCatalogStale(metadata.verifiedDate, offers, this.time.asOf()) ? longDate(metadata.verifiedDate) : null;
  });

  private describe(): string {
    const { reset } = this.storage;
    if (!reset.length) return '';
    const sentences = reset.map((codec) => `Your ${codec.name} could not be read, so ${codec.reset}.`);
    if (!reset.includes(listaCodec) && this.storage.holds(listaCodec)) sentences.push('Your list is unchanged.');
    return sentences.join(' ');
  }
}
