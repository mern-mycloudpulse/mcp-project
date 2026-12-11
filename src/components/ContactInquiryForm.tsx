'use client';

import { useEffect, useId, useRef, useState, type ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import {
  CaptchaField,
  CountryCodePicker,
  FormInput,
  FormSelect,
  FormTextarea,
} from '@/components/ContactFormFields';
import { attachmentAccept, budgetRanges, checkAttachment } from '@/data/contactInquiry';
import { phoneLimits, validatePhone } from '@/lib/phoneLimits';
import { useGeoDialCode } from '@/hooks/useGeoDialCode';
import '@/styles/contact-modal.scss';

type FormValues = {
  fullName: string;
  email: string;
  countryCode: string;
  countryIso: string;
  mobile: string;
  budget: string;
  message: string;
  captcha: string;
};

function makeCaptcha() {
  const a = 1 + Math.floor(Math.random() * 9);
  const b = 1 + Math.floor(Math.random() * 9);
  return { a, b, sum: a + b };
}

type ContactInquiryFormProps = {
  onSubmitted?: () => void;
  showHead?: boolean;
  className?: string;
};

export function ContactInquiryForm({
  onSubmitted,
  showHead = true,
  className = '',
}: ContactInquiryFormProps) {
  const router = useRouter();
  const formId = useId();
  const [captcha, setCaptcha] = useState({ a: 0, b: 0, sum: 0 });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [attachment, setAttachment] = useState<File | null>(null);
  const [attachmentError, setAttachmentError] = useState('');

  const [submitError, setSubmitError] = useState('');

  const onFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const problem = checkAttachment(file);
    setAttachmentError(problem || '');
    setAttachment(problem ? null : file);
    if (problem) event.target.value = '';
  };

  const clearAttachment = () => {
    if (fileInputRef.current) fileInputRef.current.value = '';
    setAttachment(null);
    setAttachmentError('');
  };

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    trigger,
    watch,
    clearErrors,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    mode: 'onBlur',
    defaultValues: {
      fullName: '',
      email: '',
      countryCode: '+91',
      countryIso: 'in',
      mobile: '',
      budget: '',
      message: '',
      captcha: '',
    },
  });

  const countryCode = watch('countryCode');
  const countryIso = watch('countryIso');
  const limits = phoneLimits(countryCode, countryIso);

  const { markManualCountry } = useGeoDialCode((geo) => {
    setValue('countryCode', geo.code, { shouldDirty: false });
    setValue('countryIso', geo.iso, { shouldDirty: false });
  });

  useEffect(() => {
    setCaptcha(makeCaptcha());
    register('countryCode');
    register('countryIso');
  }, [register]);

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError('');

    const captchaAnswer = String(values.captcha ?? '').trim();
    if (!captcha.sum || Number(captchaAnswer) !== captcha.sum) {
      setError('captcha', { type: 'validate', message: 'Incorrect CAPTCHA' });
      setCaptcha(makeCaptcha());
      return;
    }

    const data = new FormData();
    data.set('full_name', values.fullName);
    data.set('email', values.email);
    data.set('country_code', values.mobile ? values.countryCode : '');
    data.set('mobile', values.mobile);
    data.set('budget', values.budget);
    data.set('message', values.message);
    if (attachment) data.set('attachment', attachment);

    try {
      await axios.post('/api/inquiries', data);
      reset({ countryCode, countryIso });
      clearAttachment();
      onSubmitted?.();
      router.push('/thank-you');
    } catch (error) {
      setSubmitError(axios.isAxiosError(error) && error.response?.data?.error
        || 'Unable to send your inquiry. Please try again.');
      setValue('captcha', '');
    } finally {
      setCaptcha(makeCaptcha());
    }
  });

  return (
    <div className={`cm-form-pane ${className}`.trim()}>
      {showHead ? (
        <div className="cm-form-head">
          <h3>Share your brief</h3>
          <p className="cm-form-head-copy cm-form-head-copy--desktop">
            Tell us who you are and what to build — we&apos;ll take it from there.
          </p>
          <p className="cm-form-head-copy cm-form-head-copy--mobile">
            Tell us what to build — we&apos;ll handle the rest.
          </p>
        </div>
      ) : null}
      <form
        id={formId}
        className="cm-form contact-fields"
        onSubmit={onSubmit}
        noValidate
      >
        <p className="cm-assurance">
          <span>
            We respond within <strong>15 minutes</strong>
          </span>
        </p>

        <div className="cm-row">
          <div className="cm-labeled">
            <span>Name *</span>
            <FormInput
              error={errors.fullName?.message}
              placeholder="Your full name"
              autoComplete="name"
              aria-invalid={!!errors.fullName}
              {...register('fullName', {
                required: 'Name is required',
                minLength: { value: 2, message: 'Enter your full name' },
                maxLength: { value: 120, message: 'Name is too long' },
              })}
            />
          </div>

          <div className="cm-labeled">
            <span>Email *</span>
            <FormInput
              error={errors.email?.message}
              type="email"
              placeholder="Your email address"
              autoComplete="email"
              aria-invalid={!!errors.email}
              {...register('email', {
                required: 'Email is required',
                maxLength: { value: 200, message: 'Email is too long' },
                validate: (value) => value.includes('@') || 'Enter a valid email',
              })}
            />
          </div>
        </div>

        <div className="cm-labeled">
          <span>Country code &amp; phone number</span>
          <div className="cm-phone-field">
            <div className={`cm-phone${errors.mobile ? ' has-error' : ''}`}>
              <CountryCodePicker
                code={countryCode}
                iso={countryIso}
                onChange={({ code, iso }) => {
                  markManualCountry();
                  setValue('countryCode', code, { shouldDirty: true });
                  setValue('countryIso', iso, { shouldDirty: true });
                  const next = phoneLimits(code, iso);
                  const current = getValues('mobile');
                  if (current) {
                    setValue('mobile', current.slice(0, next.max));
                    void trigger('mobile');
                  } else {
                    clearErrors('mobile');
                  }
                }}
              />
              <FormInput
                hideError
                type="tel"
                inputMode="numeric"
                placeholder={limits.min === limits.max ? `${limits.max}-digit number` : `${limits.min}–${limits.max} digits`}
                autoComplete="tel"
                maxLength={limits.max}
                aria-invalid={!!errors.mobile}
                {...register('mobile', {
                  // digits only, capped at the country's maximum
                  onChange: (event) => {
                    const clean = event.target.value.replace(/\D/g, '').slice(0, limits.max);
                    if (clean !== event.target.value) setValue('mobile', clean);
                  },
                  validate: (value) => validatePhone(value, countryCode, countryIso),
                })}
              />
            </div>
            {errors.mobile ? <span className="cm-error">{errors.mobile.message}</span> : null}
          </div>
        </div>

        <div className="cm-row">
          <div className="cm-labeled">
            <span>Budget range</span>
            <FormSelect error={errors.budget?.message} aria-invalid={!!errors.budget} {...register('budget')}>
              <option value="">Select a budget range</option>
              {budgetRanges.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </FormSelect>
          </div>
          <div className="cm-labeled">
            <span>Attachment</span>
            <div className="cm-upload-wrap">
              <label className={`cm-upload${attachment ? ' is-active' : ''}`}>
                <input ref={fileInputRef} type="file" aria-label="Attachment" accept={attachmentAccept}
                  onChange={onFileChange} />
                <span className={attachment ? 'is-filled' : undefined}>{attachment?.name || 'PDF, DOC, JPG or PNG (max 10 MB)'}</span>
              </label>
              {attachment ? (
                <button type="button" className="cm-upload-clear" aria-label="Remove attachment" onClick={clearAttachment}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </button>
              ) : null}
            </div>
            {attachmentError ? <span className="cm-error">{attachmentError}</span> : null}
          </div>
        </div>

        <div className="cm-labeled">
          <span>Brief about the project *</span>
          <FormTextarea
            error={errors.message?.message}
            rows={3}
            placeholder="What are you building, and who is it for?"
            aria-invalid={!!errors.message}
            {...register('message', {
              required: 'Tell us about the project',
              minLength: { value: 12, message: 'Please add a bit more detail' },
              maxLength: { value: 5000, message: 'Please keep the brief under 5,000 characters' },
            })}
          />
        </div>

        <div className="cm-submit-row">
          <CaptchaField
            equation={captcha.a && captcha.b ? `${captcha.a} + ${captcha.b} =` : '…'}
            error={errors.captcha?.message}
            inputProps={{
              inputMode: 'numeric',
              'aria-label': 'CAPTCHA result',
              'aria-invalid': !!errors.captcha,
              ...register('captcha', {
                required: 'Solve the captcha',
                validate: (value) => Number(value) === captcha.sum || 'Incorrect answer',
              }),
            }}
          />

          <button className="cm-submit" type="submit" disabled={isSubmitting || !captcha.sum}>
            <span>{isSubmitting ? 'Sending…' : 'Submit Now'}</span>
            {!isSubmitting ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 12h12m0 0-5-5m5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : null}
          </button>
        </div>

        {submitError ? (
          <p className="cm-form-alert" role="alert">
            {submitError}
          </p>
        ) : null}
      </form>
    </div>
  );
}