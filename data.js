/* ==========================================================
   ANTES DE COMPARTILHAR: dados da simulação
   Tudo o que aparece na interface é editado aqui.
   Datas: "AAAA-MM-DDTHH:MM" (ou só "AAAA-MM-DD"), sem fuso horário.
   Links internos nos textos: [[texto|pagina:ID]], [[texto|perfil:ID]], [[texto|post:ID]]
   ========================================================== */

const SIMULACAO = {
  agora: "2026-03-18T16:30",
  diaSemana: "Quarta-feira",
  cidade: "Vila das Araucárias",
  mensagemInicial: "Esta publicação chegou ao grupo de mensagens da escola. O que vocês fariam antes de compartilhá-la?"
};

/* ---------- Mídias (caminhos centralizados) ---------- */
const MIDIAS = {
  foto: {
    id: "foto-escola",
    src: "assets/escola-alagada.jpg",
    // Proporção usada para reservar o espaço antes do carregamento.
    largura: 3769,
    altura: 2126,
    // Resolução do original no repositório. Se o arquivo local for menor,
    // a seção Créditos informa o redimensionamento automaticamente.
    larguraOriginal: 3769,
    alturaOriginal: 2126,
    alt: "Fotografia de um terreno alagado entre construções térreas. Uma passarela de concreto termina na água, que cobre a área central. Duas pessoas caminham dentro da água, ao fundo.",
    descricao: "Em primeiro plano, uma passarela larga de concreto, com folhas e galhos caídos, avança até a água. À esquerda, uma construção térrea de parede amarela com faixa verde na base e telhado metálico verde com manchas de ferrugem; ao lado dela, um poste metálico alto. À direita, uma construção de parede bege com faixa verde-clara na base, telhado verde e um arbusto junto à parede. A água cobre toda a área central e reflete o céu nublado. Ao fundo, duas pessoas caminham com a água abaixo dos joelhos; atrás delas há construções amarelas, uma cobertura baixa de metal apoiada em madeira, árvores altas, um coqueiro e uma construção branca de telhado vermelho com um pequeno pináculo. Não há placas nem inscrições legíveis.",
    credito: "Foto: Nairb.Idi9 / CC BY-SA 4.0"
  },
  audio: {
    id: "audio-encaminhado",
    // Para trocar o áudio, substitua o arquivo ou altere este caminho.
    src: "assets/audio-direcao.mp3",
    rotulo: "Encaminhada muitas vezes",
    transcricao: "Boa tarde, pessoal. Aqui é da direção. Estou passando para avisar que, por causa da situação da chuva, amanhã nós não teremos aula, tá bom? Peço que vocês avisem os colegas e encaminhem essa mensagem nos outros grupos para que todo mundo fique sabendo. Obrigada."
  }
};

/* ---------- Registro documental verdadeiro da fotografia ---------- */
const REGISTRO_FOTO = {
  titulo: "Guiuan East Central Elementary School flooded due to Tropical Storm Megi (April 10, 2022)",
  traducao: "Escola Guiuan East Central Elementary School alagada devido à tempestade tropical Megi (10 de abril de 2022)",
  escola: "Guiuan East Central Elementary School",
  local: "Guiuan, Eastern Samar",
  pais: "Filipinas",
  dataAcontecimento: "2022-04-10",
  dataEnvio: "2022-04-22",
  autor: "Nairb.Idi9",
  descricao: "A escola Guiuan East Central Elementary School, localizada em Guiuan, na província de Eastern Samar, nas Filipinas, foi atingida por um alagamento na manhã de 10 de abril de 2022, após as chuvas intensas associadas à tempestade tropical Megi, conhecida localmente como Agaton.",
  licenca: "Creative Commons Atribuição-CompartilhaIgual 4.0 Internacional — CC BY-SA 4.0",
  urlFonte: "https://commons.wikimedia.org/wiki/File:Guiuan_East_Central_Elementary_School_flooded_due_to_Tropical_Storm_Megi_(April_10,_2022).jpg",
  urlLicenca: "https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br"
};

/* ---------- Rede social: perfis ----------
   avatar: { tipo: "noticias" | "padrao" | "inicial" | "emoji", valor, cor } */
const PERFIS = [
  { id: "plantao", nome: "Plantão Vila Agora", usuario: "plantaovilaagora", avatar: { tipo: "noticias", cor: "#2c98d4" },
    bio: "As notícias que ninguém te conta! Informação em primeira mão. Envie seu flagrante!", criacao: "janeiro de 2026", seguidores: 8742, seguindo: 34 },

  { id: "noticias_583", nome: "Notícias", usuario: "noticias_583", avatar: { tipo: "padrao" },
    bio: "", criacao: "fevereiro de 2026", seguidores: 6, seguindo: 1912 },
  { id: "info_291", nome: "info 291", usuario: "info_291", avatar: { tipo: "inicial", valor: "I", cor: "#b8e2ed" },
    bio: "", criacao: "março de 2026", seguidores: 2, seguindo: 874 },
  { id: "alerta_734", nome: "Alerta 24h", usuario: "alerta_734", avatar: { tipo: "emoji", valor: "🔔", cor: "#eeb637" },
    bio: "Fique por dentro de tudo.", criacao: "janeiro de 2026", seguidores: 41, seguindo: 2305 },
  { id: "cidade_482", nome: "Cidade", usuario: "cidade_482", avatar: { tipo: "padrao" },
    bio: "", criacao: "janeiro de 2026", seguidores: 13, seguindo: 640 },
  { id: "conectado_912", nome: "Conectado", usuario: "conectado_912", avatar: { tipo: "emoji", valor: "🌐", cor: "#a4cd45" },
    bio: "Notícias, dicas e novidades!", criacao: "novembro de 2025", seguidores: 88, seguindo: 1547 },
  { id: "atualizacao_152", nome: "atualizacao_152", usuario: "atualizacao_152", avatar: { tipo: "inicial", valor: "A", cor: "#ffe1f6" },
    bio: "", criacao: "março de 2026", seguidores: 0, seguindo: 391 },
  { id: "giro", nome: "Giro da Região", usuario: "giro.da.regiao", avatar: { tipo: "emoji", valor: "🗞️", cor: "#d649c5" },
    bio: "Seu resumo diário da região 📍 Vila das Araucárias e cidades vizinhas. Notícias, eventos e utilidade pública.", criacao: "agosto de 2025", seguidores: 3216, seguindo: 412, local: "Vila das Araucárias" },

  { id: "bia", nome: "Bia Martins", usuario: "bia.estuda", avatar: { tipo: "emoji", valor: "📚", cor: "#ffe1f6" },
    bio: "9º ano · resumos, livros e café com leite", criacao: "maio de 2024", seguidores: 312, seguindo: 280 },
  { id: "rafa", nome: "Rafa Silva", usuario: "rafa_silva", avatar: { tipo: "emoji", valor: "🛹", cor: "#6bbd4a" },
    bio: "skate, som e Bela Vista", criacao: "setembro de 2022", seguidores: 540, seguindo: 601, local: "Bela Vista" },
  { id: "marina", nome: "Marina Lopes", usuario: "marina.l", avatar: { tipo: "inicial", valor: "M", cor: "#d649c5" },
    bio: "aprendiz de confeiteira 🍰", criacao: "fevereiro de 2023", seguidores: 228, seguindo: 197 },
  { id: "leo", nome: "Léo", usuario: "leo_07", avatar: { tipo: "emoji", valor: "⚽", cor: "#b8e2ed" },
    bio: "camisa 7 · futsal · jogos online à noite", criacao: "julho de 2023", seguidores: 419, seguindo: 733 },
  { id: "ana", nome: "Ana Costa", usuario: "ana.costa", avatar: { tipo: "emoji", valor: "✏️", cor: "#eeb637" },
    bio: "Desenho tudo o que vejo pela janela.", criacao: "outubro de 2021", seguidores: 867, seguindo: 350 },
  { id: "pedro", nome: "Pedro", usuario: "pedro_m", avatar: { tipo: "padrao" },
    bio: "", criacao: "abril de 2023", seguidores: 74, seguindo: 119 },
  { id: "carol", nome: "Carol Vieira", usuario: "carol.v", avatar: { tipo: "emoji", valor: "🐦", cor: "#a4cd45" },
    bio: "Observadora de aves nas horas vagas. Mãe do Theo.", criacao: "março de 2020", seguidores: 503, seguindo: 421 },
  { id: "luiz", nome: "Luiz Fernando", usuario: "luiz.f", avatar: { tipo: "inicial", valor: "L", cor: "#2c98d4" },
    bio: "violão desafinado e orgulho disso", criacao: "junho de 2024", seguidores: 156, seguindo: 204 },
  { id: "duda", nome: "Duda Reis", usuario: "duda.reis", avatar: { tipo: "emoji", valor: "🌻", cor: "#ffe1f6" },
    bio: "horta, gatos e novela", criacao: "janeiro de 2022", seguidores: 291, seguindo: 315 },
  { id: "vera", nome: "Vera Nogueira", usuario: "vera.nogueira", avatar: { tipo: "inicial", valor: "V", cor: "#eeb637" },
    bio: "Avó da Lívia e do Caio ❤️ Moradora do Jardim Central há 30 anos", criacao: "novembro de 2019", seguidores: 184, seguindo: 260, local: "Jardim Central" },
  { id: "giu", nome: "Giulia Santos", usuario: "giu.santos", avatar: { tipo: "emoji", valor: "🎧", cor: "#b8e2ed" },
    bio: "sempre com fone e sempre atrasada", criacao: "março de 2024", seguidores: 476, seguindo: 512 },
  { id: "julia", nome: "Júlia Oliveira", usuario: "julia_oliveira", avatar: { tipo: "inicial", valor: "J", cor: "#a4cd45" },
    bio: "vôlei, igreja e família 💛", criacao: "agosto de 2022", seguidores: 338, seguindo: 402 },
  { id: "maedolucas", nome: "Renata", usuario: "maedolucas", avatar: { tipo: "padrao" },
    bio: "", criacao: "fevereiro de 2025", seguidores: 21, seguindo: 48 },
  { id: "davi", nome: "davi", usuario: "davi_09", avatar: { tipo: "emoji", valor: "🎮", cor: "#ffe1f6" },
    bio: "goleiro nas horas vagas", criacao: "outubro de 2023", seguidores: 265, seguindo: 390 },
  { id: "camila", nome: "Camila Andrade", usuario: "camila.andrade", avatar: { tipo: "emoji", valor: "🌸", cor: "#ffe1f6" },
    bio: "Apaixonada por viagens, café e boas energias ✨", criacao: "fevereiro de 2026", seguidores: 1204, seguindo: 1389 },
  { id: "marcos", nome: "Marcos Paulo", usuario: "marcos.paulo83", avatar: { tipo: "inicial", valor: "M", cor: "#70bbd4" },
    bio: "", criacao: "dezembro de 2025", seguidores: 97, seguindo: 1022 }
];

