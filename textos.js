// ============================================================
//  TUDO QUE VOCÊ PRECISA EDITAR ESTÁ NESTE ARQUIVO.
//  Troque só o que está entre aspas e salve.
// ============================================================

const TEXTOS = {
  nome: "Júlia",
  letreiro: "Falcão", // o nome pendurado na capa
  assinatura: "Yan",

  // Data em que vocês começaram a namorar, no formato "2024-06-12".
  // Vazio = o contador de dias não aparece no site.
  inicioNamoro: "",

  // Coloque novas fotos na pasta "fotos" e copie uma linha daqui.
  // "foco" é a parte da foto que aparece: "50% 0%" = topo, "50% 100%" = base.
  fotos: [
    { arquivo: "fotos/1.jpg", descricao: "Nós dois juntinhos no avião", legenda: "a gente no avião" },
    { arquivo: "fotos/plantas.jpg", descricao: "Nós dois de cabeças encostadas, com plantas atrás", legenda: "essa aqui é uma das minhas preferidas", foco: "50% 100%" },
    { arquivo: "fotos/festa.jpg", descricao: "Nosso beijo na festa", legenda: "beijo no meio da festa", foco: "50% 100%" },
    { arquivo: "fotos/praia.jpg", descricao: "Nós dois na praia", legenda: "eu brigando com o sol", foco: "50% 42%" },
    { arquivo: "fotos/ocupado.jpg", descricao: "Nós dois abraçados, eu com uma máscara de dormir", legenda: "a máscara tá certa, eu tava ocupado", foco: "50% 80%" },
    { arquivo: "fotos/vermelho.jpg", descricao: "Você de vestido vermelho ao meu lado", legenda: "esse vestido vermelho, meu Deus", foco: "50% 100%" },
    { arquivo: "fotos/garfield.jpg", descricao: "Você me abraçando com a máscara do Garfield", legenda: "eu, você e o Garfield", foco: "50% 0%" },
    { arquivo: "fotos/noite.jpg", descricao: "Nós dois sorrindo à noite", legenda: "escura, mas a gente saiu bem", foco: "50% 100%" },
    { arquivo: "fotos/tres-e-quinze.jpg", descricao: "Nosso beijo em uma tela de celular marcando 03:15", legenda: "03:15 da manhã", foco: "50% 21%" },
    { arquivo: "fotos/pertinho.jpg", descricao: "Nossos olhos bem de perto", legenda: "Só os Zoios", foco: "50% 80%" },
    { arquivo: "fotos/careta.jpg", descricao: "Você fazendo careta", legenda: "Sexy sem ser vulgar", foco: "50% 50%" },
    { arquivo: "fotos/2.jpg", descricao: "Nosso beijo na beira do rio", legenda: "beijo na beira do rio", foco: "50% 82%" },
  ],

  // Um vale para cada bolinha da árvore (use exatamente 6).
  vales: [
    { titulo: "Cafuné sem hora para acabar", detalhe: "só paro quando você dormir" },
    { titulo: "Você escolhe o filme", detalhe: "e eu assisto até o fim sem reclamar" },
    { titulo: "Um jantar feito por mim", detalhe: "e a louça é minha também" },
    { titulo: "Um dia inteiro sem celular", detalhe: "você escolhe onde" },
    { titulo: "Massagem depois de um dia ruim", detalhe: "é só mostrar esse vale" },
    { titulo: "Um pedido surpresa", detalhe: "você pede e eu dou um jeito" },
  ],

  // Cada linha entre aspas é um parágrafo da carta.
  carta: [
    "Oi, meu amor. Mais um Natal chegando e eu aqui, usando a IA para criar mais um presente enquanto ainda não consigo te entregar o mundo inteiro em cada data. Mas eu tenho um sonho muito claro, que é o Natal virar a maior tradição da nossa família, um dia cheio de luz em que a gente construa as melhores memórias para os nossos filhos.",
    "Esse foi, sem dúvida, o ano mais difícil da minha vida até agora. Ainda assim, eu não tive tanto medo porque você sempre teve o dom de me acalmar, me ajudar a achar o ritmo e me fazer enxergar o que precisava ser corrigido. Com fé em Deus, vamos atravessar tudo isso, porque a gente não é mais um só, somos eu e você contra o mundo. Nunca esqueça disso.",
    "Eu te amo demais. Obrigado por ter paciência com o meu jeito às vezes complicado; eu tô aprendendo, todos os dias, a amar e viver melhor com você.",
  ],

  final: "Te amo Meu Amor",
};
