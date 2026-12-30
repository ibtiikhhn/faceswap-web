import { SettingsPage } from '@/components/dashboard';

export const metadata = { title: 'アカウント設定', robots: { index: false, follow: false } };

export default function Page() {
  return <SettingsPage locale="ja" />;
}
