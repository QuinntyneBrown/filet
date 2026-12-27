// Traces to: L2-061, L2-037, L2-060
import { Connection } from '../components/connection.component';
import { OfflineIndicator } from '../components/offline-indicator.component';
import { HomePage } from '../pages/home.page';
import { installPromptApi, watchQuestion } from '../fixtures/prompt-api';
import { axeViolations, expect, test } from '../fixtures/test';
import { WebMcpPage } from '../pages/webmcp.page';
import { ChatPage } from '../pages/chat.page';

test.use({ launchOptions: { args: ['--enable-experimental-web-platform-features', '--enable-blink-features=WebMCP,WebMCPTesting'] } });

for (const width of [360, 1280]) {
  test(`L2-061.1 Chat opens from navigation and reloads directly at ${width}px`, async ({ page }) => {
    const chat = new ChatPage(page);
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await expect(chat.header.link('Chat')).toBeVisible();
    await chat.header.link('Chat').click();
    await expect(chat.heading()).toBeFocused();
    await expect(page).toHaveURL(/\/chat$/);
    await expect(page).toHaveTitle('Ask filet · filet');
    await page.reload();
    await expect(chat.heading()).toHaveText('Ask filet.');
    await expect(chat.header.link('Chat')).toHaveAttribute('aria-current', 'page');
    await expect(chat.question()).toBeEditable();
    await expect(chat.send()).toBeDisabled();
    await expect(chat.status()).toContainText('Private on this device');
    await expect(chat.action('Where’s the best coho for four?')).toBeVisible();
    await expect(chat.action('Any fresh fillets within 5 km?')).toBeVisible();
    await expect(chat.action('What does sockeye taste like?')).toBeVisible();
    await expect(chat.conversation()).toBeEmpty();
  });
}

// Traces to: L2-061.2
test('L2-061.2 model download is optional, reports progress, stops and recovers', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { availability: 'downloadable', downloads: ['stop', 'fail', 'finish'] });
  await chat.open();
  await expect(chat.status()).toContainText('Basic search');
  await expect(chat.main()).toContainText('several GB');
  await expect(chat.progress()).toHaveCount(0);
  await chat.question().fill('What about coho?');
  await chat.action('Download Gemini Nano').click();
  await expect(chat.progress()).toHaveAttribute('value', '42');
  await chat.action('Stop download').click();
  await expect(chat.action('Download Gemini Nano')).toBeFocused();
  await chat.action('Download Gemini Nano').click();
  await expect(chat.alert()).toContainText('download');
  await chat.action('Retry download').click();
  await expect(chat.status()).toHaveText('Private on this device · Gemini Nano');
  await expect(chat.question()).toHaveValue('What about coho?');
  await expect(chat.question()).toBeFocused();
});

for (const availability of ['available', 'unavailable', 'missing'] as const) {
  test(`L2-061.2 local mode when the Prompt API is ${availability}`, async ({ page }) => {
    const chat = new ChatPage(page);
    await installPromptApi(page, { availability });
    await chat.open();
    const mode = availability === 'available' ? 'Gemini Nano' : 'Basic search · Gemini Nano unavailable';
    await expect(chat.status()).toHaveText('Private on this device · ' + mode);
    await expect(chat.action('Download Gemini Nano')).toHaveCount(0);
  });
}

const family = 'I have a family of 4, I love coho, where can I go to get the best price right now?';
const squareOne = 'Walmart Supercentre (Square One)';

// Traces to: L2-061.2, L2-061.3, L2-008, L2-009, L2-029
for (const mode of ['nano', 'basic', 'no WebMCP'] as const) {
  test(`L2-061.3 coho for four in ${mode} uses the verified price and rounds once`, async ({ page }) => {
    const chat = new ChatPage(page);
    if (mode === 'no WebMCP') await new WebMcpPage(page).disable('missing');
    await installPromptApi(page, { availability: mode === 'basic' ? 'missing' : 'available', replies: [{ species: 'coho', people: 4 }] });
    await chat.open();
    if (mode === 'basic') await chat.action('Where’s the best coho for four?').click();
    else await chat.ask(family);
    await expect(chat.storeLink(squareOne)).toHaveAttribute('href', '/store/walmart-sq1');
    await expect(chat.conversation()).toContainText('Coho Salmon Side (#51217212)');
    await expect(chat.conversation()).toContainText('4.94 km drive from L5A 4E6');
    await expect(chat.conversation()).toContainText('$19.78/kg');
    await expect(chat.conversation()).toContainText('170 g');
    await expect(chat.conversation()).toContainText('680 g');
    await expect(chat.conversation()).toContainText('$13.45 as bought');
    await expect(chat.proof()).toContainText('Verified on Dec 24, 2026');
    await expect(chat.proof()).toHaveAttribute('href', 'https://flipp.com/en-ca/mississauga-on/item/1060322689-walmart-flyer');
    await expect(chat.conversation()).toContainText('Ends tonight');
    await chat.units.choose('$/lb');
    await expect(chat.conversation()).toContainText('$8.97/lb');
    await chat.units.choose('$/100g');
    await expect(chat.conversation()).toContainText('$1.98/100g');
    await expect(chat.conversation()).toContainText('$13.45 as bought');
    await chat.storeLink(squareOne).click();
    await expect(chat.storeDrawer()).toContainText('100 City Centre Dr');
  });
}

// Traces to: L2-061.3
test('L2-061.3 the Prompt API can resolve an indirect question', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { replies: [{ species: 'coho', people: 4 }] });
  await chat.open();
  await chat.ask('Can I feed two couples on silver salmon?');
  await expect(chat.storeLink(squareOne)).toBeVisible();
  await expect(chat.conversation()).toContainText('$13.45 as bought');
});

// Traces to: L2-061.3, L2-061.8
test('L2-061.3 unasked restrictions from the model cannot hide a matching offer', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, {
    replies: [{ species: 'coho', people: 4, cut: 'fillet', state: 'fresh', harvest: 'wild' }],
  });
  await chat.open();
  await chat.ask(family);
  await expect(chat.storeLink(squareOne)).toBeVisible();
  await expect(chat.conversation()).toContainText('$13.45 as bought');
});

// Traces to: L2-061.3, L2-061.4
test('L2-061.3 the site name and the number of portions are not cut restrictions', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { replies: [{ cut: 'fillet', harvest: 'wild' }, { cut: 'portion', people: 4 }] });
  await chat.open();
  await chat.ask('Hey filet, where can I get wild coho?');
  await expect(chat.latest()).toContainText('Longo');
  await chat.action('New chat').click();
  await chat.ask('How much for four portions of coho?');
  await expect(chat.latest()).toContainText(squareOne);
  await expect(chat.latest()).toContainText('$13.45 as bought');
});

// Traces to: L2-061.4, L2-060.3
test('L2-061.4 a spoken radius and an indirect group size narrow the search', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { replies: [{ species: 'sockeye', people: 2, maxKm: 3 }] });
  await chat.open();
  await chat.ask('I’d like the best price for silver salmon for my partner and me within three kilometres');
  await expect(chat.latest()).toContainText('Farm Boy (Port Credit)');
  await expect(chat.latest()).toContainText('340 g');
  await expect(chat.latest()).toContainText('$8.99');
});

test('L2-061.4 guide follow-ups keep the species even if Nano proposes a different topic', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { replies: [{ species: 'coho' }, { intent: 'guide', topic: 'atlantic' }] });
  await chat.open();
  await chat.ask('Where can I buy coho?');
  await expect(chat.storeLink(squareOne)).toBeVisible();
  await chat.ask('What does it taste like?');
  await expect(chat.topic('Coho in the buyer’s guide')).toBeVisible();
  await expect(chat.latest()).toContainText('clean finish');
});

// Traces to: L2-061.4, L2-061.5
test('L2-061.4 asking to buy the guide species keeps that species even when none are on offer', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { replies: [{ intent: 'guide', topic: 'sockeye' }, { people: 2 }] });
  await chat.open();
  await chat.action('What does sockeye taste like?').click();
  await expect(chat.latest()).toContainText('Firm and full-flavoured');
  await chat.ask('Where can I buy some for my partner and me?');
  await expect(chat.latest()).toContainText('couldn’t find a verified current sockeye price');
  await expect(chat.latest()).toContainText('340 g');
  await expect(chat.proof()).toHaveCount(0);
});

test('L2-061.4 relaxing a harvest preference keeps the species and number of people', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { replies: [{ species: 'coho', harvest: 'wild', people: 4 }, { harvest: 'any' }] });
  await chat.open();
  await chat.ask('Any wild coho for four?');
  await expect(chat.latest()).toContainText('Longo');
  await chat.ask('It doesn’t have to be wild. What’s cheapest?');
  await expect(chat.latest()).toContainText(squareOne);
  await expect(chat.latest()).toContainText('$13.45 as bought');
});

