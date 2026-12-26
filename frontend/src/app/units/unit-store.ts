import { Injectable, inject, signal } from '@angular/core';
import { unitCodec, type Unit } from '../core/codecs';
import { DeviceStorage } from '../core/device-storage';

export type { Unit };

/** The unit every price on the site is shown in, kept between visits (L2-008). */
@Injectable({ providedIn: 'root' })
export class UnitStore {
  private readonly storage = inject(DeviceStorage);
  private readonly current = signal<Unit>(this.storage.read(unitCodec));
  readonly unit = this.current.asReadonly();

  set(unit: Unit): void {
    this.current.set(unit);
    this.storage.write(unitCodec, unit);
  }
}
