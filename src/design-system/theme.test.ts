import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  contrastRatio,
  darken,
  ensureContrast,
  mix,
  onColor,
  themeVars,
} from './themes.ts';

describe('derivation', () => {
  it('escurece hover/active a partir da cor ajustada', () => {
    const v = themeVars({
      primary: '#0E7C6B',
      secondary: '#1D6A57',
      accent: '#E67E22',
    });
    assert.notEqual(v['--color-action-primary-hover'], v['--color-action-primary']);
    assert.notEqual(v['--color-action-primary-active'], v['--color-action-primary-hover']);
    assert.match(v['--color-brand-soft']!, /^#[0-9A-F]{6}$/);
  });

  it('escurece cor clara até branco ter 4,5:1', () => {
    const adjusted = ensureContrast('#DCEFE9');
    assert.ok(contrastRatio('#FFFFFF', adjusted) >= 4.5, adjusted);
  });

  it('mantém cor que já contrasta', () => {
    assert.equal(ensureContrast('#0E7C6B'), '#0E7C6B');
  });

  it('escolhe branco ou neutro 900 pelo maior contraste', () => {
    assert.equal(onColor('#0E7C6B'), '#FFFFFF');
    assert.equal(onColor('#DCEFE9'), '#1F2A2E');
  });

  it('mix/darken devolvem hexadecimal válido', () => {
    assert.match(mix('#0E7C6B', '#FFFFFF', 0.1), /^#[0-9A-F]{6}$/);
    assert.equal(darken('#FFFFFF', 1), '#000000');
  });
});
