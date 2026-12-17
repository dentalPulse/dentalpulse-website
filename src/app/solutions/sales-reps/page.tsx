import type { Metadata } from 'next';
import { SolutionsRoleNav } from '@/components/solutions/SolutionsRoleNav';
import { SalesRepsHero } from '@/components/solutions/sales-reps/SalesRepsHero';
import { SalesRepsQuestionsSection } from '@/components/solutions/sales-reps/SalesRepsQuestionsSection';
import { SalesRepsCapabilitiesSection } from '@/components/solutions/sales-reps/SalesRepsCapabilitiesSection';
import { SalesRepsQuoteSection } from '@/components/solutions/sales-reps/SalesRepsQuoteSection';
import { SalesRepsRolesCrosslink } from '@/components/solutions/sales-reps/SalesRepsRolesCrosslink';
import { SalesRepsCTA } from '@/components/solutions/sales-reps/SalesRepsCTA';

export const metadata: Metadata = {
  title: 'Solutions for Sales Representatives | DENTAL PULSE INDIA PRIVATE LIMITED',
  description:
    'Walk into every dental practice knowing what to say. Start each day with a ranked list of priority stops and talking points.',
  alternates: {
    canonical: 'https://dentalpulseai.com/solutions/sales-reps',
  },
  openGraph: {
    title: 'Solutions for Sales Representatives | DENTAL PULSE INDIA PRIVATE LIMITED',
    description:
      'Walk into every dental practice knowing what to say. Start each day with a ranked list of priority stops and talking points.',
    url: 'https://dentalpulseai.com/solutions/sales-reps',
  },
};

export default function SalesRepsPage() {
  return (
    <div className="flex-1 w-full flex flex-col bg-white">
      <SolutionsRoleNav activeRole="sales-reps" />
      <SalesRepsHero />
      <SalesRepsQuestionsSection />
      <SalesRepsCapabilitiesSection />
      <SalesRepsQuoteSection />
      <SalesRepsRolesCrosslink />
      <SalesRepsCTA />
    </div>
  );
}
