// Traces to: L2-042
import { TestBed } from '@angular/core/testing';
import { ThemeStore } from './theme-store';

describe('L2-042.2 ThemeStore', () => {
  afterEach(() => localStorage.clear());

  it('keeps a choice and applies it to the document', () => {
    const store = TestBed.inject(ThemeStore);
    store.choose('dark');
    expect(store.theme()).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem('filet.v1.theme')).toBe('{"v":1,"value":"dark"}');
  });

  it('ignores a stored value that is not a theme', () => {
    localStorage.setItem('filet.v1.theme', '{"v":1,"value":"mauve"}');
    expect(TestBed.inject(ThemeStore).theme()).toBe('light');
  });
});