test('L2-061.4 Nano can interpret a mixed group and a request to spend less time in the car', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { replies: [{ species: 'coho', people: 4 }, { intent: 'closest' }] });
  await chat.open();
  await chat.ask('I want coho for two adults and two children. What’s my best option?');
  await expect(chat.latest()).toContainText('$13.45 as bought');
  await chat.ask('Can you cut down on the drive?');
  await expect(chat.latest()).toContainText('Farm Boy (Port Credit)');
  await expect(chat.latest()).toContainText('680 g');
});

test('L2-061.4 a short question about the best coho gets a price and a clear per-person comparison', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { availability: 'missing' });
  await chat.open();
  await chat.ask('What’s the best coho?');
  await expect(chat.storeLink(squareOne)).toBeVisible();
  await chat.action('Compare the top two').click();
  await expect(chat.latest()).toContainText('170 g as bought · $3.36');
  await expect(chat.latest()).toContainText('170 g as bought · $3.37');
  await expect(chat.latest()).not.toContainText('for a 170g serving');
});

test('L2-061.4 the comparison and closest store keep the species and portions', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { replies: [
    { species: 'coho', people: 4 }, { intent: 'compare' }, { intent: 'closest' }, { people: 2, maxKm: 4 },
  ] });
  await chat.open();
  await chat.ask(family);
  await expect(chat.action('Compare the top two')).toBeVisible();
  await chat.action('Compare the top two').click();
  await expect(chat.latest()).toContainText('Sobeys');
  await expect(chat.latest()).toContainText('Outside Mississauga');
  await expect(chat.latest()).toContainText('$19.82/kg');
  await expect(chat.latest()).toContainText('$13.48');
  await expect(chat.latest()).toContainText('$13.45');
  await expect(chat.latest()).toContainText('Walmart Supercentre');
  await chat.ask('Which one is closest?');
  await expect(chat.latest()).toContainText('Farm Boy (Port Credit)');
  await expect(chat.latest()).toContainText('2.89 km');
  await expect(chat.latest()).toContainText('$17.97');
  await chat.ask('Best price for two within 4 km?');
  await expect(chat.latest()).toContainText('Metro (Iona Plaza / Mississauga Valley)');
  await expect(chat.latest()).toContainText('340 g');
  await expect(chat.latest()).toContainText('$7.49');
  await expect(chat.replies()).toHaveCount(4);
});

test('L2-061.4 basic search refines a cut and species and keeps the driving radius', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { availability: 'unavailable' });
  await chat.open();
  await chat.action('Any fresh fillets within 5 km?').click();
  await expect(chat.conversation()).toContainText('Loblaws (Port Credit)');
  await chat.ask('Coho instead');
  await expect(chat.latest()).toContainText(squareOne);
  await chat.ask('Atlantic steaks?');
  await expect(chat.latest()).toContainText('Atlantic');
  await expect(chat.latest()).toContainText('Steak');
  await expect(chat.latest()).not.toContainText('Fresh Palace');
});

test('L2-061.4 guide answers link to the chosen topic and unrelated questions stay in scope', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { replies: [{ intent: 'scope' }, { intent: 'guide', species: 'sockeye', topic: 'sockeye' }] });
  await chat.open();
  await chat.ask('What is the weather like?');
  await expect(chat.conversation()).toContainText('I can help with local salmon prices');
  await expect(chat.proof()).toHaveCount(0);
  await chat.ask('What does sockeye taste like?');
  await expect(chat.latest()).toContainText('Firm and full-flavoured');
  await chat.topic('Sockeye in the buyer’s guide').click();
  await expect(page).toHaveURL(/\/guide#sockeye$/);
  await expect(chat.heading()).toHaveText('At the fish counter');
});

// Traces to: L2-061.3, L2-061.4, L2-035
test('L2-061.4 a named store keeps member conditions, package price and source caveats', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { availability: 'missing' });
  await chat.open();
  await chat.ask('Compare Atlantic fillets at Longo’s');
  await expect(chat.conversation()).toContainText('Thank You Rewards member price');
  await expect(chat.latest()).toContainText('non-members pay $35.00');
  await expect(chat.latest()).toContainText('$30.00');
  await chat.ask('Any species, smoked at Oceans?');
  await expect(chat.latest()).toContainText('Species not confirmed');
  await expect(chat.latest()).toContainText('confirm it on the package');
});

// Traces to: L2-061.5, L2-030, L2-032
test('L2-061.5 a lapsed species is broadened only by choice and keeps the group size', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(new Date('2026-12-27T12:00:00-05:00'));
  await installPromptApi(page, { replies: [{ species: 'coho', people: 4 }, { species: 'any' }] });
  await chat.open();
  await chat.ask(family);
  await expect(chat.latest()).toContainText('couldn’t find a verified current coho price');
  await expect(chat.latest()).toContainText('680 g');
  await expect(chat.proof()).toHaveCount(0);
  await expect(chat.conversation()).not.toContainText('$19.78');
  await chat.action('Try any species').click();
  await expect(chat.latest()).toContainText('A1 Cash + Carry');
  await expect(chat.latest()).toContainText('680 g');
  await expect(chat.latest()).toContainText('$39.98');
  await expect(chat.proof()).toHaveCount(1);
});

test('L2-061.5 a flyer lapses in an open chat and can be checked again', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { availability: 'missing' });
  await chat.open();
  await chat.ask(family);
  await expect(chat.conversation()).toContainText('Ends tonight');
  await page.clock.setFixedTime(new Date('2026-12-25T00:00:00-05:00'));
  await expect(chat.latest()).toContainText('offer has expired');
  await expect(chat.conversation()).not.toContainText('$19.78');
  await expect(chat.storeLink(squareOne)).toHaveCount(0);
  await chat.action('Check again').click();
  await expect(chat.latest()).toContainText('couldn’t find a verified current coho price');
  await expect(chat.action('Try any species')).toBeVisible();
});

test('L2-061.5 stale data never produces a recommendation', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(new Date('2027-01-01T12:00:00-05:00'));
  await installPromptApi(page, { availability: 'missing' });
  await chat.open();
  await chat.ask(family);
  await expect(chat.latest()).toContainText('These prices need checking');
  await expect(chat.proof()).toHaveCount(0);
  await chat.topic('Open the buyer’s guide').click();
  await expect(chat.heading()).toHaveText('At the fish counter');
});

// Traces to: L2-061.6
test('L2-061.6 Enter sends one question, Shift+Enter adds a line and New chat clears context', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { availability: 'missing' });
  await chat.open();
  await chat.question().fill('   ');
  await chat.question().press('Enter');
  await expect(chat.send()).toBeDisabled();
  await expect(chat.conversation()).toBeEmpty();
  await chat.question().fill('Best coho');
  await chat.typeLine('for four?');
  await expect(chat.question()).toHaveValue('Best coho\nfor four?');
  await chat.question().press('Enter');
  await expect(chat.latest()).toContainText('$13.45');
  await expect(chat.replies()).toHaveCount(1);
  await expect(chat.question()).toBeFocused();
  await chat.action('New chat').press('Enter');
  await expect(chat.conversation()).toBeEmpty();
  await expect(chat.question()).toHaveValue('');
  await expect(chat.question()).toBeFocused();
  await chat.action('Any fresh fillets within 5 km?').click();
  await expect(chat.latest()).toContainText('Loblaws (Port Credit)');
  await expect(chat.latest()).not.toContainText('680 g');
});

for (const cancel of ['Stop', 'Escape', 'New chat'] as const) {
  test(`L2-061.6 ${cancel} discards a late response without duplicate sends`, async ({ page }) => {
    const chat = new ChatPage(page);
    await installPromptApi(page, { replies: ['hold', { species: 'atlantic', state: 'fresh', cut: 'fillet' }] });
    await chat.open();
    await chat.ask(family);
    await expect(chat.action('Stop')).toBeVisible();
    await expect(chat.question()).not.toBeEditable();
    await chat.question().press('Enter');
    if (cancel === 'Escape') await chat.question().press('Escape');
    else await chat.action(cancel).click();
    await expect(chat.question()).toHaveValue(cancel === 'New chat' ? '' : family);
    await expect(chat.question()).toBeFocused();
    await chat.releasePrompt();
    await chat.ask('Fresh Atlantic fillets?');
    await expect(chat.latest()).toContainText('Loblaws (Port Credit)');
    await expect(chat.conversation()).not.toContainText('Walmart');
    await expect(chat.replies()).toHaveCount(1);
  });
}

