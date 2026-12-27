import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';

import { CatalogRepository } from './catalog/catalog-repository';
import { RouteFocus } from './route-focus';
import { prepareForOffline } from './offline/offline-ready';
import { routes } from './app.routes';
import { registerSalmonTools } from './webmcp/salmon-tools';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding(), withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })),
    provideAppInitializer(() => inject(RouteFocus).start()),
    provideAppInitializer(() => inject(CatalogRepository).soon),
    provideAppInitializer(registerSalmonTools),
    provideAppInitializer(prepareForOffline),
  ],
};
