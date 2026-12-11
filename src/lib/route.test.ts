import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { parseHash } from './route.ts';

describe('parseHash', () => {
  it('home em hash vazio, #/ ou âncora da página', () => {
    assert.deepEqual(parseHash(''), { page: 'home', anchor: null, id: null });
    assert.deepEqual(parseHash('#/'), {
      page: 'home',
      anchor: null,
      id: null,
    });
    assert.deepEqual(parseHash('#animais'), {
      page: 'home',
      anchor: 'animais',
      id: null,
    });
  });
  it('listagem só em #/animais, sem confundir com a âncora #animais', () => {
    assert.deepEqual(parseHash('#/animais'), {
      page: 'listing',
      anchor: null,
      id: null,
    });
  });
  it('detalhe em #/animais/:id', () => {
    assert.deepEqual(parseHash('#/animais/01a25e4b-3c5d-7e6f-89ab-cdef01234567'), {
      page: 'detail',
      anchor: null,
      id: '01a25e4b-3c5d-7e6f-89ab-cdef01234567',
    });
  });
  it('rota desconhecida vira 404', () => {
    assert.deepEqual(parseHash('#/adotar'), {
      page: 'notfound',
      anchor: null,
      id: null,
    });
  });
});
