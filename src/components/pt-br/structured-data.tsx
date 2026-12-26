import { localizedPath, type TranslatedPage } from '@/lib/localization';
import { absoluteUrl, serializeJsonLd, siteName } from '@/lib/seo';

interface Props {
  page: TranslatedPage;
  headline: string;
  description: string;
  faq: readonly { question: string; answer: string }[];
}

export function StructuredData({ page, headline, description, faq }: Props) {
  const url = absoluteUrl(localizedPath(page, 'pt-BR'));
  const publisher = { '@type': 'Organization', name: siteName, url: absoluteUrl('/') };
  const main = page === 'home'
    ? { '@type': 'WebPage', name: headline, isPartOf: { '@id': absoluteUrl('/#website') }, image: absoluteUrl('/images/examples/paris-result.webp') }
    : page === 'editor'
    ? {
        '@type': 'WebApplication',
        name: headline,
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Web',
        image: absoluteUrl('/images/examples/city-result.webp'),
      }
    : {
        '@type': 'Article',
        headline,
        author: publisher,
        mainEntityOfPage: url,
        image: absoluteUrl('/images/examples/paris-result.webp'),
      };
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { ...main, description, url, publisher, inLanguage: 'pt-BR' },
      {
        '@type': 'FAQPage', inLanguage: 'pt-BR',
        mainEntity: faq.map(({ question, answer }) => ({
          '@type': 'Question', name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
