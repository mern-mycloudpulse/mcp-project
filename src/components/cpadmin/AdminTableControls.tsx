import { useState, type FormEvent } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import styles from './LeadPortal.module.scss';

const isoDate = (date: Date | null) => date ? date.toLocaleDateString('en-CA') : '';

type Filter = { name: string; label: string; options?: readonly string[] };

export function AdminFilters({ fields, disabled, onApply }: {
  fields: Filter[];
  disabled: boolean;
  onApply: (filters: URLSearchParams) => void;
}) {
  const [[from, to], setRange] = useState<[Date | null, Date | null]>([null, null]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const filters = new URLSearchParams();
    for (const [name, value] of new FormData(event.currentTarget)) {
      const term = String(value).trim();
      if (term) filters.set(name, term);
    }
    onApply(filters);
  }

  return (
    <form className={styles.filters} aria-label="Filter records" onSubmit={submit} onReset={() => {
      setRange([null, null]);
      onApply(new URLSearchParams());
    }}>
      <label className={styles.dateRange}>
        <span>Date range</span>
        <DatePicker
          selectsRange
          startDate={from}
          endDate={to}
          onChange={(range) => setRange(range)}
          maxDate={new Date()}
          dateFormat="dd MMM yyyy"
          placeholderText="From – To"
          isClearable
        />
        <input type="hidden" name="from" value={isoDate(from)} />
        <input type="hidden" name="to" value={isoDate(to ?? from)} />
      </label>
      {fields.map(({ name, label, options }) => (
        <label key={name}>
          <span>{label}</span>
          {options ? (
            <select name={name}>
              <option value="">All</option>
              {options.map(option => <option key={option}>{option}</option>)}
            </select>
          ) : <input type="search" name={name} maxLength={120} />}
        </label>
      ))}
      <div className={styles.filterActions}>
        <button className={styles.applyFilters} type="submit" disabled={disabled}>Apply filters</button>
        <button className={styles.tableButton} type="reset" disabled={disabled}>Clear</button>
      </div>
    </form>
  );
}

export function AdminPagination({ page, count, hasMore, loading, onPage }: {
  page: number;
  count: number;
  hasMore: boolean;
  loading: boolean;
  onPage: (page: number) => void;
}) {
  return (
    <nav className={styles.pagination} aria-label="Table pagination">
      <span role="status">
        {loading ? 'Loading…' : count ? `Showing ${(page - 1) * 10 + 1}–${(page - 1) * 10 + count}` : 'No matching records'}
      </span>
      <div className={styles.filterActions}>
        <button className={styles.tableButton} type="button" disabled={loading || page === 1} onClick={() => onPage(page - 1)}>Previous</button>
        <span>Page {page}</span>
        <button className={styles.tableButton} type="button" disabled={loading || !hasMore} onClick={() => onPage(page + 1)}>Next</button>
      </div>
    </nav>
  );
}

export function AdminDocumentDownload({ href, name, compact = false }: { href: string; name: string; compact?: boolean }) {
  return (
    <a
      className={compact ? `${styles.documentDownload} ${styles.documentDownloadCompact}` : styles.documentDownload}
      href={href}
      download
      aria-label={`Download ${name}`}
      title={compact ? name : undefined}
    >
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10z" />
        <path d="M13 3v7h7M12 12v6m-2.5-2.5L12 18l2.5-2.5" />
      </svg>
      <span>{compact ? 'Download' : name}</span>
    </a>
  );
}
