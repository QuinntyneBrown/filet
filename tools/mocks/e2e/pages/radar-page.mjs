import { MockPage } from './mock-page.mjs';
import { Dialog } from '../components/dialog.mjs';

export class RadarPage extends MockPage {
  constructor(page) {
    super(page);
    this.map = page.getByRole('group', { name: /^Map of audited stores/ });
    this.pins = this.map.getByRole('button');
    this.list = page.getByRole('list', { name: 'Stores, closest by road first' });
    this.rows = this.list.getByRole('listitem');
    this.busy = page.locator('[aria-busy="true"]');
    this.alert = page.getByRole('alert');
    this.retry = page.getByRole('link', { name: 'Try again' });
    this.radarNote = page.getByText('Rings are straight-line distance');
  }
  storeInList(name) {
    return this.list.getByRole('link', { name: new RegExp(`^\\d+\\. ${name}`) });
  }
  pin(name) {
    return this.map.getByRole('button', { name: new RegExp(`^\\d+ ${name},`) });
  }
  dossier(name) {
    return new Dialog(this.page, name);
  }
  /** Where the pin for a store sits, relative to the anchor at the middle of the map. */
  async pinOffset(name) {
    const [pin, map] = [await this.pin(name).boundingBox(), await this.map.boundingBox()];
    return { x: pin.x + pin.width / 2 - (map.x + map.width / 2), y: pin.y + pin.height / 2 - (map.y + map.height / 2) };
  }
  goto(state = 'default', query) {
    return this.open(`pages/radar/${state}.html`, query);
  }
  gotoDossier(state = 'default', query) {
    return this.open(`dialogs/dossier/${state}.html`, query);
  }
  /** Click the scrim beside the drawer, away from the dialog itself. */
  clickBackdrop() {
    return this.page.mouse.click(8, 8);
  }
}
