import { CareerApplications } from '@/components/cpadmin/CareerApplications';

export default async function CareersPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  return <CareerApplications id={typeof id === 'string' ? id : undefined} />;
}