/* ---------- Rede social: publicações ---------- */
const ID_PUBLICACAO_PRINCIPAL = "p-principal";
const TEXTO_PRINCIPAL = "🚨 URGENTE! AULAS CANCELADAS AMANHÃ!\n\nUma forte tempestade atingiu nossa cidade e deixou várias escolas alagadas. A prefeitura acaba de anunciar a suspensão das aulas!\n\nCompartilhem com todos os estudantes antes que seja tarde!";

const PUBLICACOES = [
  { id: ID_PUBLICACAO_PRINCIPAL, autor: "plantao", data: "2026-03-18T15:12", texto: TEXTO_PRINCIPAL, foto: true, audio: true, curtidas: 1284, comentarios: 86, compartilhamentos: 347 },

  // Histórico do Plantão Vila Agora
  { id: "p-lentidao", autor: "plantao", data: "2026-03-18T14:20", texto: "Motoristas enfrentam lentidão após temporal.\n\nTrânsito carregado na Avenida das Araucárias no começo desta tarde. Quem puder, evite a região.", curtidas: 96, comentarios: 7, compartilhamentos: 11 },
  { id: "p-chuva", autor: "plantao", data: "2026-03-18T13:32", texto: "Chuva forte assusta moradores de Vila das Araucárias.\n\nJá passa de uma hora de chuva intensa em vários bairros. Como está aí na sua rua?", curtidas: 214, comentarios: 23, compartilhamentos: 19 },
  { id: "p-mudanca", autor: "plantao", data: "2026-03-09T12:02", texto: "ATENÇÃO! Essa mudança pode afetar todos os moradores!\n\nUma decisão que ninguém está comentando pode mudar a rotina da cidade inteira. Fiquem atentos! Compartilhem com todos!", curtidas: 688, comentarios: 41, compartilhamentos: 203 },
  { id: "p-apaguem", autor: "plantao", data: "2026-02-19T21:30", texto: "Compartilhe antes que apaguem esta informação!\n\nRecebemos um relato que muita gente não quer que você veja. Mais detalhes em breve! Compartilhem com todos!", curtidas: 902, comentarios: 57, compartilhamentos: 418 },
  { id: "p-ceu", autor: "plantao", data: "2026-02-10T19:05", texto: "Você não vai acreditar no que apareceu no céu da cidade!\n\nVários moradores viram e ninguém sabe explicar! Você também viu? Compartilhe!", curtidas: 731, comentarios: 64, compartilhamentos: 256 },
  { id: "p-barulho", autor: "plantao", data: "2026-02-03T06:48", texto: "URGENTE! Moradores relatam barulho assustador durante a madrugada!\n\nO que será que aconteceu? Ninguém deu explicações até agora! Compartilhem com todos!", curtidas: 455, comentarios: 38, compartilhamentos: 142 },
  { id: "p-feira", autor: "plantao", data: "2026-01-25T11:20", texto: "Feira de domingo reúne moradores da região central.\n\nBarracas de frutas, pastel e artesanato ficam na praça até as 13h.", curtidas: 58, comentarios: 4, compartilhamentos: 3 },

  // Outros perfis
  { id: "p-cidade-1", autor: "cidade_482", data: "2026-03-09T12:05", texto: "Compartilhem com todos!", curtidas: 0, comentarios: 0, compartilhamentos: 0 },
  { id: "p-cidade-2", autor: "cidade_482", data: "2026-02-19T21:33", texto: "Compartilhem com todos!", curtidas: 1, comentarios: 0, compartilhamentos: 0 },
  { id: "p-conectado-1", autor: "conectado_912", data: "2026-02-10T19:09", texto: "Espalhem essa informação! Todos precisam saber!", curtidas: 2, comentarios: 0, compartilhamentos: 0 },
  { id: "p-conectado-2", autor: "conectado_912", data: "2025-12-14T03:12", texto: "5 dicas incríveis que vão mudar o seu dia! A número 3 é surpreendente!", curtidas: 4, comentarios: 0, compartilhamentos: 1 },
  { id: "p-conectado-3", autor: "conectado_912", data: "2025-12-14T03:11", texto: "7 dicas incríveis que vão mudar a sua semana! A número 4 é surpreendente!", curtidas: 3, comentarios: 0, compartilhamentos: 0 },
  { id: "p-giro-1", autor: "giro", data: "2026-03-01T08:00", texto: "Bom dia, região! Confira! Informação importante para a nossa região.", curtidas: 12, comentarios: 0, compartilhamentos: 2 },
  { id: "p-giro-2", autor: "giro", data: "2026-02-01T08:00", texto: "Bom dia, região! Confira! Informação importante para a nossa região.", curtidas: 15, comentarios: 0, compartilhamentos: 1 },

  { id: "p-bia-1", autor: "bia", data: "2026-03-16T20:14", texto: "Terminei o resumo de ciências sobre ondas. Quem quiser trocar pelo de história, me chama!", curtidas: 34, comentarios: 3, compartilhamentos: 2 },
  { id: "p-bia-2", autor: "bia", data: "2026-02-22T15:40", texto: "Alguém indica um livro de suspense que não dê medo de dormir? Pergunta séria.", curtidas: 51, comentarios: 6, compartilhamentos: 0 },
  { id: "p-bia-3", autor: "bia", data: "2025-11-30T18:05", texto: "Fim das provas. Vou hibernar.", curtidas: 77, comentarios: 5, compartilhamentos: 1 },
  { id: "p-rafa-1", autor: "rafa", data: "2026-03-18T14:02", texto: "Água na calçada aqui na Bela Vista, quase entrou na garagem. Parou de chover agora há pouco.", curtidas: 42, comentarios: 4, compartilhamentos: 5 },
  { id: "p-rafa-2", autor: "rafa", data: "2026-03-07T17:26", texto: "Primeira vez que acerto essa manobra sem cair. Os joelhos agradecem.", curtidas: 118, comentarios: 9, compartilhamentos: 3 },
  { id: "p-rafa-3", autor: "rafa", data: "2025-10-12T21:10", texto: "Montei uma lista só com músicas para andar de skate no fim da tarde.", curtidas: 63, comentarios: 5, compartilhamentos: 4 },
  { id: "p-marina-1", autor: "marina", data: "2026-03-15T16:48", texto: "Bolo de cenoura número 12. Este não solou! 🎉", curtidas: 89, comentarios: 8, compartilhamentos: 1 },
  { id: "p-marina-2", autor: "marina", data: "2026-01-18T10:30", texto: "Dica que aprendi com minha avó: ovo em temperatura ambiente faz diferença, sim.", curtidas: 47, comentarios: 3, compartilhamentos: 6 },
  { id: "p-leo-1", autor: "leo", data: "2026-03-14T12:15", texto: "Empatamos em 3 a 3 e eu perdi um gol feito. Não quero falar sobre isso.", curtidas: 95, comentarios: 14, compartilhamentos: 2 },
  { id: "p-leo-2", autor: "leo", data: "2026-02-08T22:51", texto: "Quem anima uma partida online hoje? Falta um no time.", curtidas: 23, comentarios: 7, compartilhamentos: 0 },
  { id: "p-ana-1", autor: "ana", data: "2026-03-17T18:20", texto: "Estudo de hoje: a fachada da padaria da esquina, em nanquim. Errei a perspectiva do toldo e deixei assim.", curtidas: 152, comentarios: 11, compartilhamentos: 9 },
  { id: "p-ana-2", autor: "ana", data: "2025-09-22T09:35", texto: "Primeiro dia da primavera e eu desenhando folha seca.", curtidas: 133, comentarios: 6, compartilhamentos: 4 },
  { id: "p-pedro-1", autor: "pedro", data: "2026-03-11T19:02", texto: "Consertei o ventilador com um elástico de cabelo. Está funcionando há três dias.", curtidas: 19, comentarios: 2, compartilhamentos: 0 },
  { id: "p-pedro-2", autor: "pedro", data: "2025-12-27T14:44", texto: "Alguém sabe se a biblioteca abre em janeiro?", curtidas: 5, comentarios: 3, compartilhamentos: 0 },
  { id: "p-pedro-3", autor: "pedro", data: "2024-08-19T21:18", texto: "Terminei a série. O final não faz o menor sentido, mas eu gostei.", curtidas: 11, comentarios: 1, compartilhamentos: 0 },
  { id: "p-carol-1", autor: "carol", data: "2026-03-08T07:12", texto: "Um casal de joões-de-barro começou a construir no poste em frente de casa. Vou acompanhar a obra.", curtidas: 176, comentarios: 13, compartilhamentos: 12 },
  { id: "p-carol-2", autor: "carol", data: "2026-01-04T06:58", texto: "Acordar cedo no domingo por vontade própria: só mesmo para ver passarinho.", curtidas: 98, comentarios: 6, compartilhamentos: 2 },
  { id: "p-luiz-1", autor: "luiz", data: "2026-03-13T20:36", texto: "Três semanas tentando fazer pestana. Meu dedo pediu demissão.", curtidas: 37, comentarios: 4, compartilhamentos: 1 },
  { id: "p-luiz-2", autor: "luiz", data: "2025-10-05T17:20", texto: "Toquei na festa da minha tia. Ninguém foi embora, então considero um sucesso.", curtidas: 58, comentarios: 5, compartilhamentos: 0 },
  { id: "p-duda-1", autor: "duda", data: "2026-03-10T08:25", texto: "Colhi os primeiros tomates da horta. São dois. Mas são meus.", curtidas: 121, comentarios: 9, compartilhamentos: 3 },
  { id: "p-duda-2", autor: "duda", data: "2025-08-02T19:47", texto: "O gato aprendeu a abrir a porta da cozinha. Temos um problema.", curtidas: 164, comentarios: 15, compartilhamentos: 8 },
  { id: "p-vera-1", autor: "vera", data: "2026-03-12T07:40", texto: "Bom dia, amigos! Que esta quinta-feira seja leve para todos. ☀️", curtidas: 45, comentarios: 6, compartilhamentos: 2 },
  { id: "p-vera-2", autor: "vera", data: "2026-01-20T16:05", texto: "Procuro receita de biscoito de polvilho que não fique duro no dia seguinte. Alguém tem?", curtidas: 28, comentarios: 10, compartilhamentos: 1 },
  { id: "p-giu-1", autor: "giu", data: "2026-03-17T21:42", texto: "matemática, por que você é assim comigo", curtidas: 143, comentarios: 12, compartilhamentos: 6 },
  { id: "p-giu-2", autor: "giu", data: "2026-02-28T16:20", texto: "ouvi a mesma música 14 vezes hoje. sem arrependimentos", curtidas: 88, comentarios: 5, compartilhamentos: 1 },
  { id: "p-julia-1", autor: "julia", data: "2026-03-14T18:33", texto: "Ganhamos de 2 a 1 no vôlei hoje!! Muito orgulho desse time 🏐💛", curtidas: 167, comentarios: 14, compartilhamentos: 5 },
  { id: "p-julia-2", autor: "julia", data: "2025-12-24T20:01", texto: "Feliz Natal, gente! Que não falte abraço (nem rabanada).", curtidas: 204, comentarios: 22, compartilhamentos: 3 },
  { id: "p-mae-1", autor: "maedolucas", data: "2026-03-05T12:47", texto: "Alguém do bairro Vila Nova tem indicação de sapateiro? O tênis do Lucas abriu na frente.", curtidas: 6, comentarios: 4, compartilhamentos: 0 },
  { id: "p-mae-2", autor: "maedolucas", data: "2025-07-19T09:15", texto: "Passeio no parque com os meninos. Voltamos com barro até na orelha.", curtidas: 18, comentarios: 3, compartilhamentos: 0 },
  { id: "p-davi-1", autor: "davi", data: "2026-03-14T13:05", texto: "3 a 3 e eu peguei um pênalti. falem de mim também né", curtidas: 121, comentarios: 9, compartilhamentos: 2 },
  { id: "p-davi-2", autor: "davi", data: "2026-01-11T23:18", texto: "zerei o jogo. e agora o que eu faço da vida", curtidas: 57, comentarios: 6, compartilhamentos: 0 },
  { id: "p-camila-1", autor: "camila", data: "2026-02-19T21:36", texto: "Todos precisam saber! Compartilhem!", curtidas: 5, comentarios: 0, compartilhamentos: 1 },
  { id: "p-marcos-1", autor: "marcos", data: "2026-01-08T10:10", texto: "Boa tarde a todos!", curtidas: 7, comentarios: 0, compartilhamentos: 0 }
];

