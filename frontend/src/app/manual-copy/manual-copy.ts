import { Component, ElementRef, afterNextRender, input, output, viewChild } from '@angular/core';
import { Toasts } from '../toasts/toasts';

/** The deal as selected text, for a browser that will neither share nor copy (L2-027.3). */
@Component({
  selector: 'app-manual-copy',
  imports: [Toasts],
  templateUrl: './manual-copy.html',
  styleUrl: './manual-copy.scss',
})
export class ManualCopy {
  readonly text = input.required<string>();
  readonly closed = output<void>();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly field = viewChild.required<ElementRef<HTMLTextAreaElement>>('field');

  constructor() {
    afterNextRender(() => {
      this.dialog().nativeElement.showModal();
      this.field().nativeElement.focus();
      this.field().nativeElement.select();
    });
  }

  /** Closing the element fires its close event, which Escape does too. */
  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected closeOnBackdrop(event: Event): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }
}
