import { Plans } from '@/components/pt-br/plans';
import { localizedPath } from '@/lib/localization';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';
export const metadata = pageMetadata(
  'Troca de rosto com IA | Preços e planos de face swap',
  'Compare preços em dólar para trocar o rosto em fotos com IA. Faça o primeiro face swap grátis e escolha um plano ou créditos avulsos sem assinatura.',
  localizedPath('pricing', 'pt-BR'),
);

export default Plans;
