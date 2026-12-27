import Image from 'next/image';
import Link from 'next/link';
import { Feature, editor } from '@/components/pt-br/feature';
import styles from '@/components/pt-br/feature.module.css';
import { localizedPath } from '@/lib/localization';
import { pageMetadata } from '@/lib/seo';

const headline = '5 apps para trocar o rosto em fotos pelo celular';
const description = 'Procura um app que troca o rosto? Compare cinco opções para Android, iPhone e navegador. Veja onde dá para trocar rosto online grátis e quando é preciso criar conta.';
export const metadata = pageMetadata('Melhores apps para trocar o rosto em fotos | 5 opções', description, localizedPath('apps', 'pt-BR'));

const options = [
  {
    name: 'SwapThisFace', url: editor, use: 'duas fotos pelo navegador',
    action: 'Envie a selfie primeiro e depois a foto em que quer aparecer. Você também pode escolher um modelo de aniversário ou de trabalho e comparar o antes e o depois.',
    limit: 'Você pode concluir e baixar uma troca grátis sem cadastro. Depois, precisa entrar com o Google e comprar créditos. Use uma pessoa por foto. O editor não processa vídeos.',
  },
  {
    name: 'YouCam Perfect', url: 'https://yce.perfectcorp.com/pt/features/ai-face-swap-app', use: 'fotos de grupo no Android e no iPhone',
    action: 'O aplicativo permite trocar vários rostos na mesma foto. Vale considerar se você quer editar um grupo sem recortar cada pessoa.',
    limit: 'O download é grátis. Confira no app se a troca desejada exige login ou assinatura e se a exportação inclui marca-d’água.',
  },
  {
    name: 'Canva', url: 'https://www.canva.com/pt_br/recursos/troca-de-rosto-ia/', use: 'convites e posts',
    action: 'Abra o design, entre em Apps e procure Faceswap. É uma opção prática para incluir uma foto em um convite de aniversário e ajustar o texto na mesma tela.',
    limit: 'Confira as permissões e os créditos do aplicativo dentro do Canva. Antes de baixar, verifique se o design contém elementos pagos.',
  },
  {
    name: 'Vidnoz', url: 'https://pt.vidnoz.com/face-swap.html', use: 'fotos e vídeos',
    action: 'Escolha a aba de foto ou vídeo antes de enviar os arquivos. Para uma foto, comece pela imagem da cena e depois adicione o rosto que vai entrar nela.',
    limit: 'O site anuncia a troca simples em foto sem login e sem marca-d’água. Confira os limites de créditos separadamente para vídeo e recursos extras.',
  },
  {
    name: 'AIFaceSwap', url: 'https://aifaceswap.io/pt/', use: 'montagem simples sem instalar nada',
    action: 'No navegador, envie a imagem original e depois o rosto que vai substituí-la. Use uma cena com um rosto visível para começar.',
    limit: 'A página informa que a troca simples é grátis e dispensa login. Confira as condições de download e de outras modalidades antes de enviar suas imagens.',
  },
];

const faq = [
  {
    question: 'Qual é o melhor app para trocar o rosto de uma pessoa na foto?',
    answer: 'Para uma selfie e uma cena com uma pessoa, experimente um editor no navegador. Se quer mudar vários rostos na mesma imagem, o YouCam Perfect oferece essa opção. Para montar um convite com texto, o Canva permite continuar a edição no design.',
  },
  {
    question: 'Existe aplicativo para trocar o rosto grátis sem baixar nada?',
    answer: 'Sim. O SwapThisFace funciona no navegador do Android e do iPhone e permite concluir uma troca grátis sem cadastro. Se o processamento falhar, você pode tentar de novo.',
  },
  {
    question: 'Como usar uma foto do iPhone em HEIC no editor?',
    answer: 'No SwapThisFace, converta a foto HEIC para JPG antes de enviar. O editor também aceita PNG e WebP, com limite de 10 MB por imagem. Nos outros apps, verifique os formatos indicados na tela de envio.',
  },
  {
    question: 'Como saber se a foto vai sair sem marca-d’água?',
    answer: 'Confira a opção de exportação antes de assinar um plano. Se o serviço oferecer um teste, baixe a imagem, abra o arquivo na galeria e amplie os quatro cantos. A prévia pode ser diferente do arquivo final.',
  },
];

export default function Apps() {
  return <Feature page="apps" label="GUIA PARA ANDROID E IPHONE" headline={headline} description={description} faq={faq}
    questions="Dúvidas sobre aplicativos para trocar o rosto"
    intro="Quer um app que troca o rosto de uma pessoa na foto? Para uma montagem rápida, dá para usar o navegador. Para editar uma foto de grupo ou um vídeo, a escolha muda.">
    <section className={styles.story}>
      <h2>Qual app de troca de rosto combina com a sua foto?</h2>
      <p>Comparamos nosso editor com quatro alternativas pelas funções e condições que cada serviço divulga. Os links levam às páginas oficiais. Os limites gratuitos podem mudar conforme a versão e o plano.</p>
      {options.map(({name, url, use, action, limit}, i) => <div key={name} className={styles.option}>
        <h3>{i + 1}. <a href={url}>{name}</a> para {use}</h3>
        <p>{action}</p><p>{limit}</p>
      </div>)}
      <h2>Como comparar dois apps com as mesmas fotos</h2>
      <div className={styles.compare}>
        {['source', 'city-target', 'city-result'].map((file, i) => {
          const label = ['Selfie', 'Foto do café', 'Resultado no SwapThisFace'][i];
          return <figure key={file}><Image src={`/images/examples/${file}.webp`} width={225} height={300} sizes="225px" alt={label}/><figcaption>{label}</figcaption></figure>;
        })}
      </div>
      <p>Veja no exemplo como o sorriso muda e a blusa continua igual. Para fazer sua comparação, use a mesma selfie e a mesma cena nos dois editores, com autorização das pessoas retratadas. Confira a ordem de envio em cada app.</p>
      <p>Amplie os olhos e o contorno do rosto nos arquivos baixados. Compare a nitidez do cabelo e da roupa, procure marcas nos cantos e confira quanto custa baixar a segunda foto.</p>
      <h2>Como trocar rosto online grátis sem instalar aplicativo</h2>
      <ol>
        <li>Abra o <Link href={editor + '?template=city'}>editor com a foto do café</Link> no navegador do celular.</li>
        <li>Em <b>Foto do rosto</b>, escolha sua selfie. Confira se a cena do café aparece no segundo campo.</li>
        <li>Leia e confirme a autorização de uso. Toque em <b>Trocar rosto</b> e, depois de conferir o resultado, em <b>Baixar foto</b>.</li>
      </ol>
      <p>Para usar outra cena, veja <Link href={localizedPath('guide', 'pt-BR')}>como colocar seu rosto em outra foto</Link> ou escolha um <Link href={localizedPath('birthday', 'pt-BR')}>modelo de aniversário</Link>.</p>
    </section>
  </Feature>;
}
