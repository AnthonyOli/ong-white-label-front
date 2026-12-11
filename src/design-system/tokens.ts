import tokens from './tokens.json' with { type: 'json' };

// Gera variáveis CSS da camada base de tokens.json (DTCG v1.3).
// A camada semântica que depende do tema da ONG é resolvida em themes.ts.
type Json = Record<string, any>;
const t = tokens as Json;

function leaf(node: any): string | undefined {
  const v = node?.$value;
  if (typeof v === 'string') return v;
  if (typeof v === 'number') return String(v);
  return undefined;
}

function stack(node: any): string | undefined {
  const v = node?.$value;
  if (!Array.isArray(v)) return undefined;
  return v.map((f: string) => (f.includes(' ') ? `"${f}"` : f)).join(', ');
}

function kebab(s: string): string {
  return s.replace(/([A-Z])/g, (m) => `-${m.toLowerCase()}`);
}

// shortcut: media queries não aceitam var(), então os breakpoints de
// tokens.json (640/1024/1280) aparecem literais nas @media de base.css.
export function baseVars(): Record<string, string> {
  const vars: Record<string, string> = {};
  const set = (name: string, value: string | undefined) => {
    if (value !== undefined) vars[name] = value;
  };

  const neutral = t.base?.color?.neutral ?? {};
  const state = t.base?.color?.state ?? {};
  set('--color-text-primary', leaf(neutral['900']));
  set('--color-text-secondary', leaf(neutral['600']));
  set('--color-surface', leaf(neutral.surface));
  set('--color-surface-soft', leaf(neutral.surfaceSoft));
  set('--color-border', leaf(neutral.border));
  set('--color-success', leaf(state.success));
  set('--color-warning', leaf(state.warning));
  set('--color-error', leaf(state.error));

  set('--font-body', stack(t.base?.typography?.fontFamily));
  set('--font-display', stack(t.base?.typography?.displayFontFamily));

  for (const [name, style] of Object.entries<any>(
    t.base?.typography?.styles ?? {},
  )) {
    const k = kebab(name);
    set(`--text-${k}-size`, style?.fontSize);
    set(`--text-${k}-line-height`, style?.lineHeight);
    if (typeof style?.fontWeight === 'number')
      set(`--text-${k}-weight`, String(style.fontWeight));
  }

  for (const [k, node] of Object.entries<any>(t.base?.space ?? {}))
    set(`--space-${k}`, leaf(node));
  set('--radius-sm', leaf(t.base?.radius?.sm));
  set('--radius-md', leaf(t.base?.radius?.md));
  set('--radius-lg', leaf(t.base?.radius?.lg));
  set('--radius-full', leaf(t.base?.radius?.full));
  set('--shadow-1', leaf(t.base?.shadow?.['1']));
  set('--shadow-2', leaf(t.base?.shadow?.['2']));
  set('--shadow-3', leaf(t.base?.shadow?.['3']));
  set('--border-width', leaf(t.base?.border?.defaultWidth));
  set('--focus-width', leaf(t.base?.border?.focusWidth));
  set('--focus-offset', leaf(t.base?.border?.focusOffset));
  set('--touch-target', leaf(t.base?.touch?.minimumTarget));
  set('--touch-gap', leaf(t.base?.touch?.minimumGap));
  set('--duration-fast', leaf(t.base?.motion?.durationFast));
  set('--duration-base', leaf(t.base?.motion?.durationBase));
  set('--container-max', leaf(t.base?.layout?.containerMax));
  set('--container-pad-mobile', leaf(t.base?.layout?.containerPaddingMobile));
  set('--container-pad-desktop', leaf(
    t.base?.layout?.containerPaddingDesktop,
  ));
  set('--section-gap-mobile', leaf(t.base?.layout?.sectionGapMobile));
  set('--section-gap-desktop', leaf(t.base?.layout?.sectionGapDesktop));
  return vars;
}

export function applyVars(
  vars: Record<string, string>,
  el: HTMLElement = document.documentElement,
) {
  for (const [name, value] of Object.entries(vars)) {
    el.style.setProperty(name, value);
  }
}

export function applyBaseTheme(el?: HTMLElement) {
  applyVars(baseVars(), el);
}
