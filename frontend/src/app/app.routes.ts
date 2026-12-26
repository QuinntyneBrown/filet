import { Routes } from '@angular/router';
import { Coming } from './coming/coming';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  // The dossier is a child, so the page stays behind the drawer (L2-020.4).
  { path: '', component: Home, title: 'Catch of the Week · filet', children: [{ path: 'store/:id', children: [] }] },
  // Placeholders until the issues that build these views (#040, #042, #045).
  { path: 'compare', component: Coming, title: 'Compare · filet', data: { heading: 'Compare deals' } },
  { path: 'lista', component: Coming, title: 'La Mia Lista · filet', data: { heading: 'La Mia Lista', lang: 'it' } },
  { path: 'guide', component: Coming, title: 'Guide · filet', data: { heading: "Buyer's guide" } },
  { path: '**', component: NotFound, title: 'Page not found · filet' },
];
