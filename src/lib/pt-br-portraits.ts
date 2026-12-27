export const portraits = {
  professional: [
    ['studio-headshot', 'Retrato de estúdio', 'Blazer preto e camisa branca sobre fundo escuro. O contraste ajuda a destacar o rosto na miniatura do LinkedIn.'],
    ['window-portrait', 'Luz de janela', 'Blazer cinza e gola alta. Tire a selfie perto de uma janela, com um lado do rosto um pouco mais iluminado.'],
    ['navy-suit', 'Terno azul-marinho', 'O enquadramento mostra as mãos e o paletó. Use a foto inteira na apresentação de um projeto ou recorte na altura do peito para o perfil.'],
    ['office-portrait', 'No escritório', 'A estante e a janela dão contexto à foto. Combine o leve giro da cabeça com o da sua selfie.'],
    ['black-blazer', 'Blazer preto', 'O fundo desfocado destaca o rosto de lado. Escolha uma selfie em que os dois olhos apareçam bem.'],
    ['blazer-portrait', 'Blazer e camisa aberta', 'A pose sentada e a camisa sem gravata combinam com uma apresentação mais informal no WhatsApp Business.'],
  ],
  birthday: [
    ['birthday-confetti', 'Chuva de confetes', 'Balões em tons pastel e um sorriso discreto. Deixe espaço acima da cabeça se quiser escrever a data no story.'],
    ['birthday-party-hat', 'Bolo e chapéu de festa', 'Escolha uma selfie de frente. Ao recortar a foto, mantenha o chapéu inteiro e o bolo à vista.'],
    ['birthday-balloons', 'Painel de balões', 'A blusa azul contrasta com os balões coloridos. Experimente um corte quadrado para a foto de perfil.'],
    ['birthday-gift', 'Presente surpresa', 'O chapéu roxo e o presente amarelo dão destaque ao sorriso. Use uma selfie com expressão parecida.'],
    ['birthday', 'Festa de 21 anos', 'O bolo e as velas ficam no primeiro plano. Os balões dourados já formam o número 21.'],
    ['birthday-25', 'Meus 25 anos', 'Vestido preto e balões prateados com o número 25. Mantenha as laterais da foto para mostrar os dois algarismos.'],
  ],
} as const;

export function portraitName(id: string) {
  return [...portraits.professional, ...portraits.birthday].find(([key]) => key === id)?.[1];
}
