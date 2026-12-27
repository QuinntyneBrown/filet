// Review renders of shots A to F, app and mocks, at 360, 768, 1280 and 1440px in both themes.
//   npm run build && npx playwright test --config frontend/playwright.capture.config.ts
// The app renders go to docs/design-hill-climb/renders/app/ and the mock renders to test-results/review/mocks/.
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { test as plain, type Page } from '@playwright/test';
import { Calculator } from '../components/calculator.component';
import { Connection } from '../components/connection.component';
import { Dossier } from '../components/dossier.component';
import { Hero } from '../components/hero.component';
import { Leaderboard } from '../components/leaderboard.component';
import { PriceSource } from '../components/price-source.component';
import { Radar } from '../components/radar.component';
import { test } from '../fixtures/test';
import { ADONIS, LOBLAWS, VIEWS, WALMART, type View } from '../fixtures/views';
import { ComparePage } from '../pages/compare.page';
import { HomePage } from '../pages/home.page';
import { ListaPage } from '../pages/lista.page';
import { ReviewPage } from '../pages/review.page';

// The third item on the mock's ticket.
const ANGELOS = 'angelos-sushi-grade-atlantic-2799';
const root = path.resolve(__dirname, '../../..');
const APP = path.join(root, 'docs/design-hill-climb/renders/app');
const MOCKS = path.join(root, 'test-results/review/mocks');
const SIZES = [
  { width: 360, height: 740, long: 1600 },
  { width: 768, height: 1024, long: 1600 },
  { width: 1280, height: 860, long: 1500 },
  { width: 1440, height: 900, long: 1500 },
];

interface Shot {
  name: string;
  mock: string;
  long?: boolean;
  go(page: Page, guards: Parameters<View['go']>[1]): Promise<void>;
}

const view = (name: string) => VIEWS.find((v) => v.name === name)!.go;

const SHOTS: Shot[] = [
  { name: 'a', mock: 'pages/home/default', go: view('catch of the week') },
  {
    name: 'b',
    mock: 'pages/leaderboard/default',
    async go(page, guards) {
      await view('leaderboard')(page, guards);
      await new ReviewPage(page).bringUp(new Leaderboard(page).heading());
    },
  },
  {
    name: 'c',
    mock: 'pages/radar/default',
    async go(page, guards) {
      await view('store radar')(page, guards);
      await new ReviewPage(page).bringUp(new Radar(page).heading());
    },
  },
  {
    name: 'c-dossier',
    mock: 'dialogs/dossier/default',
    async go(page) {
      await new Dossier(page).open('loblaws-port-credit');
      await new Dossier(page).named('Loblaws').waitFor();
    },
  },
  {
    name: 'd-calculator',
    mock: 'pages/calculator/result-pack',
    async go(page, guards) {
      await view('leaderboard')(page, guards);
      const calculator = new Calculator(page);
      await calculator.chooseBasis('per pack');
      await calculator.fill('Price ($)', '4.99');
      await calculator.fill('Pack weight (g)', '113');
      await calculator.result().waitFor();
      await new ReviewPage(page).bringUp(calculator.root());
    },
  },
  {
    name: 'd-compare',
    mock: 'pages/compare/default',
    async go(page) {
      const compare = new ComparePage(page);
      await compare.seed([LOBLAWS, WALMART, ADONIS]);
      await compare.open();
      await compare.table().waitFor();
    },
  },
  { name: 'd-deal', mock: 'pages/deal/default', go: view('deal card') },
  {
    name: 'd-lista',
    mock: 'pages/lista/default',
    async go(page) {
      const lista = new ListaPage(page);
      await lista.seed([LOBLAWS, ADONIS, ANGELOS]);
      await lista.open();
      await lista.items().first().waitFor();
    },
  },
  { name: 'e', mock: 'pages/guide/default', long: true, go: view('guide') },
  {
    name: 'e-source',
    mock: 'dialogs/price-source/default',
    async go(page, guards) {
      await view('leaderboard')(page, guards);
      const board = new Leaderboard(page);
      await new ReviewPage(page).bringUp(board.heading());
      await new PriceSource(page).openFrom(new Hero(page).root());
      await new PriceSource(page).dialog().waitFor();
    },
  },
  {
    name: 'f-focus',
    mock: 'pages/leaderboard/focus-rings',
    long: true,
    async go(page, guards) {
      await view('leaderboard')(page, guards);
      const board = new Leaderboard(page);
      await new ReviewPage(page).bringUp(board.heading());
      await new ReviewPage(page).focusByKeyboard(board.ranked().first().getByRole('button', { name: /More/ }));
    },
  },
  { name: 'f-loading', mock: 'pages/home/loading', long: true, go: view('loading') },
  {
    name: 'f-load-error',
    mock: 'pages/home/error',
    async go(page, guards) {
      await view('load error')(page, guards);
    },
  },
  {
    name: 'f-no-matches',
    mock: 'pages/leaderboard/no-results',
    long: true,
    async go(page, guards) {
      const size = page.viewportSize()!;
      await view('no matches')(page, guards);
      // The state is reached in the wide layout; the render is framed at the review width.
      await page.setViewportSize(size);
      await new ReviewPage(page).bringUp(new Leaderboard(page).heading());
    },
  },
  {
    // The mock's premise: every flyer and counter price ran out last night.
    name: 'f-stale',
    mock: 'pages/home/empty',
    long: true,
    async go(page) {
      await page.clock.setFixedTime(new Date('2026-12-25T12:00:00-05:00'));
      const home = new HomePage(page);
      await home.serveCatalog((catalog) => {
        for (const offer of catalog.offers) offer.window = { from: '2026-12-01', to: '2026-12-24' };
      });
      await home.open();
      await new Hero(page).noDealMessage().waitFor();
    },
  },
];

for (const shot of SHOTS) {
  for (const size of SIZES) {
    for (const theme of ['light', 'dark'] as const) {
      const file = `${shot.name}-${size.width}-${theme}.jpg`;
      test(`app ${file}`, async ({ page, guards }) => {
        await new HomePage(page).chooseTheme(theme);
        await new HomePage(page).reduceMotion();
        await page.setViewportSize(size);
        await shot.go(page, guards);
        // Views that resize the window to reach their state come back to the review size.
        await page.setViewportSize(size);
        await new ReviewPage(page).capture(path.join(APP, file), shot.long ? size.long : undefined);
      });
      // The mocks are files on disk, outside the app's request guard.
      plain(`mock ${file}`, async ({ page }) => {
        await page.setViewportSize(size);
        await page.goto(`${pathToFileURL(path.join(root, 'docs/mocks', `${shot.mock}.html`))}?theme=${theme}&chrome=0`);
        await new ReviewPage(page).capture(path.join(MOCKS, file), shot.long ? size.long : undefined);
      });
    }
  }
}
