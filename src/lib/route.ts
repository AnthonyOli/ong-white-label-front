import { useEffect, useState } from 'react';

// Rotas por hash (sem dependência nova): `#/` home, `#/animais` listagem,
// `#/animais/:id` detalhe. Âncoras da home (`#animais`, `#como-adotar`…)
// não são rotas.
export type Page = 'home' | 'listing' | 'detail' | 'notfound';

export function parseHash(hash: string): {
  page: Page;
  anchor: string | null;
  id: string | null;
} {
  if (hash.startsWith('#/')) {
    const path = hash.slice(2).split('?')[0];
    if (path === '') return { page: 'home', anchor: null, id: null };
    const [head, tail] = path.split('/');
    if (head === 'animais' && !tail)
      return { page: 'listing', anchor: null, id: null };
    if (head === 'animais' && tail)
      return { page: 'detail', anchor: null, id: tail };
    return { page: 'notfound', anchor: null, id: null };
  }
  return {
    page: 'home',
    anchor: hash.length > 1 ? hash.slice(1) : null,
    id: null,
  };
}

export function useHashRoute() {
  const [hash, setHash] = useState(() =>
    typeof window === 'undefined' ? '' : window.location.hash,
  );
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return parseHash(hash);
}