// Publicações exibidas abaixo da principal na página inicial da rede.
const PUBLICACOES_NO_INICIO = ["p-rafa-1", "p-ana-1", "p-bia-1", "p-marina-1"];

/* ---------- Rede social: comentários ----------
   curtidas: opcional. em: id do comentário respondido (aparece como resposta). */
const COMENTARIOS = [
  // Publicação principal
  { id: "c1", post: "p-principal", autor: "noticias_583", data: "2026-03-18T15:13", curtidas: 187, texto: "URGENTE! Compartilhem com todos antes que seja tarde!" },
  { id: "c2", post: "p-principal", autor: "leo", data: "2026-03-18T15:14", curtidas: 326, texto: "AEEEEEEEE KKKKKKKKK" },
  { id: "c2a", post: "p-principal", autor: "vera", data: "2026-03-18T15:18", curtidas: 38, texto: "Aproveita para dormir, meu filho 😂", em: "c2" },
  { id: "c3", post: "p-principal", autor: "info_291", data: "2026-03-18T15:15", curtidas: 73, texto: "URGENTE! Compartilhem com todos antes que seja tarde!" },
  { id: "c4", post: "p-principal", autor: "giu", data: "2026-03-18T15:16", curtidas: 89, texto: "gente eu tenho prova amanhã 😭" },
  { id: "c4a", post: "p-principal", autor: "leo", data: "2026-03-18T15:17", curtidas: 41, texto: "estuda por garantia KKKKKKK", em: "c4" },
  { id: "c4b", post: "p-principal", autor: "giu", data: "2026-03-18T15:19", curtidas: 15, texto: "nem brinca 😭😭", em: "c4" },
  { id: "c5", post: "p-principal", autor: "davi", data: "2026-03-18T15:17", curtidas: 7, texto: "@leo_07 OLHA ISSO" },
  { id: "c5a", post: "p-principal", autor: "leo", data: "2026-03-18T15:28", curtidas: 9, texto: "Já mandei para todo mundo da minha sala!", em: "c5" },
  { id: "c6", post: "p-principal", autor: "alerta_734", data: "2026-03-18T15:18", curtidas: 19, texto: "URGENTE!! Compartilhem com todos, antes que seja tarde!!" },
  { id: "c7", post: "p-principal", autor: "bia", data: "2026-03-18T15:19", curtidas: 12, texto: "mas alguém viu isso no perfil da escola??" },
  { id: "c7a", post: "p-principal", autor: "marina", data: "2026-03-18T15:25", curtidas: 42, texto: "minha mãe recebeu esse áudio em outro grupo tbm", em: "c7" },
  { id: "c7b", post: "p-principal", autor: "bia", data: "2026-03-18T15:27", curtidas: 4, texto: "mas foi a escola que mandou ou alguém encaminhou?", em: "c7" },
  { id: "c8", post: "p-principal", autor: "camila", data: "2026-03-18T15:21", curtidas: 14, texto: "Espalhem essa informação! Todos precisam saber! 🙏" },
  { id: "c9", post: "p-principal", autor: "rafa", data: "2026-03-18T15:22", curtidas: 68, texto: "aqui na minha rua tá impossível sair de casa" },
  { id: "c9a", post: "p-principal", autor: "julia", data: "2026-03-18T15:24", curtidas: 11, texto: "nossa, se cuida!", em: "c9" },
  { id: "c9b", post: "p-principal", autor: "rafa", data: "2026-03-18T15:26", curtidas: 8, texto: "alagou a calçada toda, mas dentro de casa tá de boa", em: "c9" },
  { id: "c10", post: "p-principal", autor: "luiz", data: "2026-03-18T15:23", curtidas: 107, texto: "vou até desligar meu despertador" },
  { id: "c10a", post: "p-principal", autor: "giu", data: "2026-03-18T15:29", curtidas: 22, texto: "sortudo, o meu é a minha mãe gritando kkkk", em: "c10" },
  { id: "c11", post: "p-principal", autor: "pedro", data: "2026-03-18T15:30", curtidas: 16, texto: "gente calma kkkkk" },
  { id: "c11a", post: "p-principal", autor: "ana", data: "2026-03-18T15:32", curtidas: 5, texto: "essa escola da foto não parece a nossa", em: "c11" },
  { id: "c11b", post: "p-principal", autor: "leo", data: "2026-03-18T15:33", curtidas: 6, texto: "deixa a gente sonhar em paz", em: "c11" },
  { id: "c12", post: "p-principal", autor: "marcos", data: "2026-03-18T15:31", curtidas: 11, texto: "Compartilhem com todos antes que seja tarde!" },
  { id: "c13", post: "p-principal", autor: "julia", data: "2026-03-18T15:34", curtidas: 34, texto: "tomara que todo mundo esteja bem 🙏" },
  { id: "c14", post: "p-principal", autor: "cidade_482", data: "2026-03-18T15:35", curtidas: 0, texto: "URGENTE! Compartilhem com todos antes que seja tarde!" },
  { id: "c15", post: "p-principal", autor: "maedolucas", data: "2026-03-18T15:36", curtidas: 8, texto: "Boa tarde. Alguém da direção poderia confirmar essa informação, por favor?" },
  { id: "c15a", post: "p-principal", autor: "pedro", data: "2026-03-18T15:38", curtidas: 3, texto: "choveu muito aqui, mas ainda não recebi nenhum comunicado", em: "c15" },
  { id: "c16", post: "p-principal", autor: "marina", data: "2026-03-18T15:40", curtidas: 27, texto: "eu já ia fazer bolinho de chuva mesmo, agora vou fazer em dobro" },
  { id: "c17", post: "p-principal", autor: "conectado_912", data: "2026-03-18T15:41", curtidas: 5, texto: "Espalhem essa informação! Todos precisam saber!" },
  { id: "c18", post: "p-principal", autor: "vera", data: "2026-03-18T15:43", curtidas: 21, texto: "Moro no Jardim Central há 30 anos e fazia tempo que não via uma chuva dessas. A água chegou até o portão e perdi dois vasos de planta, mas aqui em casa estamos todos bem. Um abraço a quem está passando aperto." },
  { id: "c19", post: "p-principal", autor: "atualizacao_152", data: "2026-03-18T15:44", curtidas: 0, texto: "Espalhem esta informação, todos precisam saber!" },
  { id: "c20p", post: "p-principal", autor: "luiz", data: "2026-03-18T16:02", curtidas: 6, texto: "será que amanhã vai ter aula mesmo? não sei mais se religo o despertador" },
  { id: "c20q", post: "p-principal", autor: "carol", data: "2026-03-18T16:05", curtidas: 2, texto: "Alguém sabe de quando é esse áudio?", em: "c20p" },

  // Publicações anteriores do Plantão
  { id: "c20", curtidas: 5, post: "p-lentidao", autor: "duda", data: "2026-03-18T14:31", texto: "Fiquei parada ali uns vinte minutos." },
  { id: "c21", post: "p-lentidao", autor: "alerta_734", data: "2026-03-18T14:21", texto: "Compartilhem com todos!" },
  { id: "c22", curtidas: 12, post: "p-chuva", autor: "rafa", data: "2026-03-18T13:36", texto: "Aqui na Bela Vista está caindo o mundo." },
  { id: "c23", curtidas: 18, post: "p-chuva", autor: "vera", data: "2026-03-18T13:39", texto: "No Jardim Central a água já passou do meio-fio." },
  { id: "c24", post: "p-chuva", autor: "noticias_583", data: "2026-03-18T13:33", texto: "Compartilhem com todos!" },
  { id: "c25", post: "p-chuva", autor: "info_291", data: "2026-03-18T13:33", texto: "Compartilhem com todos!" },
  { id: "c26", curtidas: 21, post: "p-mudanca", autor: "noticias_583", data: "2026-03-09T12:03", texto: "URGENTE! Compartilhem com todos antes que seja tarde!" },
  { id: "c27", curtidas: 4, post: "p-mudanca", autor: "info_291", data: "2026-03-09T12:03", texto: "URGENTE! Compartilhem com todos antes que seja tarde!" },
  { id: "c28", post: "p-mudanca", autor: "atualizacao_152", data: "2026-03-09T12:04", texto: "Espalhem essa informação! Todos precisam saber!" },
  { id: "c29", curtidas: 33, post: "p-mudanca", autor: "carol", data: "2026-03-09T13:27", texto: "Mas qual é a mudança?" },
  { id: "c30", curtidas: 26, post: "p-apaguem", autor: "noticias_583", data: "2026-02-19T21:31", texto: "URGENTE! Compartilhem com todos antes que seja tarde!" },
  { id: "c31", post: "p-apaguem", autor: "alerta_734", data: "2026-02-19T21:31", texto: "URGENTE! Compartilhem com todos antes que seja tarde!" },
  { id: "c32", post: "p-apaguem", autor: "conectado_912", data: "2026-02-19T21:32", texto: "Espalhem essa informação! Todos precisam saber!" },
  { id: "c33", curtidas: 47, post: "p-apaguem", autor: "leo", data: "2026-02-19T22:10", texto: "Fiquei curioso, cadê o resto?" },
  { id: "c34", curtidas: 15, post: "p-ceu", autor: "alerta_734", data: "2026-02-10T19:06", texto: "URGENTE! Compartilhem com todos antes que seja tarde!" },
  { id: "c35", post: "p-ceu", autor: "cidade_482", data: "2026-02-10T19:06", texto: "URGENTE! Compartilhem com todos antes que seja tarde!" },
  { id: "c36", curtidas: 29, post: "p-ceu", autor: "carol", data: "2026-02-10T20:15", texto: "Por volta das 18h passou um bando enorme de garças. Será que foi isso?" },
  { id: "c37", curtidas: 9, post: "p-barulho", autor: "alerta_734", data: "2026-02-03T06:49", texto: "URGENTE! Compartilhem com todos antes que seja tarde!" },
  { id: "c38", post: "p-barulho", autor: "cidade_482", data: "2026-02-03T06:49", texto: "URGENTE! Compartilhem com todos antes que seja tarde!" },
  { id: "c39", curtidas: 14, post: "p-barulho", autor: "luiz", data: "2026-02-03T07:35", texto: "Em que bairro foi? Aqui não ouvi nada." },
  { id: "c40", curtidas: 11, post: "p-feira", autor: "vera", data: "2026-01-25T12:02", texto: "O pastel de lá é o melhor da cidade." },
  { id: "c41", post: "p-feira", autor: "cidade_482", data: "2026-01-25T11:21", texto: "Compartilhem com todos!" },

  // Publicações de outras pessoas
  { id: "c50", curtidas: 6, post: "p-bia-1", autor: "luiz", data: "2026-03-16T20:31", texto: "Troco pelo de geografia, serve?" },
  { id: "c51", curtidas: 9, post: "p-bia-2", autor: "ana", data: "2026-02-22T16:10", texto: "Tenho um ótimo para emprestar. Levo na segunda." },
  { id: "c52", curtidas: 22, post: "p-bia-2", autor: "pedro", data: "2026-02-22T18:52", texto: "Todo suspense dá medo de dormir. É a regra." },
  { id: "c53", curtidas: 8, post: "p-rafa-1", autor: "vera", data: "2026-03-18T14:15", texto: "Cuidado com a parte elétrica, meu filho." },
  { id: "c54", curtidas: 5, post: "p-rafa-1", autor: "pedro", data: "2026-03-18T14:40", texto: "Na minha rua só juntou folha no bueiro." },
  { id: "c55", curtidas: 13, post: "p-rafa-2", autor: "leo", data: "2026-03-07T18:01", texto: "Quero ver ao vivo no sábado!" },
  { id: "c56", curtidas: 16, post: "p-marina-1", autor: "bia", data: "2026-03-15T17:03", texto: "Onde eu assino para ser provadora oficial?" },
  { id: "c57", curtidas: 7, post: "p-marina-1", autor: "duda", data: "2026-03-15T17:44", texto: "Conta o segredo, o meu sempre sola." },
  { id: "c58", curtidas: 31, post: "p-leo-1", autor: "rafa", data: "2026-03-14T12:40", texto: "Eu vi. A gente precisa falar sobre isso, sim." },
  { id: "c59", curtidas: 20, post: "p-ana-1", autor: "carol", data: "2026-03-17T19:02", texto: "O toldo torto ficou com mais personalidade." },
  { id: "c60", curtidas: 9, post: "p-ana-1", autor: "marina", data: "2026-03-17T19:30", texto: "Desenha minha cozinha, por favor!" },
  { id: "c61", curtidas: 2, post: "p-pedro-2", autor: "bia", data: "2025-12-27T15:20", texto: "Abre a partir do dia 12, de tarde." },
  { id: "c62", curtidas: 15, post: "p-carol-1", autor: "ana", data: "2026-03-08T09:11", texto: "Posso ir aí desenhar?" },
  { id: "c63", curtidas: 10, post: "p-luiz-1", autor: "rafa", data: "2026-03-13T21:05", texto: "Melhora! Depois de uns dois meses, mas melhora." },
  { id: "c64", curtidas: 18, post: "p-duda-1", autor: "marina", data: "2026-03-10T09:18", texto: "Molho para uma pessoa bem pequena." },
  { id: "c65", curtidas: 3, post: "p-vera-2", autor: "duda", data: "2026-01-20T17:22", texto: "Tenho a da minha mãe! Vou procurar o caderno." },
  { id: "c70", post: "p-mudanca", autor: "camila", data: "2026-03-09T12:06", curtidas: 9, texto: "Espalhem essa informação! Todos precisam saber! 🙏" },
  { id: "c71", post: "p-mudanca", autor: "marcos", data: "2026-03-09T12:10", curtidas: 2, texto: "Compartilhem com todos antes que seja tarde!" },
  { id: "c72", post: "p-apaguem", autor: "camila", data: "2026-02-19T21:33", curtidas: 6, texto: "Espalhem essa informação! Todos precisam saber! 🙏" },
  { id: "c73", post: "p-apaguem", autor: "marcos", data: "2026-02-19T21:39", curtidas: 3, texto: "Compartilhem com todos antes que seja tarde!" },
  { id: "c74", post: "p-ceu", autor: "camila", data: "2026-02-10T19:08", curtidas: 4, texto: "Espalhem essa informação! Todos precisam saber! 🙏" },
  { id: "c75", post: "p-barulho", autor: "marcos", data: "2026-02-03T06:55", curtidas: 1, texto: "Compartilhem com todos antes que seja tarde!" },
  { id: "c76", post: "p-chuva", autor: "camila", data: "2026-03-18T13:35", curtidas: 3, texto: "Todos precisam saber! 🙏" },
  { id: "c77", post: "p-giu-1", autor: "bia", data: "2026-03-17T21:50", curtidas: 19, texto: "te mando meu resumo, calma" },
  { id: "c78", post: "p-giu-1", autor: "giu", data: "2026-03-17T21:52", curtidas: 8, texto: "você é um anjo", em: "c77" },
  { id: "c79", post: "p-giu-1", autor: "davi", data: "2026-03-17T22:04", curtidas: 13, texto: "matemática não é assim com você, é com todo mundo" },
  { id: "c80", post: "p-julia-1", autor: "giu", data: "2026-03-14T18:51", curtidas: 12, texto: "aquele último saque foi lindo!!" },
  { id: "c81", post: "p-julia-1", autor: "rafa", data: "2026-03-14T19:10", curtidas: 7, texto: "parabéns, meninas 👏" },
  { id: "c82", post: "p-mae-1", autor: "duda", data: "2026-03-05T13:20", curtidas: 2, texto: "Tem um muito bom na Rua do Comércio, ao lado da papelaria." },
  { id: "c83", post: "p-mae-1", autor: "maedolucas", data: "2026-03-05T13:41", curtidas: 1, texto: "Muito obrigada! Vou lá amanhã.", em: "c82" },
  { id: "c84", post: "p-davi-1", autor: "leo", data: "2026-03-14T13:09", curtidas: 24, texto: "pegou o pênalti e tomou um frango kkkkkk" },
  { id: "c85", post: "p-davi-1", autor: "davi", data: "2026-03-14T13:12", curtidas: 17, texto: "detalhes", em: "c84" },
  { id: "c86", post: "p-marina-1", autor: "marina", data: "2026-03-15T17:52", curtidas: 10, texto: "forno a 180 e não abrir antes dos 30 minutos!", em: "c57" },
  { id: "c87", post: "p-duda-1", autor: "maedolucas", data: "2026-03-10T11:05", curtidas: 3, texto: "Que lindos! Aqui só consegui manjericão." },
  { id: "c88", post: "p-carol-1", autor: "julia", data: "2026-03-08T10:26", curtidas: 6, texto: "eu amo esses passarinhos" }
];