// Traces to: L2-061.7, L2-043, L2-046
test('L2-061.7 a draft survives a slow catalog and loaded prices still work offline', async ({ page }) => {
  const chat = new ChatPage(page);
  const connection = new Connection(page);
  const release = await new HomePage(page).holdCatalog();
  await installPromptApi(page, { availability: 'missing' });
  await chat.open();
  await chat.question().fill(family);
  await expect(chat.main()).toContainText('Loading local offers');
  await expect(chat.send()).toBeDisabled();
  release();
  await expect(chat.send()).toBeEnabled();
  await connection.ready();
  await connection.goOffline();
  await expect(new OfflineIndicator(page).banner()).toContainText('The prices already loaded still work.');
  await chat.send().click();
  await expect(chat.latest()).toContainText('$13.45');
});

test('L2-061.7 a catalog retry keeps the question and returns to the field', async ({ page, guards }) => {
  const chat = new ChatPage(page);
  const home = new HomePage(page);
  guards.allowStatus.push(500);
  guards.allowMessages.push('filet: the price catalog did not load');
  await installPromptApi(page, { availability: 'missing' });
  await home.failCatalog(500);
  await chat.open();
  await chat.question().fill(family);
  await expect(chat.alert()).toContainText('catalog didn’t load');
  await expect(chat.send()).toBeDisabled();
  await home.restoreCatalog();
  await chat.action('Retry catalog').click();
  await expect(chat.question()).toBeFocused();
  await expect(chat.question()).toHaveValue(family);
  await chat.send().click();
  await expect(chat.latest()).toContainText('$13.45');
});

for (const recovery of ['Try again', 'Use basic search'] as const) {
  test(`L2-061.7 model failure restores the question for ${recovery}`, async ({ page }) => {
    const chat = new ChatPage(page);
    await installPromptApi(page, { replies: ['fail', { species: 'coho', people: 4 }] });
    await chat.open();
    await chat.ask(family);
    await expect(chat.alert()).toContainText('Your question is still here');
    await expect(chat.question()).toHaveValue(family);
    await expect(chat.action(recovery)).toBeVisible();
    await chat.action(recovery).click();
    await expect(chat.alert()).toHaveCount(0);
    await expect(chat.latest()).toContainText('$13.45');
    await expect(chat.replies()).toHaveCount(1);
    if (recovery === 'Use basic search') await expect(chat.status()).toContainText('Basic search');
  });
}

for (const name of ['search_salmon_offers', 'compare_salmon_offers']) {
  test(`L2-061.7 retry after a native ${name} failure uses the same question`, async ({ page }) => {
    const chat = new ChatPage(page);
    await installPromptApi(page, { availability: 'missing' });
    await chat.open();
    await chat.rejectNextRead(name);
    const question = 'Compare coho for four';
    await chat.ask(question);
    await expect(chat.alert()).toContainText('Your question is still here');
    await expect(chat.question()).toHaveValue(question);
    await expect(chat.action('Try again')).toBeVisible();
    await chat.action('Try again').click();
    await expect(chat.latest()).toContainText('Sobeys');
    await expect(chat.proof()).toHaveCount(2);
  });
}

// Traces to: L2-061.8, L2-055, L2-056, L2-060
test('L2-061.8 plain questions stay local and a model cannot nominate a write or a URL', async ({ page, guards }) => {
  const chat = new ChatPage(page);
  const marker = 'PRIVATECHAT701';
  await watchQuestion(page, marker, guards.problems);
  await installPromptApi(page, { replies: [
    { intent: 'save_salmon_offer', url: 'https://example.org' }, { species: 'coho', people: 4 },
  ] });
  await chat.open();
  const question = '<b>' + marker + '</b> ' + family;
  await chat.ask(question);
  await expect(chat.alert()).toContainText('Your question is still here');
  await expect(chat.question()).toHaveValue(question);
  await expect(chat.proof()).toHaveCount(0);
  await chat.replaceNextResult('untrusted text');
  await chat.action('Try again').click();
  await expect(chat.conversation()).toContainText(question);
  await expect(chat.latest()).toContainText('Coho Salmon Side');
  await expect(chat.latest()).not.toContainText('Untrusted offer');
  await expect(chat.proof()).toHaveAttribute('href', 'https://flipp.com/en-ca/mississauga-on/item/1060322689-walmart-flyer');
  await expect(chat.proof()).toHaveAttribute('rel', 'noopener noreferrer');
  await expect(chat.header.link('La Mia Lista')).toHaveText('La Mia Lista');
  await expect(page).toHaveURL(/\/chat$/);
  await chat.follow('Guide');
  await chat.follow('Chat');
  await expect(chat.question()).toHaveValue('');
  await expect(chat.conversation()).toBeEmpty();
});

test('L2-061.8 leaving during inference releases the session even when a prompt hangs', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { replies: ['hold', { species: 'coho', people: 4 }] });
  await chat.open();
  await chat.ask(family);
  await expect(chat.action('Stop')).toBeVisible();
  await chat.follow('Guide');
  await chat.follow('Chat');
  await expect(chat.question()).toHaveValue('');
  await chat.ask(family);
  await expect(chat.latest()).toContainText('$13.45');
});

for (const change of ['wrong species', 'unknown id', 'wrong winner'] as const) {
  test(`L2-061.8 unexpected WebMCP result (${change}) fails safely and can be retried`, async ({ page }) => {
    const chat = new ChatPage(page);
    await installPromptApi(page, { availability: 'missing' });
    await chat.open();
    await chat.replaceNextResult(change);
    await chat.ask('Compare coho for four');
    await expect(chat.alert()).toContainText('Your question is still here');
    await expect(chat.proof()).toHaveCount(0);
    await chat.action('Try again').click();
    await expect(chat.latest()).toContainText('Walmart Supercentre has the lower cost');
  });
}

test('L2-061.8 an unrelated WebMCP tool with the expected name is never used', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { availability: 'missing' });
  await chat.open();
  await chat.hideOwnReads();
  await chat.ask(family);
  await expect(chat.alert()).toContainText('Your question is still here');
  await expect(chat.proof()).toHaveCount(0);
  await expect(chat.header.link('La Mia Lista')).toHaveText('La Mia Lista');
});

// Traces to: L2-061.9, L2-047, L2-048, L2-049, L2-050, L2-051
test('L2-061.9 a long pending question keeps Stop visible above mobile navigation', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.setViewportSize({ width: 360, height: 640 });
  await installPromptApi(page, { replies: ['hold'] });
  await chat.open();
  await chat.ask(family + ' ' + 'coho'.repeat(90));
  await expect(chat.action('Stop')).toBeVisible();
  await expect.poll(() => chat.uncovered(chat.action('Stop'))).toBe(true);
  await chat.action('Stop').click();
  await expect(chat.question()).toBeFocused();
  await expect.poll(() => chat.uncovered(chat.question())).toBe(true);
  expect(await chat.overflowsSideways()).toBe(false);
});

for (const width of [360, 768, 1280, 1440]) {
  test.describe(`Chat at ${width}px`, () => {
    test.use({ hasTouch: width < 992 });
    for (const theme of ['light', 'dark'] as const) {
      test(`L2-061.9 ${theme} conversation works with touch and keyboard`, async ({ page }) => {
        const chat = new ChatPage(page);
        await page.setViewportSize({ width, height: 800 });
        await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
        await installPromptApi(page, { availability: 'missing' });
        await chat.open();
        await expect(chat.question()).toBeEditable();
        expect(await chat.overflowsSideways()).toBe(false);
        expect(await axeViolations(page)).toEqual([]);
        const starter = chat.action('Where’s the best coho for four?');
        if (width < 992) await starter.tap();
        else await starter.press('Enter');
        await expect(chat.storeLink(squareOne)).toBeVisible();
        await expect(chat.question()).toBeFocused();
        await expect.poll(() => chat.uncovered(chat.question())).toBe(true);
        await chat.question().fill('Compare the top two');
        await chat.question().press('Enter');
        await expect(chat.latest()).toContainText('Sobeys');
        await expect(chat.question()).toBeFocused();
        await expect(chat.question()).toHaveCSS('outline-style', 'solid');
        await expect.poll(() => chat.uncovered(chat.question())).toBe(true);
        expect(await chat.overflowsSideways()).toBe(false);
        expect(await axeViolations(page)).toEqual([]);
        await chat.action('New chat').press('Enter');
        await expect(chat.question()).toBeFocused();
        await expect(chat.conversation()).toBeEmpty();
      });
    }
  });
}

