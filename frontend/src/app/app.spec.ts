// Traces to: L2-058
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

describe('L2-058.1 application routes', () => {
  it('render the home view from a standalone component', async () => {
    // No server answers here: the view is read while its catalog is on the way.
    vi.stubGlobal('fetch', () => new Promise(() => {}));
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create('/');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Catch of the Week');
    vi.unstubAllGlobals();
  });
});
