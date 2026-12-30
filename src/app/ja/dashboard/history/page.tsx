import { HistoryPage } from '@/components/dashboard';

export const metadata = { title: '作成履歴', robots: { index: false, follow: false } };

export default function Page() {
  return <HistoryPage locale="ja" />;
}
