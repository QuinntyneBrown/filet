import { InjectionToken } from '@angular/core';

/** Every status decision reads the time through this, so a test can set it. */
export interface Clock { now(): number }

export const CLOCK = new InjectionToken<Clock>('Clock', { providedIn: 'root', factory: () => ({ now: () => Date.now() }) });
