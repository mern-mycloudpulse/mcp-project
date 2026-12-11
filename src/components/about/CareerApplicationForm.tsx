'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { careerPositions, resumeMaxBytes } from '@/data/about/careerApplication';
import styles from './CareerApplicationForm.module.scss';

type CareerValues = {
  name: string;
  email: string;
  phone: string;
  position: string;
  experience: string;
  expectedSalary: string;
  currentSalary: string;
  linkedinUrl: string;
  resume: FileList;
  privacyNotice: boolean;
};

const digitsOnly = (event: FormEvent<HTMLInputElement>) => {
  event.currentTarget.value = event.currentTarget.value.replace(/\D/g, '');
};

export function CareerApplicationForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<CareerValues>({ mode: 'onBlur' });

  const submit = handleSubmit(async (values) => {
    setError('');
    const data = new FormData();
    data.set('name', values.name);
    data.set('email', values.email);
    data.set('phone', values.phone);
    data.set('position', values.position);
    data.set('experience', values.experience);
    data.set('expectedSalary', values.expectedSalary);
    data.set('currentSalary', values.currentSalary);
    data.set('linkedinUrl', values.linkedinUrl);
    data.set('resume', values.resume[0]);

    try {
      await axios.post('/api/career', data);
      setSent(true);
    } catch (err) {
      setError(axios.isAxiosError(err) && err.response?.data?.error
        || 'Unable to submit your application. Please try again.');
    }
  });

  const fieldError = (name: keyof CareerValues) => errors[name] && (
    <span className={styles.fieldError} role="alert">{errors[name]?.message}</span>
  );

  return (
    <section className={`hdd-block ${styles.section}`} id="career-application" aria-labelledby="career-application-title">
      <div className="wrap">
        <div className={styles.panel}>
          <h2 id="career-application-title">Register your interest</h2>
          <p>Choose a role or area you’d like us to consider you for when a relevant vacancy opens.</p>
          {sent ? <p role="status">Your application was submitted. Thank you for your interest in MyCloudPulse.</p> : (
            <form className={styles.form} onSubmit={submit} noValidate>
              <label>Full name
                <input autoComplete="name" aria-invalid={!!errors.name} {...register('name', {
                  required: 'Enter your full name',
                  minLength: { value: 2, message: 'Enter your full name' },
                  maxLength: { value: 120, message: 'Name is too long' },
                })} />
                {fieldError('name')}
              </label>
              <label>Email
                <input type="email" autoComplete="email" aria-invalid={!!errors.email} {...register('email', {
                  required: 'Enter your email',
                  maxLength: { value: 200, message: 'Email is too long' },
                  validate: (value) => value.includes('@') || 'Enter a valid email',
                })} />
                {fieldError('email')}
              </label>
              <label>Phone number
                <input type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="9876543210" maxLength={10}
                  onInput={digitsOnly} aria-invalid={!!errors.phone} {...register('phone', {
                    required: 'Enter your phone number',
                    pattern: { value: /^\d{10}$/, message: 'Enter exactly 10 digits' },
                  })} />
                {fieldError('phone')}
              </label>
              <label>Position or area of interest
                <select defaultValue="" aria-invalid={!!errors.position} {...register('position', { required: 'Select an area' })}>
                  <option value="" disabled>Select an area</option>
                  {careerPositions.map(position => <option key={position}>{position}</option>)}
                </select>
                {fieldError('position')}
              </label>
              <label>Years of experience
                <input inputMode="decimal" placeholder="1.5" aria-invalid={!!errors.experience} {...register('experience', {
                  required: 'Enter your experience',
                  pattern: { value: /^\d{1,2}(\.\d{1,2})?$/, message: 'Enter years like 2 or 1.5' },
                })} />
                {fieldError('experience')}
              </label>
              <label>Expected annual salary (INR)
                <input inputMode="numeric" placeholder="600000" maxLength={9} onInput={digitsOnly}
                  aria-invalid={!!errors.expectedSalary} {...register('expectedSalary', { required: 'Enter your expected salary' })} />
                {fieldError('expectedSalary')}
              </label>
              <label>Current annual salary (INR, optional)
                <input inputMode="numeric" placeholder="400000" maxLength={9} onInput={digitsOnly} {...register('currentSalary')} />
              </label>
              <label>LinkedIn profile URL (optional)
                <input type="url" inputMode="url" placeholder="https://www.linkedin.com/in/your-profile"
                  aria-invalid={!!errors.linkedinUrl} {...register('linkedinUrl', {
                    maxLength: { value: 255, message: 'URL is too long' },
                    validate: (value) => !value || value.startsWith('https://') || 'URL must start with https://',
                  })} />
                {fieldError('linkedinUrl')}
              </label>
              <label>Résumé (PDF, max 5 MB)
                <input type="file" accept=".pdf" aria-invalid={!!errors.resume} {...register('resume', {
                  validate: (files) => {
                    const file = files?.[0];
                    if (!file) return 'Attach your résumé';
                    if (!file.name.toLowerCase().endsWith('.pdf')) return 'Only PDF files are allowed';
                    return file.size <= resumeMaxBytes || 'File must be 5 MB or smaller';
                  },
                })} />
                {fieldError('resume')}
              </label>
              <label className={styles.notice}>
                <input type="checkbox" aria-invalid={!!errors.privacyNotice} {...register('privacyNotice', {
                  required: 'Acknowledge the recruitment privacy notice to continue',
                })} />
                <span>I’ve read the <Link href="/privacy-policy#recruitment" target="_blank">recruitment privacy notice (opens in a new tab)</Link> and understand that MyCloudPulse will use my information to evaluate and respond to my application.
                  {fieldError('privacyNotice')}
                </span>
              </label>
              {error && <p className={styles.error} role="alert">{error}</p>}
              <button className="hdd-btn hdd-btn--primary" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting…' : 'Submit application'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
