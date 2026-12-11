'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { CountryCodePicker } from '@/components/ContactFormFields';
import { budgetRanges } from '@/components/ContactForm';
import {
  DigitalCaptcha,
  DigitalInput,
  DigitalSelect,
  DigitalTextarea,
} from '@/components/DigitalFormFields';
import { findCountryByCode } from '@/data/countryCodes';

type LeadValues = {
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

const emptyValues: LeadValues = {
  fullName: '',
  email: '',
  countryCode: '+91',
  countryIso: 'in',
  mobile: '',
  budget: '',
  message: '',
  captcha: '',
};

export function DigitalLeadForm({ variant = 'card' }: { variant?: 'card' | 'dark' }) {
  const [captcha, setCaptcha] = useState({ a: 0, b: 0, sum: 0 });
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<LeadValues>({ defaultValues: emptyValues });

  const countryCode = watch('countryCode');
  const countryIso = watch('countryIso');
  const selectedCountry = findCountryByCode(countryCode, countryIso);

  useEffect(() => {
    register('countryCode');
    register('countryIso');
  }, [register]);

  useEffect(() => {
    setCaptcha(makeCaptcha());
  }, []);

  const onSubmit = handleSubmit(() => {
    setSent(true);
    reset(emptyValues);
    setCaptcha(makeCaptcha());
    window.setTimeout(() => setSent(false), 4000);
  });

  return (
    <form className={`dig-form dig-form--${variant}`} onSubmit={onSubmit} noValidate>
      <p className="dig-assurance">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="7" fill="currentColor" />
          <path d="M4.6 8.2 6.8 10.3 11.4 5.7" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        All our projects are secured by NDA
      </p>

      <DigitalInput
        label="Name *"
        visibleLabel
        error={errors.fullName?.message}
        placeholder="Your full name"
        {...register('fullName', {
          required: 'Name is required',
          minLength: { value: 2, message: 'Enter your full name' },
        })}
      />
      <DigitalInput
        label="Email *"
        visibleLabel
        error={errors.email?.message}
        type="email"
        placeholder="Your email address"
        {...register('email', {
          required: 'Email is required',
          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
        })}
      />

      <div className="foot-upload-field">
        <span className="dig-field-label">Country code &amp; phone number</span>
        <div className={`dig-phone${errors.mobile ? ' has-error' : ''}`}>
          <CountryCodePicker
            variant="digital"
            code={countryCode}
            iso={countryIso}
            onChange={({ code, iso }) => {
              setValue('countryCode', code, { shouldDirty: true });
              setValue('countryIso', iso, { shouldDirty: true });
              clearErrors('mobile');
            }}
          />
          <DigitalInput
            hideError
            label="Phone number"
            type="tel"
            inputMode="numeric"
            placeholder="Enter your number"
            {...register('mobile', {
              validate: (value) => {
                const digits = value.replace(/\D/g, '');
                if (!digits) return true;
                if (
                  digits.length < Math.max(6, selectedCountry.digits - 3) ||
                  digits.length > selectedCountry.digits + 3
                ) {
                  return `Enter a valid ${selectedCountry.code} number`;
                }
                return true;
              },
            })}
          />
          {errors.mobile ? <em className="dig-form-error dig-phone-error">{errors.mobile.message}</em> : null}
        </div>
      </div>

      <DigitalSelect
        label="Budget range"
        visibleLabel
        error={errors.budget?.message}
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

      <DigitalTextarea
        label="Brief about the project *"
        visibleLabel
        error={errors.message?.message}
        rows={4}
        placeholder="What are you building, and who is it for?"
        {...register('message', {
          required: 'Tell us about the project',
          minLength: { value: 12, message: 'Please add a bit more detail' },
        })}
      />

      <DigitalCaptcha
        equation={`${captcha.a} + ${captcha.b} =`}
        error={errors.captcha?.message}
        inputProps={{
          inputMode: 'numeric',
          'aria-label': 'CAPTCHA result',
          ...register('captcha', {
            required: 'Solve the captcha',
            validate: (value) => Number(value) === captcha.sum || 'Incorrect answer',
          }),
        }}
      />

      <button type="submit" className="dig-submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending…' : 'Submit Now'}
      </button>

      {sent ? <p className="dig-form-ok">Thanks — our team will reach out shortly.</p> : null}
    </form>
  );
}
