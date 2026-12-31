import Link from 'next/link';
import { PricingCards } from '@/components/pricing';
import { localizedPath } from '@/lib/localization';
import { publicBillingCatalog } from '@/server/billing/public-catalog';

export function Plans() {
  return <div className="wrap">
    <header className="page-header center-header">
      <div className="eyebrow">PLANOS E PREÇOS</div>
      <h1>Quanto custa a troca de rosto com IA?</h1>
      <p>A primeira foto é grátis, sem cadastro. Depois, cada troca concluída custa um crédito. Você pode assinar um plano ou comprar créditos avulsos. Os preços são em dólares americanos (US$).</p>
      <p>Entre com o Google para comprar. Depois do pagamento, confira seu saldo em <Link className="text-link" href={localizedPath('billing', 'pt-BR')}>Plano e créditos</Link>. A página do provedor de pagamento pode aparecer em inglês.</p>
    </header>
    <PricingCards locale="pt-BR" initialCatalog={publicBillingCatalog()}/>
    <section className="panel">
      <h2>Face swap sem assinatura ou com plano recorrente?</h2>
      <p>Para testar alguns looks em uma foto de perfil ou montar um convite de aniversário, você pode comprar créditos avulsos. O saldo não vence e não há renovação automática.</p>
      <p>Se você edita fotos toda semana, compare o custo por foto. Divida o preço do plano pelo número de trocas que pretende concluir antes da renovação. Se for usar só 10 créditos, por exemplo, divida o preço por 10, mesmo que o plano inclua mais.</p>
      <p><Link className="text-link" href={localizedPath('editor', 'pt-BR')}>Trocar o rosto em uma foto grátis</Link></p>
      <p>Consulte os <Link href="/terms" hrefLang="en">termos de uso</Link> e a <Link href="/refunds" hrefLang="en">política de reembolso</Link> em inglês.</p>
    </section>
    <section className="faq">
      <h2>Dúvidas sobre preços e créditos para face swap</h2>
      <details><summary>Posso fazer face swap grátis sem cadastro?</summary><p>Sim. Você pode concluir uma troca como visitante. Entrar com o Google depois não libera outro teste grátis.</p></details>
      <details><summary>O preço é em reais ou em dólares?</summary><p>Os valores na página estão em dólares americanos (US$). Confira o total e a moeda na tela de pagamento antes de confirmar a compra.</p></details>
      <details><summary>Os créditos da assinatura acumulam?</summary><p>Não. Os créditos do plano vencem no fim de cada período de cobrança. Os pacotes avulsos continuam disponíveis mesmo depois do cancelamento.</p></details>
      <details><summary>Como cancelar a renovação automática?</summary><p>Acesse Plano e créditos no painel e cancele a assinatura. Você pode usar o plano até o fim do período já pago.</p></details>
      <details><summary>Perco um crédito se a troca de rosto falhar?</summary><p>Não. Se o processamento falhar, o crédito ou o teste grátis volta a ficar disponível.</p></details>
    </section>
  </div>;
}
