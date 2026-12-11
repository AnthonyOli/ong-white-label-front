import { useEffect, useState } from 'react';
import { ApiError } from '../lib/api.ts';
import { whatsappUrl } from '../lib/contact.ts';
import {
  fichaCode,
  getAnimal,
  listAnimals,
  PERSONALITY_LABELS,
  SPECIE_LABELS,
  type AnimalDetail,
  type PublicAnimal,
  type PublicPhoto,
} from '../lib/public.ts';
import { AnimalCard, STATUS_LABEL, STATUS_TONE } from '../components/animal-card.tsx';
import { Notice } from '../components/ui.tsx';

// Nascimento vem como ISO; recorta a data sem passar por Date para não
// deslocar o dia pelo fuso.
function formatBirthDate(iso: string | null) {
  if (!iso) return null;
  const [date] = iso.split('T');
  const [y, m, d] = date.split('-');
  return y && m && d ? `${d}/${m}/${y}` : null;
}

function Gallery({
  photos,
  name,
  status,
}: {
  photos: PublicPhoto[];
  name: string;
  status: PublicAnimal['status'];
}) {
  const [index, setIndex] = useState(0);
  if (photos.length === 0) return null;
  const current = Math.min(index, photos.length - 1);
  const go = (next: number) =>
    setIndex((next + photos.length) % photos.length);
  return (
    <div className="ds-gallery">
      <figure className="ds-gallery-main">
        <img
          src={photos[current].url}
          alt={`Foto ${current + 1} de ${photos.length} de ${name}`}
        />
        <span className="ds-status ds-status-top" data-tone={STATUS_TONE[status]}>
          {STATUS_LABEL[status]}
        </span>
        {photos.length > 1 ? (
          <>
            <button
              type="button"
              className="ds-btn ds-btn-secondary ds-gallery-nav ds-gallery-prev"
              onClick={() => go(current - 1)}
              aria-label="Foto anterior"
            >
              ‹
            </button>
            <button
              type="button"
              className="ds-btn ds-btn-secondary ds-gallery-nav ds-gallery-next"
              onClick={() => go(current + 1)}
              aria-label="Próxima foto"
            >
              ›
            </button>
            <figcaption className="ds-gallery-count" role="status">
              {current + 1} de {photos.length}
            </figcaption>
          </>
        ) : null}
      </figure>
      {photos.length > 1 ? (
        <ul className="ds-thumbs" aria-label="Miniaturas das fotos">
          {photos.slice(0, 8).map((photo, i) => (
            <li key={photo.id}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Ver foto ${i + 1}`}
                aria-current={i === current ? 'true' : undefined}
              >
                <img src={photo.url} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

// T3: breadcrumb → galeria + painel → sobre → semelhantes. Requisitos e
// localização ficam ocultos: a API pública não retorna esses dados.
export function AnimalDetailPage({
  id,
  ongName,
}: {
  id: string;
  ongName: string;
}) {
  const [detail, setDetail] = useState<AnimalDetail | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [similar, setSimilar] = useState<PublicAnimal[] | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setDetail(null);
    setSimilar(null);
    setNotFound(false);
    setError(false);
    getAnimal(id).then(
      (data) => setDetail(data),
      (err: unknown) => {
        if (err instanceof ApiError && err.status === 404) setNotFound(true);
        else setError(true);
      },
    );
  }, [id, retry]);

  useEffect(() => {
    const current = detail?.animal;
    if (!current) return;
    document.title = `${current.name ?? 'Animal'} para adoção — ${ongName}`;
    listAnimals({ specie: current.specie }).then(
      (data) =>
        setSimilar(data.filter((a) => a.id !== current.id).slice(0, 3)),
      () => setSimilar([]),
    );
  }, [detail, ongName]);

  if (notFound) {
    return (
      <div className="ds-container ds-section ds-page-top">
        <Notice>
          <p>Este animal não está mais disponível para adoção.</p>
          <a href="#/animais" className="ds-btn ds-btn-secondary">
            Ver animais para adoção
          </a>
        </Notice>
      </div>
    );
  }

  if (error || detail === null) {
    return (
      <div className="ds-container ds-section ds-page-top">
        {error ? (
          <Notice tone="error">
            <p>Não foi possível carregar o animal.</p>
            <button
              type="button"
              className="ds-btn ds-btn-secondary"
              onClick={() => setRetry((r) => r + 1)}
            >
              Tentar de novo
            </button>
          </Notice>
        ) : (
          <Notice>
            <p>Carregando animal…</p>
          </Notice>
        )}
      </div>
    );
  }

  const animal = detail.animal;
  const displayName = animal.name ?? 'Animal sem nome';
  const contact = detail.whatsappUrl ?? whatsappUrl(detail.whatsapp, animal.name);
  const birthDate = formatBirthDate(animal.birthDate);

  return (
    <div className="ds-container ds-section ds-page-top">
      <nav aria-label="Navegação estrutural">
        <ol className="ds-breadcrumb">
          <li>
            <a href="#/">Início</a>
          </li>
          <li>
            <a href="#/animais">Animais para adoção</a>
          </li>
          <li>
            <a aria-current="page">{displayName}</a>
          </li>
        </ol>
      </nav>
      <h1>{displayName}</h1>

      <div className="ds-detail">
        <div>
          <Gallery photos={animal.photos} name={displayName} status={animal.status} />
          {animal.description || animal.healthNotes ? (
            <section aria-labelledby="sobre-title" className="ds-about">
              <h2 id="sobre-title">Sobre {displayName}</h2>
              {animal.description ? <p>{animal.description}</p> : null}
              {animal.healthNotes ? <p>{animal.healthNotes}</p> : null}
            </section>
          ) : null}
        </div>

        <aside className="ds-card ds-adopt-panel" aria-label={`Adotar ${displayName}`}>
          <div className="ds-card-body">
            <p className="ds-ficha">Ficha {fichaCode(animal.id)}</p>
            <dl className="ds-facts">
              <div>
                <dt>Espécie</dt>
                <dd>{SPECIE_LABELS[animal.specie]}</dd>
              </div>
              {birthDate ? (
                <div>
                  <dt>Nascimento</dt>
                  <dd>{birthDate}</dd>
                </div>
              ) : null}
              <div>
                <dt>Vacinado</dt>
                <dd>{animal.vaccinated ? 'Sim' : 'Não'}</dd>
              </div>
              <div>
                <dt>Castrado</dt>
                <dd>{animal.neutered ? 'Sim' : 'Não'}</dd>
              </div>
            </dl>
            {animal.personality.length > 0 ? (
              <ul className="ds-chips" aria-label="Personalidade">
                {animal.personality.map((p) => (
                  <li key={p} className="ds-chip">
                    {PERSONALITY_LABELS[p]}
                  </li>
                ))}
              </ul>
            ) : null}
            {contact ? (
              <a href={contact} className="ds-btn ds-btn-primary">
                Quero adotar
              </a>
            ) : null}
            <a href="#/animais" className="ds-btn ds-btn-secondary">
              Ver todos os animais
            </a>
          </div>
        </aside>
      </div>

      {similar !== null && similar.length > 0 ? (
        <details className="ds-similar-box">
          <summary>Animais semelhantes ({similar.length})</summary>
          <ul className="ds-grid">
            {similar.map((a) => (
              <AnimalCard key={a.id} animal={a} whatsapp={detail.whatsapp} />
            ))}
          </ul>
        </details>
      ) : null}
    </div>
  );
}
