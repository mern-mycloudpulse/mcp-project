'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AdminHeader } from './AdminHeader';
import { AdminTableCell } from './AdminTableCell';
import { AdminDocumentDownload, AdminFilters, AdminPagination } from './AdminTableControls';
import { careerPositions } from '@/data/about/careerApplication';
import styles from './LeadPortal.module.scss';

type Application = {
  id: number;
  name: string;
  email: string;
  phone: string;
  post: string;
  experience_years: string | null;
  preferred_location: string | null;
  expected_salary_inr: number | null;
  current_salary_inr: number | null;
  message: string | null;
  resume_original_name: string | null;
  created_at: string;
};

const salary = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

export function CareerApplications({ id }: { id?: string }) {
  const [applications, setApplications] = useState<Application[]>([]);
  const [filters, setFilters] = useState(() => new URLSearchParams());
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams(id ? { id } : filters);
    if (!id) {
      params.set('page', String(page));
      params.set('limit', '10');
    }
    setLoading(true);
    setError('');
    setApplications([]);
    async function load() {
      try {
        const response = await fetch('/api/admin/careers?' + params, { signal: controller.signal });
        if (response.status === 401) throw new Error('Sign in from the Lead Portal to view career applications.');
        if (!response.ok) throw new Error('Unable to load career applications.');
        const data = await response.json();
        if (controller.signal.aborted) return;
        setApplications(data.applications);
        setHasMore(data.hasMore);
      } catch (error) {
        if (!controller.signal.aborted) setError(error instanceof Error ? error.message : 'Unable to load career applications.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [id, page, filters]);

  return (
    <div className={styles.root}>
      <AdminHeader section="careers" />
      <main className={styles.content}>
        <div className={styles.contentHead}>
          <h1>Career Applications</h1>
          {id && <Link href="/cpadmin/careers">All applications</Link>}
        </div>
        {!id && <AdminFilters fields={[
          { name: 'q', label: 'Name, email or phone' },
          { name: 'role', label: 'Role', options: careerPositions },
          { name: 'experience', label: 'Experience' },
        ]} disabled={loading} onApply={nextFilters => {
          setPage(1);
          setFilters(nextFilters);
        }} />}
        {loading && <p role="status">Loading applications…</p>}
        {error && <p className={styles.error} role="alert">{error}</p>}
        {!loading && !error && applications.length === 0 && <p>No applications found.</p>}
        {applications.length > 0 && (
          <div className={styles.tableWrap}>
            <table className={styles.table} role="table">
              <thead role="rowgroup"><tr role="row">
                <th scope="col" role="columnheader">ID</th><th scope="col" role="columnheader">Applicant</th><th scope="col" role="columnheader">Role</th><th scope="col" role="columnheader">Experience</th><th scope="col" role="columnheader">Location</th>
                <th scope="col" role="columnheader">Expected salary</th><th scope="col" role="columnheader">Current salary</th><th scope="col" role="columnheader">LinkedIn</th><th scope="col" role="columnheader">Résumé</th><th scope="col" role="columnheader">Submitted</th>
              </tr></thead>
              <tbody role="rowgroup">{applications.map(application => (
                <tr role="row" key={application.id}>
                  <AdminTableCell label="ID">{application.id}</AdminTableCell>
                  <AdminTableCell label="Applicant">{application.name}<br />{application.email}<br />{application.phone}</AdminTableCell>
                  <AdminTableCell label="Role">{application.post}</AdminTableCell>
                  <AdminTableCell label="Experience">{application.experience_years ?? '—'}</AdminTableCell>
                  <AdminTableCell label="Location">{application.preferred_location ?? '—'}</AdminTableCell>
                  <AdminTableCell label="Expected salary">{application.expected_salary_inr === null ? '—' : salary.format(application.expected_salary_inr)}</AdminTableCell>
                  <AdminTableCell label="Current salary">{application.current_salary_inr === null ? '—' : salary.format(application.current_salary_inr)}</AdminTableCell>
                  <AdminTableCell label="LinkedIn">{application.message
                    ? <a href={application.message} target="_blank" rel="noreferrer">{application.message.replace(/^https?:\/\/(www\.)?/i, '')}</a>
                    : '—'}</AdminTableCell>
                  <AdminTableCell label="Résumé">{application.resume_original_name
                    ? <AdminDocumentDownload href={`/api/admin/careers/${application.id}/resume`} name={application.resume_original_name} compact />
                    : '—'}</AdminTableCell>
                  <AdminTableCell label="Submitted">{new Date(application.created_at).toLocaleString()}</AdminTableCell>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
        {!id && !error && (
          <AdminPagination page={page} count={applications.length} hasMore={hasMore} loading={loading} onPage={setPage} />
        )}
      </main>
    </div>
  );
}
