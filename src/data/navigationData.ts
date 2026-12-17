export interface NavLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

export const HEADER_NAV_LINKS: NavLink[] = [
  { label: 'Platform', href: '/platform' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Integrations', href: '/integrations' },
  { label: 'ROI', href: '/roi' },
  { label: 'Pricing', href: '/pricing' },
  // { label: 'Customers', href: '/customers' },
  { label: 'Resources', href: '/resources' },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Platform',
    links: [
      { label: 'How it works', href: '/platform' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Integrations', href: '/integrations' },
      { label: 'ROI Calculator', href: '/roi' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Owners & C-suite', href: '/solutions' },
      { label: 'Managers', href: '/solutions/managers' },
      { label: 'Sales Reps', href: '/solutions/sales-reps' },
      { label: 'Marketing', href: '/solutions/marketing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      // { label: 'Customers', href: '/customers' },
      // { label: 'Careers', href: '/careers' },
      { label: 'Resources', href: '/resources' },
    ],
  },
];

export const COMPANY_CONTACT = {
  companyName: 'DENTAL PULSE INDIA PRIVATE LIMITED',
  addressLine1: 'A-802, 8th Floor, T-1',
  addressLine2: 'Picasso Centre, Sector 61',
  addressLine3: 'Gurgaon, Haryana 122002',
  addressLine4: 'India',
  addressLines: [
    'A-802, 8th Floor, T-1',
    'Picasso Centre, Sector 61',
    'Gurgaon, Haryana 122002',
    'India',
  ],
  email: 'info@dentalpulseai.com',
  phone: '+919560194636',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/dentalpulseai/',
    icon: '/linkedin.png',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/dentalpulseai/',
    icon: '/instagram.png',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/people/Dental-Pulse/61594145142887/',
    icon: '/facebook.png',
  },
];
