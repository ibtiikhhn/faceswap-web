import Link from 'next/link';
import { PricingCards } from '@/components/pricing';
import { localizedPath } from '@/lib/localization';
import { publicBillingCatalog } from '@/server/billing/public-catalog';

export function Plans() {
  return <div className="wrap">
    <header className="page-header center-header">
      <div className="eyebrow">PLANOS E CRÉDITOS</div>
      <h1>Quanto custa trocar o rosto em uma foto?</h1>
      <p>Cada troca concluída custa um crédito. Você pode assinar um plano ou comprar créditos avulsos. Os preços são em dólares americanos (US$).</p>
      <p>Entre com o Google para comprar. Depois do pagamento, confira seu saldo em <Link className="text-link" href={localizedPath('billing', 'pt-BR')}>Plano e créditos</Link>. A página do provedor de pagamento pode aparecer em inglês.</p>
    </header>
    <PricingCards locale="pt-BR" initialCatalog={publicBillingCatalog()}/>
    <section className="panel">
      <h2>Quer experimentar antes de comprar?</h2>
      <p>Como visitante, você pode concluir uma troca grátis, sem cadastro. Entrar com o Google não renova esse teste. Se o processamento falhar, liberamos o crédito ou o teste reservado.</p>
      <p><Link className="text-link" href={localizedPath('editor', 'pt-BR')}>Abrir o editor de fotos</Link></p>
      <p>Consulte os <Link href="/terms" hrefLang="en">termos de uso</Link> e a <Link href="/refunds" hrefLang="en">política de reembolso</Link> em inglês.</p>
    </section>
  </div>;
}
