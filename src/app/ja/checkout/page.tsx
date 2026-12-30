import { PaddleCheckout } from '@/components/paddle-checkout';

export const metadata = { title: 'お支払い', robots: { index: false, follow: false } };

export default function Page() {
  return <PaddleCheckout locale="ja" />;
}
