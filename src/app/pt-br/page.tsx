import Image from 'next/image';
import Link from 'next/link';
import { FaceSwapShowcase } from '@/components/face-swap-showcase';
import { ArrowRight, ArrowUpRight, ShieldCheck, Zap } from '@/components/icons';
import { StructuredData } from '@/components/pt-br/structured-data';
import { findFaceSwapTemplate } from '@/lib/face-swap-templates';
import { localizedPath } from '@/lib/localization';
import { pageMetadata } from '@/lib/seo';
import '../(frontend)/home.css';
import styles from './home.module.css';

const editor = localizedPath('editor', 'pt-BR');
const guide = localizedPath('guide', 'pt-BR');
const headline = 'Face swap online com IA';
const description = 'Quer trocar de rosto em uma foto? Faça face swap online com IA usando duas imagens ou escolha um modelo. Primeira troca grátis, sem cadastro.';
export const metadata = pageMetadata('Face swap online com IA | Troca de rosto grátis na 1ª foto', description, localizedPath('home', 'pt-BR'));

const examples = [
  {
    id: 'window-portrait', title: 'Foto de perfil',
    alt: 'Retrato de blazer cinza com luz natural de uma janela',
    text: 'Use uma selfie com luz suave. Para o perfil do WhatsApp, deixe espaço ao redor do rosto para o corte redondo.',
  },
  {
    id: 'birthday-confetti', title: 'Cartão de aniversário',
    alt: 'Retrato de aniversário com balões em tons pastel e confetes',
    text: 'Escolha um retrato com um sorriso discreto. Este modelo não tem idade escrita nos balões, então serve para vários aniversários.',
  },
  {
    id: 'turquoise-coast', title: 'Montagem de viagem',
    alt: 'Retrato de vestido florido em frente ao mar azul',
    text: 'Combine o sol da praia com uma selfie tirada ao ar livre. Ao compartilhar a brincadeira, conte que a foto é uma montagem.',
  },
];

const faq = [
  {
    question: 'Face swap e swap face são a mesma coisa?',
    answer: 'Sim. Os dois termos se referem à troca de rosto em fotos. É uma montagem em que a IA usa o rosto de um retrato em outra imagem. É a segunda foto que define o enquadramento, a pose e o cenário. Arraste a barra no exemplo acima para ver o que muda.',
  },
  {
    question: 'Dá para fazer face swap online grátis?',
    answer: 'Sim. Como visitante, você pode fazer uma montagem grátis sem criar conta e baixar o resultado. Depois da primeira troca concluída, entre com o Google para comprar créditos avulsos ou escolher um plano.',
  },
  {
    question: 'Posso usar duas fotos da minha galeria?',
    answer: 'Sim. Abra o editor no navegador do celular, selecione a selfie no primeiro campo e a imagem que você quer editar no segundo. Você também pode começar com um dos modelos desta página.',
  },
  {
    question: 'O SwapThisFace faz troca de rosto em vídeo?',
    answer: 'O editor trabalha com fotos em JPG, PNG e WebP de até 10 MB cada. Para usar uma cena de um vídeo seu, salve um quadro como imagem. O resultado também será uma foto.',
  },
];

export default function BrazilianHome() {
  return <div className={`home-redesign ${styles.home}`}>
    <StructuredData page="home" headline={headline} description={description} faq={faq} />
    <section className="hero wrap">
      <div className="hero-copy">
        <div className="eyebrow"><span className="status-dot" />TROCA DE ROSTO EM FOTOS</div>
        <h1>Face swap <br /><span className="serif-word">online com IA</span></h1>
        <p className="hero-description">Quer trocar de rosto com IA? Arraste a barra para comparar o antes e o depois. Escolha uma cena ou use duas fotos da sua galeria.</p>
        <div className="hero-actions">
          <Link className="button button-dark" href={editor}>Trocar rosto em foto <ArrowUpRight size={18} /></Link>
          <a className="text-link" href="#modelos">Escolher um modelo <ArrowRight size={16} /></a>
        </div>
        <p className="hero-trial-note">Primeira troca grátis, sem cadastro.</p>
        <div className="hero-benefits">
          <span><ShieldCheck size={16} /> Fotos privadas</span>
          <span><Zap size={16} /> Sem instalar aplicativo</span>
        </div>
      </div>
      <FaceSwapShowcase locale="pt-BR" />
    </section>
    <section className="studio-section" id="modelos">
      <div className="wrap">
        <div className="section-heading">
          <div><div className="eyebrow">ESCOLHA UMA CENA</div><h2>Modelos para trocar de rosto com IA</h2></div>
          <p>Ao escolher um modelo, você já abre o editor com a segunda foto preenchida. Só falta a sua selfie.</p>
        </div>
        <div className={styles.cards}>
          {examples.map(({ id, title, text, alt }) => {
            const template = findFaceSwapTemplate(id)!;
            return <Link key={id} className={styles.card} href={`${editor}?template=${id}`}>
              <Image src={template.src} width={template.width} height={template.height} sizes="(max-width: 760px) 90vw, 380px" alt={alt} />
              <h3>{title} <ArrowUpRight size={20} aria-hidden="true" /></h3>
              <p>{text}</p>
            </Link>;
          })}
        </div>
      </div>
    </section>
    <section className={`wrap ${styles.lesson}`}>
      <Image src="/images/examples/paris-result.webp" width={736} height={1075} sizes="(max-width: 600px) 90vw, 340px" alt="Montagem com o rosto da selfie na foto em frente à Torre Eiffel" />
      <div>
        <div className="eyebrow">PASSO A PASSO</div>
        <h2>Como trocar de rosto pelo celular com IA</h2>
        <p>Comece pela foto do rosto. Depois, escolha a imagem em que quer aparecer. No exemplo de Paris, veja como o ângulo da selfie influencia o resultado e aprenda a salvar a foto no Android ou no iPhone.</p>
        <Link className="text-link" href={guide}>Como colocar meu rosto em outra foto <ArrowRight size={16} /></Link>
      </div>
    </section>
    <section className={`wrap ${styles.explore}`}>
      <h2>O que você quer criar com a sua selfie?</h2>
      <div>
        {([
          ['professional', 'Foto profissional para LinkedIn'],
          ['prompts', 'Prompts para ChatGPT e Gemini'],
          ['birthday', 'Foto de aniversário com IA'],
          ['apps', 'Comparar apps de troca de rosto'],
        ] as const).map(([page, label]) => <Link key={page} href={localizedPath(page, 'pt-BR')}>
          {label} <ArrowUpRight size={18} aria-hidden="true" />
        </Link>)}
      </div>
    </section>
    <section className="home-faq wrap">
      <div className="home-faq-intro">
        <h2>Dúvidas sobre face swap</h2>
        <Link className="text-link" href={localizedPath('pricing', 'pt-BR')}>Ver planos e créditos <ArrowUpRight size={16} /></Link>
      </div>
      <div className="faq home-faq-list">
        {faq.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </div>
    </section>
  </div>;
}
