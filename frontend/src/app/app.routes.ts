import { Routes } from '@angular/router';
import { Coming } from './coming/coming';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  // The dossier is a child, so the page stays behind the drawer (L2-020.4).
  { path: '', component: Home, title: 'Catch of the Week · filet', children: [{ path: 'store/:id', children: [] }] },
  // Placeholders until the issues that build these views (#045).
  // Loaded when asked for, so the home route never waits for it (L2-052).
  { path: 'compare', loadComponent: () => import('./compare-page/compare-page').then((m) => m.ComparePage), title: 'Compare · filet' },
  { path: 'lista', loadComponent: () => import('./lista-page/lista-page').then((m) => m.ListaPage), title: 'La Mia Lista · filet' },
  { path: 'deal/:id', loadComponent: () => import('./deal-page/deal-page').then((m) => m.DealPage), title: 'Deal card · filet' },
  { path: 'guide', component: Coming, title: 'Guide · filet', data: { heading: "Buyer's guide" } },
  { path: '**', component: NotFound, title: 'Page not found · filet' },
];
