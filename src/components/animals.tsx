import { useEffect, useState } from 'react';
import {
  listAnimals,
  type AnimalFilters,
  type PublicAnimal,
} from '../lib/public.ts';
import { AnimalCard } from './animal-card.tsx';
import { AnimalFiltersForm } from './animal-filters.tsx';
import { Notice, Section } from './ui.tsx';

// Bloco "em destaque" da home (T1): busca rápida + 6 + link para a listagem.
export function Animals({ whatsapp }: { whatsapp: string | null }) {
  const [filters, setFilters] = useState<AnimalFilters>({});
  const [animals, setAnimals] = useState<PublicAnimal[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Debounce da busca para não disparar uma requisição por tecla.
    const t = setTimeout(() => {
      listAnimals(filters).then(
        (data) => {
          setAnimals(data);
          setError(false);
        },
        () => {
          setAnimals(null);
          setError(true);
        },
      );
    }, 300);
    return () => clearTimeout(t);
  }, [filters]);

  return (
    <Section
      id="animais"
      title="Animais em destaque"
      description="Busque pelo nome ou filtre por espécie e personalidade."
    >
      <AnimalFiltersForm
        filters={filters}
        onChange={setFilters}
        onClear={() => setFilters({})}
        hasActive={Object.keys(filters).length > 0}
      />

      {error ? (
        <Notice tone="error">
          <p>Não foi possível carregar os animais.</p>
          <button
            type="button"
            className="ds-btn ds-btn-secondary"
            onClick={() => setFilters((f) => ({ ...f }))}
          >
            Tentar de novo
          </button>
        </Notice>
      ) : animals === null ? (
        <Notice>
          <p>Carregando animais…</p>
        </Notice>
      ) : animals.length === 0 ? (
        <Notice>
          <p>Nenhum animal disponível com esses filtros no momento.</p>
        </Notice>
      ) : (
        <>
          <ul className="ds-grid">
            {animals.slice(0, 6).map((animal) => (
              <AnimalCard key={animal.id} animal={animal} whatsapp={whatsapp} />
            ))}
          </ul>
          <p className="ds-section-cta">
            <a href="#/animais" className="ds-btn ds-btn-secondary">
              Ver todos os {animals.length}{' '}
              {animals.length === 1 ? 'animal' : 'animais'}
            </a>
          </p>
        </>
      )}
    </Section>
  );
}
