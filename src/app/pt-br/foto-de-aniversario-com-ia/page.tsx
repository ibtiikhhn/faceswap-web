import Link from 'next/link';
import { Feature, Gallery } from '@/components/pt-br/feature';
import styles from '@/components/pt-br/feature.module.css';
import { localizedPath } from '@/lib/localization';
import { pageMetadata } from '@/lib/seo';

const headline = 'Foto de aniversário com IA usando sua selfie';
const description = 'Faça uma foto de aniversário com IA pelo celular. Escolha entre seis modelos com bolo, balões e confetes, coloque seu rosto e baixe a primeira montagem grátis.';
export const metadata = pageMetadata('Foto de aniversário com IA | 6 modelos para sua selfie', description, localizedPath('birthday', 'pt-BR'));

const faq = [
  {
    question: 'Como fazer uma foto de aniversário com IA grátis?',
    answer: 'Escolha uma cena da galeria, envie uma selfie e faça a troca de rosto. A primeira montagem concluída é grátis e você pode baixá-la sem cadastro. As próximas usam créditos pagos.',
  },
  {
    question: 'Posso mudar a idade nos balões para 30 ou 40 anos?',
    answer: 'Os números 21 e 25 já fazem parte de duas fotos. Para outra idade, escolha um dos quatro modelos sem número e acrescente a idade no texto do story depois de baixar a imagem.',
  },
  {
    question: 'Preciso de um prompt para foto de aniversário?',
    answer: 'O editor usa duas imagens. Você escolhe o cenário pronto e envia o retrato que vai fornecer o rosto. Se já tem uma foto com o bolo e a decoração que deseja, pode usá-la no lugar de um modelo.',
  },
  {
    question: 'Dá para fazer uma montagem de aniversário com várias fotos?',
    answer: 'Cada montagem troca um rosto em uma foto. Para criar uma colagem, baixe o retrato e combine as imagens em um editor de colagens.',
  },
];

export default function Birthday() {
  return <Feature page="birthday" label="ÁLBUM DE ANIVERSÁRIO" headline={headline} description={description}
    faq={faq} questions="Dúvidas sobre a montagem de aniversário"
    intro="Prefere uma foto com bolo ou um retrato no meio dos confetes? Escolha a cena e coloque seu rosto nela. São seis modelos para usar no celular, com a primeira troca grátis.">
    <Gallery category="birthday" title="Modelos de fotos de aniversário com bolo e balões" />
    <section className={styles.story}>
      <h2>Ideias de fotos de aniversário para tirar sozinha em casa</h2>
      <p>Para um sorriso espontâneo, apoie o celular na altura dos olhos, use o temporizador e olhe para a lente. Tire uma foto sorrindo e outra com os lábios fechados. Compare as duas com a expressão do modelo antes de escolher uma.</p>
      <p>Para a foto com bolo, deixe o rosto livre. O bolo já está na imagem da festa. Se você quiser uma foto mais discreta, use a cena com confetes e uma selfie tirada perto da janela.</p>
      <h2>Como fazer a foto de aniversário com IA e salvar no celular</h2>
      <ol>
        <li>Toque em <b>Usar este modelo</b>. A foto da festa já aparece no segundo campo do editor.</li>
        <li>Envie a selfie em <b>Foto do rosto</b>, confirme que tem autorização para usar as imagens e toque em <b>Trocar rosto</b>.</li>
        <li>Compare o sorriso e a linha do cabelo. Toque em <b>Baixar foto</b> e abra a montagem no app em que vai publicar.</li>
      </ol>
      <p>Para um story, mantenha o bolo visível e coloque o texto na área livre acima dos ombros. Se preferir usar uma foto da sua própria festa, siga o <Link href={localizedPath('guide', 'pt-BR')}>guia para colocar o rosto em outra foto</Link>.</p>
    </section>
  </Feature>;
}
