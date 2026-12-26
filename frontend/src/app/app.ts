import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './footer/footer';
import { Header } from './header/header';
import { NoticeArea } from './notice-area/notice-area';
import { SkipLink } from './skip-link/skip-link';
import { TabBar } from './tab-bar/tab-bar';
import { Toasts } from './toasts/toasts';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SkipLink, Header, NoticeArea, Footer, TabBar, Toasts],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
