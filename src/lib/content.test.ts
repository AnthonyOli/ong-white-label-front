import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { whatsappUrl } from './contact.ts';
import {
  fichaCode,
  PERSONALITY_LABELS,
  SPECIE_LABELS,
  visibleAvatars,
} from './public.ts';

describe('whatsappUrl', () => {
  it('monta o link wa.me com dígitos e mensagem', () => {
    const url = whatsappUrl('(11) 98765-4321', 'Rex');
    assert.ok(url?.startsWith('https://wa.me/11987654321?text='));
    assert.ok(url?.includes(encodeURIComponent('Rex')));
  });
  it('retorna null sem whatsapp válido', () => {
    assert.equal(whatsappUrl(null, 'Rex'), null);
    assert.equal(whatsappUrl('abc', 'Rex'), null);
  });
});

describe('fichaCode', () => {
  it('usa o fim aleatório do uuidv7, não o prefixo de timestamp', () => {
    // uuidv7 do mesmo seed: prefixo idêntico, fim aleatório.
    const a = fichaCode('01a25e4b-3c5d-7e6f-89ab-cdef01234567');
    const b = fichaCode('01a25e4b-3c5d-7e6f-89ab-cdef89abcdef');
    assert.equal(a.length, 6);
    assert.equal(a, a.toUpperCase());
    assert.notEqual(a, b);
  });
});

describe('visibleAvatars', () => {
  const withPhoto = (id: string) => ({ id, photos: [{ id, url: 'u' }] });
  const withoutPhoto = (id: string) => ({ id, photos: [] });
  it('mostra até 3 com foto e soma o restante', () => {
    const animals = [
      withPhoto('a'),
      withoutPhoto('b'),
      withPhoto('c'),
      withPhoto('d'),
      withPhoto('e'),
    ];
    const { shown, extra } = visibleAvatars(animals);
    assert.deepEqual(
      shown.map((a) => a.id),
      ['a', 'c', 'd'],
    );
    assert.equal(extra, 2);
  });
  it('sem excedente não soma nada', () => {
    const { shown, extra } = visibleAvatars([withPhoto('a')]);
    assert.equal(shown.length, 1);
    assert.equal(extra, 0);
  });
});

describe('labels', () => {
  it('cobre todas as espécies e personalidades da API', () => {
    assert.equal(Object.keys(SPECIE_LABELS).length, 6);
    assert.equal(Object.keys(PERSONALITY_LABELS).length, 10);
  });
});
