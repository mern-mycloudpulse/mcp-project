export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Closed';

export type LeadRow = {
  id: string;
  name: string;
  email: string;
  phone: string;
  budget: string;
  source: string;
  status: LeadStatus;
  createdAt: string;
};

/** Placeholder leads for the frontend-only portal. */
export const sampleLeads: LeadRow[] = [
  {
    id: 'LD-1042',
    name: 'Aarav Mehta',
    email: 'aarav.mehta@example.com',
    phone: '+91 98765 43210',
    budget: '$25,000 – $50,000',
    source: 'Contact form',
    status: 'New',
    createdAt: '2026-12-02',
  },
  {
    id: 'LD-1041',
    name: 'Sofia Chen',
    email: 'sofia.chen@example.com',
    phone: '+1 415 555 0198',
    budget: '$10,000 – $25,000',
    source: 'Popup form',
    status: 'Contacted',
    createdAt: '2026-12-01',
  },
  {
    id: 'LD-1040',
    name: 'James Walker',
    email: 'james.walker@example.com',
    phone: '+44 7700 900123',
    budget: '$50,000+',
    source: 'Contact page',
    status: 'Qualified',
    createdAt: '2026-11-29',
  },
  {
    id: 'LD-1039',
    name: 'Priya Nair',
    email: 'priya.nair@example.com',
    phone: '+91 91234 56780',
    budget: '$5,000 – $10,000',
    source: 'Digital page',
    status: 'New',
    createdAt: '2026-11-28',
  },
  {
    id: 'LD-1038',
    name: 'Omar Hassan',
    email: 'omar.hassan@example.com',
    phone: '+971 50 123 4567',
    budget: '$25,000 – $50,000',
    source: 'Contact form',
    status: 'Closed',
    createdAt: '2026-11-26',
  },
];
