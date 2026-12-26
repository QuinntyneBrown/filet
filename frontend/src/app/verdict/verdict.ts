import { Component, computed, input } from '@angular/core';

export interface Call { store: string; cut: string; price: string; why: string }

/** The fishmonger's call above the comparison: which to take and why. */
@Component({
  selector: 'app-verdict',
  templateUrl: './verdict.html',
  styleUrl: './verdict.scss',
})
export class Verdict {
  readonly call = input.required<Call | 'none'>();
  protected readonly made = computed(() => {
    const call = this.call();
    return call === 'none' ? null : call;
  });
}
