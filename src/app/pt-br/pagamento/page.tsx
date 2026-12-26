import { PaddleCheckout } from '@/components/paddle-checkout';

export const metadata = {
  title: 'Pagamento seguro',
  description: 'Conclua a compra de créditos ou a assinatura do seu plano de troca de rosto.',
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return <PaddleCheckout locale="pt-BR" />;
}
