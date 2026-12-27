import { Component, DestroyRef, ElementRef, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Toast as Message } from '../toasts/toast-store';

/** How long a confirmation stays. */
const LASTS_MS = 8000;

/** One message. */
@Component({
  selector: 'app-toast',
  imports: [RouterLink],
  templateUrl: './toast.html',
  styleUrl: './toast.scss',
})
export class Toast {
  readonly toast = input.required<Message>();
  readonly dismissed = output<void>();

  /** The list's Italian name is marked as Italian wherever a message says it (L2-049). */
  protected readonly parts = computed(() => this.toast().text.split(/(La Mia Lista)/).filter(Boolean));

  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
    queueMicrotask(() => this.wait());
  }

  private wait(): void {
    if (this.toast().tone !== 'good') return;
    this.timer = setTimeout(() => {
      // Not taken from under someone who is on it.
      if (this.host.nativeElement.contains(document.activeElement)) this.wait();
      else this.dismissed.emit();
    }, LASTS_MS);
  }
}
