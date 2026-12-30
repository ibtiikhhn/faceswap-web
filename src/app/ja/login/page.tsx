import { LoginForm } from '@/components/login-form';

export const metadata = { title: 'ログイン', robots: { index: false, follow: false } };

export default function Page() {
  return <LoginForm locale="ja" />;
}
