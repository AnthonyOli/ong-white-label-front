// Tema por ONG restrito às entradas do design system v1.3.
// A API ainda não expõe cores/logo/capa/cidade, por isso o mapa local por
// slug; quando a API expuser, esta é a camada a trocar. Sem CSS por ONG:
// o tema injeta só variáveis, sem rebuild.
export interface OngTheme {
  primary: string;
  secondary: string;
  accent: string;
  logo?: string;
  cover?: string;
  coverAlt?: string;
  name?: string;
  city?: string;
}

// Padrão = paleta do protótipo aprovado (Verde).
const defaultTheme: OngTheme = {
  primary: '#0E7C6B',
  secondary: '#1D6A57',
  accent: '#E67E22',
};

const themesBySlug: Record<string, Partial<OngTheme>> = {};

export function themeFor(slug: string | null): OngTheme {
  return { ...defaultTheme, ...(slug ? themesBySlug[slug] : {}) };
}

function toRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  const full =
    h.length === 3 ? h
      .split('')
      .map((c) => c + c)
      .join('') : h;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function toHex(r: number, g: number, b: number): string {
  const c = (v: number) =>
    Math.round(Math.min(255, Math.max(0, v)))
      .toString(16)
      .padStart(2, '0');
  return `#${c(r)}${c(g)}${c(b)}`.toUpperCase();
}

export function mix(a: string, b: string, amountOfA: number): string {
  const [r1, g1, b1] = toRgb(a);
  const [r2, g2, b2] = toRgb(b);
  const t = Math.min(1, Math.max(0, amountOfA));
  return toHex(r1 * t + r2 * (1 - t), g1 * t + g2 * (1 - t), b1 * t + b2 * (1 - t));
}

export function darken(hex: string, amount: number): string {
  return mix('#000000', hex, amount);
}

function luminance(hex: string): number {
  const [r, g, b] = toRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

// Se branco sobre a cor não atinge 4,5:1, escurece em passos de 5%.
export function ensureContrast(color: string): string {
  let c = color;
  for (let i = 0; i < 20 && contrastRatio('#FFFFFF', c) < 4.5; i++) {
    c = darken(c, 0.05);
  }
  return c;
}

// Branco ou neutro 900, conforme o maior contraste.
export function onColor(color: string): string {
  return contrastRatio('#FFFFFF', color) >= contrastRatio('#1F2A2E', color)
    ? '#FFFFFF'
    : '#1F2A2E';
}

export function themeVars(theme: OngTheme): Record<string, string> {
  const primary = ensureContrast(theme.primary);
  const accent = ensureContrast(theme.accent);
  return {
    '--color-action-primary': primary,
    '--color-action-primary-hover': darken(primary, 0.08),
    '--color-action-primary-active': darken(primary, 0.14),
    '--color-on-action-primary': onColor(primary),
    '--color-donate': accent,
    '--color-donate-hover': darken(accent, 0.08),
    '--color-donate-active': darken(accent, 0.14),
    '--color-on-donate': onColor(accent),
    '--color-brand-soft': mix(theme.secondary, '#FFFFFF', 0.1),
    '--color-focus-ring': primary,
  };
}