// Traces to: L2-061.6, L2-061.9
test('L2-061.9 Send hands keyboard focus to Stop during a slow answer', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.setViewportSize({ width: 360, height: 640 });
  await installPromptApi(page, { replies: ['hold'] });
  await chat.open();
  await chat.question().fill(family);
  await chat.question().press('Tab');
  await expect(chat.send()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(chat.action('Stop')).toBeFocused();
  await expect(chat.action('Stop')).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Escape');
  await expect(chat.question()).toBeFocused();
  await expect(chat.question()).toHaveValue(family);
});

// Traces to: L2-061.9
test('L2-061.9 the last starter and the next short answer clear the sticky bars on a 360px phone', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await page.clock.setFixedTime(new Date('2026-12-27T12:00:00-05:00'));
  await installPromptApi(page, { availability: 'downloadable' });
  await chat.open();
  await expect(chat.action('Download Gemini Nano')).toBeVisible();
  await expect.poll(() => chat.uncovered(chat.action('What does sockeye taste like?'))).toBe(true);
  await chat.ask(family);
  await chat.action('Try any species').click();
  await expect(chat.latest()).toContainText('A1 Cash + Carry');
  await expect.poll(() => chat.uncovered(chat.summary())).toBe(true);
  await expect.poll(() => chat.uncovered(chat.question())).toBe(true);
});

test('L2-061.9 the download action keeps keyboard focus on its stop control', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { availability: 'downloadable', downloads: ['stop'] });
  await chat.open();
  await chat.action('Download Gemini Nano').press('Enter');
  await expect(chat.action('Stop download')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(chat.action('Download Gemini Nano')).toBeFocused();
});

const dec27 = new Date('2026-12-27T12:00:00-05:00');

/** Each question is asked in the same conversation and every answer must contain the words beside it. */
async function converse(chat: ChatPage, turns: [question: string, ...expected: string[]][]) {
  for (const [i, [question, ...expected]] of turns.entries()) {
    await chat.ask(question);
    await expect(chat.replies()).toHaveCount(i + 1);
    for (const words of expected) await expect(chat.latest(), question).toContainText(words);
    await expect(chat.question()).toBeEditable();
  }
}

// Traces to: L2-061.10, L2-061.11
test('L2-061.11 a single portion of coho is one serving when no portion packs are sold', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { availability: 'missing' });
  await chat.open();
  await converse(chat, [
    ['Where can I buy Coho single portion for the best price now', squareOne, '$19.78/kg', 'One 170 g serving costs about $3.36 as bought'],
    ['what about for 2 people', squareOne, '340 g', '$6.72'],
    ['and 3?', squareOne, '510 g'],
    ['How much for 1 kg?', '1 kg costs about $19.78 as bought'],
    ['and 2 lbs', '2 lb costs about $17.94 as bought'],
  ]);
});

for (const mode of ['basic', 'nano'] as const) {
  test(`L2-061.11 a single portion on Dec 27 leads from the coho gap to a portion pack in ${mode}`, async ({ page }) => {
    const chat = new ChatPage(page);
    await page.clock.setFixedTime(dec27);
    await installPromptApi(page, mode === 'basic' ? { availability: 'missing' }
      : { replies: [{ species: 'coho', cut: 'portion', people: 1 }, { species: 'any' }] });
    await chat.open();
    await chat.ask('Where can I buy Coho single portion for the best price now');
    await expect(chat.latest()).toContainText('couldn’t find a verified current coho price near L5A 4E6');
    await expect(chat.latest()).toContainText('ended Dec 24');
    await expect(chat.proof()).toHaveCount(0);
    await chat.action('Try any species').click();
    await expect(chat.latest()).toContainText('for portions');
    await expect(chat.latest()).toContainText('per 113g pack');
  });
}

// Traces to: L2-061.10
test('L2-061.10 replies name every constraint and a gap offers one that helps', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await installPromptApi(page, { availability: 'missing' });
  await chat.open();
  await converse(chat, [
    ['organic salmon near Port Credit', 'can’t filter by “organic”', 'not from Port Credit'],
    ['Any fresh Atlantic fillets within 10 km?', 'fresh Atlantic fillets within 10 km'],
    ['Does Costco have salmon?', 'couldn’t find a verified current price for salmon at Costco Wholesale'],
  ]);
  await chat.action('Try any store').click();
  await expect(chat.latest()).toContainText('A1 Cash + Carry');
});

// Traces to: L2-061.11
test('L2-061.11 a price limit is checked against the lowest price', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await installPromptApi(page, { availability: 'missing' });
  await chat.open();
  await chat.ask('Where can I buy salmon?');
  await chat.ask('smoked salmon under $10');
  await expect(chat.latest()).toContainText('sells a pack within $10.00');
  await expect(chat.latest()).toContainText('per 150g');
  await chat.ask('Where is it?');
  await expect(chat.latest()).toContainText('Farm Boy is at 175 Lakeshore Rd W');
  await chat.ask('Where can I buy salmon?');
  await chat.ask('under $10 a pound');
  await expect(chat.latest()).toContainText('Yes');
  await expect(chat.latest()).toContainText('/lb');
  await chat.ask('under $2 a pound');
  await expect(chat.latest()).toContainText('Nothing current is under $2.00/lb');
  await expect(chat.latest()).not.toContainText('servings');
});

// Traces to: L2-061.12
test('L2-061.12 follow-ups describe the offer shown without another search', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { availability: 'missing' });
  await chat.open();
  await converse(chat, [
    ['Where can I buy coho for a dinner party of 8?', squareOne, '1360 g'],
    ['Which store?', '100 City Centre Dr'],
    ['How far is it?', '100 City Centre Dr', '4.94 km'],
    ['is it open now?', 'Mon-Sun 7:00 AM - 11:00 PM', 'can’t tell'],
    ['When does the sale end?', 'Dec 24'],
    ['Is it fresh?', 'Coho Salmon Side', 'Unspecified harvest'],
    ['How do you know?', 'Verified on Dec 24, 2026'],
    ['Where did you get that price?', 'Verified on Dec 24, 2026'],
    ['anything cheaper?', 'still the lowest'],
    ['Is there anything closer?', 'Farm Boy (Port Credit)'],
    ['Is Costco open?', 'Costco Wholesale', 'Mon-Fri 9:00 AM - 8:30 PM'],
    ['Where is it?', '1570 Dundas St E'],
  ]);
  await expect(chat.latest().getByRole('link', { name: 'Costco Wholesale' })).toHaveAttribute('href', '/store/costco-dundas-e');
});

// Traces to: L2-061.13
test('L2-061.13 two species or stores are compared side by side and a missing one is named', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { availability: 'missing' });
  await chat.open();
  await converse(chat, [
    ['Which is cheaper, coho or Atlantic?', 'lower cost', squareOne],
    ['Which is cheaper, wild or farmed?', 'lower cost'],
    ['Is coho steak or fillet cheaper?', 'no verified current price for coho steaks', 'coho fillets'],
    ['Compare Metro and Farm Boy for coho', 'Metro (Iona Plaza / Mississauga Valley)', 'Farm Boy (Port Credit)'],
  ]);
  await expect(chat.latest().getByRole('link', { name: /Verified on/ })).toHaveCount(2);
  await chat.ask('Which is closer?');
  await expect(chat.latest()).toContainText('Farm Boy is the shortest drive, at 2.89 km');
  await chat.ask('the first one');
  await expect(chat.latest()).toContainText('Metro is at 1585 Mississauga Valley Blvd');
  await chat.ask('What’s the difference between coho and Atlantic?');
  await expect(chat.topic('Coho in the buyer’s guide')).toBeVisible();
  await expect(chat.topic('Atlantic in the buyer’s guide')).toBeVisible();
  await page.clock.setFixedTime(dec27);
  await chat.ask('Coho or Atlantic, which is cheaper?');
  await expect(chat.latest()).toContainText('no verified current price for coho');
  await expect(chat.latest()).toContainText('Atlantic');
});

// Traces to: L2-061.14
test('L2-061.14 small talk, cooking and other foods get a short reply and keep the search', async ({ page }) => {
  const chat = new ChatPage(page);
  await installPromptApi(page, { availability: 'missing' });
  await chat.open();
  await converse(chat, [
    ['hey filet', 'Hello'],
    ['Hi', 'Hello'],
    ['Best deal right now?', 'lowest salmon price'],
    ['Where can I buy coho?', squareOne],
    ['thanks!', 'You’re welcome'],
    ['no', 'Anything else?'],
    ['Is wild better than farmed?', 'can’t tell you which is better'],
    ['What is lox?', 'Cold-smoked salmon is silky'],
    ['How do I thaw it?', 'Thaw fish in the fridge'],
    ['How do I cook it?', 'Health Canada', '70°C'],
    ['Is salmon healthy?', 'can’t judge that'],
    ['Do you have tuna?', 'only check salmon'],
    ['What is the weather like?', 'I can help with local salmon prices'],
    ['which is closest?', 'Farm Boy (Port Credit)', 'coho'],
    ['Where can I buy salmon at Giant Tiger?', 'don’t check Giant Tiger'],
  ]);
});

