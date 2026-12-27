import { PhotoGuide, photoGuideFaq } from '@/components/pt-br/photo-guide';
import { StructuredData } from '@/components/pt-br/structured-data';
import { localizedPath } from '@/lib/localization';
import { pageMetadata } from '@/lib/seo';

const headline = 'Como colocar meu rosto em outra foto';
const description = 'Veja como colocar seu rosto em outra foto com IA. Siga dois exemplos, combine a selfie com a pose e salve a montagem no Android, iPhone ou PC.';
export const metadata = pageMetadata(`${headline} pelo celular ou PC`, description, localizedPath('guide', 'pt-BR'));

export default function GuidePage() {
  return <>
    <StructuredData page="guide" headline={headline} description={description} faq={photoGuideFaq} />
    <PhotoGuide />
  </>;
}
