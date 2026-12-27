import Image from 'next/image';
import Link from 'next/link';
import { Feature, editor } from '@/components/pt-br/feature';
import styles from '@/components/pt-br/feature.module.css';
import { localizedPath } from '@/lib/localization';
import { portraitName } from '@/lib/pt-br-portraits';
import { pageMetadata } from '@/lib/seo';
import { CopyPrompt } from './copy';

const headline = 'Prompt para foto profissional no ChatGPT e no Gemini';
const description = 'Copie 6 prompts para fotos profissionais com IA. Veja como pedir um retrato para LinkedIn ou currículo sem alterar o rosto e como corrigir mudanças na selfie.';
export const metadata = pageMetadata('Prompt para foto profissional | 6 opções para ChatGPT e Gemini', description, localizedPath('prompts', 'pt-BR'));

const prompts = [
  ['studio-headshot', 'Foto para LinkedIn com fundo neutro', 'Edite a selfie anexada para o meu perfil do LinkedIn. Troque apenas o fundo por um cinza liso, com luz suave. Centralize o rosto e deixe margem acima da cabeça e dos dois lados para um corte circular. Preserve meus traços, cabelo, roupa e expressão.'],
  ['window-portrait', 'Luz natural sem filtro de beleza', 'Ajuste a iluminação da foto enviada como se houvesse uma janela à minha esquerda. Suavize a sombra do lado direito sem apagar o volume das bochechas. Mantenha as marcas de expressão, a textura da pele e a cor dos olhos. Não redesenhe meu rosto.'],
  ['office-portrait', 'Retrato corporativo no escritório', 'Use minha foto como base e altere apenas o ambiente. Coloque uma estante desfocada e uma janela ao fundo, com luz na mesma direção da foto original. Conserve os fios de cabelo nas bordas e não mude a pose, a roupa nem o rosto. Não inclua marcas ou textos.'],
  ['navy-suit', 'Foto de currículo com roupa social', 'Na foto anexada, altere apenas a roupa abaixo do pescoço. Use paletó azul-marinho e camisa azul-clara de gola aberta. Respeite a posição dos ombros e a sombra sob o queixo. Preserve minha idade aparente, meu rosto e o enquadramento.'],
  ['black-blazer', 'Foto de perfil profissional para Instagram', 'Prepare uma versão quadrada desta foto para meu perfil de trabalho. Mantenha meu olhar e a inclinação da cabeça. Desfoque levemente o ambiente atrás de mim, deixando nítidos os cabelos e a lapela do blazer. Não aplique retoques no rosto nem adicione texto.'],
  ['blazer-portrait', 'Perfil de atendimento no WhatsApp Business', 'Corrija a dominante amarela da luz deste retrato sem mudar o tom natural da pele. Mantenha o sorriso, os dentes, o formato dos olhos e os óculos, se houver. Recorte na altura do peito, com espaço para o círculo da foto de perfil. Preserve a roupa e o fundo.'],
];

const faq = [
  {
    question: 'Como pedir uma foto profissional ao ChatGPT sem alterar o rosto?',
    answer: 'Anexe o retrato original e peça uma edição localizada, como trocar apenas o fundo. Diga quais traços devem ficar intactos. A IA ainda pode mudar detalhes, por isso compare a imagem final com a original antes de usá-la.',
  },
  {
    question: 'Qual prompt para foto profissional no Gemini funciona com uma selfie?',
    answer: 'Se a selfie já tem boa luz, comece pelo modelo para LinkedIn. Se o problema for uma sombra forte, experimente primeiro o de luz natural. Mude uma coisa por vez para descobrir o que afetou o rosto.',
  },
  {
    question: 'Preciso de um prompt diferente para foto profissional feminina ou masculina?',
    answer: 'Você pode usar os mesmos comandos. Descreva a roupa e a pose que prefere. Se quiser manter a maquiagem, a barba ou os acessórios da foto original, inclua esses detalhes no pedido.',
  },
  {
    question: 'Onde colo o prompt no SwapThisFace?',
    answer: 'Os textos são para usar no ChatGPT ou no Gemini com a edição de imagens disponível. No SwapThisFace, escolha uma foto de referência para a pose e a roupa e envie sua selfie. O editor trabalha com imagens, sem campo de texto.',
  },
];

export default function Prompts() {
  return <Feature page="prompts" label="GUIA DE RETRATOS" headline={headline} description={description}
    intro="Quer uma foto de perfil com fundo neutro, luz de janela ou roupa social? Escolha um dos seis textos para copiar e adapte o pedido à sua selfie. Para preservar o rosto, comece pela menor mudança possível." faq={faq} questions="Dúvidas sobre prompts para fotos profissionais">
    <section className={styles.story}>
      <h2>6 prompts para fotos profissionais com IA</h2>
      <p>Abra o ChatGPT ou o Gemini, anexe sua foto e cole o texto escolhido. Ajuste as referências à luz e à roupa para combinar com a imagem. As fotos ao lado são modelos do nosso editor e servem de referência visual.</p>
      {prompts.map(([id, title, text]) => <div className={styles.prompt} key={id}>
        <figure>
          <Image src={`/images/templates/${id}.webp`} width={720} height={900} sizes="175px" alt={`Referência de foto profissional — ${portraitName(id)}`} />
          <figcaption>{portraitName(id)}</figcaption>
        </figure>
        <div>
          <h3>{title}</h3>
          <blockquote><p>{text}</p></blockquote>
          <CopyPrompt text={text} />
          <p><Link href={`${editor}?template=${id}`}>Usar a foto de referência no editor</Link></p>
        </div>
      </div>)}
      <h2>Como editar a foto no ChatGPT sem mudar o rosto?</h2>
      <p>Compare duas versões da mesma selfie. Na primeira, peça apenas a troca do fundo. Na segunda, peça a troca do fundo e da roupa. Amplie os olhos, o nariz e a linha do queixo. Se a segunda versão mudou seu sorriso, volte à original e faça só o ajuste que precisa.</p>
      <p>Se o problema for a pele lisa demais, acrescente ao pedido “mantenha as sardas, os poros e as linhas de expressão da foto original”. Para um retrato de trabalho, descarte qualquer versão em que você não se reconheça.</p>
      <h2>Prefere escolher a pose antes de enviar a selfie?</h2>
      <p>Na <Link href={localizedPath('professional', 'pt-BR')}>galeria de fotos profissionais com IA</Link>, você vê a roupa, o fundo e a pose de cada modelo antes de fazer a troca de rosto. A primeira montagem concluída é grátis, sem cadastro.</p>
    </section>
  </Feature>;
}
