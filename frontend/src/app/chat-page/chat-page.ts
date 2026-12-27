import { NgTemplateOutlet } from '@angular/common';
import { Component, DestroyRef, ElementRef, Injector, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogRepository } from '../catalog/catalog-repository';
import { TimeStore } from '../time/time-store';
import { UnitStore } from '../units/unit-store';
import { statesOf } from '../domain/filters';
import { answers, type Turn } from './answer';
import { SalmonReader } from './salmon-reader';
import { shoppingQuery } from './query';
import { accepts } from './talk';
import { LocalModel, type Mode } from './local-model';

@Component({
  selector: 'app-chat-page',
  host: { '(keydown.escape)': 'stop()' },
  imports: [NgTemplateOutlet, RouterLink],
  templateUrl: './chat-page.html',
  styleUrl: './chat-page.scss',
})
export class ChatPage {
  private readonly catalog = inject(CatalogRepository);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly catalogState = this.catalog.state;
  private readonly time = inject(TimeStore);
  protected readonly units = inject(UnitStore);
  private readonly reader = new SalmonReader();
  private readonly turns = signal<Turn[]>([]);
  private request?: AbortController;
  protected readonly pending = signal('');
  protected readonly failure = signal<'model' | 'search' | null>(null);
  protected readonly ready = computed(() => this.catalogState().kind === 'ready' && this.mode() !== 'checking');
  protected readonly conversation = computed(() => {
    const state = this.catalog.state();
    return state.kind === 'ready' ? answers(this.turns(), state.catalog, this.time.asOf(), this.units.unit()) : [];
  });
  protected readonly started = computed(() => !!this.turns().length || !!this.pending());

  private readonly model = new LocalModel();
  private readonly injector = inject(Injector);
  private readonly question = viewChild.required<ElementRef<HTMLTextAreaElement>>('question');
  private readonly install = viewChild<ElementRef<HTMLButtonElement>>('install');
  private downloading?: AbortController;
  protected readonly mode = signal<Mode>('checking');
  protected readonly progress = signal<number | null>(null);
  protected readonly downloadFailed = signal(false);
  protected readonly draft = signal('');
  protected readonly examples = [
    'Where’s the best coho for four?',
    'Any fresh fillets within 5 km?',
    'What does sockeye taste like?',
  ];

  constructor() {
    void this.model.availability().then((mode) => this.mode.set(mode));
    this.destroyRef.onDestroy(() => {
      this.downloading?.abort();
      this.request?.abort();
    });
  }

  protected async send(text = this.draft()): Promise<void> {
    const question = text.trim();
    const state = this.catalogState();
    if (!question || this.request || this.mode() === 'checking' || state.kind !== 'ready') return;
    this.request = new AbortController();
    const { signal } = this.request;
    this.failure.set(null);
    let step: 'model' | 'search' = this.mode() === 'nano' ? 'model' : 'search';
    this.pending.set(question);
    this.draft.set('');
    // Sending a long draft moves the button down as the question enters the log.
    afterNextRender(() => {
      if (this.pending()) this.question().nativeElement.form?.scrollIntoView({ block: 'nearest' });
    }, { injector: this.injector });
    try {
      const previous = this.turns().at(-1)?.query;
      const plan = this.mode() === 'nano' ? await this.model.suggest(question, previous, signal) : undefined;
      step = 'search';
      // Guide answers and small talk leave the last offer or gap in view.
      const index = this.turns().map(({ query }) => query.intent !== 'guide' && query.intent !== 'scope').lastIndexOf(true);
      const last = this.turns()[index] as Turn | undefined;
      const latest = this.conversation().at(index < 0 ? this.turns().length : index);
      // The card on screen can be a pack within a price limit instead of the search result.
      const cards = latest?.cards.map(card => card.id) ?? [];
      // After “the second cheapest”, “it” is the second one.
      const shown = cards.length ? cards.slice(last?.query.skip === undefined ? 0 : -1) : last?.result.ids ?? [];
      const offer = state.catalog.offers.find(({ id }) => id === shown[0]);
      const storeId = offer?.storeId ?? last?.query.aboutStore ?? last?.query.storeId ?? previous?.aboutStore;
      const asked = (latest?.next && accepts(question, latest.missing) && latest.next) || question;
      const query = shoppingQuery(asked, state.catalog.stores, previous, asked === question ? plan : undefined, {
        storeId, offers: !!shown.length, gap: !!last && !shown.length && !last.query.aboutStore, state: offer && statesOf(offer)[0], portion: !!last?.query.single && !last.result.relaxed && !!last.result.ids.length,
      });
      const result = await this.reader.read(query, signal, shown);
      if (!signal.aborted) this.turns.update(turns => [...turns, { question, query: { ...query, ...result.moved }, result }]);
    } catch {
      if (!signal.aborted) {
        this.failure.set(step);
        this.draft.set(question);
      }
    } finally {
      if (!signal.aborted) {
        this.request = undefined;
        this.pending.set('');
        this.focusQuestion();
      }
    }
  }

  protected async retryCatalog(): Promise<void> {
    await this.catalog.reload();
    if (!this.destroyRef.destroyed && this.ready()) this.focusQuestion();
  }

  protected useBasic(): void {
    this.mode.set('basic');
    void this.send();
  }

  protected enter(event: KeyboardEvent): void {
    if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return;
    event.preventDefault();
    void this.send();
  }

  protected stop(): void {
    if (!this.request) return;
    this.request.abort();
    this.request = undefined;
    this.draft.set(this.pending());
    this.pending.set('');
    this.focusQuestion();
  }

  protected reset(): void {
    this.stop();
    this.turns.set([]);
    this.failure.set(null);
    this.draft.set('');
    this.focusQuestion();
  }

  private focusQuestion(): void {
    afterNextRender(() => {
      const input = this.question().nativeElement;
      input.focus({ preventScroll: true });
      // On a narrow screen, reserve the space above the field for the newest answer.
      input.form?.scrollIntoView({ block: this.started() ? 'end' : 'nearest' });
    }, { injector: this.injector });
  }

  protected async download(): Promise<void> {
    if (this.downloading || this.mode() !== 'download') return;
    this.downloading = new AbortController();
    const { signal } = this.downloading;
    this.downloadFailed.set(false);
    this.progress.set(0);
    try {
      await this.model.download(signal, (percent) => this.progress.set(percent));
      if (!signal.aborted) this.mode.set('nano');
    } catch {
      if (!signal.aborted) this.downloadFailed.set(true);
    } finally {
      if (!signal.aborted) this.finishDownload();
    }
  }

  protected stopDownload(): void {
    this.downloading?.abort();
    this.finishDownload();
  }

  private finishDownload(): void {
    this.downloading = undefined;
    this.progress.set(null);
    afterNextRender(() => (this.install() ?? this.question()).nativeElement.focus(), { injector: this.injector });
  }
}
