import type { Metadata } from 'next';
// import { CareersPageContent } from '@/components/careers/CareersPageContent';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Careers | Join DENTAL PULSE INDIA PRIVATE LIMITED',
  description:
    'Join the team building the intelligence layer for dental laboratories. Explore open engineering, product, sales, and operations roles.',
  alternates: {
    canonical: 'https://dentalpulseai.com/careers',
  },
  openGraph: {
    title: 'Careers | Join DENTAL PULSE INDIA PRIVATE LIMITED',
    description:
      'Join the team building the intelligence layer for dental laboratories. Explore open engineering, product, sales, and operations roles.',
    url: 'https://dentalpulseai.com/careers',
  },
};

export default function CareersPage() {
  notFound();
  /*
  return (
    <div className="flex-1 w-full flex flex-col bg-white">
      <CareersPageContent />
    </div>
  );
  */
}
