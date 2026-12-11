import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { api, tenantSlug } from './api.ts';

describe('tenantSlug', () => {
  it('usa o primeiro rótulo do host como slug', () => {
    assert.equal(tenantSlug('minha-ong.localhost'), 'minha-ong');
    assert.equal(tenantSlug('ong1.example.com'), 'ong1');
  });
  it('ignora caixa alta', () => {
    assert.equal(tenantSlug('Minha-ONG.Localhost'), 'minha-ong');
  });
  it('retorna null em hosts sem tenant', () => {
    assert.equal(tenantSlug('localhost'), null);
    assert.equal(tenantSlug('127.0.0.1'), null);
    assert.equal(tenantSlug('www.example.com'), null);
  });
});

describe('api', () => {
  it('chama o prefixo global /api do back', async () => {
    let seenUrl = '';
    const origFetch = globalThis.fetch;
    const origStorage = globalThis.localStorage;
    globalThis.fetch = (async (url: string | URL | Request) => {
      seenUrl = String(url);
      return { ok: true, json: async () => ({}) };
    }) as typeof fetch;
    // @ts-expect-error sem DOM no node:test
    globalThis.localStorage = { getItem: () => null };
    try {
      await api('/public/profile');
    } finally {
      globalThis.fetch = origFetch;
      globalThis.localStorage = origStorage;
    }
    assert.ok(seenUrl.endsWith('/api/public/profile'), seenUrl);
  });
});