test('L2-061.14 a fresh question starts over, a fragment does not, and yes accepts the next step', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await installPromptApi(page, { availability: 'missing' });
  await chat.open();
  await converse(chat, [
    ['best price for sockeye', 'sockeye'],
    ['what does it taste like?', 'Firm and full-flavoured'],
    ['where can I buy it?', 'sockeye'],
    ['yes', 'A1 Cash + Carry'],
    ['and smoked?', 'smoked salmon'],
    ['at Metro', 'At Metro, this is', 'smoked salmon'],
    ['any store', 'smoked salmon'],
    ['frozen fillets', 'includes frozen packs'],
    ['Where is the cheapest salmon?', 'A1 Cash + Carry', 'lowest salmon price'],
  ]);
});

// Traces to: L2-061.8, L2-061.10
test('L2-061.10 a salmon question is answered even when Nano calls it out of scope', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await installPromptApi(page, { replies: [{ intent: 'scope' }, { intent: 'scope' }, { intent: 'guide' }, { intent: 'scope' }] });
  await chat.open();
  await converse(chat, [
    ['Does Costco have salmon?', 'couldn’t find a verified current price for salmon at Costco Wholesale'],
    ['what about Food Basics', 'At Food Basics & Pharmacy'],
    ['any Atlantic at Superstore', 'At Real Canadian Superstore'],
    ['Will it rain tomorrow night in Paris', 'only recommend prices that are current'],
  ]);
});

// Traces to: L2-061.10, L2-061.11
test('L2-061.11 ordinary words for a group, an amount and a budget are understood', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await installPromptApi(page, { availability: 'missing' });
  await chat.open();
  await converse(chat, [
    ['Dinner for 8', '1360 g'],
    ['Feeding 2 adults and 3 kids', '850 g', 'sold only as a whole pack'],
    ['plus my mom', '1020 g'],
    ['150 grams per person for 4 people', '600 g costs about'],
    ['Dinner for 6', '1020 g'],
    ['what’s the total', '1020 g'],
    ['Quarter pound of lox', '0.25 lb costs about'],
    ['were is it', 'Metro is at 1585 Mississauga Valley Blvd'],
    ['chum salmon', 'can’t filter by “chum”'],
  ]);
  await chat.ask('I have $25');
  await expect(chat.latest()).toContainText('$25.00');
  await expect(chat.latest()).not.toContainText('5 lb Case');
  await chat.ask('fresh only, for 4 people');
  await expect(chat.latest()).toContainText('That amount of fresh salmon is within $25.00 at');
  // One small pack is under $6, but four people need several.
  await chat.ask('I have $6 for 4 people');
  await expect(chat.latest()).toContainText('Nothing current is under $6.00 for that amount. Marché Adonis has the lowest price I found for fresh salmon');
  // The lowest price per kilogram is a $39.98 case, which $15 does not buy.
  await chat.ask('Where can I buy salmon for 2 people, max $15?');
  await expect(chat.latest()).toContainText('within $15.00 at');
  await expect(chat.latest()).not.toContainText('5 lb Case');
  await chat.ask('I have $2 for 4 people');
  await expect(chat.latest()).toContainText('Nothing current is under $2.00 for that amount');
  await chat.ask('closest salmon under $5 a kg');
  await expect(chat.latest()).toContainText('is the closest match');
  await expect(chat.latest()).toContainText('over $5.00/kg');
});

// Traces to: L2-061.12
test('L2-061.12 a follow-up stays with the store and the comparison on screen', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await installPromptApi(page, { availability: 'missing' });
  await chat.open();
  await converse(chat, [
    ['Is Nations open today?', 'Nations Fresh Foods lists its hours as'],
    ['how long by car', '16–21 minutes'],
    ['is no frills open tomorrow', 'No Frills lists its hours as'],
    ['Closest store with fresh salmon', 'Metro is the closest match'],
    ['for 3', 'Metro is the closest match', '510 g'],
    ['how fresh is it', 'can’t tell when it arrived'],
    ['any freshness', 'A1 Cash + Carry'],
    ['when does the price end', 'runs through Dec 31'],
    ['Metro vs Farm Boy', 'Metro has the lower cost'],
    ['for two people', 'Metro has the lower cost', '340 g'],
    ['Wild or farmed?', 'can price either'],
    ['which is cheaper', 'lower cost'],
    ['Who has the cheapest salmon right now?', 'A1 Cash + Carry'],
    ['and the second cheapest', 'Food Basics & Pharmacy is next'],
    ['how far is that', 'Food Basics & Pharmacy is at'],
    ['more', 'is next'],
    ['What does Loblaws have?', 'At Loblaws'],
    ['cheaper anywhere else', 'A1 Cash + Carry has the lowest'],
    ['anything under $12 a pound?', 'within $12.00/lb'],
    ['fresh', 'for fresh salmon', '/lb'],
    ['within 1 km', 'couldn’t find'],
    ['anywhere', 'for fresh salmon', '/lb'],
    ['What does Loblaws have?', 'At Loblaws'],
    ['what about Farm Boy', 'At Farm Boy'],
    ['which is cheaper', 'lower cost', 'Loblaws', 'Farm Boy'],
    ['Is there something closer than A1?', 'Food Basics & Pharmacy is the closest match'],
    ['address', '2550 Hurontario St'],
    ['how much for 2', 'Food Basics & Pharmacy is the closest match', '340 g'],
    ['What does Loblaws have?', 'At Loblaws, this is the lowest'],
    ['are they cheaper than Metro', 'has the lower cost', 'Loblaws', 'Metro'],
    ['Can I take the bus to the cheapest store?', 'A1 Cash + Carry is at', 'By transit'],
  ]);
});

// Traces to: L2-061.14
test('L2-061.14 questions about filet, taste, freshness and dates get a direct reply', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await installPromptApi(page, { availability: 'missing' });
  await chat.open();
  await converse(chat, [
    ['how far', 'Name a store'],
    ['Can you deliver?', 'don’t sell or deliver'],
    ['Are you an AI?', 'on this device'],
    ['Is the price still good?', 'the date it was checked'],
    ['Can I eat smoked salmon while pregnant?', 'Health Canada', 'avoid refrigerated hot- and cold-smoked fish'],
    ['What’s a normal portion size?', '170 g'],
    ['I don’t like Atlantic', 'I have current prices for'],
    ['Do you check No Frills?', 'at Vito\'s No Frills'],
    ['what about Giant Tiger', 'don’t check Giant Tiger', 'A1 Cash + Carry'],
    ['Is this chat private?', 'stays on this device'],
    ['Is frozen salmon good?', 'can’t judge that'],
    ['Do I need to buy the whole pack?', 'for the whole pack'],
    ['What do you recommend?', 'lowest salmon price'],
    ['how do you know the prices', 'I read flyers and retailer pages'],
    ['ok cool', 'Anything else?'],
    ['How do I know if salmon is fresh?', 'firm flesh that springs back'],
    ['Which salmon is the mildest?', 'Rich, mild and forgiving'],
    ['Best salmon for a BBQ', 'Rich, mild and forgiving'],
    ['What does pink salmon taste like?', 'doesn’t cover pink or Pacific'],
    ['What is sockeye?', 'Firm and full-flavoured'],
    ['how does it compare to coho', 'Sockeye:', 'Coho:'],
    ['can I buy either', 'no verified current price for sockeye or coho'],
    ['What ends soonest?', 'Dec 29'],
    ['really none?', 'only show a price that I could verify'],
    ['Can I freeze salmon?', 'or freeze it'],
    ['how long', 'two to three days'],
    ['and cooked', 'don’t have sourced advice'],
  ]);
});

// Traces to: L2-061.4, L2-061.8
test('L2-061.8 a suggestion from Nano never outweighs the plain words', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await installPromptApi(page, { replies: [
    { people: 6 }, { intent: 'guide', topic: 'sockeye' }, { intent: 'price', state: 'fresh' }, { intent: 'closest', maxKm: 5 },
    { intent: 'closest' }, { intent: 'compare', harvest: 'wild' },
  ] });
  await chat.open();
  await converse(chat, [
    ['Feeding 2 adults and 3 kids', '850 g'],
    ['Keta salmon', 'can’t filter by “Keta”'],
    ['fresh salmon under $30 a pound', 'within $30.00/lb'],
    ['within 5 km', 'Real Canadian Superstore has the lowest price I found for fresh salmon within 5 km'],
    ['what about Metro', 'At Metro, this is the lowest price'],
    ['the wild one', 'couldn’t find a verified current price for fresh wild salmon at Metro'],
  ]);
});

