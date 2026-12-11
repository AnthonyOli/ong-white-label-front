import { useId } from 'react';
import {
  PERSONALITIES,
  PERSONALITY_LABELS,
  SPECIES,
  SPECIE_LABELS,
  type AnimalFilters,
  type Personality,
  type Specie,
} from '../lib/public.ts';

export function AnimalFiltersForm({
  filters,
  onChange,
  onClear,
  hasActive,
}: {
  filters: AnimalFilters;
  onChange: (next: AnimalFilters) => void;
  onClear: () => void;
  hasActive: boolean;
}) {
  const uid = useId();
  return (
    <form
      role="search"
      aria-label="Buscar animais"
      className="ds-filters"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="ds-field">
        <label htmlFor={`${uid}-search`}>Buscar por nome</label>
        <input
          id={`${uid}-search`}
          type="search"
          className="ds-input"
          placeholder="Ex. Thor"
          value={filters.search ?? ''}
          onChange={(e) =>
            onChange({ ...filters, search: e.target.value || undefined })
          }
        />
      </div>
      <div className="ds-field">
        <label htmlFor={`${uid}-specie`}>Espécie</label>
        <select
          id={`${uid}-specie`}
          className="ds-select"
          value={filters.specie ?? ''}
          onChange={(e) =>
            onChange({
              ...filters,
              specie: (e.target.value || undefined) as Specie | undefined,
            })
          }
        >
          <option value="">Todas</option>
          {SPECIES.map((s) => (
            <option key={s} value={s}>
              {SPECIE_LABELS[s]}
            </option>
          ))}
        </select>
      </div>
      <div className="ds-field">
        <label htmlFor={`${uid}-personality`}>Personalidade</label>
        <select
          id={`${uid}-personality`}
          className="ds-select"
          value={filters.personality ?? ''}
          onChange={(e) =>
            onChange({
              ...filters,
              personality: (e.target.value || undefined) as
                | Personality
                | undefined,
            })
          }
        >
          <option value="">Todas</option>
          {PERSONALITIES.map((p) => (
            <option key={p} value={p}>
              {PERSONALITY_LABELS[p]}
            </option>
          ))}
        </select>
      </div>
      {hasActive ? (
        <button
          type="button"
          className="ds-btn ds-btn-secondary"
          onClick={onClear}
        >
          Limpar filtros
        </button>
      ) : null}
    </form>
  );
}
