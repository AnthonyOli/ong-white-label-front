import { useEffect, useState } from 'react';
import {
  listCampaigns,
  listSupporters,
  visibleAvatars,
  type CampaignAnimal,
  type PublicCampaign,
  type Supporter,
} from '../lib/public.ts';
import { Notice, ProgressBar, Section } from './ui.tsx';

function formatBRL(value: string) {
  const num = Number(value);
  if (!Number.isFinite(num)) return value;
  return num.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function HowToAdopt({ whatsapp }: { whatsapp: string | null }) {
  const contact = whatsapp
    ? `https://wa.me/${whatsapp.replace(/\D/g, '')}`
    : '#animais';
  return (
    <Section
      id="como-adotar"
      title="Como funciona a adoção"
      description="Três passos, sem pressa e sem promessa vaga."
      band
    >
      <ol className="ds-steps">
        <li className="ds-step">
          <span className="ds-step-n" aria-hidden="true">
            1
          </span>
          <h3>Escolha e visite</h3>
          <p>
            Veja as fichas abaixo e visite o abrigo para conhecer o animal
            pessoalmente antes de decidir.
          </p>
        </li>
        <li className="ds-step">
          <span className="ds-step-n" aria-hidden="true">
            2
          </span>
          <h3>Conversa com a equipe</h3>
          <p>
            A equipe pergunta sobre rotina, espaço e outros animais para
            confirmar que a adoção vai dar certo.
          </p>
        </li>
        <li className="ds-step">
          <span className="ds-step-n" aria-hidden="true">
            3
          </span>
          <h3>Termo e adaptação</h3>
          <p>
            Assinado o termo, o animal vai para casa com acompanhamento da
            ONG nos primeiros dias.
            <span className="ds-step-cta">
              <a href={contact} className="ds-btn ds-btn-secondary">
                Falar com a ONG
              </a>
            </span>
          </p>
        </li>
      </ol>
    </Section>
  );
}

function CampaignAvatars({
  title,
  animals,
}: {
  title: string;
  animals: CampaignAnimal[];
}) {
  const { shown, extra } = visibleAvatars(animals);
  if (shown.length === 0) return null;
  return (
    <ul
      className="ds-avatars"
      aria-label={`Animais beneficiados pela campanha ${title}`}
    >
      {shown.map((a) => (
        <li key={a.id}>
          <a href={`#/animais/${a.id}`} aria-label={`Ver ${a.name ?? 'animal'}`}>
            <img
              className="ds-avatar"
              src={a.photos[0].url}
              alt=""
              width={44}
              height={44}
              loading="lazy"
            />
          </a>
        </li>
      ))}
      {extra > 0 ? (
        <li
          className="ds-avatar-more"
          aria-label={`e mais ${extra} ${extra === 1 ? 'animal' : 'animais'}`}
        >
          +{extra}
        </li>
      ) : null}
    </ul>
  );
}

export function Campaigns() {
  const [campaigns, setCampaigns] = useState<PublicCampaign[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    listCampaigns().then(
      (data) => setCampaigns(data),
      () => setError(true),
    );
  }, []);

  return (
    <Section
      id="campanhas"
      title="Campanhas"
      description="Metas e arrecadação atualizadas pela ONG."
    >
      {error ? (
        <Notice tone="error">
          <p>Não foi possível carregar as campanhas.</p>
        </Notice>
      ) : campaigns === null ? (
        <Notice>
          <p>Carregando campanhas…</p>
        </Notice>
      ) : campaigns.length === 0 ? (
        <Notice>
          <p>Nenhuma campanha ativa no momento.</p>
        </Notice>
      ) : (
        campaigns.map((c) => (
          <article key={c.id} className="ds-campaign">
            <h3>{c.title}</h3>
            {c.description ? <p>{c.description}</p> : null}
            <CampaignAvatars title={c.title} animals={c.animals} />
            <ProgressBar
              value={c.progressPercent}
              label={`Arrecadado ${formatBRL(c.raised)} de ${formatBRL(c.goal)}`}
            />
            <div className="ds-campaign-meta">
              <span>
                {formatBRL(c.raised)} de {formatBRL(c.goal)}
              </span>
              <span>{c.donationsCount} doações</span>
            </div>
            {c.pixKey ? (
              <p>
                Doe pela chave Pix:{' '}
                <span className="ds-pix">{c.pixKey}</span>
              </p>
            ) : null}
          </article>
        ))
      )}
    </Section>
  );
}

export function Supporters() {
  const [supporters, setSupporters] = useState<Supporter[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    listSupporters().then(
      (data) => setSupporters(data),
      () => setError(true),
    );
  }, []);

  return (
    <Section
      id="apoiadores"
      title="Quem apoia"
      description="Padrinhos e apoiadores que autorizaram a divulgação."
    >
      {error ? (
        <Notice tone="error">
          <p>Não foi possível carregar os apoiadores.</p>
        </Notice>
      ) : supporters === null ? (
        <Notice>
          <p>Carregando apoiadores…</p>
        </Notice>
      ) : supporters.length === 0 ? (
        <Notice>
          <p>Ainda não há apoiadores divulgados.</p>
        </Notice>
      ) : (
        <ul className="ds-mural">
          {supporters.map((s) => (
            <li key={s.id}>
              {s.name}
              {s.animal ? <small>Apadrinha {s.animal.name}</small> : null}
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

export function DonateCTA({
  pixKey,
  whatsapp,
}: {
  pixKey: string | null;
  whatsapp: string | null;
}) {
  if (!pixKey && !whatsapp) return null;
  const contact = whatsapp
    ? `https://wa.me/${whatsapp.replace(/\D/g, '')}`
    : null;
  return (
    <Section id="doar" title="Não pode adotar?">
      <div className="ds-donate-box">
        <div>
          <h3>Ajude a manter o abrigo</h3>
          <p>
            Doações pagam ração, vacinas e castrações. Fale com a ONG ou doe
            pela chave Pix.
          </p>
        </div>
        <div className="ds-donate-actions">
          {contact ? (
            <a href={contact} className="ds-btn ds-btn-donate">
              Doe pelo WhatsApp
            </a>
          ) : null}
          {pixKey ? (
            <p className="ds-pix-line">
              Chave Pix: <span className="ds-pix">{pixKey}</span>
            </p>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
