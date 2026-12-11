'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { AdminHeader, AdminLogo } from './AdminHeader';
import { AdminTableCell } from './AdminTableCell';
import { AdminDocumentDownload, AdminFilters, AdminPagination } from './AdminTableControls';
import styles from './LeadPortal.module.scss';

type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  budget: string | null;
  source: string;
  status: string;
  createdAt: string;
  attachmentName: string | null;
};

function statusClass(status: string) {
  switch (status.toLowerCase()) {
    case 'new':
      return styles.statusNew;
    case 'contacted':
      return styles.statusContacted;
    case 'qualified':
      return styles.statusQualified;
    case 'closed':
      return styles.statusClosed;
    default:
      return '';
  }
}

const inquiryDate = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });
const inquiryTime = new Intl.DateTimeFormat(undefined, { timeStyle: 'short' });

export function LeadPortal() {
  const [ready, setReady] = useState(false);
  const [auth, setAuth] = useState<string | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filters, setFilters] = useState(() => new URLSearchParams());
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [forgotNote, setForgotNote] = useState('');

  const loadLeads = useCallback(async (nextPage: number, activeFilters = new URLSearchParams(), signal?: AbortSignal) => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams(activeFilters);
      params.set('page', String(nextPage));
      params.set('limit', '10');
      const response = await fetch('/api/admin/inquiries?' + params, { signal });
      if (signal?.aborted) return;
      if (response.status === 401) {
        setAuth(null);
        setLeads([]);
        return;
      }
      if (!response.ok) throw new Error();
      const data = await response.json();
      if (signal?.aborted) return;
      setAuth(data.email);
      setLeads(data.inquiries);
      setFilters(activeFilters);
      setPage(data.page);
      setHasMore(data.hasMore);
    } catch {
      if (!signal?.aborted) setError('Unable to load inquiries. Please try again.');
    } finally {
      if (!signal?.aborted) {
        setReady(true);
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadLeads(1, undefined, controller.signal);
    return () => controller.abort();
  }, [loadLeads]);

  async function onLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setForgotNote('');
    if (!email.trim() || !password) {
      setError('Enter your email and password to continue.');
      return;
    }
    setSubmitting(true);
    try {
      const response = await fetch('/api/admin/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, remember }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error);
        return;
      }
      setPassword('');
      setAuth(data.email);
      await loadLeads(1);
    } catch {
      setError('Sign-in is temporarily unavailable.');
    } finally {
      setSubmitting(false);
    }
  }

  async function onLogout() {
    setLoading(true);
    try {
      const response = await fetch('/api/admin/session', { method: 'DELETE' });
      if (!response.ok) throw new Error();
      setAuth(null);
      setLeads([]);
      setFilters(new URLSearchParams());
      setError('');
      setForgotNote('');
    } catch {
      setError('Unable to log out. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  if (!ready) {
    return <div className={styles.root} aria-busy="true" />;
  }

  if (!auth) {
    return (
      <div className={styles.root}>
        <div className={styles.loginShell}>
          <div className={styles.loginCard}>
            <div className={styles.loginBrand}>
              <AdminLogo />
              <div>
                <h1 className={styles.loginTitle}>Your Technology Partner for Digital Transformation</h1>
                <p className={styles.loginSub}>Sign in to review website inquiries and career applications.</p>
              </div>
            </div>

            <form className={`${styles.form} ${styles.loginFormPanel}`} aria-label="Admin sign-in" onSubmit={onLogin} noValidate>
              <h1 className={styles.mobileLoginTitle}>Admin sign-in</h1>
              <label className={styles.field}>
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="username"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@company.com"
                  required
                />
              </label>

              <label className={styles.field}>
                <span>Password</span>
                <input
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                />
              </label>

              <div className={styles.row}>
                <label className={styles.remember}>
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                  />
                  Remember Me
                </label>
                <button
                  type="button"
                  className={styles.forgot}
                  onClick={() => setForgotNote('Contact your administrator to reset your password.')}
                >
                  Forgot Password?
                </button>
              </div>

              {error ? (
                <p className={styles.error} role="alert">
                  {error}
                </p>
              ) : null}
              {forgotNote ? (
                <p className={styles.hint} role="status">
                  {forgotNote}
                </p>
              ) : null}

              <button className={styles.submit} type="submit" disabled={submitting}>
                {submitting ? 'Signing in…' : 'Sign In'}
              </button>
            </form>

          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.root}>
      <div className={styles.dashboard}>
        <AdminHeader section="inquiries">
          <span className={styles.accountEmail}>{auth}</span>
          <button type="button" className={styles.logout} onClick={onLogout} disabled={loading}>
            Log out
          </button>
        </AdminHeader>

        <div className={`${styles.content} ${styles.inquiryContent}`}>
          <div className={styles.contentHead}>
            <div>
              <h1 id="inquiries-heading">Website inquiries</h1>
            </div>
            <span className={styles.count}>{leads.length} on this page</span>
          </div>

          <AdminFilters fields={[
            { name: 'q', label: 'Name, email or phone' },
            { name: 'status', label: 'Status', options: ['new', 'contacted', 'qualified', 'closed'] },
            { name: 'budget', label: 'Budget' },
          ]} disabled={loading} onApply={nextFilters => {
            void loadLeads(1, nextFilters);
          }} />

          {error && <p className={styles.error} role="alert">{error}</p>}
          <div className={styles.tableWrap} aria-busy={loading}>
            <table className={`${styles.table} ${styles.inquiryTable}`} role="table" aria-labelledby="inquiries-heading">
              <thead role="rowgroup">
                <tr role="row">
                  <th scope="col" role="columnheader">Inquiry</th>
                  <th scope="col" role="columnheader">Contact</th>
                  <th scope="col" role="columnheader">Budget / source</th>
                  <th scope="col" role="columnheader">Status</th>
                  <th scope="col" role="columnheader">Received</th>
                  <th scope="col" role="columnheader">Attachment</th>
                </tr>
              </thead>
              <tbody role="rowgroup">
                {leads.length === 0 && (
                  <tr role="row">
                    <td className={styles.inquiryEmpty} role="cell" colSpan={6}>
                      {loading ? 'Loading inquiries…' : error ? 'Inquiries unavailable' : 'No inquiries to show'}
                    </td>
                  </tr>
                )}
                {leads.map((lead) => {
                  const received = new Date(lead.createdAt);
                  const hasDate = Number.isFinite(received.getTime());

                  return (
                    <tr role="row" key={lead.id}>
                      <AdminTableCell label="Inquiry">
                        <strong>{lead.name || 'Unnamed inquiry'}</strong>
                        <span className={styles.inquirySecondary}>#{lead.id}</span>
                      </AdminTableCell>
                      <AdminTableCell label="Contact">
                        {lead.email ? <a href={`mailto:${lead.email}`}>{lead.email}</a> : '—'}
                        {lead.phone && <span className={styles.inquirySecondary}>{lead.phone}</span>}
                      </AdminTableCell>
                      <AdminTableCell label="Budget / source">
                        {lead.budget || '—'}
                        {lead.source && <span className={styles.inquirySecondary}>{lead.source}</span>}
                      </AdminTableCell>
                      <AdminTableCell label="Status">
                        <span className={`${styles.status} ${statusClass(lead.status)}`}>{lead.status}</span>
                      </AdminTableCell>
                      <AdminTableCell label="Received">
                        {hasDate ? (
                          <time dateTime={received.toISOString()}>
                            {inquiryDate.format(received)}
                            <span className={styles.inquirySecondary}>{inquiryTime.format(received)}</span>
                          </time>
                        ) : '—'}
                      </AdminTableCell>
                      <AdminTableCell label="Attachment">{lead.attachmentName ? (
                        <AdminDocumentDownload href={`/api/admin/inquiries/${lead.id}/attachment`} name={lead.attachmentName} />
                      ) : '—'}</AdminTableCell>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <AdminPagination page={page} count={leads.length} hasMore={hasMore} loading={loading} onPage={nextPage => void loadLeads(nextPage, filters)} />
        </div>
      </div>
    </div>
  );
}
