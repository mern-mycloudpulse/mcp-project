'use client';

import {
  useRef,
  useState,
  type ChangeEvent,
  type MutableRefObject,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';

type FieldProps = {
  label: string;
  error?: ReactNode;
  hideError?: boolean;
  visibleLabel?: boolean;
};

function invalidClassName(className: string | undefined, error: ReactNode) {
  return [className, error ? 'is-invalid' : ''].filter(Boolean).join(' ') || undefined;
}

export function DigitalInput({
  label,
  error,
  hideError = false,
  visibleLabel = false,
  className,
  ...props
}: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="dig-field">
      <span className={visibleLabel ? 'dig-field-label' : 'sr-only'}>{label}</span>
      <input {...props} className={invalidClassName(className, error)} />
      {!hideError && error ? <em>{error}</em> : null}
    </label>
  );
}

export function DigitalSelect({
  label,
  error,
  visibleLabel = false,
  className,
  children,
  ...props
}: FieldProps & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <label className="dig-field">
      <span className={visibleLabel ? 'dig-field-label' : 'sr-only'}>{label}</span>
      <select {...props} className={invalidClassName(className, error)}>
        {children}
      </select>
      {error ? <em>{error}</em> : null}
    </label>
  );
}

export function DigitalTextarea({
  label,
  error,
  visibleLabel = false,
  className,
  ...props
}: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className="dig-field">
      <span className={visibleLabel ? 'dig-field-label' : 'sr-only'}>{label}</span>
      <textarea {...props} className={invalidClassName(className, error)} />
      {error ? <em>{error}</em> : null}
    </label>
  );
}

export function DigitalFileUpload({
  id,
  fileName,
  inputRef,
  onChange,
  control = false,
  emptyLabel = 'Choose file or browse',
  accept = '.pdf,.doc,.docx,.png,.jpg,.jpeg',
  validate,
}: {
  id: string;
  fileName: string;
  inputRef: Ref<HTMLInputElement>;
  onChange: (file: File | null) => void;
  control?: boolean;
  emptyLabel?: string;
  accept?: string;
  /** Return an error message to reject the chosen file, or null to accept it. */
  validate?: (file: File) => string | null;
}) {
  const innerRef = useRef<HTMLInputElement | null>(null);
  const [error, setError] = useState('');

  // Keep our own ref and also hand the node to the parent's ref (if any).
  const setRefs = (node: HTMLInputElement | null) => {
    innerRef.current = node;
    if (typeof inputRef === 'function') inputRef(node);
    else if (inputRef) (inputRef as MutableRefObject<HTMLInputElement | null>).current = node;
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return; // dialog cancelled: keep the current selection
    const problem = validate?.(file) ?? null;
    if (problem) {
      event.target.value = '';
      setError(problem);
      onChange(null);
      return;
    }
    setError('');
    onChange(file);
  };

  const clearFile = () => {
    if (innerRef.current) innerRef.current.value = '';
    setError('');
    onChange(null);
  };

  return (
    <>
    <div className="dig-attach-wrap">
    <label className={`dig-attach${control ? ' dig-attach--control' : ''}${fileName ? ' has-file' : ''}`} htmlFor={id}>
      <input
        id={id}
        ref={setRefs}
        type="file"
        accept={accept}
        onChange={handleChange}
      />
      <svg className="dig-attach-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M8.5 12.5 14.8 6.2a3 3 0 1 1 4.2 4.2l-8.5 8.5a5 5 0 0 1-7.1-7.1l8-8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="dig-attach-copy">{fileName || emptyLabel}</span>
    </label>
    {fileName ? (
      <button type="button" className="dig-attach-clear" aria-label="Remove attachment" onClick={clearFile}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </button>
    ) : null}
    </div>
    {error ? <em className="dig-form-error" role="alert">{error}</em> : null}
    </>
  );
}

export function DigitalCaptcha({
  equation,
  error,
  inputProps,
  showError = true,
}: {
  equation: string;
  error?: ReactNode;
  inputProps: InputHTMLAttributes<HTMLInputElement>;
  showError?: boolean;
}) {
  return (
    <>
      <label className="dig-captcha">
        <span>{equation}</span>
        <input {...inputProps} className={invalidClassName(inputProps.className, error)} />
      </label>
      {showError && error ? <em className="dig-form-error">{error}</em> : null}
    </>
  );
}