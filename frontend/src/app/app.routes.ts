import { Routes } from '@angular/router';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  // The dossier is a child, so the page stays behind the drawer (L2-020.4).
  { path: '', component: Home, title: 'Catch of the Week · filet', children: [{ path: 'store/:id', children: [] }] },
  // Loaded when asked for, so the home route never waits for it (L2-052).
  { path: 'compare', loadComponent: () => import('./compare-page/compare-page').then((m) => m.ComparePage), title: 'Compare · filet' },
  { path: 'lista', loadComponent: () => import('./lista-page/lista-page').then((m) => m.ListaPage), title: 'La Mia Lista · filet' },
  { path: 'deal/:id', loadComponent: () => import('./deal-page/deal-page').then((m) => m.DealPage), title: 'Deal card · filet' },
  { path: 'guide', loadComponent: () => import('./guide-page/guide-page').then((m) => m.GuidePage), title: 'Guide · filet' },
  { path: 'chat', loadComponent: () => import('./chat-page/chat-page').then((m) => m.ChatPage), title: 'Ask filet · filet' },
  { path: '**', component: NotFound, title: 'Page not found · filet' },
];
