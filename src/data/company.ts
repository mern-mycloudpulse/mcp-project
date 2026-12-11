export const SITE_URL = 'https://mycloudpulse.com';
export const SITE_NAME = 'MyCloudPulse';
export const COMPANY_LEGAL = 'MyCloudPulse Technology Pvt. Ltd.';

export const contact = {
  email: 'info@mycloudpulse.com',
  phone: '+91 890 581 7413',
  phoneHref: 'tel:+918905817413',
  address:
    '271, Second Floor, Mahaveer Nagar 2, Maharani Farm, Durgapura, Jaipur, Rajasthan 302018',
};

export const contactOffices = {
  india: {
    address: 'Second Floor, CP4-213, Apparel Park, RIICO, Sitapura, Jaipur, Rajasthan, India, 302022',
    phone: '+91-8905817413',
    phoneHref: contact.phoneHref,
  },
  canada: {
    address: '154 Elliott St W, #4, Windsor, ON, Canada',
    phone: '+1-204-408-3300',
    phoneHref: 'tel:+12044083300',
  },
};

export const navLinks = [
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Case Studies', to: '/portfolio' },
  { label: 'Contact', to: '/contact' },
];

export const serviceNav = [
  { label: 'Web Development', to: '/web-development' },
  { label: 'Mobile App Development', to: '/application-development' },
  { label: 'AI Development', to: '/ai-development' },
  { label: 'CRM Development', to: '/erp-software-development' },
  { label: 'Cloud Services', to: '/cloud-services' },
];

export const stats = [
  { value: 18, suffix: '+', label: 'Years of combined expertise' },
  { value: 100, suffix: '+', label: 'Projects delivered' },
  { value: 50, suffix: '+', label: 'Happy clients' },
  { value: 95, suffix: '%', label: 'Client retention' },
];