// Traces to: L2-061.11
test('L2-061.11 a group, a unit and a distance are read however they are put', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['Where do I get fresh salmon for dinner?', 'lowest price I found for fresh salmon'],
    ['there will be 4 of us', 'Four servings at 170 g each come to 680 g'],
    ['in pounds please', '/lb'],
    ['Smoked salmon for a brunch of 6', 'Six servings'],
    ['I’d like to buy two salmon portions', 'lowest price I found for portions. Two servings'],
    ['Anything within 5 km?', 'within 5 km'],
  ]);
});

// Traces to: L2-061.12
test('L2-061.12 a follow-up moves to the next offer or says where the last one is', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['Cheapest salmon', 'A1 Cash + Carry has the lowest salmon price I found'],
    ['at which store', 'A1 Cash + Carry is at 6400 Kennedy Rd'],
    ['Where can I get it?', 'A1 Cash + Carry is at 6400 Kennedy Rd'],
    ['next', 'Food Basics & Pharmacy is next'],
    ['how far is it', 'Food Basics & Pharmacy is at'],
    ['anything else', 'is next'],
  ]);
  await expect(chat.latest()).not.toContainText('Food Basics & Pharmacy is next');
  await chat.open();
  await converse(chat, [
    ['Fresh or frozen, which is cheaper?', 'lower cost per 170 g serving'],
    ['where is the second one', 'A1 Cash + Carry is at 6400 Kennedy Rd'],
    ['What are Superstore’s hours?', 'Real Canadian Superstore lists its hours as'],
    ['Where can I buy sockeye?', 'couldn’t find a verified current sockeye price'],
    ['any other salmon then', 'A1 Cash + Carry has the lowest'],
  ]);
  await expect(chat.latest()).not.toContainText('is next');
  await chat.open();
  // The list of offers has an end, and reaching it is not a price gap.
  await converse(chat, [
    ['Cheapest smoked salmon at Farm Boy', 'At Farm Boy, this is the lowest price'],
    ['next', 'That’s every current price I have for smoked salmon at Farm Boy'],
    ['next', 'That’s every current price I have for smoked salmon at Farm Boy'],
  ]);
});

// Traces to: L2-061.14
test('L2-061.14 questions about species, terms, sources and stores get a direct reply', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['What is sockeye like?', 'Firm and full-flavoured'],
    ['how is it different from coho', 'Sockeye: Firm and full-flavoured'],
    ['how much is it', 'couldn’t find a verified current sockeye price'],
    ['What does sashimi-grade mean?', 'a seller’s words'],
    ['Is wild salmon better?', 'can’t tell you which is better'],
    ['How do you find these prices?', 'I read flyers and retailer pages'],
    ['Which stores are included?', 'Name one to see what it has'],
    ['What kinds of salmon can I buy?', 'I have current prices for'],
  ]);
});

// Traces to: L2-061.7
test('L2-061.7 a slow model never leaves a question waiting', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.install({ time: dec27 });
  await installPromptApi(page, { replies: ['hold', { people: 2 }] });
  await chat.open();
  await chat.ask('Where can I buy Coho single portion for the best price now');
  await expect(chat.action('Stop')).toBeVisible();
  await page.clock.fastForward(8_000);
  await expect(chat.latest()).toContainText('couldn’t find a verified current');
  await expect(chat.latest()).toContainText('coho');
  // The slow session was released, so Nano can read the next question.
  await chat.ask('any species, for two');
  await expect(chat.replies()).toHaveCount(2);
  await expect(chat.latest()).toContainText('Two servings');
});

// Traces to: L2-061.11, L2-061.12
test('L2-061.12 a follow-up keeps the fish, the limit and the pair it came from', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['Closest smoked salmon', 'Farm Boy is the closest match for smoked salmon'],
    ['what does it cost for 5', 'Farm Boy is the closest match for smoked salmon. Five servings'],
  ]);
  await chat.open();
  await converse(chat, [
    ['Closest place for salmon', 'is the closest match for salmon'],
    ['fresh', 'is the closest match for fresh salmon'],
  ]);
  await chat.open();
  await converse(chat, [
    ['Smoked salmon under $50 per kg', 'within $50.00/kg'],
    ['next', 'is next, at'],
  ]);
  await expect(chat.latest()).toContainText('over $50.00/kg');
  await chat.open();
  await converse(chat, [
    ['Compare the two cheapest', 'lower cost per 170 g serving'],
    ['for 5 people', 'lower cost per 170 g serving'],
    ['which is closer', 'is the shortest drive'],
  ]);
  await chat.open();
  await converse(chat, [
    ['What does Farm Boy charge for smoked salmon?', 'At Farm Boy'],
    ['is Metro cheaper', 'Metro has the lower cost per 170 g serving'],
    ['Which is closer, Metro or Farm Boy?', 'Farm Boy is the shortest drive'],
  ]);
});

// Traces to: L2-061.11
test('L2-061.11 an amount that takes several packs says what they cost', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['2 adults and 2 kids', 'Four servings'],
    ['How much for 3 kg of salmon?', 'It takes 2 whole packs, $79.96 in all.'],
    ['Smoked salmon for 2 people, max $15', 'Nothing current is under $15.00 for that amount'],
    ['How much salmon per person?', 'I count 170 g as bought for one serving'],
  ]);
});

// Traces to: L2-061.14
test('L2-061.14 short, misspelt and plain questions still get a direct reply', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['Describe sockeye', 'Firm and full-flavoured'],
    ['How is wild different from farmed?', 'doesn’t cover wild and farmed'],
    ['which is cheaper', 'lower cost per 170 g serving'],
    ['Cheapest salmon', 'A1 Cash + Carry has the lowest'],
    ['adress', 'A1 Cash + Carry is at 6400 Kennedy Rd'],
    ['ok thx', 'You’re welcome'],
  ]);
});

// Traces to: L2-061.11
test('L2-061.11 portions, packs and money keep their meaning in a follow-up', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['Where can I buy a single portion for the best price now', 'lowest price I found for portions'],
    ['for two people', 'lowest price I found for portions. Two servings'],
  ]);
  await chat.open();
  await converse(chat, [
    ['What can $25 buy?', 'within $25.00'],
    ['how many people does 1 kg feed', 'I count 170 g'],
  ]);
  await chat.open();
  await converse(chat, [
    ['Cheapest wild fillets', 'I found no wild fillets at the counter', 'lowest price I found for frozen wild salmon'],
  ]);
});

// Traces to: L2-061.12
test('L2-061.12 “they”, “that” and “the next one” point at what is on screen', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['Why is A1 the cheapest?', 'by cost per kilogram'],
    ['how far is it', 'A1 Cash + Carry is at 6400 Kennedy Rd'],
    ['Cheapest salmon', 'A1 Cash + Carry has the lowest'],
    ['where are they', 'A1 Cash + Carry is at 6400 Kennedy Rd'],
    ['who has that', 'A1 Cash + Carry is at 6400 Kennedy Rd'],
    ['how long is that good for', 'price runs through'],
    ['show me the next one', 'is next, at'],
  ]);
});

// Traces to: L2-061.13, L2-061.14
test('L2-061.14 a guide question leads on to a price for the same thing', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['Tell me about frozen salmon', 'steadiest way to keep salmon'],
    ['cheapest', 'lowest price I found for frozen salmon'],
    ['What is the difference between fresh and frozen?', 'steadiest way to keep salmon'],
    ['which is cheaper', 'lower cost per 170 g serving'],
    ['What is farmed salmon?', 'doesn’t cover wild and farmed'],
    ['Tell me about Atlantic', 'everyday fillet'],
    ['is it farmed', 'doesn’t cover wild and farmed'],
    ['where can I buy it', 'Atlantic'],
    ['How accurate are your prices?', 'I read flyers and retailer pages'],
    ['Does Real Canadian Superstore have portions?', 'At Real Canadian Superstore'],
    ['thnx', 'You’re welcome'],
  ]);
  await chat.open();
  await chat.ask('Does Real Canadian Superstore have portions?');
  await expect(chat.latest()).toContainText('At Real Canadian Superstore');
  await expect(chat.latest()).not.toContainText('can’t filter');
});

