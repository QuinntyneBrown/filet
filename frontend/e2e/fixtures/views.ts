import type { Page } from '@playwright/test';
import { Calculator } from '../components/calculator.component';
import { Connection } from '../components/connection.component';
import { StaleBanner } from '../components/banner.component';
import { Directions } from '../components/directions.component';
import { SkipLink } from '../components/skip-link.component';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { Dossier, StoreNotFound } from '../components/dossier.component';
import { FilterRibbon } from '../components/filter-ribbon.component';
import { FilterSheet } from '../components/filter-sheet.component';
import { Hero } from '../components/hero.component';
import { Leaderboard } from '../components/leaderboard.component';
import { LoadError } from '../components/load-error.component';
import { NoMatches } from '../components/no-matches.component';
import { Notices } from '../components/notices.component';
import { OfflineIndicator } from '../components/offline-indicator.component';
import { PriceSource } from '../components/price-source.component';
import { Radar } from '../components/radar.component';
import { SavedChoices } from '../components/saved-choices.component';
import { ScoreDialog } from '../components/score-dialog.component';
import { ChatPage } from '../pages/chat.page';
import { ComparePage } from '../pages/compare.page';
import { DealPage } from '../pages/deal.page';
import { GuidePage } from '../pages/guide.page';
import { HomePage } from '../pages/home.page';
import { ListaPage } from '../pages/lista.page';
import { NotFoundPage } from '../pages/not-found.page';
import { installPromptApi } from './prompt-api';
import { expect, type Guards } from './test';

export const LOBLAWS = 'loblaws-fresh-atlantic-fillet-888';
export const ADONIS = 'adonis-fresh-atlantic-fillet-999';
export const WALMART = 'walmart-coho-side-897';

export type Shot = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

/** One canonical state (L2-057): the shot it belongs to and how a shopper gets there. */
export interface View {
  name: string;
  shot: Shot;
  /** Phones only, such as the filter sheet. */
  phone?: boolean;
  go(page: Page, guards: Guards): Promise<void>;
}

async function home(page: Page) {
  await new HomePage(page).open();
  await expect(new Hero(page).facts()).toBeVisible();
}

async function board(page: Page) {
  await home(page);
  await new Leaderboard(page).drawn();
}

/** A catalog that fails on purpose logs the one line it should. */
function failing(guards: Guards) {
  guards.allowStatus.push(500);
  guards.allowNetworkFailure = true;
  guards.allowMessages.push('filet: the price catalog did not load', 'ERR_INTERNET_DISCONNECTED');
}