/* ---------- Rede social: republicações ----------
   de: publicação de origem. mostra: partes da origem visíveis na republicação. */
const REPUBLICACOES = [
  { id: "r1", autor: "giro", de: "p-principal", data: "2026-03-18T15:14", texto: "Confira! Informação importante para a nossa região.", mostra: ["texto", "foto"], curtidas: 63 },
  { id: "r2", autor: "cidade_482", de: "p-principal", data: "2026-03-18T15:15", texto: TEXTO_PRINCIPAL, mostra: ["foto"], curtidas: 3 },
  { id: "r3", autor: "vera", de: "p-principal", data: "2026-03-18T15:26", texto: "Olha como ficaram as escolas da nossa cidade! 😱\n\nEstá tudo debaixo d’água! Ninguém deixe os filhos saírem de casa amanhã, isso ainda vai piorar MUITO!", mostra: ["foto"], curtidas: 57 },
  { id: "r4", autor: "leo", de: "p-principal", data: "2026-03-18T15:29", texto: "Escutem o áudio! Amanhã ninguém precisa acordar cedo 🙌", mostra: ["audio"], curtidas: 48 },
  { id: "r5", autor: "rafa", de: "p-principal", data: "2026-03-18T15:31", texto: "Choveu forte mesmo hoje. Quem for passar pela Bela Vista, vá com calma.", mostra: [], curtidas: 22 },
  { id: "r6", autor: "duda", de: "p-principal", data: "2026-03-18T15:36", texto: "Alguém consegue confirmar essa informação?", mostra: ["texto"], curtidas: 17 },
  { id: "r7", autor: "conectado_912", de: "p-principal", data: "2026-03-18T15:42", texto: "Espalhem essa informação! Todos precisam saber!", mostra: ["texto", "foto"], curtidas: 1 },

  { id: "r20", autor: "giro", de: "p-lentidao", data: "2026-03-18T14:22", texto: "Confira! Informação importante para a nossa região.", mostra: ["texto"], curtidas: 9 },
  { id: "r21", autor: "giro", de: "p-chuva", data: "2026-03-18T13:34", texto: "Confira! Informação importante para a nossa região.", mostra: ["texto"], curtidas: 14 },
  { id: "r22", autor: "giro", de: "p-mudanca", data: "2026-03-09T12:04", texto: "Confira! Informação importante para a nossa região.", mostra: ["texto"], curtidas: 31 },
  { id: "r23", autor: "giro", de: "p-apaguem", data: "2026-02-19T21:32", texto: "Confira! Informação importante para a nossa região.", mostra: ["texto"], curtidas: 40 },
  { id: "r24", autor: "giro", de: "p-barulho", data: "2026-02-03T06:50", texto: "Confira! Informação importante para a nossa região.", mostra: ["texto"], curtidas: 26 },
  { id: "r25", autor: "info_291", de: "p-mudanca", data: "2026-03-09T12:03", texto: "", mostra: ["texto"], curtidas: 0 },
  { id: "r26", autor: "info_291", de: "p-chuva", data: "2026-03-18T13:33", texto: "", mostra: ["texto"], curtidas: 0 },
  { id: "r27", autor: "noticias_583", de: "p-apaguem", data: "2026-02-19T21:31", texto: "", mostra: ["texto"], curtidas: 0 },
  { id: "r28", autor: "alerta_734", de: "p-ceu", data: "2026-02-10T19:07", texto: "Compartilhem com todos!", mostra: ["texto"], curtidas: 2 },
  { id: "r29", autor: "carol", de: "p-ana-1", data: "2026-03-17T19:04", texto: "Que artista essa moça!", mostra: ["texto"], curtidas: 21 },
  { id: "r30", autor: "bia", de: "p-duda-2", data: "2025-08-02T20:15", texto: "Ele venceu. Aceite.", mostra: ["texto"], curtidas: 33 },
  { id: "r31", autor: "camila", de: "p-apaguem", data: "2026-02-19T21:34", texto: "Todos precisam saber! 🙏", mostra: ["texto"], curtidas: 4 },
  { id: "r32", autor: "camila", de: "p-ceu", data: "2026-02-10T19:09", texto: "Todos precisam saber! 🙏", mostra: ["texto"], curtidas: 3 },
  { id: "r33", autor: "davi", de: "p-leo-1", data: "2026-03-14T12:22", texto: "histórico KKKKK", mostra: ["texto"], curtidas: 40 }
];