// Traces to: L2-061.12, L2-061.13, L2-061.14
test('L2-061.14 advice for raw fish is never given for smoked, and a comparison can be narrowed', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['How long does smoked salmon last?', 'don’t have sourced advice on keeping smoked salmon'],
    ['Which is the nearest store that has smoked salmon', 'Farm Boy is the closest match for smoked salmon'],
    ['I’m cooking for 5', 'Five servings'],
    ['Cheapest salmon at Superstore', 'At Real Canadian Superstore'],
    ['is there anything cheaper elsewhere', 'A1 Cash + Carry has the lowest'],
    ['Can you compare Metro and Farm Boy?', 'lower cost per 170 g serving'],
    ['for smoked salmon', 'Metro has the lower cost per 170 g serving'],
    ['which is closer', 'Farm Boy is the shortest drive'],
  ]);
});

// Traces to: L2-061.11, L2-061.12
test('L2-061.12 “nothing cheaper” is never said of the closest store', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['What is the closest store with smoked salmon?', 'Farm Boy is the closest match'],
    ['is there anything cheaper', 'Metro has the lowest price I found for smoked salmon'],
  ]);
  await expect(chat.latest()).not.toContainText('Nothing cheaper');
  await chat.open();
  await converse(chat, [
    ['Closest coho', 'couldn’t find a verified current coho price'],
    ['any species', 'is the closest match for salmon'],
    ['How much for 2 single portions?', 'lowest price I found for portions. Two servings'],
  ]);
});

// Traces to: L2-061.14
test('L2-061.14 storage and kitchen questions never get a price', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['Cheapest fresh salmon', 'lowest price I found for fresh salmon'],
    ['How do I store fresh salmon?', 'Cook raw fish within two to three days'],
    ['Should I freeze salmon portions?', 'Cook raw fish within two to three days'],
    ['How do I store frozen salmon?', 'don’t have sourced advice on keeping frozen salmon'],
    ['Can I refreeze salmon?', 'don’t have sourced advice on keeping frozen salmon'],
    ['What sauce goes with salmon?', 'don’t have recipes'],
    ['How do I prepare salmon?', '70°C'],
    ['for 2 people', 'lowest price I found for fresh salmon. Two servings'],
  ]);
  await chat.open();
  await converse(chat, [
    ['Which store has frozen salmon?', 'lowest price I found for frozen salmon'],
    ['What do stores charge for fresh salmon?', 'lowest price I found for fresh salmon'],
  ]);
});

const PLAIN: [string, [string, string][]][] = [
  ['a gap can lead to whatever is cheapest', [['Where could I pick up some coho?', 'coho'], ['whatever is cheapest then', 'has the lowest salmon price'], ['is it far', 'km drive from L5A 4E6'], ['thanks a bunch', 'You’re welcome']]],
  ['whatever is cheapest still means one portion', [['Where can I buy Coho single portion for the best price now', 'coho'], ['whatever is cheapest then', 'lowest price I found for portions']]],
  ['cooked fish never gets advice for raw fish', [['How do I store cooked salmon?', 'don’t have sourced advice on keeping cooked fish'], ['How long does cooked salmon last?', 'don’t have sourced advice on keeping cooked fish'], ['Can I freeze cooked salmon?', 'don’t have sourced advice on keeping cooked fish'], ['How do I know when salmon is cooked?', '70°C']]],
  ['a comparison gives the difference', [['Is Metro cheaper than Loblaws?', 'lower cost per 170 g serving'], ['by how much', 'less for the amount shown'], ['which is closer', 'Metro is the shortest drive']]],
  ['any more moves on', [['Show me fresh fillets', 'lowest price I found for fresh fillets'], ['any more', 'is next, at']]],
  ['a question about the check is not about the end date', [['Cheapest salmon', 'lowest salmon price'], ['when was this price checked', 'Verified on'], ['How sure are you about the prices?', 'Each price carries the date it was checked'], ['ok bye', 'Ciao']]],
  ['a serving size needs no search', [['How many grams per person?', 'I count 170 g']]],
  ['a number of steaks is a number to serve', [['Two salmon steaks', 'lowest price I found for steaks. Two servings'], ['hrs', 'lists its hours as']]],
  ['wild or farmed is not a price gap', [['Is coho wild?', 'doesn’t cover wild and farmed'], ['where can I get it', 'verified current coho price']]],
  ['health is not judged', [['Which salmon is the healthiest?', 'I can’t judge that']]],
  ['the best way to store it is advice', [['What’s the best way to store salmon?', 'Cook raw fish within two to three days']]],
  ['the second cheapest can come first', [['What is the second cheapest salmon?', 'is next, at'], ['what is the next one', 'is next, at']]],
  ['a cheaper store than Metro is not Metro', [['Is there a cheaper store than Metro?', 'A1 Cash + Carry has the lowest salmon price']]],
  ['a store’s price keeps the fact asked for', [['When does the A1 price end?', 'price runs through'], ['how much for 2', 'Two servings']]],
  ['a store with no price is not kept', [['Do you check Costco?', 'at Costco'], ['cheapest salmon', 'A1 Cash + Carry has the lowest salmon price']]],
  ['two of them and the packs they take', [['What does a salmon portion cost?', 'lowest price I found for portions'], ['two of them', 'lowest price I found for portions. Two servings'], ['how many packs', 'whole packs']]],
  ['one word and a unit are enough', [['cheapest', 'lowest salmon price'], ['kg to lb', '/lb']]],
];
for (const [title, turns] of PLAIN) {
  // Traces to: L2-061.11, L2-061.12, L2-061.13, L2-061.14
  test(`L2-061.14 plain words: ${title}`, async ({ page }) => {
    const chat = new ChatPage(page);
    await page.clock.setFixedTime(dec27);
    await chat.open();
    await converse(chat, turns);
  });
}

// One reply is expected of every phrase in a group.
const SHORT: [string, RegExp, string[]][] = [
  ['the next offer', /is next, at/, ['what is second', 'what comes next', 'what else is there', 'others', 'other stores', 'where else can I get it', 'show more', 'keep going', 'a different store', 'skip that one', 'not Metro']],
  ['whether it is the lowest', /Nothing cheaper/, ['is that the cheapest', 'is this the lowest', 'can you do better', 'lower']],
  ['the way there', /km drive from L5A 4E6, about/, ['is it close', 'how close is it', 'how many km', 'how long does it take', 'map', 'what street', 'store name', 'what’s their number', 'can I walk there']],
  ['the hours', /lists its hours as/, ['when do they shut', 'is it open tomorrow', 'open tomorrow?']],
  ['the end date', /price runs through|no published end date/, ['valid until', 'expiry', 'is the price current']],
  ['the pack', /sells it as/, ['what country', 'what size is it', 'how many in a pack']],
  ['a question for the store', /ask the store directly/, ['can I reserve it', 'do they take credit cards', 'is there parking', 'can they slice it']],
  ['no judgement', /can’t judge that/, ['would you recommend it', 'is it safe']],
  ['no raw fish advice for a smoked pack', /don’t have sourced advice on keeping smoked salmon/, ['how do I freeze it', 'how long does it keep']],
  ['a short word back', /Anything else\?|How many people\?|New chat|Verified on/, ['lovely', 'that’s wrong', 'for a family', 'double it', 'start over']],
];
for (const [reply, expected, asked] of SHORT) {
  // Traces to: L2-061.11, L2-061.12, L2-061.14
  test(`L2-061.12 short follow-ups give ${reply}`, async ({ page }) => {
    const chat = new ChatPage(page);
    await page.clock.setFixedTime(dec27);
    for (const question of asked) {
      await chat.open();
      await chat.ask('Cheapest smoked salmon');
      await expect(chat.latest()).toContainText('lowest price I found for smoked salmon');
      await chat.ask(question);
      await expect(chat.replies(), question).toHaveCount(2);
      await expect(chat.latest(), question).toContainText(expected);
    }
  });
}

// Traces to: L2-061.11
test('L2-061.11 an amount can be multiplied, and a budget is kept', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['Fresh salmon for 2 people', 'Two servings'],
    ['x4', 'Four servings'],
    ['double it', 'Eight servings'],
    ['How much is 500 g of fresh salmon?', '500 g costs'],
    ['double it', '1000 g costs'],
  ]);
  await chat.open();
  await converse(chat, [['I have $25', '$25.00'], ['fresh salmon', '$25.00']]);
});

