import type { ReactNode } from 'react';

export function Section({
  id,
  title,
  description,
  band = false,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  band?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={band ? 'ds-section ds-section-band' : 'ds-section'}
    >
      <div className="ds-container">
        <h2 id={`${id}-title`}>{title}</h2>
        {description ? <p className="ds-section-desc">{description}</p> : null}
        <div className="ds-section-body">{children}</div>
      </div>
    </section>
  );
}

export function Notice({
  tone = 'info',
  children,
}: {
  tone?: 'info' | 'error';
  children: ReactNode;
}) {
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`ds-notice${tone === 'error' ? ' ds-notice-error' : ''}`}
    >
      {children}
    </div>
  );
}

export function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;
  const pages: (number | '…')[] = [];
  for (let p = 1; p <= totalPages; p++) {
    if (
      totalPages <= 7 ||
      p === 1 ||
      p === totalPages ||
      Math.abs(p - page) <= 1
    ) {
      pages.push(p);
    } else if (pages[pages.length - 1] !== '…') {
      pages.push('…');
    }
  }
  return (
    <nav aria-label="Paginação" className="ds-pagination">
      <button
        type="button"
        className="ds-btn ds-btn-secondary"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        aria-label="Página anterior"
      >
        ‹ Anterior
      </button>
      {pages.map((p, i) =>
        p === '…' ? (
          <span key={`gap-${i}`} aria-hidden="true" className="ds-page-gap">
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            className="ds-btn ds-btn-secondary"
            aria-label={`Página ${p}`}
            aria-current={p === page ? 'page' : undefined}
            onClick={() => onChange(p)}
          >
            {p}
          </button>
        ),
      )}
      <button
        type="button"
        className="ds-btn ds-btn-secondary"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
        aria-label="Próxima página"
      >
        Próxima ›
      </button>
    </nav>
  );
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div
      className="ds-progress"
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div style={{ width: `${clamped}%` }} />
    </div>
  );
}
