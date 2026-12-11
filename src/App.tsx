import { useEffect, useState } from 'react';
import { applyBaseTheme } from './design-system/tokens.ts';
import { themeFor, themeVars } from './design-system/themes.ts';
import { applyVars } from './design-system/tokens.ts';
import { ApiError, apiUrl, slugFromLocation } from './lib/api.ts';
import { getProfile, type OngProfile } from './lib/public.ts';
import { useHashRoute } from './lib/route.ts';
import { Animals } from './components/animals.tsx';
import { Footer, Header, Hero } from './components/chrome.tsx';
import {
  Campaigns,
  DonateCTA,
  HowToAdopt,
  Supporters,
} from './components/sections.tsx';
import { Notice } from './components/ui.tsx';
import { AnimalsPage } from './pages/animals-page.tsx';
import { AnimalDetailPage } from './pages/animal-detail-page.tsx';

function NotFound() {
  return (
    <div className="ds-container ds-section">
      <h1>Página não encontrada</h1>
      <p className="ds-section-desc">
        O endereço não existe. Que tal começar pelos animais ou pela doação?
      </p>
      <div className="ds-hero-ctas">
        <a href="#/animais" className="ds-btn ds-btn-primary">
          Ver animais para adoção
        </a>
        <a href="#doar" className="ds-btn ds-btn-secondary">
          Como doar
        </a>
      </div>
    </div>
  );
}

export function App() {
  const [slug] = useState(() =>
    typeof window === 'undefined'
      ? null
      : slugFromLocation(window.location.hostname),
  );
  const [profile, setProfile] = useState<OngProfile | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState(false);
  const { page, anchor, id } = useHashRoute();

  useEffect(() => {
    applyBaseTheme();
  }, []);

  useEffect(() => {
    if (!slug) return;
    applyVars(themeVars(themeFor(slug)));
    getProfile().then(
      (data) => setProfile(data),
      (err: unknown) => {
        if (err instanceof ApiError && err.status === 404) setNotFound(true);
        else setError(true);
      },
    );
  }, [slug]);

  const ongName = themeFor(slug).name ?? profile?.name ?? 'ONG';

  useEffect(() => {
    document.title =
      page === 'listing'
        ? `Animais para adoção — ${ongName}`
        : page === 'detail'
          ? `Animal para adoção — ${ongName}`
          : `${ongName} — Adoção de animais`;
  }, [page, ongName]);

  // Troca de página volta ao topo; âncora da home rola após renderizar.
  useEffect(() => {
    if (page !== 'home') {
      window.scrollTo(0, 0);
      return;
    }
    if (!anchor || !profile) return;
    const t = requestAnimationFrame(() => {
      document.getElementById(anchor)?.scrollIntoView();
    });
    return () => cancelAnimationFrame(t);
  }, [page, anchor, profile]);

  if (!slug || notFound) {
    return (
      <main className="ds-container ds-section">
        <h1>ONG não encontrada</h1>
        <p>
          Acesse pelo endereço da ONG
          (ex. <code>http://minha-ong.localhost:3000</code> para a API e o
          subdomínio correspondente para esta página).
        </p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="ds-container ds-section">
        <Notice tone="error">
          <p>Não foi possível carregar a página. API: {apiUrl}</p>
          <button
            type="button"
            className="ds-btn ds-btn-secondary"
            onClick={() => window.location.reload()}
          >
            Tentar de novo
          </button>
        </Notice>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="ds-container ds-section">
        <Notice>
          <p>Carregando…</p>
        </Notice>
      </main>
    );
  }

  const theme = themeFor(slug);
  return (
    <>
      <a href="#conteudo" className="ds-skip">
        Pular para o conteúdo
      </a>
      <Header
        name={theme.name ?? profile.name}
        logo={theme.logo}
        city={theme.city}
        whatsapp={profile.whatsapp}
        email={profile.email}
      />
      <main id="conteudo">
        {page === 'listing' ? (
          <AnimalsPage whatsapp={profile.whatsapp} />
        ) : page === 'detail' ? (
          id ? (
            <AnimalDetailPage key={id} id={id} ongName={ongName} />
          ) : (
            <NotFound />
          )
        ) : page === 'notfound' ? (
          <NotFound />
        ) : (
          <>
            <Hero profile={profile} theme={theme} />
            <Animals whatsapp={profile.whatsapp} />
            <HowToAdopt whatsapp={profile.whatsapp} />
            <Campaigns />
            <Supporters />
            <DonateCTA pixKey={profile.pixKey} whatsapp={profile.whatsapp} />
          </>
        )}
      </main>
      <Footer profile={profile} />
    </>
  );
}
