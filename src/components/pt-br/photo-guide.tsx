import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from '@/components/icons';
import { localizedPath } from '@/lib/localization';
import styles from './photo-guide.module.css';

const editor = localizedPath('editor', 'pt-BR');

export const photoGuideFaq = [
  {
    question: 'Como pedir para a IA colocar meu rosto em outra foto?',
    answer: 'Neste editor, você mostra o que quer com duas imagens. Envie o rosto primeiro e a cena depois. Não precisa escrever um prompt. Se quiser manter uma roupa específica, ela precisa aparecer na segunda foto.',
  },
  {
    question: 'Dá para colocar meu rosto em outra foto de graça?',
    answer: 'Sim. Como visitante, você pode concluir uma troca grátis sem cadastro. Para fazer outras montagens, entre com o Google e compre créditos. Cada troca concluída usa um crédito.',
  },
  {
    question: 'Como usar uma foto em HEIC do iPhone na montagem?',
    answer: 'Confira o formato e o tamanho do arquivo. Se a foto estiver em HEIC, converta uma cópia para JPEG antes de enviar. Só mudar o nome do arquivo para .jpg não faz a conversão. O limite é de 10 MB por foto.',
  },
  {
    question: 'O editor não encontrou meu rosto. Qual foto devo trocar?',
    answer: 'Confira as duas fotos. Se o rosto estiver pequeno na segunda, recorte um pouco do fundo para aproximá-lo. Se o problema for a selfie, tire outra perto de uma janela, sem óculos escuros e com os olhos e a boca à vista.',
  },
  {
    question: 'Como mudar o rosto na foto sem perder o cabelo e a roupa?',
    answer: 'Coloque a foto com o cabelo e a roupa que você quer manter no segundo campo. A IA usa a primeira foto como referência para o rosto. Amplie o resultado para conferir os detalhes perto da franja, das orelhas e da gola.',
  },
];

export function PhotoGuide() {
  return (
    <article className={`wrap ${styles.guide}`}>
      <header className={styles.intro}>
        <div className="eyebrow"><span className="status-dot" />GUIA DE FOTOS</div>
        <h1>Como colocar meu rosto em outra foto</h1>
        <p>Para colocar seu rosto em outra foto, envie primeiro a sua selfie. Depois, escolha a imagem em que você quer aparecer. É essa segunda foto que define a pose, a roupa e o cenário da montagem.</p>
      </header>

      <div className={styles.example}>
        <figure>
          <Image src="/images/examples/source.webp" width={320} height={414} loading="eager"
            alt="Selfie de frente usada como referência para o rosto" />
          <figcaption>1. Foto do rosto</figcaption>
        </figure>
        <figure>
          <Image src="/images/examples/paris-target.webp" width={736} height={1075} loading="eager"
            sizes="(max-width: 600px) 45vw, 290px" alt="Mulher de casaco bege em frente à Torre Eiffel antes da troca" />
          <figcaption>2. Foto que você quer editar</figcaption>
        </figure>
        <figure>
          <Image src="/images/examples/paris-result.webp" width={736} height={1075} loading="eager"
            sizes="(max-width: 600px) 45vw, 290px" alt="Montagem com o rosto da selfie na foto de Paris" />
          <figcaption>3. Resultado da troca</figcaption>
        </figure>
      </div>

      <div className={styles.story}>
        <p>Repare na direção do olhar. Mesmo com a selfie de frente, o rosto na montagem acompanha a pose de quem está em Paris. Se tiver uma selfie com a cabeça levemente virada para o mesmo lado, vale começar por ela.</p>
        <div className={styles.try}>
          <Link href={`${editor}?template=paris`} className="button button-lime">
            Usar a foto de Paris <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <span>O editor já abre com a segunda foto escolhida.</span>
        </div>

        <section>
          <h2>Como trocar o rosto de uma foto pelo celular ou PC</h2>
          <p>Abra o <Link href={editor}>editor de troca de rosto com IA</Link> no navegador. Use duas fotos da sua galeria ou combine sua selfie com o exemplo de Paris. O editor aceita JPG, PNG e WebP de até 10 MB por foto.</p>
          <ol className={styles.steps}>
            <li><strong>Escolha a selfie.</strong> Em <b>Foto do rosto</b>, toque em <b>Enviar retrato</b>. Prefira uma foto nítida, com luz suave e sem filtro de beleza.</li>
            <li><strong>Confira a segunda foto.</strong> Em <b>Foto que você quer editar</b>, escolha uma imagem com uma pessoa só. Se você abriu o exemplo de Paris, confira se a Torre Eiffel aparece nesse campo.</li>
            <li><strong>Faça a troca.</strong> Você precisa ter pelo menos 18 anos e autorização para usar as duas fotos. Leia o aviso sobre o processamento das imagens e, se concordar, marque a caixa e toque em <b>Trocar rosto</b>.</li>
            <li><strong>Compare e salve.</strong> Arraste a barra entre <b>Antes</b> e <b>Depois</b>. Confira os olhos, o sorriso e o contorno do queixo. Toque em <b>Baixar foto</b> para guardar a montagem.</li>
          </ol>
        </section>

        <section>
          <h2>Como colocar meu rosto em outro corpo e manter a roupa?</h2>
          <p>No exemplo de Paris, a pose já vem da segunda foto. Agora experimente o retrato no café. Use a mesma selfie e troque apenas a segunda imagem. Compare a posição dos ombros, a gola e o cabelo nas fotos abaixo.</p>
          <div className={styles.cafe}>
            <figure><Image width={900} height={1200} sizes="(max-width: 700px) 44vw, 330px" src="/images/examples/city-target.webp" alt="Retrato no café antes da montagem" /><figcaption>Foto que define a pose</figcaption></figure>
            <figure><Image width={900} height={1200} sizes="(max-width: 700px) 44vw, 330px" src="/images/examples/city-result.webp" alt="Resultado da troca de rosto no café com a mesma roupa" /><figcaption>Resultado com a selfie</figcaption></figure>
          </div>
          <p><Link href={editor + '?template=city'}>Usar a foto do café</Link> ou escolher um <Link href={localizedPath('professional', 'pt-BR')}>modelo para foto profissional</Link>. Se usar a foto de outra pessoa, peça autorização antes de fazer a montagem.</p>
        </section>
        <section>
          <h2>Como salvar a montagem de rosto na galeria ou no computador</h2>
          <dl className={styles.devices}>
            <dt>Android</dt>
            <dd>Se a montagem ainda não aparecer na galeria, abra o gerenciador de arquivos do celular e procure a pasta <b>Downloads</b>.</dd>
            <dt>iPhone</dt>
            <dd>Se você baixou pelo Safari, procure a imagem nos downloads do navegador. Para colocá-la no app Fotos, abra a imagem, toque em <b>Compartilhar</b> e escolha <b>Salvar Imagem</b>.</dd>
            <dt>Computador</dt>
            <dd>Abra a lista de downloads do navegador e use a opção de mostrar o arquivo na pasta. Assim você encontra a imagem mesmo que tenha mudado a pasta padrão.</dd>
          </dl>
        </section>

        <p className={styles.more}>Prefere instalar um aplicativo? <Link href={localizedPath('apps', 'pt-BR')}>Compare cinco opções para trocar o rosto pelo celular</Link>.</p>
        <section className={styles.questions}>
          <h2>Dúvidas sobre como colocar o rosto em outra foto</h2>
          {photoGuideFaq.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
        <Link href={editor} className="button button-dark">
          Trocar o rosto nas minhas fotos <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
