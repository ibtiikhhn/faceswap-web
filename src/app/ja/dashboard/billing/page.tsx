import { BillingPage } from '@/components/dashboard';

export const metadata = { title: 'プランとクレジット', robots: { index: false, follow: false } };

export default function Page() {
  return <BillingPage locale="ja" />;
}
