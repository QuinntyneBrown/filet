import { NgTemplateOutlet } from '@angular/common';
import { Component, ElementRef, computed, inject, input, signal, viewChild } from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { parseCalculatorField, type FieldKind } from '../domain/calculator-input';
import { calculate, compareToHero, typedPerKg, type CalcBasis } from '../domain/calculator';
import type { Catalog } from '../domain/catalog.ts';
import { pricePerKg, unitPrices, type Rational } from '../domain/conversion';
import { selectHero } from '../domain/hero';
import { listOffers } from '../domain/leaderboard';
import { storeName } from '../offer-row/offer-view';
import { TimeStore } from '../time/time-store';
import { calculatorPresets, type Preset } from './calculator-presets';

const EMPTY = { price: '', basis: 'lb' as string, count: '', grams: '', yield: '' };
type Name = 'price' | 'count' | 'grams' | 'yield';
const KINDS: Record<Name, FieldKind> = { price: 'price', count: 'count', grams: 'weight', yield: 'yield' };

/** How the price per kg was reached, as a shopper would work it. */
function working(basis: CalcBasis, price: string, grams: string, count: string): string {
  switch (basis) {
    case 'lb': return `${price} per lb ÷ 0.4536 kg`;
    case 'kg': return `${price} per kg, as printed`;
    case '100g': return `${price} per 100g × 10`;
    case 'pack': return `${price} ÷ ${grams} g × 1000`;
    case 'fillets': return `${price} ÷ (${count} × ${grams} g) × 1000`;
  }
}

/** Any flyer price, turned into true cost as it is typed. Nothing typed here is stored or sent. */
@Component({
  selector: 'app-truth-calculator',
  imports: [FormField, NgTemplateOutlet],
  templateUrl: './truth-calculator.html',
  styleUrl: './truth-calculator.scss',
})
export class TruthCalculator {
  readonly catalog = input.required<Catalog>();

  private readonly price = viewChild.required<ElementRef<HTMLInputElement>>('price');

  private readonly time = inject(TimeStore);
  private readonly model = signal({ ...EMPTY });
  protected readonly fields = form(this.model);

  protected readonly presets = computed(() => calculatorPresets(this.catalog(), this.time.asOf()));

  private readonly hero = computed(() => {
    const { offers, stores } = this.catalog();
    const deal = selectHero(listOffers(offers, stores, this.time.asOf()))?.hero;
    if (!deal) return null;
    const perKg = pricePerKg(deal.offer)!;
    return { perKg, shown: unitPrices(deal.offer)!.perKg, store: storeName(deal.store).name, condition: deal.offer.memberCondition ?? null };
  });

  protected readonly basis = computed(() => this.model().basis as CalcBasis);
  private readonly needs = computed(() => ({
    price: true,
    count: this.basis() === 'fillets',
    grams: this.basis() === 'fillets' || this.basis() === 'pack',
    yield: !!this.model().yield.trim(),
  }));

  private readonly parsed = computed(() => {
    const values = this.model();
    const needs = this.needs();
    const parse = (name: Name) => (needs[name] ? parseCalculatorField(KINDS[name], values[name]) : null);
    return { price: parse('price'), count: parse('count'), grams: parse('grams'), yield: parse('yield') };
  });

  /** A message appears once its field has been typed in or left, never on a form nobody has touched. */
  protected readonly errors = computed(() => {
    const parsed = this.parsed();
    const message = (name: Name) => {
      const state = this.fields[name]();
      const field = parsed[name];
      return field && 'error' in field && (state.touched() || state.dirty()) ? field.error : null;
    };
    return { price: message('price'), count: message('count'), grams: message('grams'), yield: message('yield') };
  });

  protected readonly result = computed(() => {
    const parsed = this.parsed();
    const fields = [parsed.price, parsed.count, parsed.grams, parsed.yield];
    if (fields.some((field) => field && 'error' in field)) return null;
    const value = (name: Name) => (parsed[name] as { value: Rational } | null)?.value;
    const input = { cents: value('price')!, basis: this.basis(), grams: value('grams'), count: value('count'), yieldPercent: value('yield') };
    const figures = calculate(input);
    const hero = this.hero();
    const { price, grams, count } = this.model();
    const typed = price.trim().replace(/^\$/, '').trim();
    const shown = `$${Number(typed).toFixed(2)}`;
    return {
      ...figures,
      working: working(this.basis(), shown, grams.trim(), count.trim()),
      yield: this.model().yield.trim(),
      versus: hero && { ...compareToHero(typedPerKg(input), hero.perKg), heroPerKg: hero.shown, store: hero.store, condition: hero.condition },
    };
  });

  /** What stands in the result's place. */
  protected readonly waiting = computed(() => {
    if (Object.values(this.errors()).some(Boolean)) return 'Fix the marked field to see a result.';
    const values = this.model();
    const needs = this.needs();
    if (!values.price) return 'Enter a price.';
    if (needs.count && !values.count) return 'Enter the number of fillets.';
    if (needs.grams && !values.grams) return this.basis() === 'fillets' ? 'Enter the weight of each fillet.' : 'Enter the pack weight.';
    return 'Finish the form to see a result.';
  });

  /** The example the form still matches; its source is named only while the figures are its own. */
  protected readonly example = computed(() => {
    const { price, basis, grams } = this.model();
    return this.presets().find((p) => p.price === price && p.basis === basis && (basis !== 'pack' || p.grams === grams)) ?? null;
  });

  /** Brought here from the hero to check a price off a counter label. */
  focusPrice(): void {
    this.price().nativeElement.focus();
  }

  protected use(preset: Preset): void {
    this.fields().reset();
    this.model.set({ ...EMPTY, price: preset.price, basis: preset.basis, grams: preset.grams, yield: preset.yield });
  }

  protected reset(): void {
    this.fields().reset();
    this.model.set({ ...EMPTY });
  }
}
