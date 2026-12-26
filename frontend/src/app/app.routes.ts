import { Routes } from '@angular/router';
import { Coming } from './coming/coming';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home, title: 'filet' },
  // Placeholders until the issues that build these views (#040, #042, #045).
  { path: 'compare', component: Coming, title: 'Compare · filet', data: { heading: 'Compare deals' } },
  { path: 'lista', component: Coming, title: 'La Mia Lista · filet', data: { heading: 'La Mia Lista', lang: 'it' } },
  { path: 'guide', component: Coming, title: 'Guide · filet', data: { heading: "Buyer's guide" } },
];
