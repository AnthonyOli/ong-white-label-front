import type { OngTheme } from '../design-system/themes.ts';
import type { OngProfile } from '../lib/public.ts';

export function Header({
  name,
  logo,
  city,
  whatsapp,
  email,
}: {
  name: string;
  logo?: string;
  city?: string;
  whatsapp: string | null;
  email: string | null;
}) {
  const service = [city, whatsapp, email].some(Boolean);
  return (
    <>
      {service ? (
        <div className="ds-service-bar">
          <div className="ds-container">
            {city ? <span>{city}</span> : null}
            {whatsapp ? <span>WhatsApp {whatsapp}</span> : null}
            {email ? <span>{email}</span> : null}
          </div>
        </div>
      ) : null}
      <header className="ds-header">
        <div className="ds-container ds-header-inner">
          <a href="#/" className="ds-brand" aria-label={`${name} — início`}>
            {logo ? (
              <img src={logo} alt="" width={38} height={38} />
            ) : (
              <span className="ds-brand-mark" aria-hidden="true">
                {name.charAt(0).toUpperCase()}
              </span>
            )}
            {name}
          </a>
          <nav aria-label="Seções" className="ds-nav">
            <a href="#/animais">Adotar</a>
            <a href="#como-adotar">Como funciona</a>
            <a href="#campanhas">Campanhas</a>
            <a href="#apoiadores">Apoiadores</a>
          </nav>
          <a href="#/animais" className="ds-btn ds-btn-primary">
            Quero adotar
          </a>
        </div>
      </header>
    </>
  );
}

export function Hero({
  profile,
  theme,
}: {
  profile: OngProfile;
  theme: OngTheme;
}) {
  const name = theme.name ?? profile.name;
  const city = theme.city;
  const whatsapp = profile.whatsapp
    ? `https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`
    : null;
  return (
    <div className="ds-hero">
      <div className="ds-container ds-hero-grid">
        <div>
          {city ? <p className="ds-eyebrow">{city}</p> : null}
          <h1>{name}</h1>
          {profile.description ? (
            <p className="ds-hero-lede">{profile.description}</p>
          ) : null}
          <div className="ds-hero-ctas">
            <a href="#/animais" className="ds-btn ds-btn-primary">
              Ver animais para adoção
            </a>
            {whatsapp ? (
              <a href={whatsapp} className="ds-btn ds-btn-secondary">
                Falar no WhatsApp
              </a>
            ) : null}
          </div>
          {profile.whatsapp || profile.email ? (
            <dl className="ds-visit-box">
              {profile.whatsapp ? (
                <div>
                  <dt>WhatsApp</dt>
                  <dd>{profile.whatsapp}</dd>
                </div>
              ) : null}
              {profile.email ? (
                <div>
                  <dt>E-mail</dt>
                  <dd>{profile.email}</dd>
                </div>
              ) : null}
            </dl>
          ) : null}
        </div>
        {theme.cover ? (
          <figure className="ds-hero-fig">
            <img
              src={theme.cover}
              alt={theme.coverAlt ?? `Foto da ${name}`}
            />
            <figcaption>
              <span>
                <b>{name}</b>
                {city ? ` — ${city}` : ''}
              </span>
            </figcaption>
          </figure>
        ) : null}
      </div>
    </div>
  );
}

export function Footer({ profile }: { profile: OngProfile }) {
  return (
    <footer className="ds-footer">
      <div className="ds-container">
        <div className="ds-foot-grid">
          <div>
            <h3>{profile.name}</h3>
            {profile.description ? <p>{profile.description}</p> : null}
          </div>
          <div>
            <h3>Adote</h3>
            <nav aria-label="Rodapé">
              <a href="#/animais">Animais para adoção</a>
              <a href="#como-adotar">Como funciona</a>
              <a href="#campanhas">Campanhas</a>
            </nav>
          </div>
          <div>
            <h3>Contato</h3>
            {profile.email ? <p>{profile.email}</p> : null}
            {profile.whatsapp ? <p>WhatsApp {profile.whatsapp}</p> : null}
          </div>
          <div>
            <h3>Transparência</h3>
            {profile.pixKey ? (
              <p>
                Chave Pix para doações:{' '}
                <span className="ds-pix">{profile.pixKey}</span>
              </p>
            ) : (
              <p>Fale com a ONG para saber como doar.</p>
            )}
          </div>
        </div>
        <div className="ds-foot-base">
          <span>{profile.name}</span>
        </div>
      </div>
    </footer>
  );
}
