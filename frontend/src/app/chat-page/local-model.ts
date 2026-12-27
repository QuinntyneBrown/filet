import { constraint, instructions, parsePlan, type Plan, type Query } from './query';

/** The Prompt API is optional and is not in this TypeScript version's DOM library. */
interface Session {
  prompt(input: string, options: { responseConstraint: object; signal: AbortSignal }): Promise<string>;
  destroy(): void;
}

interface PromptApi {
  availability(options: object): Promise<'available' | 'downloadable' | 'downloading' | 'unavailable'>;
  create(options: {
    signal: AbortSignal;
    initialPrompts?: { role: string; content: string }[];
    monitor?: (events: EventTarget) => void;
  }): Promise<Session>;
}

const text = [{ type: 'text', languages: ['en'] }];
const english = { expectedInputs: text, expectedOutputs: text };

export type Mode = 'checking' | 'nano' | 'download' | 'basic';

export class LocalModel {
  private readonly api = (window as Window & { LanguageModel?: PromptApi }).LanguageModel;

  async availability(): Promise<Mode> {
    try {
      const state = await this.api?.availability(english);
      if (state === 'available') return 'nano';
      if (state === 'downloadable' || state === 'downloading') return 'download';
    } catch {
      // A browser policy can also block access to the model.
    }
    return 'basic';
  }

  /** Only a press on Download or Retry starts a model installation. */
  async download(signal: AbortSignal, report: (percent: number) => void): Promise<void> {
    const session = await this.api!.create({
      ...english, signal,
      monitor: (events) => events.addEventListener('downloadprogress', (event) => {
        const { loaded } = event as ProgressEvent;
        if (!signal.aborted) report(Math.round(loaded * 100));
      }),
    });
    session.destroy();
  }

  /** Each turn gets a clean session. Only validated shopping context carries over. */
  async interpret(question: string, previous: Query | undefined, signal: AbortSignal): Promise<Plan> {
    if (await this.availability() !== 'nano') throw new Error('Model unavailable');
    signal.throwIfAborted();
    const session = await this.api!.create({
      ...english, signal, initialPrompts: [{ role: 'system', content: instructions }],
    });
    // A provider may never settle an aborted prompt. Release its resources immediately.
    let released = false;
    const release = () => {
      if (released) return;
      released = true;
      session.destroy();
    };
    signal.addEventListener('abort', release, { once: true });
    try {
      signal.throwIfAborted();
      const raw = await session.prompt(JSON.stringify({ previous, question }), { responseConstraint: constraint, signal });
      return parsePlan(raw);
    } finally {
      signal.removeEventListener('abort', release);
      release();
    }
  }
}