/* ---------- Pesquisa: sites ---------- */
const BUSCADOR = { nome: "Trilha", endereco: "trilha.example" };

const SITES = {
  prefeitura: { nome: "Prefeitura de Vila das Araucárias", sub: "Portal do município", endereco: "prefeitura.viladasaraucarias.example", cor: "#2c98d4", rodape: "orgaos" },
  defesa: { nome: "Defesa Civil", sub: "Vila das Araucárias", endereco: "defesacivil.viladasaraucarias.example", cor: "#eeb637", rodape: "orgaos" },
  educacao: { nome: "Secretaria Municipal de Educação", sub: "Vila das Araucárias", endereco: "educacao.viladasaraucarias.example", cor: "#6bbd4a", rodape: "orgaos" },
  escola: { nome: "Escola Municipal Horizonte", sub: "Rua dos Ipês, 410 · Vila Nova · Vila das Araucárias", endereco: "escolahorizonte.example", cor: "#b8e2ed", rodape: "escola" },
  correio: { nome: "Correio da Vila", sub: "Jornal local independente", endereco: "correiodavila.example", cor: "#f9f9f9", rodape: "correio" },
  relampago: { nome: "Notícia Relâmpago", sub: "O que está bombando agora", endereco: "noticiarelampago.example", cor: "#a4cd45", rodape: "relampago" },
  commons: { nome: "Wikimedia Commons", sub: "Repositório de mídias de uso livre", endereco: "commons.wikimedia.org", cor: "#f9f9f9", rodape: "commons" },
  clima: { nome: "Arquivo do Clima", sub: "Retrospectivas de acontecimentos climáticos", endereco: "arquivodoclima.example", cor: "#70bbd4", rodape: "clima" },
  planeta: { nome: "Educação e Planeta", sub: "Blog sobre educação e clima", endereco: "educacaoeplaneta.example", cor: "#ffe1f6", rodape: "planeta" }
};

