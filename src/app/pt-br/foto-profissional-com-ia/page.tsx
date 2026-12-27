import Link from 'next/link';
import { Feature, Gallery } from '@/components/pt-br/feature';
import styles from '@/components/pt-br/feature.module.css';
import { localizedPath } from '@/lib/localization';
import { pageMetadata } from '@/lib/seo';

const headline = 'Foto profissional com IA para LinkedIn e currículo';
const description = 'Crie uma foto de perfil profissional com sua selfie. Escolha entre seis modelos de estúdio e escritório, compare o resultado e baixe a primeira montagem grátis.';
export const metadata = pageMetadata(headline, description, localizedPath('professional', 'pt-BR'));

const faq = [
  {
    question: 'Como criar fotos profissionais com IA grátis?',
    answer: 'Escolha um modelo e envie uma selfie em JPG, PNG ou WebP de até 10 MB. Você pode concluir e baixar uma montagem grátis sem cadastro. Para gerar outras, entre com o Google e compre créditos.',
  },
  {
    question: 'Como escolher uma foto profissional feminina ou masculina?',
    answer: 'Comece pela pose e pela roupa que você usaria no trabalho. Compare a linha do cabelo e a posição do queixo com a selfie. O cabelo, a roupa e o corpo vêm do modelo, então escolha um retrato que combine com você.',
  },
  {
    question: 'Posso usar a foto de perfil profissional no Instagram e no WhatsApp?',
    answer: 'Sim. Salve uma cópia quadrada e veja como fica dentro do círculo do perfil. Se o topo da cabeça sumir ou o rosto ficar muito pequeno, ajuste o corte antes de publicar.',
  },
  {
    question: 'A IA mantém meu rosto exatamente igual?',
    answer: 'A troca pode alterar detalhes, especialmente em fotos de lado. Amplie o resultado e confira os olhos, o sorriso e o contorno da mandíbula. Para um perfil de trabalho, use apenas uma foto que represente sua aparência atual.',
  },
];

export default function Professional() {
  return <Feature page="professional" label="RETRATOS PARA O TRABALHO" headline={headline} description={description}
    faq={faq} questions="Dúvidas sobre fotos profissionais com IA"
    intro="Escolha um dos seis retratos e envie uma selfie. A IA coloca seu rosto na foto escolhida, mantendo a roupa, a pose e o ambiente do modelo. A primeira troca é grátis, sem cadastro.">
    <Gallery category="professional" title="Escolha um modelo de foto de perfil profissional" />
    <section className={styles.story}>
      <h2>Como fazer uma foto profissional com IA pelo celular</h2>
      <ol>
        <li><strong>Combine a luz.</strong> Para o retrato de estúdio, fique de frente para uma janela. Para o modelo com luz lateral, vire o corpo um pouco e olhe para a câmera.</li>
        <li><strong>Abra o modelo.</strong> Ele já aparece no segundo campo do editor. Em <b>Foto do rosto</b>, envie sua selfie sem filtro. Confira a autorização de uso antes de tocar em <b>Trocar rosto</b>.</li>
        <li><strong>Compare em dois tamanhos.</strong> Amplie a foto para conferir a transição entre o rosto e o pescoço. Depois, veja se reconhece a pessoa na miniatura e toque em <b>Baixar foto</b>.</li>
      </ol>
      <h2>Foto para LinkedIn ou foto de currículo?</h2>
      <p>No LinkedIn, experimente o retrato de estúdio e deixe uma margem em volta da cabeça para o corte circular. Se a vaga pedir uma foto no currículo, prefira um fundo simples e confira como a imagem aparece no PDF final.</p>
      <p>Quer manter sua própria roupa e mudar só o fundo? Veja os <Link href={localizedPath('prompts', 'pt-BR')}>prompts para foto profissional no ChatGPT e no Gemini</Link>. Se já tiver o retrato que quer usar, veja <Link href={localizedPath('guide', 'pt-BR')}>como fazer uma montagem com duas fotos suas</Link>.</p>
    </section>
  </Feature>;
}
