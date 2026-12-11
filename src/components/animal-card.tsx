import { whatsappUrl } from '../lib/contact.ts';
import {
  fichaCode,
  PERSONALITY_LABELS,
  SPECIE_LABELS,
  type PublicAnimal,
} from '../lib/public.ts';

export const STATUS_LABEL: Record<PublicAnimal['status'], string> = {
  AVAILABLE: 'Para adoção',
  IN_FOSTER: 'Em lar temporário',
  ADOPTED: 'Adotado',
};

export const STATUS_TONE: Record<PublicAnimal['status'], string> = {
  AVAILABLE: 'success',
  IN_FOSTER: 'warning',
  ADOPTED: 'neutral',
};

export function AnimalCard({
  animal,
  whatsapp,
}: {
  animal: PublicAnimal;
  whatsapp: string | null;
}) {
  const contact = whatsappUrl(whatsapp, animal.name);
  const photo = animal.photos[0];
  const displayName = animal.name ?? 'Animal sem nome';
  return (
    <li className="ds-card">
      <div className="ds-card-photo">
        {photo ? (
          <img
            src={photo.url}
            alt={`Foto de ${displayName}`}
            loading="lazy"
          />
        ) : null}
        <span className="ds-status" data-tone={STATUS_TONE[animal.status]}>
          {STATUS_LABEL[animal.status]}
        </span>
      </div>
      <div className="ds-card-body">
        <div className="ds-card-title">
          <h3>
            <a className="ds-card-link" href={`#/animais/${animal.id}`}>
              {displayName}
            </a>
          </h3>
          <span className="ds-ficha">
            Ficha {fichaCode(animal.id)}
          </span>
        </div>
        {animal.description ? (
          <p className="ds-card-note">{animal.description}</p>
        ) : null}
        <dl className="ds-facts">
          <div>
            <dt>Espécie</dt>
            <dd>{SPECIE_LABELS[animal.specie]}</dd>
          </div>
          <div>
            <dt>Vacinado</dt>
            <dd>{animal.vaccinated ? 'Sim' : 'Não'}</dd>
          </div>
          <div>
            <dt>Castrado</dt>
            <dd>{animal.neutered ? 'Sim' : 'Não'}</dd>
          </div>
        </dl>
        <ul className="ds-chips" aria-label="Personalidade">
          {animal.personality.map((p) => (
            <li key={p} className="ds-chip">
              {PERSONALITY_LABELS[p]}
            </li>
          ))}
        </ul>
        <div className="ds-card-cta">
          {contact ? (
            <a href={contact} className="ds-btn ds-btn-primary">
              Quero adotar
            </a>
          ) : null}
        </div>
      </div>
    </li>
  );
}
