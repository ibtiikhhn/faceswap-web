import type { Metadata } from 'next';
import { publicIndexingEnabled, siteOrigin } from '@/lib/seo';
import { Header, Footer } from '@/components/site-shell';
import type { Locale } from '@/lib/localization';
import '@/app/(frontend)/globals.css';
import { AccountProvider } from '@/components/account-provider';

const copy = {
  en: {
    title: 'AI Face Swap Online – Put Your Face in Any Photo',
    description: 'Your face. Any scene. Zero editing. Put your face on any photo you want to recreate. All you need is a photo of your face and the photo you want to put it on.',
    skip: 'Skip to content',
    closed: 'Coming soon: photo processing and paid plans are not available yet. Explore SwapThisFace.com while we prepare for launch.',
  },
  ja: {
    title: 'AI顔入れ替え・顔交換',
    description: '写真2枚で顔を入れ替えられるオンライン編集ツールです。',
    skip: '本文へ移動',
    closed: '現在、顔交換と有料プランの購入を一時停止しています。使い方や作例は引き続きご覧いただけます。',
  },
  'pt-BR': {
    title: 'Trocar rosto em foto com IA',
    description: 'Use uma selfie para trocar o rosto de uma foto online. Compare o antes e o depois e baixe a montagem no celular ou no computador.',
    skip: 'Pular para o conteúdo',
    closed: 'O processamento de fotos e a compra de créditos estão temporariamente indisponíveis. Por enquanto, você pode consultar o guia e os exemplos.',
  },
} satisfies Record<Locale, Record<string, string>>;

export function publicMetadata(locale: Locale): Metadata {
  const indexable = publicIndexingEnabled();
  return {
    metadataBase: new URL(siteOrigin()),
    icons: {
      icon: [{ url: '/favicon-96.png', sizes: '96x96', type: 'image/png' }],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    title: { default: copy[locale].title, template: '%s | SwapThisFace' },
    description: copy[locale].description,
    robots: { index: indexable, follow: indexable },
  };
}

export function PublicLayout({ children, locale }: { children: React.ReactNode; locale: Locale }) {
  return <html lang={locale}><body>
    <a className="skip-link" href="#main">{copy[locale].skip}</a>
    <AccountProvider>
      <Header locale={locale} />
      <main id="main">
        {process.env.SWAPS_ENABLED === 'false' && <div className="wrap">
          <p className="inline-notice" role="status">{copy[locale].closed}</p>
        </div>}
        {children}
      </main>
      <Footer locale={locale} />
    </AccountProvider>
  </body></html>;
}