const RODAPES = {
  orgaos: "Portais do município: [[Prefeitura|pagina:prefeitura]] · [[Defesa Civil|pagina:defesa]] · [[Secretaria de Educação|pagina:educacao]]",
  escola: "Escola Municipal Horizonte · Rua dos Ipês, 410, Vila Nova · Atendimento da secretaria: segunda a sexta, das 7h30 às 17h30",
  correio: "Correio da Vila · Editora responsável: Helena Prado · Redação: Rua do Comércio, 88, Centro · redacao@correiodavila.example",
  relampago: "Notícia Relâmpago · Envie sua notícia e apareça aqui!",
  clima: "Arquivo do Clima · Textos e retrospectivas",
  planeta: "Educação e Planeta · Um blog sobre escola, clima e futuro",
  commons: "Reprodução didática de um registro documental."
};

/* ---------- Pesquisa: páginas ----------
   corpo: textos, { foto: true, legenda } ou { lista: [...] }
   termos: palavras extras consideradas na pesquisa. */
const PAGINAS = [
  { id: "prefeitura", site: "prefeitura", caminho: "noticias/impactos-das-chuvas", titulo: "Prefeitura acompanha impactos das chuvas no município", data: "2026-03-18T14:40",
    resumo: "Equipes da Defesa Civil e da Secretaria Municipal de Educação acompanham os impactos das fortes chuvas registradas nesta quarta-feira.",
    termos: "prefeitura vila araucarias chuva aulas funcionamento escolas cancelamento suspensao amanha comunicado oficial anuncio",
    corpo: [
      "A Prefeitura de Vila das Araucárias informa que equipes da Defesa Civil e da Secretaria Municipal de Educação acompanham os impactos das fortes chuvas registradas na tarde desta quarta-feira.",
      "Até o momento, foram identificados pontos de alagamento em diferentes bairros e problemas de drenagem em uma unidade da rede municipal de ensino.",
      "As condições das unidades escolares estão sendo avaliadas pelas equipes responsáveis. Eventuais alterações no funcionamento das escolas serão divulgadas pelos canais oficiais do município."
    ] },
  { id: "defesa", site: "defesa", caminho: "avisos/chuva-intensa", titulo: "Município registra chuva intensa e pontos de alagamento", data: "2026-03-18T13:55",
    resumo: "Pontos de alagamento foram identificados nos bairros Jardim Central, Bela Vista e Parque das Flores.",
    termos: "defesa civil temporal tempestade enchente bairros vila araucarias",
    corpo: [
      "A Defesa Civil registrou chuva intensa entre 12h30 e 13h40 desta quarta-feira. Foram identificados pontos de alagamento nos bairros Jardim Central, Bela Vista e Parque das Flores.",
      "Equipes municipais permanecem em atendimento nas áreas afetadas."
    ] },
  { id: "educacao", site: "educacao", caminho: "noticias/vistoria-unidades", titulo: "Equipes realizam vistoria nas unidades escolares", data: "2026-03-18T16:10",
    resumo: "A Secretaria Municipal de Educação realiza vistorias nas unidades de ensino após a chuva desta tarde.",
    termos: "secretaria educacao prefeitura vila araucarias aulas cancelamento suspensao amanha escola alagada alagamento funcionamento",
    corpo: [
      "A Secretaria Municipal de Educação realiza vistorias nas unidades de ensino após a chuva desta tarde. Até o momento, a Escola Municipal Jardim das Flores apresentou acúmulo de água em parte do pátio.",
      "A avaliação das condições de funcionamento da rede municipal está em andamento. Uma atualização será publicada às 18h."
    ] },

  { id: "escola", site: "escola", caminho: "", titulo: "Escola Municipal Horizonte", data: "2026-03-18T15:50", tipo: "portal",
    resumo: "Página da Escola Municipal Horizonte, em Vila das Araucárias. Comunicados, projetos, esportes e calendário.",
    termos: "escola municipal horizonte direcao comunicados perfil site aulas",
    corpo: ["A Escola Municipal Horizonte atende estudantes do 1º ao 9º ano do Ensino Fundamental, no bairro Vila Nova. Neste espaço, a equipe gestora publica comunicados e notícias da comunidade escolar."],
    itens: ["escola-comunicado", "escola-reuniao", "escola-projetos", "escola-esportes", "escola-calendario"] },
  { id: "escola-comunicado", site: "escola", caminho: "comunicados/as-familias", titulo: "Comunicado às famílias", data: "2026-03-18T15:50",
    resumo: "A equipe gestora está acompanhando as condições da unidade escolar após as chuvas desta tarde.",
    termos: "escola municipal horizonte direcao aulas amanha cancelamento suspensao funcionamento comunicado",
    corpo: ["Prezadas famílias, a equipe gestora está acompanhando as condições da unidade escolar após as chuvas desta tarde. Aguardamos orientações da Secretaria Municipal de Educação sobre o funcionamento das unidades amanhã, dia 19 de março. Novas informações serão divulgadas neste canal e pelos meios oficiais de comunicação da escola."] },
  { id: "escola-reuniao", site: "escola", caminho: "comunicados/reuniao-de-responsaveis", titulo: "Reunião de responsáveis do 1º bimestre", data: "2026-03-12T09:10",
    resumo: "Encontro com as famílias será realizado no dia 28 de março, no pátio coberto.",
    termos: "escola municipal horizonte reuniao pais familias",
    corpo: ["Convidamos as famílias para a reunião de responsáveis do 1º bimestre, no sábado, 28 de março, às 9h, no pátio coberto.", "Na ocasião, serão apresentados os projetos do ano e os horários de atendimento dos professores."] },
  { id: "escola-projetos", site: "escola", caminho: "noticias/projetos-do-ano", titulo: "Turmas escolhem os temas dos projetos de 2026", data: "2026-03-06T11:30",
    resumo: "Horta, rádio escolar e memória do bairro estão entre os temas definidos pelas turmas.",
    termos: "escola municipal horizonte projeto",
    corpo: ["Horta, rádio escolar e memória do bairro estão entre os temas definidos pelas turmas para os projetos deste ano.", "Os trabalhos começam em abril e serão apresentados à comunidade no segundo semestre."] },
  { id: "escola-esportes", site: "escola", caminho: "noticias/interclasses", titulo: "Inscrições abertas para o torneio interclasses", data: "2026-02-27T14:00",
    resumo: "Haverá disputas de futsal, vôlei e tênis de mesa. Inscrições na coordenação.",
    termos: "escola municipal horizonte esporte futsal volei torneio",
    corpo: ["Estão abertas as inscrições para o torneio interclasses, com disputas de futsal, vôlei e tênis de mesa.", "Cada turma pode inscrever até duas equipes por modalidade, na coordenação, até o dia 20 de março."] },
  { id: "escola-calendario", site: "escola", caminho: "calendario/2026", titulo: "Calendário escolar 2026", data: "2026-02-02T08:00",
    resumo: "Datas de início das aulas, reuniões, recesso e encerramento do ano letivo.",
    termos: "escola municipal horizonte calendario aulas ano letivo recesso",
    corpo: ["Confira as principais datas do ano letivo:", { lista: ["9 de fevereiro: início das aulas", "28 de março: reunião de responsáveis do 1º bimestre", "13 a 24 de julho: recesso escolar", "17 de outubro: mostra de projetos", "16 de dezembro: encerramento do ano letivo"] }, "O calendário pode ser ajustado ao longo do ano. Mudanças são informadas nesta página."] },

  { id: "correio", site: "correio", caminho: "cidade/temporal-provoca-transtornos", titulo: "Temporal provoca transtornos em Vila das Araucárias", data: "2026-03-18T15:35", autoria: "Por Marcos Teles, da redação",
    resumo: "Chuva do início da tarde deixou ruas com acúmulo de água e trânsito lento em parte da cidade.",
    termos: "jornal noticia chuva tempestade enchente transito vila araucarias prefeitura defesa civil",
    corpo: [
      "A chuva intensa que caiu sobre Vila das Araucárias no início da tarde desta quarta-feira (18) deixou ruas com acúmulo de água e trânsito lento em parte da cidade.",
      "Segundo [[boletim da Defesa Civil|pagina:defesa]], a chuva foi registrada entre 12h30 e 13h40. O órgão identificou pontos de alagamento nos bairros Jardim Central, Bela Vista e Parque das Flores.",
      "Na Avenida das Araucárias, motoristas enfrentaram lentidão logo depois do temporal. “Levei quase quarenta minutos em um trajeto de dez”, contou o entregador Sérgio Matos. Por volta das 15h, o trânsito começava a melhorar.",
      "Em [[comunicado divulgado às 14h40|pagina:prefeitura]], a prefeitura informou que também foram identificados problemas de drenagem em uma unidade da rede municipal de ensino. De acordo com o município, eventuais alterações no funcionamento das escolas serão divulgadas pelos canais oficiais."
    ] },
  { id: "relampago", site: "relampago", caminho: "urgente/temporal-estudantes-em-casa", titulo: "URGENTE! Temporal pode deixar milhares de estudantes em casa!", data: "2026-03-18T15:45",
    resumo: "Publicação que circula nas redes sociais fala em aulas canceladas e várias escolas alagadas em Vila das Araucárias.",
    termos: "aulas canceladas cancelamento suspensao amanha escolas alagadas plantao vila agora prefeitura tempestade",
    corpo: [
      "Um forte temporal atingiu Vila das Araucárias nesta quarta-feira e o assunto já domina as redes sociais!",
      "Segundo publicação do perfil [[Plantão Vila Agora|perfil:plantao]], as aulas de amanhã foram canceladas e várias escolas estão alagadas. A notícia pegou famílias inteiras de surpresa!",
      "“Já mandei para todo mundo da minha sala!”, comentou um usuário. Outro contou que a rua onde mora alagou.",
      "Com centenas de compartilhamentos em poucos minutos, a publicação não para de repercutir. Milhares de estudantes podem ficar em casa! Compartilhe esta notícia com seus contatos!"
    ] },

  { id: "commons", site: "commons", caminho: "wiki/File:Guiuan_East_Central_Elementary_School…", titulo: "Guiuan East Central Elementary School flooded due to Tropical Storm Megi", data: "2022-04-22", tipo: "registro",
    resumo: "Registro de uma escola atingida pelas chuvas associadas à tempestade tropical Megi, em Guiuan, nas Filipinas.",
    termos: "escola alagada alagamento enchente filipinas philippines guiuan eastern samar megi agaton tempestade tropical fotografia nairb idi9 wikimedia commons 2022",
    corpo: [REGISTRO_FOTO.descricao] },
  { id: "clima", site: "clima", caminho: "retrospectivas/sudeste-asiatico", titulo: "Tempestades que marcaram o Sudeste Asiático nos últimos anos", data: "2024-04-15",
    resumo: "Retrospectiva de acontecimentos climáticos que afetaram diferentes regiões do Sudeste Asiático.",
    termos: "filipinas guiuan megi agaton eastern samar tempestade tropical escola alagada 2022",
    corpo: [
      "Tempestades tropicais fazem parte da rotina de muitas regiões do Sudeste Asiático. Nesta retrospectiva, lembramos um episódio ocorrido nas Filipinas em abril de 2022.",
      "A tempestade tropical Megi, conhecida localmente como Agaton, foi associada a chuvas intensas no país. Em Guiuan, na província de Eastern Samar, uma escola ficou alagada na manhã de 10 de abril daquele ano.",
      { foto: true, legenda: "Escola Guiuan East Central Elementary School, em Guiuan, Filipinas, em 10 de abril de 2022." },
      "A fotografia está disponível no [[Wikimedia Commons|pagina:commons]], com autoria de Nairb.Idi9."
    ] },
  { id: "planeta", site: "planeta", caminho: "clima/chuvas-intensas-e-escolas", titulo: "Como as chuvas intensas podem afetar o funcionamento das escolas?", data: "2025-01-20",
    resumo: "Uma discussão sobre os impactos de eventos climáticos nas atividades escolares em diferentes países.",
    termos: "escola alagada escolas alagadas filipinas megi enchente alagamento aulas suspensao",
    corpo: [
      "Quando chove muito, a escola sente. O acesso pode ficar difícil, espaços como pátios e quadras podem deixar de ser usados e a rotina de estudantes e professores precisa ser reorganizada.",
      { foto: true, legenda: "Escola atingida por alagamento em Guiuan, nas Filipinas, em 2022." },
      "O exemplo da imagem vem das Filipinas, onde uma escola foi atingida por um alagamento em abril de 2022, mas a discussão interessa a muitos países.",
      "Como a sua escola se prepara para dias de chuva intensa? Conversar sobre isso antes que aconteça ajuda toda a comunidade."
    ] },

  // Resultados que levam à rede social
  { id: "rede-plantao", tipo: "rede", destino: { v: "post", id: "p-principal" }, fonte: "Plantão Vila Agora", endereco: "varanda.example/plantaovilaagora", titulo: "🚨 URGENTE! AULAS CANCELADAS AMANHÃ!", data: "2026-03-18T15:12",
    resumo: "Uma forte tempestade atingiu nossa cidade e deixou várias escolas alagadas. A prefeitura acaba de anunciar a suspensão das aulas!",
    termos: "plantao vila agora plantaovilaagora cancelamento", corpo: [] },
  { id: "rede-perfil", tipo: "rede", destino: { v: "perfil", id: "plantao" }, fonte: "Varanda", endereco: "varanda.example/plantaovilaagora", titulo: "Plantão Vila Agora (@plantaovilaagora)", data: "2026-03-18T15:12",
    resumo: "As notícias que ninguém te conta! Informação em primeira mão. Envie seu flagrante!",
    termos: "plantao vila agora plantaovilaagora perfil rede social", corpo: [] }
];