export const VIEWS: View[] = [
  { name: 'catch of the week', shot: 'A', go: home },
  {
    name: 'no current deal',
    shot: 'A',
    async go(page) {
      await new HomePage(page).serveCatalog((catalog) => {
        for (const offer of catalog.offers) offer.window = { from: '2026-12-01', to: '2026-12-20' };
      });
      await new HomePage(page).open();
      await expect(new Hero(page).noDealMessage()).toBeVisible();
    },
  },
  { name: 'leaderboard', shot: 'B', go: board },
  {
    name: 'leaderboard per lb',
    shot: 'B',
    async go(page) {
      await board(page);
      await new UnitSwitcher(page).choose('$/lb');
      await expect(new Leaderboard(page).price(new Leaderboard(page).ranked().first())).toContainText(/per lb/);
    },
  },
  {
    name: 'leaderboard per 100g',
    shot: 'B',
    async go(page) {
      await board(page);
      await new UnitSwitcher(page).choose('$/100g');
      await expect(new Leaderboard(page).price(new Leaderboard(page).ranked().first())).toContainText(/per 100 ?g/);
    },
  },
  {
    name: 'filtered list',
    shot: 'B',
    async go(page) {
      await board(page);
      const viewport = page.viewportSize()!;
      // The ribbon is the wide layout; a phone gets the same filtered list once the window is narrow again.
      await page.setViewportSize({ width: 1280, height: 800 });
      await new FilterRibbon(page).choose('Species', 'Atlantic');
      await expect(new FilterRibbon(page).chip('Atlantic')).toBeVisible();
      await page.setViewportSize(viewport);
    },
  },
  {
    name: 'score explanation',
    shot: 'B',
    async go(page) {
      await board(page);
      const list = new Leaderboard(page);
      await list.explainScore(list.ranked().first());
      await expect(new ScoreDialog(page).root()).toBeVisible();
    },
  },
  {
    name: 'filter sheet',
    shot: 'B',
    phone: true,
    async go(page) {
      await page.setViewportSize({ width: 360, height: 740 });
      await board(page);
      await new FilterSheet(page).open();
      await expect(new FilterSheet(page).root()).toBeVisible();
    },
  },
  {
    name: 'store radar',
    shot: 'C',
    async go(page) {
      await board(page);
      await new Radar(page).show();
    },
  },
  {
    name: 'store dossier',
    shot: 'C',
    async go(page) {
      await new Dossier(page).open('loblaws-port-credit');
      await expect(new Dossier(page).named('Loblaws')).toBeVisible();
      await expect(new Directions(page).link('Google Maps')).toBeVisible();
    },
  },
  {
    name: 'unknown store',
    shot: 'C',
    async go(page, guards) {
      guards.allowStatus.push(404);
      await new Dossier(page).open('no-such-store');
      await expect(new StoreNotFound(page).heading()).toBeVisible();
    },
  },
  {
    name: 'calculator result',
    shot: 'D',
    async go(page) {
      await board(page);
      const calculator = new Calculator(page);
      await calculator.root().scrollIntoViewIfNeeded();
      await calculator.fill('Price ($)', '8.88');
      await expect(calculator.result()).toBeVisible();
    },
  },
  {
    name: 'calculator invalid',
    shot: 'D',
    async go(page) {
      await board(page);
      const calculator = new Calculator(page);
      await calculator.fill('Price ($)', '-1');
      await calculator.leave('Price ($)');
      await expect(calculator.errors().first()).toBeVisible();
    },
  },
  {
    name: 'comparator',
    shot: 'D',
    async go(page) {
      const compare = new ComparePage(page);
      await compare.seed([LOBLAWS, WALMART, ADONIS]);
      await compare.open();
      await expect(compare.table()).toBeVisible();
    },
  },
  {
    name: 'empty comparator',
    shot: 'D',
    async go(page) {
      await new ComparePage(page).open();
      await expect(new ComparePage(page).emptyHeading()).toBeVisible();
    },
  },
  {
    name: 'ticket',
    shot: 'D',
    async go(page) {
      const lista = new ListaPage(page);
      await lista.seed([LOBLAWS, ADONIS]);
      await lista.open();
      await expect(lista.items()).toHaveCount(2);
    },
  },
  {
    name: 'empty ticket',
    shot: 'D',
    async go(page) {
      await new ListaPage(page).open();
      await expect(new ListaPage(page).emptyHeading()).toBeVisible();
    },
  },
  {
    name: 'deal card',
    shot: 'D',
    async go(page) {
      await new DealPage(page).open(LOBLAWS);
      await expect(new DealPage(page).price()).toBeVisible();
    },
  },
  {
    name: 'guide',
    shot: 'E',
    async go(page) {
      await new GuidePage(page).open();
      await expect(new GuidePage(page).title()).toBeVisible();
    },
  },
  {
    name: 'price proof',
    shot: 'E',
    async go(page) {
      await home(page);
      await new PriceSource(page).openFrom(new Hero(page).root());
      await expect(new PriceSource(page).dialog()).toBeVisible();
    },
  },
  {
    name: 'stale data',
    shot: 'E',
    async go(page) {
      await page.clock.setFixedTime(new Date('2027-01-10T12:00:00-05:00'));
      await new HomePage(page).open();
      await expect(new Hero(page).noDealMessage()).toBeVisible();
      await expect(new StaleBanner(page).root()).toBeVisible();
    },
  },
  {
    name: 'expired offers shown',
    shot: 'E',
    async go(page) {
      await board(page);
      await new Leaderboard(page).showLapsed();
      await expect(new Leaderboard(page).lapsed().first()).toContainText(/Expired|Stale/);
    },
  },
  {
    name: 'focus ring',
    shot: 'F',
    async go(page) {
      await home(page);
      await page.keyboard.press('Tab');
      await expect(new SkipLink(page).link()).toBeFocused();
    },
  },
  {
    name: 'no matches',
    shot: 'F',
    async go(page) {
      await board(page);
      const ribbon = new FilterRibbon(page);
      await page.setViewportSize({ width: 1280, height: 800 });
      await ribbon.choose('Species', 'Coho');
      await ribbon.set('Harvest', 'wild');
      await ribbon.set('Max driving distance', '2');
      await expect(new NoMatches(page).root()).toBeVisible();
    },
  },
  {
    name: 'loading',
    shot: 'F',
    async go(page) {
      await new HomePage(page).waitForeverForCatalog();
      await new HomePage(page).holdCatalog();
      await page.goto('/', { waitUntil: 'domcontentloaded' });
      await expect(new HomePage(page).skeletons().first()).toBeVisible();
    },
  },
  {
    name: 'load error',
    shot: 'F',
    async go(page, guards) {
      failing(guards);
      await new Connection(page).failCatalog(500);
      await new HomePage(page).open();
      await expect(new LoadError(page).retryButton()).toBeVisible();
    },
  },
  {
    name: 'offline at load',
    shot: 'F',
    async go(page, guards) {
      failing(guards);
      await new Connection(page).loseSignalWhileLoading();
      await new HomePage(page).open();
      await expect(new LoadError(page).message()).toContainText('You are offline.');
    },
  },
  {
    name: 'offline after load',
    shot: 'F',
    async go(page, guards) {
      guards.allowMessages.push('ERR_INTERNET_DISCONNECTED');
      await home(page);
      await new Connection(page).ready();
      await new Connection(page).goOffline();
      await expect(new OfflineIndicator(page).banner()).toBeVisible();
    },
  },
  {
    name: 'storage blocked',
    shot: 'F',
    async go(page, guards) {
      guards.allowMessages.push('filet: choices cannot be saved');
      await new SavedChoices(page).blockStorage();
      await home(page);
      await expect(new Notices(page).unsaved()).toBeVisible();
    },
  },
  {
    name: 'not found',
    shot: 'F',
    async go(page, guards) {
      guards.allowStatus.push(404);
      await page.goto('/no-such-page');
      await expect(new NotFoundPage(page).heading()).toBeVisible();
    },
  },
  // Traces to: L2-061.9
  {
    name: 'chat opening',
    shot: 'B',
    async go(page) {
      await installPromptApi(page, { availability: 'downloadable' });
      const chat = new ChatPage(page);
      await chat.open();
      await expect(chat.action('Download Gemini Nano')).toBeVisible();
      await expect(chat.action('Where’s the best coho for four?')).toBeEnabled();
    },
  },
  {
    name: 'chat comparison',
    shot: 'D',
    async go(page) {
      await installPromptApi(page, { availability: 'missing' });
      const chat = new ChatPage(page);
      await chat.open();
      await chat.action('Where’s the best coho for four?').click();
      await chat.action('Compare the top two').click();
      await expect(chat.latest()).toContainText('Sobeys');
    },
  },
];
