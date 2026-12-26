import { Plans } from '@/components/pt-br/plans';
import { localizedPath } from '@/lib/localization';
import { pageMetadata, publicIndexingEnabled } from '@/lib/seo';

export const dynamic = 'force-dynamic';
export const metadata = {
  ...pageMetadata('Planos e créditos | SwapThisFace', 'Compare os preços em dólares e escolha entre uma assinatura e um pacote de créditos para trocar rostos em fotos.', localizedPath('pricing', 'pt-BR')),
  robots: { index: false, follow: publicIndexingEnabled() },
};

export default Plans;
