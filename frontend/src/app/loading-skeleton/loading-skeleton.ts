import { afterNextRender, Component, computed, ElementRef, inject, Injector, signal } from '@angular/core';
import { Marble } from '../marble/marble';
import { StickerSum } from '../sticker-sum/sticker-sum';
import { UNIT_NAMES } from '../units/unit-names';
import { UnitStore } from '../units/unit-store';

/** Placeholder shapes for the hero and the list while the catalog is on its way. It holds no digit of a price. */
@Component({
  selector: 'app-loading-skeleton',
  imports: [Marble, StickerSum],
  templateUrl: './loading-skeleton.html',
  styleUrl: './loading-skeleton.scss',
})
export class LoadingSkeleton {
  private readonly units = inject(UnitStore);
  protected readonly per = computed(() => UNIT_NAMES[this.units.unit()].per);

  /** A shopper who cannot wait asks for the sum, and it takes the place of the invitation (L2-043.4). */
  protected readonly asked = signal(false);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  protected ask(): void {
    this.asked.set(true);
    afterNextRender(() => this.host.nativeElement.querySelector('input')?.focus(), { injector: this.injector });
  }
}
