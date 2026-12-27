import { DOCUMENT, Injectable, inject, signal } from '@angular/core';

/** Whether the device says it has a connection. */
@Injectable({ providedIn: 'root' })
export class ConnectivityStore {
  private readonly window = inject(DOCUMENT).defaultView;
  private readonly current = signal(this.window?.navigator.onLine ?? true);
  readonly online = this.current.asReadonly();

  constructor() {
    this.window?.addEventListener('online', () => this.current.set(true));
    this.window?.addEventListener('offline', () => this.current.set(false));
  }
}
