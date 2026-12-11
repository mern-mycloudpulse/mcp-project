'use client';

import { useEffect, useId, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { CountryCodePicker } from '@/components/ContactFormFields';
import {
  DigitalCaptcha,
  DigitalFileUpload,
  DigitalInput,
  DigitalSelect,
  DigitalTextarea,
} from '@/components/DigitalFormFields';
import { attachmentAccept, budgetRanges, checkAttachment } from '@/data/contactInquiry';
import { phoneLimits, validatePhone } from '@/lib/phoneLimits';
import { useGeoDialCode } from '@/hooks/useGeoDialCode';

export { budgetRanges };

type ContactValues = {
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
  const a = 1 + Math.floor(Math.random() * 8);
  const b = 1 + Math.floor(Math.random() * 8);
  return { a, b, sum: a + b };
}

const emptyValues: ContactValues = {
  fullName: '',
  email: '',
  countryCode: '+91',
  countryIso: 'in',
  mobile: '',
  budget: '',
  message: '',
  captcha: '',
};

export function ContactForm({
  variant = 'footer',
}: {
  variant?: 'footer' | 'hero';
}) {
  const router = useRouter();
  const attachmentId = useId();
  const [attachment, setAttachment] = useState<File | null>(null);
  const hero = variant === 'hero';
  const datingHeroLayout = hero;
  const [captcha, setCaptcha] = useState({ a: 0, b: 0, sum: 0 });

  const [submitError, setSubmitError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    watch,
    getValues,
    setValue,
    trigger,
    clearErrors,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    mode: 'onBlur',
    defaultValues: emptyValues,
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

  const submit = handleSubmit(async (values) => {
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
      reset({ ...emptyValues, countryCode, countryIso });
      setAttachment(null);
      router.push('/thank-you');
    } catch (error) {
      setSubmitError(axios.isAxiosError(error) && error.response?.data?.error
        || 'Unable to send your inquiry. Please try again.');
      setValue('captcha', '');
    } finally {
      setCaptcha(makeCaptcha());
    }
  });

  const captchaField = (
    <DigitalCaptcha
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
  );

  const nameField = (
    <DigitalInput
      label="Name *"
      visibleLabel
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
  );

  const emailField = (
    <DigitalInput
      label="Email *"
      visibleLabel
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
  );

  const phoneField = (
    <div className="foot-upload-field">
      <span className="dig-field-label">Country code &amp; phone number</span>
      <div className={`dig-phone${errors.mobile ? ' has-error' : ''}`}>
        <CountryCodePicker
          variant="digital"
          code={countryCode}
          iso={countryIso}
          onChange={({ code, iso }) => {
            markManualCountry();
            setValue('countryCode', code, { shouldDirty: true });
            setValue('countryIso', iso, { shouldDirty: true });
            const mobile = getValues('mobile');
            if (mobile) {
              const { max } = phoneLimits(code, iso);
              setValue('mobile', mobile.slice(0, max));
              void trigger('mobile');
              return;
            }
            clearErrors('mobile');
          }}
        />
        <DigitalInput
          hideError
          label="Phone number"
          type="tel"
          inputMode="numeric"
          placeholder="Enter your number"
          autoComplete="tel"
          aria-invalid={!!errors.mobile}
          error={errors.mobile?.message}
          {...register('mobile', {
            onChange: (event) => {
              const clean = event.target.value.replace(/\D/g, '').slice(0, limits.max);
              if (clean !== event.target.value) setValue('mobile', clean);
            },
            validate: (value) => validatePhone(value, getValues('countryCode'), getValues('countryIso')),
          })}
        />
        {errors.mobile ? <em className="dig-form-error dig-phone-error">{errors.mobile.message}</em> : null}
      </div>
    </div>
  );

  const budgetField = (
    <DigitalSelect
      label="Budget range"
      visibleLabel
      error={errors.budget?.message}
      aria-invalid={!!errors.budget}
      {...register('budget')}
    >
      <option value="">
        Select a budget range
      </option>
      {budgetRanges.map((range) => (
        <option key={range} value={range}>
          {range}
        </option>
      ))}
    </DigitalSelect>
  );

  const attachmentField = (
    <div className="foot-upload-field">
      <label className="dig-field-label" htmlFor={attachmentId}>Attachment</label>
      <DigitalFileUpload
        id={attachmentId}
        fileName={attachment?.name ?? ''}
        inputRef={null}
        onChange={setAttachment}
        control
        emptyLabel="PDF, DOC, JPG or PNG (max 10 MB)"
        accept={attachmentAccept}
        validate={checkAttachment}
      />
    </div>
  );

  const messageField = (
    <DigitalTextarea
      label="Brief about the project *"
      visibleLabel
      error={errors.message?.message}
      rows={hero ? 3 : 4}
      placeholder="What are you building, and who is it for?"
      aria-invalid={!!errors.message}
      {...register('message', {
        required: 'Tell us about the project',
        minLength: { value: 12, message: 'Please add a bit more detail' },
        maxLength: { value: 5000, message: 'Please keep the brief under 5,000 characters' },
      })}
    />
  );

  return (
    <form className={`dig-form dig-form--dark foot-digital-form${hero ? ` hero-contact-form${datingHeroLayout ? ' hero-contact-form--dating' : ''}` : ''}`} onSubmit={submit} noValidate>
      {hero ? (
        <>
          {datingHeroLayout ? (
            <div className="hero-contact-identity-row">
              {nameField}
              {emailField}
            </div>
          ) : (
            <>
              {nameField}
              {emailField}
            </>
          )}
          {datingHeroLayout ? (
            <div className="hero-contact-mobile-row">
              {phoneField}
            </div>
          ) : (
            phoneField
          )}
          <div className="hero-contact-utility-row">
            {budgetField}
            {attachmentField}
          </div>
          {messageField}
        </>
      ) : (
        <>
          <div className="foot-digital-grid">
            {nameField}
            {emailField}
          </div>
          {phoneField}
          <div className="foot-digital-grid">
            {budgetField}
            {attachmentField}
          </div>
          {messageField}
        </>
      )}

      {hero ? (
        <div className="hero-contact-actions">
          {captchaField}
          <button type="submit" className="dig-submit" disabled={isSubmitting || !captcha.sum}>
            {isSubmitting ? 'Sending…' : 'Submit Now'}
          </button>
        </div>
      ) : (
        <div className="foot-contact-actions">
          <div className="foot-contact-captcha">{captchaField}</div>
          <button type="submit" className="dig-submit" disabled={isSubmitting || !captcha.sum}>
            {isSubmitting ? 'Sending…' : 'Submit Now'}
          </button>
        </div>
      )}

      {submitError ? (
        <p className="dig-form-error" role="alert">
          {submitError}
        </p>
      ) : null}
    </form>
  );
}
