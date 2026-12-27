// Traces to: L2-041
import { compareCodec, listaCodec } from './codecs';

const at = (i: number) => new Date(Date.UTC(2026, 11, 1, 0, i)).toISOString();
const entry = (id: string, i = 0) => ({ id, addedAt: at(i) });

describe('L2-041.3 stored lists', () => {
  it('keeps valid compare ids, unique and at most 3', () => {
    expect(compareCodec.decode(['a', 7, 'a', null, '<img src=x>', 'b', 'c', 'd'])).toEqual(['a', 'b', 'c']);
  });

  it('keeps valid ticket entries, unique by id and at most 30', () => {
    const mixed = [entry('a'), 'a', null, { id: 'b' }, { id: 'b', addedAt: 'yesterday' }, { id: '__proto__', addedAt: at(0) }, entry('<b>'), entry('a', 5), entry('c', 2)];
    expect(listaCodec.decode(mixed)).toEqual([entry('a'), entry('c', 2)]);
    const many = Array.from({ length: 33 }, (_, i) => entry(`offer-${i}`, i));
    expect(listaCodec.decode(many)).toEqual(many.slice(0, 30));
  });

  it('drops anything else an entry carries', () => {
    expect(listaCodec.decode([{ ...entry('a'), note: 'x' }])).toEqual([entry('a')]);
  });

  it('rejects a value that is not a list', () => {
    expect(listaCodec.decode({})).toBeUndefined();
    expect(compareCodec.decode('all')).toBeUndefined();
  });
});
