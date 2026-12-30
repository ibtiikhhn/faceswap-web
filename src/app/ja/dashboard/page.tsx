import { DashboardOverview } from '@/components/dashboard';

export const metadata = { title: 'マイページ', robots: { index: false, follow: false } };

export default function Page() {
  return <DashboardOverview locale="ja" />;
}
