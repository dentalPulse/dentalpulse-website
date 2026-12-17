import type { Metadata } from 'next';
// import { CustomersPageContent } from '@/components/customers/CustomersPageContent';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Customers & Case Studies | DENTAL PULSE INDIA PRIVATE LIMITED',
  description:
    'See how dental laboratories use DentalPulse to prevent doctor churn, grow high-margin case volume, and automate lab sales workflows.',
  alternates: {
    canonical: 'https://dentalpulseai.com/customers',
  },
  openGraph: {
    title: 'Customers & Case Studies | DENTAL PULSE INDIA PRIVATE LIMITED',
    description:
      'See how dental laboratories use DentalPulse to prevent doctor churn, grow high-margin case volume, and automate lab sales workflows.',
    url: 'https://dentalpulseai.com/customers',
  },
};

export default function CustomersPage() {
  notFound();
  /*
  return (
    <div className="flex-1 w-full flex flex-col bg-white">
      <CustomersPageContent />
    </div>
  );
  */
}
