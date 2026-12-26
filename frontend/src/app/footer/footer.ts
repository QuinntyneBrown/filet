import { Component, DOCUMENT, computed, inject } from '@angular/core';
import { CatalogRepository } from '../catalog/catalog-repository';
import { Marble } from '../marble/marble';
import { longDate } from '../offer-row/offer-view';

@Component({
  selector: 'app-footer',
  imports: [Marble],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  private readonly state = inject(CatalogRepository).state;
  private readonly revision = inject(DOCUMENT).querySelector('meta[name="build-revision"]')?.getAttribute('content');

  /** With no telemetry, this line is how a report is traced to a build and a set of prices (L2-059). */
  protected readonly buildLine = computed(() => {
    const state = this.state();
    const metadata = state.kind === 'ready' ? state.catalog.metadata : null;
    return [
      'Edition filet-v1',
      this.revision && `Build ${this.revision}`,
      metadata && `Catalog schema ${metadata.schemaVersion}`,
      metadata && `Verified on ${longDate(metadata.verifiedDate)}`,
    ].filter(Boolean).join(' · ');
  });
}
