import { useEffect, useState } from 'react';
import {
  listAnimals,
  PERSONALITY_LABELS,
  SPECIE_LABELS,
  type AnimalFilters,
  type PublicAnimal,
} from '../lib/public.ts';
import { AnimalCard } from '../components/animal-card.tsx';
import { AnimalFiltersForm } from '../components/animal-filters.tsx';
import { Notice, Pagination } from '../components/ui.tsx';

const PAGE_SIZE = 12;

// Espelha o breakpoint lateral do .ds-listing em base.css.
const DESKTOP_QUERY = '(min-width: 1024px)';

// No desktop o filtro é lateral sempre visível; no mobile é drawer (details
// fechado). Um details fechado esconde o conteúdo e o CSS não consegue
// mostrá-lo, então o open precisa acompanhar o breakpoint.
function useDesktopFilter() {
  const [desktop, setDesktop] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia(DESKTOP_QUERY).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => setDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return desktop;
}

// Template T2: título e total → filtros → grade 12/página → paginação.
// Sem paginação no back, a página é recortada no cliente.
export function AnimalsPage({ whatsapp }: { whatsapp: string | null }) {
  const desktop = useDesktopFilter();
  const [filters, setFilters] = useState<AnimalFilters>({});
  const [animals, setAnimals] = useState<PublicAnimal[] | null>(null);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const t = setTimeout(() => {
      listAnimals(filters).then(
        (data) => {
          setAnimals(data);
          setError(false);
          setPage(1);
        },
        () => {
          setAnimals(null);
          setError(true);
        },
      );
    }, 300);
    return () => clearTimeout(t);
  }, [filters]);

  const totalPages = animals ? Math.ceil(animals.length / PAGE_SIZE) : 0;
  const current = Math.min(page, Math.max(totalPages, 1));
  const visible = animals
    ? animals.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)
    : [];

  const changePage = (next: number) => {
    setPage(next);
    document.getElementById('resultados')?.scrollIntoView();
  };

  const activeLabels: string[] = [];
  if (filters.search) activeLabels.push(`busca por “${filters.search}”`);
  if (filters.specie) activeLabels.push(SPECIE_LABELS[filters.specie]);
  if (filters.personality)
    activeLabels.push(PERSONALITY_LABELS[filters.personality]);

  return (
    <div className="ds-container ds-section ds-page-top">
      <h1>Animais para adoção</h1>
      <p role="status" className="ds-section-desc">
        {animals === null
          ? 'Carregando…'
          : `${animals.length} ${animals.length === 1 ? 'animal' : 'animais'}`}
      </p>

      <div className="ds-listing">
        <details className="ds-filter-box" open={desktop || undefined}>
          <summary>Filtrar animais</summary>
          <AnimalFiltersForm
            filters={filters}
            onChange={setFilters}
            onClear={() => setFilters({})}
            hasActive={activeLabels.length > 0}
          />
        </details>

        <div id="resultados">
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
              <p>
                Nenhum animal
                {activeLabels.length > 0
                  ? ` com ${activeLabels.join(', ')}`
                  : ' disponível'}
                {' '}no momento.
              </p>
              {activeLabels.length > 0 ? (
                <button
                  type="button"
                  className="ds-btn ds-btn-secondary"
                  onClick={() => setFilters({})}
                >
                  Limpar filtros
                </button>
              ) : null}
            </Notice>
          ) : (
            <>
              <ul className="ds-grid">
                {visible.map((animal) => (
                  <AnimalCard
                    key={animal.id}
                    animal={animal}
                    whatsapp={whatsapp}
                  />
                ))}
              </ul>
              <Pagination
                page={current}
                totalPages={totalPages}
                onChange={changePage}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
