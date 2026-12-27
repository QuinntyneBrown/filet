import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './footer/footer';
import { Header } from './header/header';
import { PriceSource } from './price-source/price-source';
import { PriceSourceStore } from './price-source/price-source-store';
import { NoticeArea } from './notice-area/notice-area';
import { SkipLink } from './skip-link/skip-link';
import { TabBar } from './tab-bar/tab-bar';
import { Toasts } from './toasts/toasts';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SkipLink, Header, NoticeArea, Footer, TabBar, Toasts, PriceSource],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly priceSource = inject(PriceSourceStore);
}
