import { portraitName } from '@/lib/pt-br-portraits';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from '@/components/icons';
import { SwapStudio } from '@/components/swap-studio';
import { StructuredData } from '@/components/pt-br/structured-data';
import { findFaceSwapTemplate } from '@/lib/face-swap-templates';
import { localizedPath } from '@/lib/localization';
import { pageMetadata } from '@/lib/seo';
import styles from './editor.module.css';

const headline = 'Trocar rosto em foto com IA';
const description = 'Troque o rosto de uma foto com IA pelo celular ou PC. Envie uma selfie, compare o antes e o depois e baixe a primeira montagem grátis, sem cadastro.';
export const metadata = pageMetadata(`${headline} | 1ª troca grátis sem cadastro`, description, localizedPath('editor', 'pt-BR'));

const faq = [
  {
    question: 'Dá para trocar rosto online grátis?',
    answer: 'Sim. Como visitante, você tem direito a uma troca concluída grátis, sem cadastro. Se o processamento falhar, o teste é liberado para outra tentativa. Para continuar depois da primeira montagem, entre com o Google e compre créditos.',
  },
  {
    question: 'Preciso de um app para trocar o rosto na foto pelo celular?',
    answer: 'Você pode escolher as duas fotos da galeria pelo navegador do celular. Cada arquivo deve ter até 10 MB e estar em JPG, PNG ou WebP. Se a câmera salvou a foto em HEIC, converta uma cópia para JPG antes de enviar.',
  },
  {
    question: 'Como mudar o rosto na foto e deixar a montagem natural?',
    answer: 'Observe para que lado a pessoa olha na segunda foto. Se o rosto estiver um pouco de lado, tire a selfie nesse mesmo ângulo, com luz parecida. Evite filtros, óculos escuros e mechas que cubram os olhos.',
  },
  {
    question: 'Qual foto vai primeiro para trocar o rosto com IA?',
    answer: 'Em Foto do rosto, envie a selfie de quem vai aparecer na montagem. Em Foto que você quer editar, escolha a cena. Se o resultado saiu ao contrário, confira se as duas imagens estão na ordem certa.',
  },
  {
    question: 'Posso escolher qual rosto mudar numa foto em grupo?',
    answer: 'O editor ainda não permite selecionar uma pessoa no grupo. Use uma foto em que apareça um único rosto ou recorte a imagem para deixar só a pessoa que você quer editar.',
  },
];

export default async function EditorPage({ searchParams }: { searchParams: Promise<{ template?: string }> }) {
  const { template } = await searchParams;
  const target = findFaceSwapTemplate(template);
  const targetName = target?.id === 'paris' ? 'Retrato em Paris' : target?.id === 'city' ? 'Foto no café' : portraitName(target?.id ?? '') ?? 'Modelo de foto';
  return <div className="wrap studio-page">
    <StructuredData page="editor" headline={headline} description={description} faq={faq} />
    <header className={`page-header ${styles.intro}`}>
      <div>
        <div className="eyebrow"><span className="status-dot" />1ª TROCA GRÁTIS SEM CADASTRO</div>
        <h1>{headline}</h1>
        <p>Para fazer a troca de rosto online, envie uma selfie e a foto em que você quer aparecer. Compare o resultado e baixe a montagem direto no celular ou no computador.</p>
      </div>
      <a className={styles.jump} href="#exemplo">
        <Image src="/images/examples/source.webp" width={44} height={52} alt="" />
        <Image src="/images/examples/city-result.webp" width={44} height={52} alt="" />
        Ver antes e depois <ChevronDown size={16} aria-hidden="true" />
      </a>
    </header>
    <div id="editor">
      <SwapStudio key={target?.id ?? 'custom'} locale="pt-BR" initialTarget={target && { src: target.src, title: targetName }} />
    </div>
    <section className={styles.example} id="exemplo">
      <div className={styles.caption}>
        <div className="eyebrow">ANTES E DEPOIS</div>
        <h2>Como mudar o rosto em uma foto sem perder o fundo?</h2>
        <div className={styles.portrait}>
          <Image src="/images/examples/source.webp" width={76} height={76} alt="Selfie usada como referência para a troca de rosto" />
          <p>Usamos o rosto desta selfie na foto do café. Compare os olhos e o sorriso nas duas imagens.</p>
        </div>
        <p>Coloque a foto com o cenário que você quer manter no segundo campo. Neste exemplo, o cabelo, a blusa e até as pessoas ao fundo vêm da foto do café.</p>
        <Link className="text-link" href={localizedPath('guide', 'pt-BR')}>
          Como colocar meu rosto em outra foto <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className={styles.pair}>
        <figure>
          <Image src="/images/examples/city-target.webp" width={900} height={1200} sizes="(max-width: 800px) 46vw, 310px"
            alt="Foto original de uma mulher sentada em um café ao ar livre" />
          <figcaption>Antes</figcaption>
        </figure>
        <figure>
          <Image src="/images/examples/city-result.webp" width={900} height={1200} sizes="(max-width: 800px) 46vw, 310px"
            alt="A mesma cena no café com o rosto da selfie" />
          <figcaption>Depois</figcaption>
        </figure>
      </div>
    </section>
    <section className={styles.example}>
      <div className={styles.caption}>
        <div className="eyebrow">FOTO AO AR LIVRE</div>
        <h2>Como trocar o rosto em foto tirada de longe?</h2>
        <p>Na foto do litoral, o rosto ocupa menos espaço que no retrato do café. Compare o olhar e o contorno do queixo antes de salvar. Se o editor não detectar o rosto, recorte um pouco do céu e das laterais da foto original.</p>
        <Link className="text-link" href={localizedPath('editor', 'pt-BR') + '?template=coast'}>Usar a foto do litoral <ArrowRight size={16} /></Link>
      </div>
      <div className={styles.pair}>
        {(['target', 'result'] as const).map(kind => <figure key={kind}>
          <Image src={'/images/examples/coast-' + kind + '.webp'} width={784} height={1372} sizes="(max-width: 800px) 46vw, 310px"
            alt={kind === 'target' ? 'Retrato original no litoral' : 'Montagem com o rosto trocado e a mesma paisagem ao fundo'} />
          <figcaption>{kind === 'target' ? 'Antes' : 'Depois'}</figcaption>
        </figure>)}
      </div>
    </section>
    <section className={`faq ${styles.questions}`}>
      <h2>Dúvidas sobre a troca de rosto com IA</h2>
      {faq.map(({ question, answer }) =>
        <details key={question}><summary>{question}</summary><p>{answer}</p></details>
      )}
      <div className={styles.actions}>
        <Link className="text-link" href={localizedPath('apps', 'pt-BR')}>Comparar apps para trocar o rosto</Link>
        <a className="button button-dark" href="#editor">Voltar ao editor</a>
        <Link className="text-link" href={localizedPath('pricing', 'pt-BR')}>Ver planos e créditos <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  </div>;
}