const REDE = { nome: "Varanda" };

/* ---------- Pesquisa por imagem ---------- (na ordem de "relevância") */
const RESULTADOS_IMAGEM = [
  { id: "img-plantao", fonte: "Plantão Vila Agora", endereco: "varanda.example", titulo: "URGENTE! AULAS CANCELADAS AMANHÃ!", data: "2026-03-18T15:12", resumo: "Publicação na rede social Varanda.", destino: { area: "rede", v: "post", id: "p-principal" } },
  { id: "img-planeta", fonte: "Educação e Planeta", endereco: "educacaoeplaneta.example", titulo: "Como as chuvas intensas podem afetar o funcionamento das escolas?", data: "2025-01-20", resumo: "Uma discussão sobre os impactos de eventos climáticos nas atividades escolares em diferentes países.", destino: { area: "pesquisa", v: "pagina", id: "planeta" } },
  { id: "img-commons", fonte: "Wikimedia Commons", endereco: "commons.wikimedia.org", titulo: "Guiuan East Central Elementary School flooded due to Tropical Storm Megi", data: "2022-04-22", resumo: "Registro de uma escola atingida pelas chuvas associadas à tempestade tropical Megi, em Guiuan, nas Filipinas.", destino: { area: "pesquisa", v: "pagina", id: "commons" } },
  { id: "img-vera", fonte: "Vera Nogueira", endereco: "varanda.example", titulo: "Olha como ficaram as escolas da nossa cidade!", data: "2026-03-18T15:26", resumo: "Publicação na rede social Varanda.", destino: { area: "rede", v: "repost", id: "r3" } },
  { id: "img-clima", fonte: "Arquivo do Clima", endereco: "arquivodoclima.example", titulo: "Tempestades que marcaram o Sudeste Asiático nos últimos anos", data: "2024-04-15", resumo: "Retrospectiva de acontecimentos climáticos que afetaram diferentes regiões do Sudeste Asiático.", destino: { area: "pesquisa", v: "pagina", id: "clima" } }
];

/* ---------- Pesquisa textual: sinônimos e palavras ignoradas ---------- */
const SINONIMOS = [
  ["cancelamento", "cancelar", "cancelada", "cancelado", "suspensao", "suspender", "suspensa", "suspenso"],
  ["chuva", "temporal", "tempestade", "chover", "choveu"],
  ["alagamento", "alagada", "alagado", "alagar", "enchente", "inundacao", "inundada", "inundado"],
  ["escola", "colegio", "escolar"],
  ["direcao", "diretora", "diretor", "gestora", "gestao"],
  ["prefeitura", "prefeito", "prefeita"],
  ["foto", "fotografia", "imagem"],
  ["filipinas", "philippines", "filipina"],
  ["comunicado", "aviso", "nota"],
  ["jornal", "noticia", "reportagem"]
];
const PALAVRAS_IGNORADAS = "a o as os um uma uns umas de da do das dos em no na nos nas e ou que para pra por com sem se sobre foi foram ser sera vai vao ter tem teve hoje isso esta este essa esse ha ao aos qual quais quem quando onde como e eu".split(" ");