// Traces to: L2-061.11, L2-061.12
test('L2-061.12 short follow-ups keep a comparison and a price gap', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  const after = async (opener: string, opened: string, asked: [string, string][]) => {
    for (const [question, expected] of asked) {
      await chat.open();
      await converse(chat, [[opener, opened], [question, expected]]);
    }
  };
  await after('Compare Metro and Loblaws for fresh salmon', 'lower cost per 170 g serving', [
    ['is that the cheapest', 'has the lowest price I found for fresh salmon'],
    ['per lb', 'lower cost per 170 g serving'],
    ['say that again', 'lower cost per 170 g serving'],
    ['total', 'lower cost per 170 g serving'],
  ]);
  const gap = 'verified current steelhead price';
  await after('Where can I buy steelhead', gap, [
    ['other stores', gap], ['keep going', gap], ['can you do better', gap], ['what', gap], ['valid until', gap], ['that’s wrong', gap],
    ['others', 'has the lowest salmon price'], ['what else have you got', 'has the lowest salmon price'],
    ['map', 'Which store?'], ['when do they shut', 'Which store?'], ['is it open tomorrow', 'Which store?'], ['double it', 'How many people?'], ['is it safe', 'can’t judge that'],
  ]);
});

// Traces to: L2-061.12
test('L2-061.12 a different store is never the store on screen', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  // Food Basics has the two lowest wild prices, so the next offer is not a different store.
  for (const words of ['a different store', 'other stores', 'who else has it', 'not Food Basics']) {
    await chat.open();
    await converse(chat, [
      ['Cheapest wild salmon', 'Food Basics & Pharmacy has the lowest price'],
      [words, 'Metro is next, at'],
      ['address', 'Metro is at'],
    ]);
  }
  await chat.open();
  await converse(chat, [
    ['Does Loblaws have portions?', 'At Loblaws'],
    ['who else has it', 'Real Canadian Superstore has the lowest price I found for portions'],
    ['Where can I buy salmon steaks?', 'Angelo'],
    ['another store', 'No other store I check has a current price for steaks'],
  ]);
});

// Traces to: L2-061.11, L2-061.12
test('L2-061.12 cheaper looks past the named store, and an amount stays with the offer shown', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['How much are portions at Loblaws?', 'At Loblaws'],
    ['is there a cheaper one', 'Real Canadian Superstore has the lowest price I found for portions'],
  ]);
  await chat.open();
  await converse(chat, [
    ['Cheapest smoked salmon', 'Metro has the lowest price'],
    ['skip that one', 'Marché Adonis is next, at'],
    ['for 2 people', 'Marché Adonis is next, at'],
    ['how far', 'Marché Adonis is at'],
  ]);
  await chat.open();
  await converse(chat, [['Compare wild and farmed salmon', 'lower cost per 170 g serving'], ['by how much', 'less for the amount shown']]);
});

// Traces to: L2-061.11, L2-061.14
test('L2-061.11 a complete question late in a long chat starts a new search', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['Cheapest wild salmon', 'lowest price I found for wild salmon'],
    ['for 2 people', 'Two servings'],
    ['Compare Metro and Loblaws for fresh salmon', 'lower cost per 170 g serving'],
    ['Cheapest wild salmon', 'lowest price I found for wild salmon'],
    ['Cheapest smoked salmon', 'Metro has the lowest price I found for smoked salmon', 'Two servings'],
    ['Where can I buy salmon steaks?', 'lowest price I found for steaks'],
    ['Cheapest frozen salmon', 'lowest price I found for frozen salmon'],
  ]);
  await chat.open();
  await converse(chat, [
    ['Is there smoked coho?', 'couldn’t find a verified current price for smoked coho'],
    ['how do I freeze it', 'don’t have sourced advice on keeping smoked salmon'],
  ]);
});

// Traces to: L2-061.11
test('L2-061.11 a complete question leaves an earlier store, cut and freshness behind', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['Does Metro have fresh portions?', 'At Metro'],
    ['How much are the cheapest fillets?', 'lowest price I found for fillets'],
    ['fresh', 'lowest price I found for fresh fillets'],
    ['What’s the best deal at Loblaws?', 'At Loblaws, this is the lowest salmon price I found'],
    ['Where is sockeye on sale?', 'verified current sockeye price near L5A 4E6'],
    ['Cheapest frozen salmon', 'lowest price I found for frozen salmon'],
    ['Closest store with salmon', 'is the closest match for salmon'],
    ['fresh', 'is the closest match for fresh salmon'],
    ['What’s on sale this week?', 'has the lowest salmon price I found'],
    // Advice in between keeps the search, and so does a short follow-up.
    ['Cheapest fresh fillets', 'lowest price I found for fresh fillets'],
    ['How do I cook salmon?', 'internal temperature'],
    ['for 4 people', 'lowest price I found for fresh fillets. Four servings'],
    ['Can I feed 4 people salmon for $20?', 'That amount of salmon is within $20.00', 'Four servings'],
    ['What can I get for $12?', '$12.00 buys about'],
    ['Cheapest smoked fillets', 'smoked'],
    ['Can you compare Metro and Loblaws?', 'lower cost per 170 g serving'],
  ]);
});

// Traces to: L2-061.15
test('L2-061.15 the most expensive salmon is the highest current price, and next moves down', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['Where do I get the most expensive Salmon?', "Angelo's Waterfront Seafood Market has the highest salmon price I found", '$72.73/kg'],
    ['next', 'Starsky Fine Foods is next, at $67.90/kg'],
    ['next', 'is next, at $61.71/kg'],
    ['another store', 'Farm Boy is next, at $59.93/kg'],
    ['most expensive wild salmon', 'Metro has the highest price I found for wild salmon', '$35.28/kg'],
    ['for 2 people', 'highest price I found for wild salmon', 'Two servings'],
    ['is that the most expensive', 'Nothing higher. That’s still the highest price I found for wild salmon, at Metro'],
    ['cheapest', 'lowest price I found for wild salmon'],
  ]);
  for (const question of ['What’s the highest price?', 'Priciest salmon', 'Which store is the most expensive?', 'what is the highest salmon price right now', 'the most I could pay for salmon', 'show me expensive salmon']) {
    await chat.open();
    await converse(chat, [[question, 'has the highest salmon price I found', '$72.73/kg']]);
  }
});

// Traces to: L2-061.15
test('L2-061.15 the shopper can turn the order round, name a limit or ask for both ends', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['Cheapest salmon', 'has the lowest salmon price I found'],
    ['what is the most expensive', 'has the highest salmon price I found', '$72.73/kg'],
    ['Compare the top two', "Angelo's Waterfront Seafood Market has the higher cost per 170 g serving"],
    ['too expensive', 'has the lowest salmon price I found', '$17.63/kg'],
    ['anything more expensive', 'is next, at $21.41/kg'],
    ['Most expensive salmon at Metro', 'At Metro, this is the highest salmon price I found', '$44.16/kg'],
    ['Most expensive salmon under $40/kg', 'Yes. Real Canadian Superstore has the highest salmon price I found, within $40.00/kg', '$39.82/kg'],
    ['Cheapest and most expensive salmon', "Prices run from $17.63/kg at A1 Cash + Carry to $72.73/kg at Angelo's Waterfront Seafood Market"],
    ['sort salmon from highest to lowest', 'has the highest salmon price I found', 'sort the price list by “Highest $/kg”'],
    ['sort from lowest to highest', 'has the lowest salmon price I found', 'sort the price list by “Lowest $/kg”'],
  ]);
});

// Traces to: L2-061.13, L2-061.15
test('L2-061.15 which is more expensive names the side that costs more', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['Which is more expensive, wild or farmed?', 'has the higher cost per 170 g serving'],
    ['which is cheaper', 'has the lower cost per 170 g serving'],
    ['Is Metro more expensive than Loblaws for fresh salmon?', 'Loblaws has the higher cost per 170 g serving'],
    ['less expensive than that', 'has the lowest'],
    ['Highest quality salmon', 'can’t judge that'],
  ]);
});

// Traces to: L2-061.15
test('L2-061.15 a limit, a store or a plain sort shapes the highest price', async ({ page }) => {
  const chat = new ChatPage(page);
  await page.clock.setFixedTime(dec27);
  await chat.open();
  await converse(chat, [
    ['Most expensive fillet under $30/kg', 'Yes. Starsky Fine Foods has the highest price I found for fillets, within $30.00/kg'],
    ['next', 'Marché Adonis is next, at $24.23/kg'],
    ['Most expensive salmon under $15/kg', 'Nothing current is under $15.00/kg', 'A1 Cash + Carry has the lowest salmon price I found'],
    ['price range at Metro', 'Prices at Metro run from $35.28/kg to $44.16/kg'],
    ['Highest rated salmon', 'can’t judge that'],
    ['what sort of salmon is cheapest', 'lowest salmon price I found'],
  ]);
  await chat.open();
  await converse(chat, [['sort by price', 'has the lowest salmon price I found', 'sort the price list by “Lowest $/kg”'], ['max price $20', 'Yes. A1 Cash + Carry has the lowest salmon price I found, within $20.00/kg'], ['pricey salmon', 'has the highest salmon price I found']]);
});
