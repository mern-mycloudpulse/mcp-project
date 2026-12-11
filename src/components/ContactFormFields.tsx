'use client';

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { countryCodes, flagUrl, findCountryByCode } from '@/data/countryCodes';
import '@/styles/contact-modal.scss';

type FieldProps = {
  error?: ReactNode;
  hideError?: boolean;
};

export function FormInput({
  error,
  hideError = false,
  ...props
}: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`cm-field${error ? ' has-error' : ''}`}>
      <input {...props} />
      {!hideError && error ? <span className="cm-error">{error}</span> : null}
    </label>
  );
}

export function FormSelect({
  error,
  children,
  ...props
}: FieldProps & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <label className={`cm-field${error ? ' has-error' : ''}`}>
      <select {...props}>{children}</select>
      {error ? <span className="cm-error">{error}</span> : null}
    </label>
  );
}

export function FormTextarea({
  error,
  ...props
}: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className={`cm-field${error ? ' has-error' : ''}`}>
      <textarea {...props} />
      {error ? <span className="cm-error">{error}</span> : null}
    </label>
  );
}

export function CountryCodePicker({
  code,
  iso,
  onChange,
  variant = 'modal',
}: {
  code: string;
  iso: string;
  onChange: (next: { code: string; iso: string }) => void;
  variant?: 'modal' | 'digital';
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const selected = findCountryByCode(code, iso);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countryCodes;
    return countryCodes.filter(
      (country) =>
        country.name.toLowerCase().includes(q) ||
        country.code.includes(q) ||
        country.iso.toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    const timer = window.setTimeout(() => searchRef.current?.focus(), 30);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
      window.clearTimeout(timer);
    };
  }, [open]);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  return (
    <div className={`cm-code${variant === 'digital' ? ' dig-code' : ''}${open ? ' is-open' : ''}`} ref={rootRef}>
      <button
        type="button"
        className="cm-code-trigger"
        aria-label={`Country code ${selected.code}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <img className="cm-flag" src={flagUrl(selected.iso)} alt="" width={20} height={14} loading="lazy" />
        <span>{selected.code}</span>
        <span aria-hidden="true">▾</span>
      </button>

      {open ? (
        <div className="cm-code-menu" role="listbox" aria-label="Country codes">
          <div className="cm-code-search">
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search country or code"
              aria-label="Search country"
            />
          </div>
          <ul className="cm-code-list">
            {filtered.length === 0 ? (
              <li className="cm-code-empty">No countries found</li>
            ) : (
              filtered.map((country) => (
                <li
                  key={`${country.iso}-${country.code}`}
                  role="option"
                  aria-selected={country.iso === selected.iso && country.code === selected.code}
                >
                  <button
                    type="button"
                    className={country.iso === selected.iso && country.code === selected.code ? 'is-active' : undefined}
                    onClick={() => {
                      onChange({ code: country.code, iso: country.iso });
                      setOpen(false);
                    }}
                  >
                    <img className="cm-flag" src={flagUrl(country.iso)} alt="" width={20} height={14} loading="lazy" />
                    <span className="cm-code-name">{country.name}</span>
                    <span className="cm-code-value">{country.code}</span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export function CaptchaField({
  label = '',
  equation,
  error,
  inputProps,
  onRefresh,
}: {
  label?: string;
  equation: string;
  error?: ReactNode;
  inputProps: InputHTMLAttributes<HTMLInputElement>;
  onRefresh?: () => void;
}) {
  return (
    <div className={`cm-captcha${error ? ' has-error' : ''}`}>
      {label ? <span className="cm-captcha-label">{label}</span> : null}
      {onRefresh ? (
        <button
          type="button"
          className="cm-captcha-eq cm-captcha-refresh"
          onClick={onRefresh}
          aria-label="Refresh CAPTCHA"
        >
          {equation}
        </button>
      ) : (
        <span className="cm-captcha-eq">{equation}</span>
      )}
      <input {...inputProps} />
      {error ? <span className="cm-error">{error}</span> : null}
    </div>
  );
}
