const SESSION_COOKIE = "degrao_session";
const SESSION_DAYS = 7;
const LEGACY_VIDEO_SAMPLE = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";
const courseSeeds = [
  {
    id:"c-design",slug:"composicao-editorial",title:"Composição editorial: do conceito à página",tagline:"Transforme ideias em páginas com hierarquia, ritmo e intenção.",description:"Um percurso prático para organizar texto, imagem e espaço em páginas digitais e impressas. Você vai aprender a construir hierarquia, testar composições e revisar uma peça com critério.",category:"Design",level:"Iniciante",duration_minutes:210,videoLessonIndex:0,videoUrl:"https://www.youtube.com/watch?v=vIUEYjR6H6g",videoTitle:"Cap 1 Grid: Como fazer um grid de colunas no InDesign",videoCreator:"Marco Mazzarotto",image_url:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=82",instructor_id:"instructor-ana",modules:["A gramática da página","Composição em prática"],lessonTitles:["Margens, colunas e respiro","Hierarquia que orienta o olhar","Ritmo entre texto e imagem","Revisão de uma página real"],moduleTitles:["Fundamentos editoriais","Da estrutura ao acabamento"],texts:[
      "Uma página começa pelo espaço. Margens consistentes criam respiro, colunas organizam o conteúdo e o alinhamento ajuda o leitor a entender relações sem precisar de explicações extras.",
      "Hierarquia é a ordem de atenção que você constrói. Tamanho, peso, contraste e posição devem apontar para uma leitura principal, depois oferecer contexto e detalhes.",
      "Quando texto e imagem disputam o mesmo espaço, a leitura perde ritmo. Experimente alternar blocos densos com áreas de pausa e use a imagem para acrescentar sentido.",
      "Na revisão final, percorra a página como alguém que a vê pela primeira vez. Confira alinhamentos, contraste, legibilidade e se cada elemento está cumprindo uma função."
    ],quizzes:[
      {prompt:"Qual decisão ajuda a criar uma hierarquia visual clara?",options:["Usar o maior número possível de fontes","Definir uma ordem de atenção com escala e contraste","Centralizar todos os elementos","Reduzir todas as margens"],correct:1,explanation:"Escala e contraste organizam o foco. A hierarquia fica mais clara quando cada nível de informação tem uma função visual."},
      {prompt:"O que melhora o ritmo de leitura de uma página?",options:["Remover todo espaço vazio","Alternar densidade, pausa e imagens relevantes","Usar imagens sem relação com o texto","Alinhar cada elemento de um jeito"],correct:1,explanation:"Ritmo nasce da alternância entre informação e pausa, mantendo imagens e texto a serviço da mesma mensagem."}
    ]
  },
  {
    id:"c-js",slug:"javascript-interfaces",title:"JavaScript para interfaces que respondem",tagline:"Entenda estados, eventos e pequenas interações de produto.",description:"Aprenda a transformar componentes estáticos em interfaces que respondem a ações. O curso passa por estado, eventos, validação e persistência de uma experiência simples.",category:"Tecnologia",level:"Iniciante",duration_minutes:240,videoLessonIndex:0,videoUrl:"https://www.youtube.com/watch?v=wWnBB-mZIvY",videoTitle:"Eventos DOM - Curso JavaScript #10",videoCreator:"Curso em Vídeo",image_url:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=82",instructor_id:"instructor-caio",modules:["Eventos e estados","Persistência e feedback"],lessonTitles:["Do clique à ação","Estado da interface","Validar sem frustrar","Salvar e retomar"],moduleTitles:["Interações essenciais","Uma experiência completa"],texts:[
      "Um evento é uma ação observável, como clicar em um botão ou enviar um formulário. A interface deve responder de forma previsível e deixar claro que a ação foi recebida.",
      "Estado é a informação que muda durante o uso: um filtro selecionado, uma etapa concluída ou um aviso aberto. Mantenha cada estado explícito para evitar telas inconsistentes.",
      "Uma validação útil explica o problema perto do campo, preserva o que a pessoa já digitou e sugere uma correção. Mensagens genéricas não ajudam a terminar a tarefa.",
      "Persistir o progresso significa gravar a informação no lugar adequado e recuperá-la quando a pessoa voltar. Mostre confirmação e trate falhas sem perder o contexto."
    ],quizzes:[
      {prompt:"Qual é uma boa resposta da interface depois de uma ação?",options:["Não mostrar qualquer retorno","Confirmar a ação e atualizar o estado relevante","Recarregar a página sempre","Apagar o formulário"],correct:1,explanation:"A interface deve confirmar a ação e atualizar apenas o estado necessário para que a pessoa entenda o resultado."},
      {prompt:"Como uma validação deve ajudar o usuário?",options:["Esconder os campos inválidos","Mostrar uma orientação específica e preservar os dados preenchidos","Exibir apenas 'erro' no topo","Bloquear qualquer tentativa futura"],correct:1,explanation:"Uma mensagem específica, próxima ao campo, ajuda a corrigir o problema sem apagar o trabalho já feito."}
    ]
  },
  {
    id:"c-photo",slug:"fotografia-luz-natural",title:"Fotografia: observar e construir com luz natural",tagline:"Leia a luz disponível antes de escolher a câmera.",description:"Um curso visual para treinar observação, exposição e composição em situações cotidianas. As aulas incluem exercícios curtos para praticar com qualquer câmera ou celular.",category:"Fotografia",level:"Iniciante",duration_minutes:180,videoLessonIndex:0,videoUrl:"https://www.youtube.com/watch?v=HjaqbupTCMo",videoTitle:"Como começar na fotografia: uma aula para sair fotografando",videoCreator:"Cezar Augusto Fotografia",image_url:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=82",instructor_id:"instructor-ana",modules:["Ler a luz","Enquadrar com intenção"],lessonTitles:["Luz direta e luz difusa","Exposição sem mistério","Escolher o enquadramento","Sequência de três imagens"],moduleTitles:["Observação e exposição","Composição e narrativa"],texts:[
      "A luz direta cria sombras marcadas; a luz difusa espalha a iluminação e suaviza as transições. Antes de fotografar, observe de onde vem a luz e como ela toca o assunto.",
      "Exposição combina abertura, tempo e sensibilidade. Em um celular, você pode tocar no ponto principal e ajustar o controle de brilho para preservar detalhes importantes.",
      "O enquadramento define o que entra e o que fica de fora. Aproxime-se, mude a altura da câmera e observe o fundo para reduzir elementos que competem com o assunto.",
      "Uma sequência curta pode contar melhor que uma imagem isolada. Fotografe um plano aberto, um detalhe e uma ação; depois compare como cada quadro acrescenta informação."
    ],quizzes:[
      {prompt:"Qual é uma característica comum da luz difusa?",options:["Sombras mais suaves e transições menos marcadas","Ausência total de contraste","Cores sempre mais saturadas","Foco automático mais rápido"],correct:0,explanation:"A luz difusa se espalha e costuma criar sombras mais suaves, facilitando uma transição gradual entre claro e escuro."},
      {prompt:"Por que observar o fundo antes de fotografar?",options:["Para garantir que tudo fique desfocado","Para encontrar elementos que disputam atenção com o assunto","Para aumentar a resolução","Para evitar ajustar a exposição"],correct:1,explanation:"O fundo participa da composição. Remover distrações torna o assunto e a mensagem mais claros."}
    ]
  },
  {
    id:"c-ceramic",slug:"ceramica-forma-e-uso",title:"Cerâmica: forma, matéria e uso",tagline:"Conheça o barro pela prática, da primeira forma ao acabamento.",description:"Percurso introdutório de construção manual de pequenas peças. Explore preparo da argila, volume, espessura e cuidado com o acabamento, sempre respeitando segurança e materiais adequados.",category:"Cultura",level:"Iniciante",duration_minutes:195,videoLessonIndex:1,videoUrl:"https://www.youtube.com/watch?v=nrBYoILKhOY",videoTitle:"Aula Ao Vivo de Cerâmica | Aprenda Modelagem Manual e Esmaltação do Zero",videoCreator:"Terra Fogo · Escola Online de Cerâmica",image_url:"https://images.unsplash.com/photo-1565193298595-6fd3f08be351?auto=format&fit=crop&w=1200&q=82",instructor_id:"instructor-caio",modules:["Conhecer a matéria","Construir e finalizar"],lessonTitles:["Preparo e consistência","Formas a partir de uma base","Espessura e estabilidade","Acabamento consciente"],moduleTitles:["Barro e construção manual","Do gesto ao acabamento"],texts:[
      "A argila precisa estar homogênea e trabalhável. Retire bolhas com cuidado, mantenha a superfície limpa e use apenas materiais destinados à prática cerâmica.",
      "Uma forma pode nascer de uma placa, de rolinhos ou de uma pequena massa modelada. Escolha o método de acordo com o volume e a função que você deseja construir.",
      "Espessuras muito diferentes secam em ritmos distintos. Planeje transições suaves e una partes com barbotina e ranhuras para favorecer a aderência.",
      "O acabamento começa ainda na modelagem. Corrija bordas, respeite o tempo de secagem e siga as recomendações do ateliê para queima e esmaltação."
    ],quizzes:[
      {prompt:"Por que manter uma espessura relativamente uniforme na peça?",options:["Para secar com mais equilíbrio e reduzir tensões","Para deixar a argila mais colorida","Para evitar qualquer acabamento","Para aumentar o peso"],correct:0,explanation:"Variações grandes podem levar a secagens desiguais. Espessuras mais equilibradas ajudam a reduzir tensões na peça."},
      {prompt:"O que favorece a união de duas partes de argila?",options:["Unir superfícies secas sem preparo","Ranhurar as áreas e usar barbotina","Cobrir a peça com tinta comum","Aumentar a espessura de uma das partes"],correct:1,explanation:"Ranhuras e barbotina criam contato e aderência entre as partes, seguindo a técnica de construção manual."}
    ]
  },
  {
    id:"c-kitchen",slug:"pao-fermentacao-natural",title:"Pão de casa: fermentação e cuidado",tagline:"Entenda o tempo da massa e pratique com uma receita pequena.",description:"Um percurso introdutório sobre hidratação, fermentação, dobras e observação da massa. O conteúdo não substitui boas práticas de higiene e segurança alimentar.",category:"Culinária",level:"Intermediário",duration_minutes:225,videoLessonIndex:1,videoUrl:"https://www.youtube.com/watch?v=XPxKcII2tC4",videoTitle:"Aprenda a fazer pães de fermentação natural em casa",videoCreator:"Pão do Araújo",image_url:"https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=82",instructor_id:"instructor-ana",modules:["Massa e fermentação","Modelagem e forno"],lessonTitles:["Ingredientes e proporção","Observar a fermentação","Modelar sem apertar","Forno e resfriamento"],moduleTitles:["Entender a massa","Praticar o processo"],texts:[
      "Comece pesando os ingredientes. A proporção entre farinha e água influencia a textura, enquanto sal e fermento precisam ser distribuídos de maneira uniforme.",
      "Tempo e temperatura mudam o ritmo da fermentação. Observe volume, bolhas e elasticidade; o relógio ajuda, mas a massa dá sinais próprios.",
      "Na modelagem, crie tensão superficial com movimentos firmes e leves. Evite pressionar demais para preservar parte do gás que a fermentação formou.",
      "O forno deve estar aquecido conforme a receita e o equipamento. Depois de assar, espere o pão resfriar para que o miolo termine de se estabilizar."
    ],quizzes:[
      {prompt:"Qual sinal ajuda a avaliar o avanço da fermentação?",options:["Somente o horário escrito na receita","Volume, bolhas e elasticidade da massa","A cor da tigela","O tamanho do forno"],correct:1,explanation:"Observar volume, bolhas e elasticidade ajuda a interpretar a fermentação em conjunto com o tempo e a temperatura."},
      {prompt:"Por que deixar o pão resfriar antes de cortar?",options:["Para o miolo terminar de se estabilizar","Para aumentar a fermentação","Para reduzir o peso","Para dispensar o forno"],correct:0,explanation:"O resfriamento ajuda o miolo a firmar e completar sua estrutura depois que o pão sai do forno."}
    ]
  },
  {
    id:"c-garden",slug:"jardim-pequenos-espacos",title:"Jardim em pequenos espaços",tagline:"Planeje luz, água e escolha de espécies para sua varanda.",description:"Aprenda a observar o espaço antes de comprar plantas. O curso demonstra como mapear luz, escolher recipientes, organizar rega e acompanhar o desenvolvimento de um jardim doméstico.",category:"Natureza",level:"Iniciante",duration_minutes:165,videoLessonIndex:1,videoUrl:"https://www.youtube.com/watch?v=JovW7GbgQ10",videoTitle:"Como cultivar plantas fáceis em um apartamento",videoCreator:"Vila Nina TV",image_url:"https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=82",instructor_id:"instructor-caio",modules:["Mapear o espaço","Cuidar com constância"],lessonTitles:["Observar sol e sombra","Recipientes e drenagem","Uma rotina de rega","Acompanhar sinais da planta"],moduleTitles:["Desenhar o jardim","Manutenção sem excesso"],texts:[
      "Observe por alguns dias quanto tempo cada área recebe sol direto. Essa informação orienta a escolha de espécies e evita comprar plantas para condições incompatíveis.",
      "O recipiente precisa permitir drenagem e combinar com o tamanho das raízes. Use substrato apropriado e mantenha o excesso de água longe do fundo do vaso.",
      "A frequência de rega depende da espécie, do clima, do substrato e do recipiente. Verifique a umidade antes de regar e evite seguir uma regra única para todas as plantas.",
      "Folhas, brotos e textura dão pistas sobre a saúde da planta. Compare mudanças ao longo do tempo e faça ajustes pequenos, em vez de mudar tudo de uma vez."
    ],quizzes:[
      {prompt:"Qual observação deve orientar a escolha de plantas para a varanda?",options:["A cor do vaso","O tempo e a intensidade de luz em cada área","A marca do regador","A altura da janela"],correct:1,explanation:"Mapear sol e sombra ajuda a escolher espécies compatíveis com as condições reais do espaço."},
      {prompt:"Como decidir se é hora de regar?",options:["Regar todas as espécies diariamente","Verificar a umidade e considerar planta, clima e recipiente","Esperar as folhas caírem","Usar sempre a mesma quantidade"],correct:1,explanation:"A rega depende de vários fatores; verificar a umidade evita excesso e falta de água."}
    ]
  },
  {
    id:"c-money",slug:"financas-trabalho-autonomo",title:"Finanças para quem trabalha por conta própria",tagline:"Organize entradas, custos e uma rotina simples de acompanhamento.",description:"Um guia introdutório para separar finanças pessoais e profissionais, planejar despesas e criar uma reserva possível. Não é aconselhamento financeiro individual.",category:"Finanças",level:"Iniciante",duration_minutes:150,videoLessonIndex:0,videoUrl:"https://www.youtube.com/watch?v=wlpoWOw_j-4",videoTitle:"Finanças para o MEI: Como controlar e planejar as finanças do seu negócio",videoCreator:"Sebrae RS",image_url:"https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=82",instructor_id:"instructor-ana",modules:["Organizar o fluxo","Planejar próximos passos"],lessonTitles:["Separar contas e registros","Mapear custos recorrentes","Planejar uma reserva","Revisão mensal simples"],moduleTitles:["O dinheiro no cotidiano","Planejamento possível"],texts:[
      "Separe registros pessoais e profissionais, mesmo que use uma única conta bancária. Categorias consistentes facilitam entender o que entra e o que sai.",
      "Custos recorrentes incluem ferramentas, transporte, taxas e serviços. Anote valores e datas para prever compromissos antes de aceitar um novo trabalho.",
      "Uma reserva começa com um objetivo realista e depósitos compatíveis com a renda. Revise o plano em períodos de variação e evite comprometer dinheiro necessário para contas próximas.",
      "Uma revisão mensal compara previsão e realidade. Ajuste categorias, registre recebimentos pendentes e escolha uma ação concreta para o mês seguinte."
    ],quizzes:[
      {prompt:"Qual é um benefício de separar registros pessoais e profissionais?",options:["Entender melhor entradas e custos do trabalho","Garantir lucro automaticamente","Eliminar impostos","Dispensar o controle mensal"],correct:0,explanation:"Registros separados por categoria facilitam visualizar o resultado do trabalho e planejar os compromissos."},
      {prompt:"Como iniciar uma reserva de forma prudente?",options:["Definir um objetivo e aportar valores compatíveis com a renda","Usar o dinheiro das contas do mês","Esperar uma renda perfeita","Contrair dívida para acelerar o saldo"],correct:0,explanation:"Um objetivo realista e aportes compatíveis ajudam a construir reserva sem comprometer necessidades próximas."}
    ]
  },
  {
    id:"c-cordel",slug:"escrita-cordel-contemporaneo",title:"Escrita de cordel: ritmo, imagem e voz",tagline:"Experimente formas de contar histórias com oralidade e cadência.",description:"Uma oficina prática sobre ritmo, imagens e organização de versos inspirada na tradição do cordel. O curso valoriza pesquisa, autoria e respeito às matrizes culturais.",category:"Cultura",level:"Intermediário",duration_minutes:195,videoLessonIndex:2,videoUrl:"https://www.youtube.com/watch?v=IAEMZQVcFEQ",videoTitle:"Rima | Como se faz um cordel #03",videoCreator:"IFS · CAPES",image_url:"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=82",instructor_id:"instructor-caio",modules:["Escuta e ritmo","Escrever e revisar"],lessonTitles:["Ouvir a cadência","Imagem que conta","Rima como ferramenta","Revisar em voz alta"],moduleTitles:["A voz no verso","Do rascunho à leitura"],texts:[
      "Leia em voz alta e marque onde a frase respira. A oralidade ajuda a perceber ritmo, pausas e palavras que sustentam a voz do poema.",
      "Uma imagem concreta pode abrir espaço para a imaginação. Prefira detalhes observáveis e escolha comparações que acrescentem uma camada à cena.",
      "A rima pode criar expectativa e memória, mas não precisa comandar todo o verso. Preserve o sentido e a naturalidade da fala durante a escolha das palavras.",
      "Na revisão, leia em voz alta, escute a cadência e observe se cada estrofe avança a história. Troque palavras por precisão, não apenas para fechar a rima."
    ],quizzes:[
      {prompt:"O que a leitura em voz alta ajuda a perceber?",options:["Somente a quantidade de páginas","Ritmo, pausas e naturalidade da voz","A gramatura do papel","O preço de publicação"],correct:1,explanation:"A escuta revela cadência, pausas e trechos em que a fala perde naturalidade."},
      {prompt:"Qual deve ser o papel da rima durante a revisão?",options:["Forçar qualquer palavra que feche o verso","Apoiar o ritmo sem apagar o sentido","Substituir a pesquisa do tema","Tornar todos os versos idênticos"],correct:1,explanation:"A rima é uma ferramenta de ritmo e memória; a precisão e o sentido do verso continuam fundamentais."}
    ]
  }
];

// Um vídeo público e contextual para cada aula dos oito cursos publicados.
// A ordem dos itens acompanha courseSeeds.lessonTitles.
var courseLessonVideos = {
  "c-design": [
    {url:"https://www.youtube.com/watch?v=vIUEYjR6H6g",title:"Cap 1 Grid: Como fazer um grid de colunas no InDesign",creator:"Marco Mazzarotto"},
    {url:"https://www.youtube.com/watch?v=MnEFzKGVqb8",title:"Princípios Básicos do Design Gráfico - Guia para iniciantes no design",creator:""},
    {url:"https://www.youtube.com/watch?v=JYRseJC4Bqg",title:"Diagramação do zero: como deixar qualquer layout muito mais profissional",creator:""},
    {url:"https://www.youtube.com/watch?v=F8yOLbhHWaY",title:"Grid: Parte I – Layout, composição e padronização",creator:""}
  ],
  "c-js": [
    {url:"https://www.youtube.com/watch?v=wWnBB-mZIvY",title:"Eventos DOM - Curso JavaScript #10",creator:"Curso em Vídeo"},
    {url:"https://www.youtube.com/watch?v=EO_tpJcUNlA",title:"Do HTML ao React: Aula 6 - Manipulando a DOM e Eventos com JS",creator:""},
    {url:"https://www.youtube.com/watch?v=DbPLn1KR8_A",title:"Validação de Formulários com JavaScript (Passo a Passo)",creator:"Hashtag Programação"},
    {url:"https://www.youtube.com/watch?v=rCnC-yfZprM",title:"Aprenda como usar localStorage com JavaScript",creator:"Instrutor Feijó"}
  ],
  "c-photo": [
    {url:"https://www.youtube.com/watch?v=HjaqbupTCMo",title:"Como começar na fotografia: uma aula para sair fotografando",creator:"Cezar Augusto Fotografia"},
    {url:"https://www.youtube.com/watch?v=8BHf5Rr_hrg",title:"Fotografia Básica - Aula 5 - Fotômetro - Sub e Super Exposição - EV",creator:"Photography Public School"},
    {url:"https://www.youtube.com/watch?v=u7z276IJNY0",title:"Composição fotográfica: regra dos terços, linhas e espaço negativo",creator:"IFSC"},
    {url:"https://www.youtube.com/watch?v=kKEq8ynCaI0",title:"Experimentar composições variadas com um objeto",creator:""}
  ],
  "c-ceramic": [
    {url:"https://www.youtube.com/watch?v=GiUdx2gslt8",title:"Cerâmica: Extração de argila e seu preparo - arte educação",creator:"Fabio Marques · Arte Educação"},
    {url:"https://www.youtube.com/watch?v=nrBYoILKhOY",title:"Aula Ao Vivo de Cerâmica | Aprenda Modelagem Manual e Esmaltação do Zero",creator:"Terra Fogo · Escola Online de Cerâmica"},
    {url:"https://www.youtube.com/watch?v=o_QiWdKJJs8",title:"Curso gratuito de cerâmica artesanal: pontos de secagem",creator:"Fazendo & Vivendo"},
    {url:"https://www.youtube.com/watch?v=xJjjXPdB4Lg",title:"Cerâmica artesanal: acabamentos e alças nas canecas",creator:"Augusto Barros · Ateliê de Cerâmica"}
  ],
  "c-kitchen": [
    {url:"https://www.youtube.com/watch?v=J_rUVR6IDAw",title:"32 dicas de percentuais e proporções do fermento natural",creator:""},
    {url:"https://www.youtube.com/watch?v=XPxKcII2tC4",title:"Aprenda a fazer pães de fermentação natural em casa",creator:"Pão do Araújo"},
    {url:"https://www.youtube.com/watch?v=yoetD5e_1Sc",title:"Como fazer pão de fermentação natural",creator:"Paula Fidelis"},
    {url:"https://www.youtube.com/watch?v=-COyoIijyQU",title:"Como fazer pão português rústico no forno de casa",creator:""}
  ],
  "c-garden": [
    {url:"https://www.youtube.com/watch?v=QHpq4pbZZR0",title:"Melhores plantas para apartamento e como usar luz artificial",creator:"Spagnhol Plantas"},
    {url:"https://www.youtube.com/watch?v=JovW7GbgQ10",title:"Como cultivar plantas fáceis em um apartamento",creator:"Vila Nina TV"},
    {url:"https://www.youtube.com/watch?v=od6wP6JF0cY",title:"Como regar plantas quando viajar: dicas de ouro",creator:"Minhas Plantas"},
    {url:"https://www.youtube.com/watch?v=xoYU4qkTLgo",title:"Como cuidar de plantas em casa e identificar os sinais que elas dão",creator:"TV Aparecida"}
  ],
  "c-money": [
    {url:"https://www.youtube.com/watch?v=wlpoWOw_j-4",title:"Finanças para o MEI: como controlar e planejar as finanças do seu negócio",creator:"Sebrae RS"},
    {url:"https://www.youtube.com/watch?v=gankJAW776c",title:"Fluxo de caixa na prática: saiba para onde vai o dinheiro da empresa",creator:"Sebrae RS"},
    {url:"https://www.youtube.com/watch?v=uvJbTYGQb54",title:"Como separar contas pessoais das contas da empresa",creator:"Sebrae PR"},
    {url:"https://www.youtube.com/watch?v=InQaUH4MzHU",title:"Sinais de que seu negócio está no vermelho",creator:"Sebrae PR"}
  ],
  "c-cordel": [
    {url:"https://www.youtube.com/watch?v=PxasQHMB-Dw",title:"Como fazer um cordel passo a passo: da escrita à impressão",creator:"Fagner Araújo"},
    {url:"https://www.youtube.com/watch?v=FjB0h-jfN-U",title:"Como se faz um cordel: estrofe, verso e rima",creator:"Professor Fagner"},
    {url:"https://www.youtube.com/watch?v=IAEMZQVcFEQ",title:"Rima | Como se faz um cordel #03",creator:"IFS · CAPES"},
    {url:"https://www.youtube.com/watch?v=SiDVxi6lXY8",title:"Como fazer uma sextilha de cordel",creator:"Fagner Araújo"}
  ]
};

function videoForLesson(course, lessonIndex) {
  var videos = courseLessonVideos[course.id];
  return videos && videos[lessonIndex] ? videos[lessonIndex] : null;
}

function json(data, status) {
  return new Response(JSON.stringify(data), { status: status || 200, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
}
function fail(message, status) { return json({ error: message }, status || 400); }
function id(prefix) { return prefix + "_" + crypto.randomUUID().replace(/-/g, "").slice(0, 18); }
function slugify(text) {
  return String(text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70);
}
function safeUrl(value) {
  try { var u = new URL(String(value || "")); return ["https:","http:"].includes(u.protocol) ? u.toString() : ""; } catch (_) { return ""; }
}
function safeLessonVideoUrl(value) {
  try {
    var u = new URL(String(value || ""));
    if (u.protocol !== "https:") return "";
    var host = u.hostname.toLowerCase(), videoId = "";
    if (host === "youtu.be") videoId = u.pathname.split("/").filter(Boolean)[0] || "";
    else if (host === "youtube.com" || host === "www.youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com" || host === "www.youtube-nocookie.com") {
      if (u.pathname === "/watch") videoId = u.searchParams.get("v") || "";
      else if (/^\/(embed|shorts)\//.test(u.pathname)) videoId = u.pathname.split("/")[2] || "";
    }
    return /^[A-Za-z0-9_-]{11}$/.test(videoId) ? "https://www.youtube.com/watch?v=" + videoId : "";
  } catch (_) { return ""; }
}
function parseCookie(header, name) {
  if (!header) return "";
  var part = header.split(";").map(function (x) { return x.trim(); }).find(function (x) { return x.startsWith(name + "="); });
  return part ? decodeURIComponent(part.slice(name.length + 1)) : "";
}
async function hash(value) {
  var bytes = new TextEncoder().encode(value);
  var digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
}
var PASSWORD_HASH_ITERATIONS = 600000;
async function derivePasswordHash(password, salt, iterations) {
  var key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", salt: salt, iterations: iterations, hash: "SHA-256" }, key, 256));
}
function bytesToBase64(bytes) {
  var value = "";
  for (var i = 0; i < bytes.length; i++) value += String.fromCharCode(bytes[i]);
  return btoa(value);
}
function base64ToBytes(value) {
  var binary = atob(value);
  return Uint8Array.from(binary, function (character) { return character.charCodeAt(0); });
}
async function hashPassword(password) {
  var salt = crypto.getRandomValues(new Uint8Array(16));
  var derived = await derivePasswordHash(password, salt, PASSWORD_HASH_ITERATIONS);
  return "pbkdf2-sha256$" + PASSWORD_HASH_ITERATIONS + "$" + bytesToBase64(salt) + "$" + bytesToBase64(derived);
}
async function verifyPassword(password, encoded) {
  try {
    var parts = String(encoded || "").split("$");
    var iterations = Number(parts[1]);
    if (parts[0] !== "pbkdf2-sha256" || !Number.isInteger(iterations) || iterations < 100000 || iterations > 1000000) return false;
    var salt = base64ToBytes(parts[2]), expected = base64ToBytes(parts[3]);
    if (salt.length < 16 || expected.length !== 32) return false;
    var actual = await derivePasswordHash(password, salt, iterations), difference = 0;
    for (var i = 0; i < expected.length; i++) difference |= expected[i] ^ actual[i];
    return difference === 0;
  } catch (_) { return false; }
}
function originCheck(request, env) {
  var origin = request.headers.get("origin");
  var allowedOrigin = String(env.ALLOWED_ORIGIN || "").replace(/\/$/, "");
  if (!origin || !allowedOrigin || new URL(origin).origin !== allowedOrigin) throw new Error("Origem de solicitação não autorizada.");
}
async function bodyJson(request) { try { return await request.json(); } catch (_) { return {}; } }
async function getUser(request, db) {
  var token = parseCookie(request.headers.get("cookie"), SESSION_COOKIE);
  if (!token) return null;
  var tokenHash = await hash(token);
  var row = await db.prepare("SELECT u.id,u.name,u.email,u.role,s.expires_at FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at > ?").bind(tokenHash, new Date().toISOString()).first();
  return row || null;
}
function requireRole(user, roles) {
  if (!user) throw new Error("Entre em um perfil para continuar.");
  if (!roles.includes(user.role)) throw new Error("Seu perfil não tem permissão para esta ação.");
}
async function ensureSeed(db) {
  var seeded = await db.prepare("SELECT value FROM app_meta WHERE key='demo_seed_v1'").first();
  if (seeded) {
    var youtubeSeed = await db.prepare("SELECT value FROM app_meta WHERE key='youtube_seed_v1'").first();
    if (!youtubeSeed) {
      var youtubeUpdates = courseSeeds.map(function (c) {
        var lessonId = c.id + "-l" + (c.videoLessonIndex + 1);
        return db.prepare("UPDATE lessons SET type='video',video_url=? WHERE id=? AND (video_url IS NULL OR video_url=?)").bind(c.videoUrl,lessonId,LEGACY_VIDEO_SAMPLE);
      });
      await db.batch(youtubeUpdates);
      await db.prepare("INSERT OR IGNORE INTO app_meta(key,value) VALUES('youtube_seed_v1','done')").run();
    }
    var allLessonVideosSeed = await db.prepare("SELECT value FROM app_meta WHERE key='youtube_all_lessons_v1'").first();
    if (!allLessonVideosSeed) {
      var currentLessons = await db.prepare("SELECT id,video_url FROM lessons").all();
      var currentLessonMap = new Map((currentLessons.results || []).map(function (lesson) { return [lesson.id,lesson]; }));
      var allLessonVideoStatements = [];
      courseSeeds.forEach(function (c) {
        c.lessonTitles.forEach(function (lessonTitle, lessonIndex) {
          var lessonId = c.id + "-l" + (lessonIndex + 1);
          var video = videoForLesson(c,lessonIndex);
          var existingLesson = currentLessonMap.get(lessonId);
          var retainedVideoUrl = existingLesson && safeLessonVideoUrl(existingLesson.video_url);
          var videoUrl = retainedVideoUrl || video.url;
          if (!existingLesson) {
            var moduleId = c.id + "-m" + (Math.floor(lessonIndex / 2) + 1);
            var content = c.texts[lessonIndex] + "\n\nExperimente: " + (lessonIndex % 2 === 0 ? "anote o que observou antes de mudar a estratégia." : "compare duas versões e registre o que mudou no resultado.");
            allLessonVideoStatements.push(db.prepare("INSERT OR IGNORE INTO lessons(id,module_id,title,type,content,video_url,duration_minutes,material_title,material_text,is_required,position) VALUES(?,?,?,'video',?,?,?,?,?,1,?)").bind(lessonId,moduleId,lessonTitle,content,videoUrl,lessonIndex === 1 ? 14 : 11,"Resumo · " + lessonTitle,c.texts[lessonIndex],lessonIndex % 2 + 1));
          } else {
            allLessonVideoStatements.push(db.prepare("UPDATE lessons SET type='video',video_url=? WHERE id=?").bind(videoUrl,lessonId));
          }
        });
      });
      if (allLessonVideoStatements.length) await db.batch(allLessonVideoStatements);
      await db.prepare("INSERT OR IGNORE INTO app_meta(key,value) VALUES('youtube_all_lessons_v1','done')").run();
    }
    var copySeed = await db.prepare("SELECT value FROM app_meta WHERE key='course_copy_v1'").first();
    if (!copySeed) {
      var copyUpdates = [
        ["Percurso introdutório de construção manual de pequenas peças. Explore preparo da argila, volume, espessura e cuidado com o acabamento, sempre respeitando segurança e materiais adequados.","c-ceramic","Introdução prática à construção manual de pequenas peças. Explore preparo da argila, volume, espessura e cuidado com o acabamento, sempre respeitando segurança e materiais adequados."],
        ["Um guia introdutório para separar finanças pessoais e profissionais, planejar despesas e criar uma reserva possível. Não é aconselhamento financeiro individual.","c-money","Um guia para separar finanças pessoais e profissionais, planejar despesas e criar uma reserva possível. Não é aconselhamento financeiro individual."],
        ["Uma oficina prática sobre ritmo, imagens e organização de versos inspirada na tradição do cordel. O curso valoriza pesquisa, autoria e respeito às matrizes culturais.","c-cordel","Uma oficina prática sobre ritmo, imagens e organização de versos inspirada na tradição do cordel. O curso valoriza pesquisa, autoria e respeito às matrizes culturais."],
        ["O conteúdo deste curso não substitui boas práticas de higiene e segurança alimentar.","c-kitchen","O conteúdo não substitui boas práticas de higiene e segurança alimentar."]
      ];
      await db.batch(copyUpdates.map(function (item) { return db.prepare("UPDATE courses SET description=? WHERE id=? AND description=?").bind(item[0],item[1],item[2]); }));
      await db.prepare("INSERT OR IGNORE INTO app_meta(key,value) VALUES('course_copy_v1','done')").run();
    }
    return;
  }
  var statements = [];
  var now = new Date().toISOString();
  [
    ["student-1","Beatriz Nascimento","aluna@degrao.local","student","https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"],
    ["student-2","Ravi Monteiro","ravi@degrao.local","student","https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"],
    ["student-3","Lia Ferreira","lia@degrao.local","student","https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=100&q=80"],
    ["instructor-ana","Ana Carvalho","ana@degrao.local","instructor","https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=100&q=80"],
    ["instructor-caio","Caio Medeiros","caio@degrao.local","instructor","https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80"],
    ["admin-1","Luiza Matos","luiza@degrao.local","admin","https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80"]
  ].forEach(function (u) {
    statements.push(db.prepare("INSERT OR IGNORE INTO users(id,name,email,role,avatar_url,created_at) VALUES(?,?,?,?,?,?)").bind(u[0],u[1],u[2],u[3],u[4],now));
  });
  courseSeeds.forEach(function (c) {
    statements.push(db.prepare("INSERT OR IGNORE INTO courses(id,slug,title,tagline,description,category,level,duration_minutes,image_url,instructor_id,status,completion_score,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,'published',70,?,?)").bind(c.id,c.slug,c.title,c.tagline,c.description,c.category,c.level,c.duration_minutes,c.image_url,c.instructor_id,now,now));
    c.moduleTitles.forEach(function (moduleTitle, mi) {
      var moduleId = c.id + "-m" + (mi + 1);
      var firstLessonIndex = mi * 2;
      statements.push(db.prepare("INSERT OR IGNORE INTO modules(id,course_id,title,summary,position) VALUES(?,?,?,?,?)").bind(moduleId,c.id,moduleTitle,c.modules[mi],mi + 1));
      for (var li=0; li<2; li++) {
        var lessonIndex = firstLessonIndex + li;
        var lessonId = c.id + "-l" + (lessonIndex + 1);
        var video = videoForLesson(c,lessonIndex);
        var content = c.texts[lessonIndex] + "\n\nExperimente: " + (lessonIndex % 2 === 0 ? "anote o que observou antes de mudar a estratégia." : "compare duas versões e registre o que mudou no resultado.");
        statements.push(db.prepare("INSERT OR IGNORE INTO lessons(id,module_id,title,type,content,video_url,duration_minutes,material_title,material_text,is_required,position) VALUES(?,?,?,?,?,?,?,?,?,1,?)").bind(lessonId,moduleId,c.lessonTitles[lessonIndex],"video",content,video.url,lessonIndex === 1 ? 14 : 11,"Resumo · " + c.lessonTitles[lessonIndex],c.texts[lessonIndex],li + 1));
      }
      var quizId = c.id + "-q" + (mi + 1);
      var q = c.quizzes[mi];
      statements.push(db.prepare("INSERT OR IGNORE INTO quizzes(id,module_id,title,pass_score,attempt_limit,is_required) VALUES(?,?,?,?,?,1)").bind(quizId,moduleId,"Revisão · " + moduleTitle,70,3));
      statements.push(db.prepare("INSERT OR IGNORE INTO quiz_questions(id,quiz_id,prompt,options_json,correct_option,explanation,position) VALUES(?,?,?,?,?,?,1)").bind(quizId + "-question",quizId,q.prompt,JSON.stringify(q.options),q.correct,q.explanation));
    });
  });
  [
    ["enroll-student-design","student-1","c-design"],
    ["enroll-student-garden","student-1","c-garden"],
    ["enroll-student-photo","student-2","c-photo"],
    ["enroll-student-money","student-3","c-money"],
    ["enroll-student-js","student-2","c-js"],
    ["enroll-student-cordel","student-3","c-cordel"]
  ].forEach(function (e) { statements.push(db.prepare("INSERT OR IGNORE INTO enrollments(id,user_id,course_id,enrolled_at) VALUES(?,?,?,?)").bind(e[0],e[1],e[2],now)); });
  // Beatriz has a partial course and a fully completed course, so the dashboard shows both states.
  ["c-design-l1","c-design-l2"].forEach(function (lessonId, index) {
    statements.push(db.prepare("INSERT OR IGNORE INTO lesson_progress(id,user_id,lesson_id,is_completed,completed_at,updated_at) VALUES(?,?,?,1,?,?)").bind("seed-progress-"+lessonId,"student-1",lessonId,now,now));
  });
  ["c-garden-l1","c-garden-l2","c-garden-l3","c-garden-l4"].forEach(function (lessonId) {
    statements.push(db.prepare("INSERT OR IGNORE INTO lesson_progress(id,user_id,lesson_id,is_completed,completed_at,updated_at) VALUES(?,?,?,1,?,?)").bind("seed-progress-"+lessonId,"student-1",lessonId,now,now));
  });
  ["c-garden-q1","c-garden-q2"].forEach(function (quizId) {
    statements.push(db.prepare("INSERT OR IGNORE INTO quiz_attempts(id,user_id,quiz_id,answers_json,score,passed,attempted_at) VALUES(?,?,?,?,100,1,?)").bind("seed-attempt-"+quizId,"student-1",quizId,JSON.stringify({}),now));
  });
  statements.push(db.prepare("INSERT OR IGNORE INTO certificates(id,user_id,course_id,certificate_code,issued_at) VALUES(?,?,?,?,?)").bind("seed-cert-garden","student-1","c-garden","DG-2026-001",now));
  statements.push(db.prepare("INSERT OR IGNORE INTO lesson_progress(id,user_id,lesson_id,is_completed,completed_at,updated_at) VALUES(?,?,?,1,?,?)").bind("seed-progress-js-l1","student-2","c-js-l1",now,now));
  statements.push(db.prepare("INSERT OR IGNORE INTO quiz_attempts(id,user_id,quiz_id,answers_json,score,passed,attempted_at) VALUES(?,?,?,?,80,1,?)").bind("seed-attempt-js-q1","student-2","c-js-q1",JSON.stringify({}),now));
  statements.push(db.prepare("INSERT OR IGNORE INTO app_meta(key,value) VALUES('demo_seed_v1','done')"));
  for (var i=0; i<statements.length; i+=50) await db.batch(statements.slice(i,i+50));
}
async function courseRows(db, user) {
  var rows = await db.prepare("SELECT c.*,u.name AS instructor_name,(SELECT COUNT(*) FROM modules m WHERE m.course_id=c.id) AS module_count,(SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS lesson_count,(SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id AND l.type='video') AS video_count,(SELECT COUNT(*) FROM enrollments e WHERE e.course_id=c.id) AS enrollment_count FROM courses c JOIN users u ON u.id=c.instructor_id WHERE c.status='published' ORDER BY c.created_at DESC,c.title").all();
  var courses = rows.results || [];
  if (!user || user.role !== "student") return courses.map(function (c) { return Object.assign(c,{duration_label:Math.max(1,Math.round(c.duration_minutes/60))+" h"}); });
  var enrolled = await db.prepare("SELECT course_id FROM enrollments WHERE user_id=?").bind(user.id).all();
  var ids = new Set((enrolled.results || []).map(function (x) { return x.course_id; }));
  var prog = await db.prepare("SELECT c.id AS course_id,(SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id AND l.is_required=1) AS lessons_total,(SELECT COUNT(*) FROM lesson_progress lp JOIN lessons l ON l.id=lp.lesson_id JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id AND lp.user_id=? AND lp.is_completed=1 AND l.is_required=1) AS lessons_done,(SELECT COUNT(*) FROM quizzes q JOIN modules m ON m.id=q.module_id WHERE m.course_id=c.id AND q.is_required=1) AS quizzes_total,(SELECT COUNT(DISTINCT q.id) FROM quizzes q JOIN modules m ON m.id=q.module_id JOIN quiz_attempts a ON a.quiz_id=q.id AND a.user_id=? AND a.passed=1 WHERE m.course_id=c.id AND q.is_required=1) AS quizzes_done FROM courses c WHERE c.status='published'").bind(user.id,user.id).all();
  var progress = new Map((prog.results || []).map(function (x) { var total=Number(x.lessons_total||0)+Number(x.quizzes_total||0),done=Number(x.lessons_done||0)+Number(x.quizzes_done||0); return [x.course_id,total?Math.round(done*100/total):0]; }));
  return courses.map(function (c) { return Object.assign(c,{enrolled:ids.has(c.id),progress_percent:progress.get(c.id)||0,duration_label:Math.max(1,Math.round(c.duration_minutes/60))+" h"}); });
}
async function courseBySlug(db, user, slug) {
  var c = await db.prepare("SELECT c.*,u.name AS instructor_name,(SELECT COUNT(*) FROM modules m WHERE m.course_id=c.id) AS module_count,(SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS lesson_count FROM courses c JOIN users u ON u.id=c.instructor_id WHERE c.slug=? AND c.status='published'").bind(slug).first();
  if (!c) return null;
  c.duration_label = Math.max(1,Math.round(c.duration_minutes/60))+" h";
  c.enrolled = !!(user && user.role==="student" && await db.prepare("SELECT id FROM enrollments WHERE user_id=? AND course_id=?").bind(user.id,c.id).first());
  var canEditContent=!!(user && (user.role==="admin" || (user.role==="instructor" && user.id===c.instructor_id)));
  c.completion_score = Number(c.completion_score || 70);
  var modules = await db.prepare("SELECT * FROM modules WHERE course_id=? ORDER BY position").bind(c.id).all();
  c.modules = [];
  for (var m of modules.results || []) {
    var lessons = await db.prepare("SELECT l.id,l.title,l.type,l.duration_minutes,l.is_required FROM lessons l WHERE l.module_id=? ORDER BY l.position").bind(m.id).all();
    m.lessons = lessons.results || [];
    if (c.enrolled) {
      var doneRows = await db.prepare("SELECT lesson_id FROM lesson_progress WHERE user_id=? AND is_completed=1").bind(user.id).all();
      var done = new Set((doneRows.results || []).map(function (x) { return x.lesson_id; }));
      m.lessons.forEach(function (l) { l.completed = done.has(l.id); });
    }
    m.quiz = await db.prepare("SELECT q.id,q.title,q.pass_score,q.attempt_limit,q.is_required,(SELECT COUNT(*) FROM quiz_questions x WHERE x.quiz_id=q.id) AS question_count FROM quizzes q WHERE q.module_id=? ORDER BY q.created_at LIMIT 1").bind(m.id).first();
    if (m.quiz && canEditContent) {
      var questionRows = await db.prepare("SELECT id,prompt,options_json,correct_option,explanation FROM quiz_questions WHERE quiz_id=? ORDER BY position").bind(m.quiz.id).all();
      m.quiz.questions = (questionRows.results || []).map(function (q) {
        return { id:q.id, prompt:q.prompt, options:JSON.parse(q.options_json), correct_option:Number(q.correct_option), explanation:q.explanation };
      });
    }
    if (m.quiz && c.enrolled) {
      var attemptState = await db.prepare("SELECT COUNT(*) AS attempts,MAX(passed) AS passed FROM quiz_attempts WHERE user_id=? AND quiz_id=?").bind(user.id,m.quiz.id).first();
      m.quiz.passed = Number(attemptState.passed || 0) === 1;
      m.quiz.attempts_left = Math.max(0,Number(m.quiz.attempt_limit)-Number(attemptState.attempts||0));
    }
    c.modules.push(m);
  }
  c.video_count = c.modules.reduce(function (total, module) { return total + module.lessons.filter(function (lesson) { return lesson.type === "video"; }).length; }, 0);
  var first = c.modules.find(function (m) { return m.lessons.length; });
  c.first_lesson_id = first && first.lessons[0] ? first.lessons[0].id : null;
  c.next_activity = null;
  c.certificate = c.enrolled ? await db.prepare("SELECT certificate_code,issued_at FROM certificates WHERE user_id=? AND course_id=?").bind(user.id,c.id).first() : null;
  if (c.enrolled) {
    for (var sequenceModule of c.modules) {
      var nextRequiredLesson = sequenceModule.lessons.find(function(l){return l.is_required && !l.completed;});
      if (nextRequiredLesson) { c.next_activity={kind:"lesson",id:nextRequiredLesson.id}; break; }
      if (sequenceModule.quiz && sequenceModule.quiz.is_required && !sequenceModule.quiz.passed) { c.next_activity={kind:"quiz",id:sequenceModule.quiz.id}; break; }
    }
  }
  c.next_lesson_id = c.next_activity && c.next_activity.kind==="lesson" ? c.next_activity.id : (c.enrolled ? null : c.first_lesson_id);
  var publicVideoSeed = courseSeeds.find(function (seed) { return seed.id === c.id; });
  if (publicVideoSeed) {
    var publicVideoLessonId = publicVideoSeed.id + "-l" + (publicVideoSeed.videoLessonIndex + 1);
    var publicVideoRow = await db.prepare("SELECT video_url FROM lessons WHERE id=?").bind(publicVideoLessonId).first();
    if (publicVideoRow && publicVideoRow.video_url === publicVideoSeed.videoUrl) {
      c.public_video = { url: publicVideoSeed.videoUrl, title: publicVideoSeed.videoTitle, creator: publicVideoSeed.videoCreator, lesson_title: publicVideoSeed.lessonTitles[publicVideoSeed.videoLessonIndex] };
    }
  }
  if (c.enrolled || canEditContent) {
    var content = await db.prepare("SELECT l.id,l.content,l.video_url,l.material_title,l.material_text FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=?").bind(c.id).all();
    var contentMap = new Map((content.results || []).map(function (x) { return [x.id,x]; }));
    var curatedSeed = courseSeeds.find(function (seed) { return seed.id === c.id; });
    c.modules.forEach(function (m) { m.lessons.forEach(function (l) {
      Object.assign(l,contentMap.get(l.id)||{});
      if (curatedSeed && l.id.indexOf(curatedSeed.id + "-l") === 0) {
        var curatedLessonIndex = Number(l.id.slice((curatedSeed.id + "-l").length)) - 1;
        var curatedVideo = videoForLesson(curatedSeed,curatedLessonIndex);
        if (curatedVideo && l.video_url === curatedVideo.url) {
          l.video_title = curatedVideo.title;
          l.video_creator = curatedVideo.creator;
        }
      }
    }); });
  } else {
    c.modules.forEach(function (m) { m.lessons = m.lessons.map(function (l) { return {id:l.id,title:l.title,type:l.type,duration_minutes:l.duration_minutes,is_required:l.is_required}; }); });
  }
  return c;
}
async function maybeCertificate(db, userId, courseId) {
  var enrollment = await db.prepare("SELECT id FROM enrollments WHERE user_id=? AND course_id=?").bind(userId,courseId).first();
  if (!enrollment) return null;
  var totals = await db.prepare("SELECT COUNT(*) AS total FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=? AND l.is_required=1").bind(courseId).first();
  var done = await db.prepare("SELECT COUNT(*) AS total FROM lesson_progress lp JOIN lessons l ON l.id=lp.lesson_id JOIN modules m ON m.id=l.module_id WHERE lp.user_id=? AND m.course_id=? AND lp.is_completed=1 AND l.is_required=1").bind(userId,courseId).first();
  var requiredQuiz = await db.prepare("SELECT COUNT(*) AS total FROM quizzes q JOIN modules m ON m.id=q.module_id WHERE m.course_id=? AND q.is_required=1").bind(courseId).first();
  var passed = await db.prepare("SELECT COUNT(DISTINCT q.id) AS total FROM quizzes q JOIN modules m ON m.id=q.module_id JOIN quiz_attempts a ON a.quiz_id=q.id AND a.user_id=? AND a.passed=1 WHERE m.course_id=? AND q.is_required=1").bind(userId,courseId).first();
  if (Number(totals.total||0) === 0 || Number(done.total||0) < Number(totals.total||0) || Number(passed.total||0) < Number(requiredQuiz.total||0)) return null;
  var prior = await db.prepare("SELECT * FROM certificates WHERE user_id=? AND course_id=?").bind(userId,courseId).first();
  if (prior) return prior;
  var code = "DG-" + new Date().getFullYear() + "-" + crypto.randomUUID().slice(0,8).toUpperCase();
  var certId = id("cert");
  await db.prepare("INSERT OR IGNORE INTO certificates(id,user_id,course_id,certificate_code) VALUES(?,?,?,?)").bind(certId,userId,courseId,code).run();
  return await db.prepare("SELECT * FROM certificates WHERE user_id=? AND course_id=?").bind(userId,courseId).first();
}
async function canManage(db, user, courseId) {
  requireRole(user,["instructor","admin"]);
  var course = await db.prepare("SELECT instructor_id FROM courses WHERE id=?").bind(courseId).first();
  if (!course) throw new Error("Curso não encontrado.");
  if (user.role==="instructor" && course.instructor_id!==user.id) throw new Error("Instrutores só podem editar os próprios cursos.");
  return course;
}
async function dashboard(db,user) {
  if (user.role==="student") {
    var enroll = await db.prepare("SELECT c.id,c.slug,c.title,c.category,c.image_url,c.instructor_id,c.completion_score,e.enrolled_at FROM enrollments e JOIN courses c ON c.id=e.course_id WHERE e.user_id=? ORDER BY e.enrolled_at DESC").bind(user.id).all();
    var list = [];
    for (var c of enroll.results||[]) {
      var count = await db.prepare("SELECT COUNT(*) AS total,COUNT(CASE WHEN lp.is_completed=1 THEN 1 END) AS completed,(SELECT COUNT(*) FROM quizzes q JOIN modules qm ON qm.id=q.module_id WHERE qm.course_id=? AND q.is_required=1) AS quiz_total,(SELECT COUNT(DISTINCT q.id) FROM quizzes q JOIN modules qm ON qm.id=q.module_id JOIN quiz_attempts a ON a.quiz_id=q.id AND a.user_id=? AND a.passed=1 WHERE qm.course_id=? AND q.is_required=1) AS quiz_done FROM modules m JOIN lessons l ON l.module_id=m.id LEFT JOIN lesson_progress lp ON lp.lesson_id=l.id AND lp.user_id=? WHERE m.course_id=? AND l.is_required=1").bind(c.id,user.id,c.id,user.id,c.id).first();
      var next = await db.prepare("SELECT l.id,l.title,m.title AS module_title FROM modules m JOIN lessons l ON l.module_id=m.id LEFT JOIN lesson_progress lp ON lp.lesson_id=l.id AND lp.user_id=? WHERE m.course_id=? AND l.is_required=1 AND COALESCE(lp.is_completed,0)=0 ORDER BY m.position,l.position LIMIT 1").bind(user.id,c.id).first();
      var cert = await db.prepare("SELECT certificate_code,issued_at FROM certificates WHERE user_id=? AND course_id=?").bind(user.id,c.id).first();
      var progressTotal=Number(count.total||0)+Number(count.quiz_total||0),progressDone=Number(count.completed||0)+Number(count.quiz_done||0);
      list.push(Object.assign(c,{total_lessons:Number(count.total||0),completed_lessons:Number(count.completed||0),progress_percent:progressTotal?Math.round(progressDone*100/progressTotal):0,next_lesson_id:next&&next.id,next_lesson_title:next&&next.title,next_module_title:next&&next.module_title,certificate:cert}));
    }
    var active = list.find(function (c) { return !c.certificate; }) || null;
    var activities = [];
    for (var enrolledCourse of list.filter(function (x) { return !x.certificate; })) {
      if (activities.length>=6) break;
      var nextLesson = await db.prepare("SELECT l.id,l.title,c.slug AS course_slug,c.title AS course_title FROM courses c JOIN modules m ON m.course_id=c.id JOIN lessons l ON l.module_id=m.id LEFT JOIN lesson_progress lp ON lp.lesson_id=l.id AND lp.user_id=? WHERE c.id=? AND l.is_required=1 AND COALESCE(lp.is_completed,0)=0 ORDER BY m.position,l.position LIMIT 1").bind(user.id,enrolledCourse.id).first();
      if (nextLesson) activities.push(Object.assign(nextLesson,{kind:"lesson",lesson_id:nextLesson.id}));
      var nextQuiz = await db.prepare("SELECT q.id AS quiz_id,q.title,c.slug AS course_slug,c.title AS course_title FROM courses c JOIN modules m ON m.course_id=c.id JOIN quizzes q ON q.module_id=m.id LEFT JOIN quiz_attempts passed ON passed.quiz_id=q.id AND passed.user_id=? AND passed.passed=1 LEFT JOIN (SELECT quiz_id,COUNT(*) AS attempts FROM quiz_attempts WHERE user_id=? GROUP BY quiz_id) used ON used.quiz_id=q.id WHERE c.id=? AND q.is_required=1 AND passed.id IS NULL AND COALESCE(used.attempts,0)<q.attempt_limit ORDER BY m.position LIMIT 1").bind(user.id,user.id,enrolledCourse.id).first();
      if (nextQuiz) activities.push(Object.assign(nextQuiz,{kind:"quiz"}));
    }
    var counts = await db.prepare("SELECT (SELECT COUNT(*) FROM lesson_progress WHERE user_id=? AND is_completed=1) AS lessons,(SELECT COUNT(*) FROM quiz_attempts WHERE user_id=? AND passed=1) AS quizzes,(SELECT COUNT(*) FROM certificates WHERE user_id=?) AS certs").bind(user.id,user.id,user.id).first();
    return {active_course:active,enrolled_courses:list,next_activities:activities.slice(0,6),in_progress_count:list.filter(function(x){return !x.certificate;}).length,completed_lessons:Number(counts.lessons||0),passed_quizzes:Number(counts.quizzes||0),certificate_count:Number(counts.certs||0),certificates:await certificatesFor(db,user.id)};
  }
  if (user.role==="instructor") {
    var count = await db.prepare("SELECT COUNT(DISTINCT c.id) AS courses,COUNT(DISTINCT e.user_id) AS students,COUNT(DISTINCT cert.id) AS completions FROM courses c LEFT JOIN enrollments e ON e.course_id=c.id LEFT JOIN certificates cert ON cert.course_id=c.id WHERE c.instructor_id=?").bind(user.id).first();
    var instructorCourses = await db.prepare("SELECT c.id,c.slug,c.title,c.category,c.image_url,(SELECT COUNT(*) FROM modules m WHERE m.course_id=c.id) AS module_count,(SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS lesson_count,(SELECT COUNT(*) FROM enrollments e WHERE e.course_id=c.id) AS enrollment_count,(SELECT COUNT(*) FROM certificates cert WHERE cert.course_id=c.id) AS completions FROM courses c WHERE c.instructor_id=? AND c.status='published' ORDER BY c.title").bind(user.id).all();
    var instructorStudents = await db.prepare("SELECT u.id,u.name,u.email,COUNT(DISTINCT e.course_id) AS course_count,COUNT(DISTINCT cert.id) AS completed_courses,COUNT(DISTINCT CASE WHEN lp.is_completed=1 THEN l.id END) AS completed_lessons,COUNT(DISTINCT l.id) AS total_lessons,MAX(lp.updated_at) AS last_activity_at FROM users u JOIN enrollments e ON e.user_id=u.id JOIN courses c ON c.id=e.course_id AND c.instructor_id=? LEFT JOIN certificates cert ON cert.user_id=u.id AND cert.course_id=c.id LEFT JOIN modules m ON m.course_id=c.id LEFT JOIN lessons l ON l.module_id=m.id AND l.is_required=1 LEFT JOIN lesson_progress lp ON lp.lesson_id=l.id AND lp.user_id=u.id WHERE u.role='student' GROUP BY u.id,u.name,u.email ORDER BY last_activity_at DESC,u.name LIMIT 12").bind(user.id).all();
    var instructorStudentRows=(instructorStudents.results||[]).map(function(student){var total=Number(student.total_lessons||0);return Object.assign(student,{progress_percent:total?Math.round(Number(student.completed_lessons||0)*100/total):0});});
    return {instructor_students:Number(count.students||0),instructor_completions:Number(count.completions||0),instructor_courses:Number(count.courses||0),instructor_courses_data:instructorCourses.results||[],instructor_student_rows:instructorStudentRows};
  }
  var totals = await db.prepare("SELECT (SELECT COUNT(*) FROM courses WHERE status='published') AS courses,(SELECT COUNT(*) FROM users WHERE role='student') AS students,(SELECT COUNT(*) FROM enrollments) AS enrollments,(SELECT COUNT(*) FROM certificates) AS completions,(SELECT COUNT(DISTINCT instructor_id) FROM courses WHERE status='published') AS instructors,(SELECT COUNT(DISTINCT category) FROM courses WHERE status='published') AS categories,(SELECT COUNT(*) FROM modules m JOIN courses c ON c.id=m.course_id WHERE c.status='published') AS modules,(SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id=l.module_id JOIN courses c ON c.id=m.course_id WHERE c.status='published') AS lessons").first();
  var courseStats = await db.prepare("SELECT c.id,c.slug,c.title,c.category,c.level,c.image_url,u.name AS instructor_name,(SELECT COUNT(*) FROM modules m WHERE m.course_id=c.id) AS module_count,(SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS lesson_count,(SELECT COUNT(*) FROM enrollments e WHERE e.course_id=c.id) AS enrollment_count,(SELECT COUNT(*) FROM certificates cert WHERE cert.course_id=c.id) AS completion_count FROM courses c JOIN users u ON u.id=c.instructor_id WHERE c.status='published' ORDER BY c.title").all();
  var courses = [];
  for (var row of courseStats.results||[]) {
    var enrolledCount=Number(row.enrollment_count||0), finished=Number(row.completion_count||0);
    courses.push(Object.assign(row,{completion_percent:enrolledCount?Math.round(finished*100/enrolledCount):0}));
  }
  var cats = await db.prepare("SELECT category,COUNT(DISTINCT c.id) AS count,(SELECT COUNT(*) FROM enrollments e JOIN courses cx ON cx.id=e.course_id WHERE cx.category=c.category) AS enrollments FROM courses c WHERE c.status='published' GROUP BY category ORDER BY enrollments DESC").all();
  var maxCat=Math.max(1,...(cats.results||[]).map(function(x){return Number(x.enrollments||0);}));
  var students = await db.prepare("SELECT u.id,u.name,u.email,COUNT(DISTINCT e.course_id) AS enrollment_count,COUNT(DISTINCT cert.id) AS completed_courses,COUNT(DISTINCT CASE WHEN lp.is_completed=1 THEN l.id END) AS completed_lessons,COUNT(DISTINCT l.id) AS total_lessons FROM users u LEFT JOIN enrollments e ON e.user_id=u.id LEFT JOIN courses c ON c.id=e.course_id AND c.status='published' LEFT JOIN modules m ON m.course_id=c.id LEFT JOIN lessons l ON l.module_id=m.id AND l.is_required=1 LEFT JOIN lesson_progress lp ON lp.lesson_id=l.id AND lp.user_id=u.id LEFT JOIN certificates cert ON cert.user_id=u.id AND cert.course_id=c.id WHERE u.role='student' GROUP BY u.id,u.name,u.email ORDER BY u.name").all();
  var studentRows=(students.results||[]).map(function(student){var total=Number(student.total_lessons||0);return Object.assign(student,{progress_percent:total?Math.round(Number(student.completed_lessons||0)*100/total):0});});
  var activityRows = await db.prepare("SELECT event_at,person_name,course_title,event_title,event_type FROM (SELECT e.enrolled_at AS event_at,u.name AS person_name,c.title AS course_title,'Nova matrícula' AS event_title,'enrollment' AS event_type FROM enrollments e JOIN users u ON u.id=e.user_id JOIN courses c ON c.id=e.course_id UNION ALL SELECT cert.issued_at AS event_at,u.name AS person_name,c.title AS course_title,'Certificado emitido' AS event_title,'certificate' AS event_type FROM certificates cert JOIN users u ON u.id=cert.user_id JOIN courses c ON c.id=cert.course_id) ORDER BY event_at DESC LIMIT 8").all();
  return {total_courses:Number(totals.courses||0),total_students:Number(totals.students||0),total_enrollments:Number(totals.enrollments||0),total_completions:Number(totals.completions||0),total_instructors:Number(totals.instructors||0),total_categories:Number(totals.categories||0),total_modules:Number(totals.modules||0),total_lessons:Number(totals.lessons||0),courses:courses,students:studentRows,recent_activity:activityRows.results||[],category_stats:(cats.results||[]).map(function(x){return {category:x.category,count:Number(x.enrollments||0),course_count:Number(x.count||0),percent:Math.round(Number(x.enrollments||0)*100/maxCat)};})};
}
async function certificatesFor(db,userId) {
  var rows = await db.prepare("SELECT cert.id,cert.certificate_code,cert.issued_at,c.title AS course_title,u.name AS student_name FROM certificates cert JOIN courses c ON c.id=cert.course_id JOIN users u ON u.id=cert.user_id WHERE cert.user_id=? ORDER BY cert.issued_at DESC").bind(userId).all();
  return rows.results||[];
}
async function getQuiz(db,user,quizId) {
  requireRole(user,["student"]);
  var quiz = await db.prepare("SELECT q.*,m.title AS module_title,c.id AS course_id,c.slug AS course_slug,c.title AS course_title FROM quizzes q JOIN modules m ON m.id=q.module_id JOIN courses c ON c.id=m.course_id WHERE q.id=?").bind(quizId).first();
  if (!quiz) return null;
  if (!await db.prepare("SELECT id FROM enrollments WHERE user_id=? AND course_id=?").bind(user.id,quiz.course_id).first()) throw new Error("Matricule-se no curso para acessar esta avaliação.");
  var questions = await db.prepare("SELECT id,prompt,options_json FROM quiz_questions WHERE quiz_id=? ORDER BY position").bind(quizId).all();
  var attempts = await db.prepare("SELECT COUNT(*) AS total FROM quiz_attempts WHERE user_id=? AND quiz_id=?").bind(user.id,quizId).first();
  quiz.questions=(questions.results||[]).map(function(q){return {id:q.id,prompt:q.prompt,options:JSON.parse(q.options_json)};});
  quiz.attempts_used=Number(attempts.total||0); quiz.attempts_left=Math.max(0,Number(quiz.attempt_limit)-quiz.attempts_used);
  return quiz;
}
async function apiRoute(request, env) {
  if (request.method.toUpperCase()!=="GET") {
    try { originCheck(request,env); }
    catch (_) { return fail("Origem de solicitação não autorizada.",403); }
  }
  var db=env.DB;
  if (!db) return fail("O banco D1 não está conectado. Verifique a configuração de hospedagem.",503);
  await ensureSeed(db);
  var url=new URL(request.url), path=url.pathname.replace(/\/+$/,"")||"/", method=request.method.toUpperCase(), user=await getUser(request,db);
  var parts=path.split("/").filter(Boolean);
  try {
    if (method!=="GET") originCheck(request,env);
    if (path==="/api/session" && method==="GET") return json({user:user?{id:user.id,name:user.name,email:user.email,role:user.role}:null});
    if (path==="/api/admin/students" && method==="POST") {
      requireRole(user,["admin"]);
      var studentBody=await bodyJson(request), studentName=String(studentBody.name||"").trim(), studentEmail=String(studentBody.email||"").trim().toLowerCase(), studentPassword=String(studentBody.password||""), courseId=String(studentBody.course_id||"").trim();
      if (studentName.length<2||studentName.length>80) return fail("O nome deve ter entre 2 e 80 caracteres.");
      if (studentEmail.length>254||! /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(studentEmail)) return fail("Informe um e-mail válido.");
      if (studentPassword.length<8||studentPassword.length>128) return fail("A senha deve ter entre 8 e 128 caracteres.");
      var duplicateStudent=await db.prepare("SELECT id FROM users WHERE lower(email)=?").bind(studentEmail).first();
      if (duplicateStudent) return fail("Já existe uma conta com este e-mail.",409);
      var selectedCourse=null;
      if (courseId) {
        selectedCourse=await db.prepare("SELECT id,title FROM courses WHERE id=? AND status='published'").bind(courseId).first();
        if (!selectedCourse) return fail("O curso selecionado não está disponível.",404);
      }
      var studentId=id("student"), createdAt=new Date().toISOString(), passwordHash=await hashPassword(studentPassword);
      var studentStatements=[db.prepare("INSERT INTO users(id,name,email,role,avatar_url,created_at,password_hash) VALUES(?,?,?,'student',NULL,?,?)").bind(studentId,studentName,studentEmail,createdAt,passwordHash)];
      if (selectedCourse) studentStatements.push(db.prepare("INSERT INTO enrollments(id,user_id,course_id,enrolled_at) VALUES(?,?,?,?)").bind(id("enr"),studentId,selectedCourse.id,createdAt));
      try { await db.batch(studentStatements); }
      catch (error) { if (/UNIQUE constraint failed: users\.email/i.test(String(error&&error.message||""))) return fail("Já existe uma conta com este e-mail.",409); throw error; }
      return json({ok:true,user:{id:studentId,name:studentName,email:studentEmail,role:"student"},enrolled_course:selectedCourse?selectedCourse.title:null},201);
    }
    if (path==="/api/login" && method==="POST") {
      var login=await bodyJson(request), credentials={
        student:{id:"student-1",email:"aluna@degrao.local",password:"grao-aluno-26"},
        instructor:{id:"instructor-ana",email:"ana@degrao.local",password:"grao-instrutor-26"},
        admin:{id:"admin-1",email:"luiza@degrao.local",password:"grao-admin-26"}
      };
      var expected=credentials[login.role],email=String(login.email||"").trim().toLowerCase(),password=String(login.password||""),account=null;
      if (env.LOGIN_LIMITER) {
        var loginLimit = await env.LOGIN_LIMITER.limit({key:"login:" + (email || "sem-email")});
        if (!loginLimit.success) return fail("Muitas tentativas de acesso. Aguarde um minuto e tente novamente.",429);
      }
      if (expected && email===expected.email && password===expected.password) account=await db.prepare("SELECT id,name,email,role FROM users WHERE id=?").bind(expected.id).first();
      else if (login.role==="student" && email && password) {
        var registeredStudent=await db.prepare("SELECT id,name,email,role,password_hash FROM users WHERE lower(email)=? AND role='student'").bind(email).first();
        if (registeredStudent && await verifyPassword(password,registeredStudent.password_hash)) account={id:registeredStudent.id,name:registeredStudent.name,email:registeredStudent.email,role:registeredStudent.role};
      }
      if (!account) return fail("Perfil, e-mail ou senha não conferem.",401);
      var token=Array.from(crypto.getRandomValues(new Uint8Array(32))).map(function(b){return b.toString(16).padStart(2,"0");}).join("");
      var exp=new Date(Date.now()+SESSION_DAYS*86400000).toISOString(), tokenHash=await hash(token);
      await db.prepare("INSERT INTO sessions(token_hash,user_id,expires_at) VALUES(?,?,?)").bind(tokenHash,account.id,exp).run();
      return new Response(JSON.stringify({user:account}),{headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store","set-cookie":SESSION_COOKIE+"="+encodeURIComponent(token)+"; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age="+(SESSION_DAYS*86400)}});
    }
    if (path==="/api/logout" && method==="POST") {
      var raw=parseCookie(request.headers.get("cookie"),SESSION_COOKIE);
      if (raw) await db.prepare("DELETE FROM sessions WHERE token_hash=?").bind(await hash(raw)).run();
      return new Response(JSON.stringify({ok:true}),{headers:{"content-type":"application/json; charset=utf-8","set-cookie":SESSION_COOKIE+"=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0"}});
    }
    if (path==="/api/courses" && method==="GET") return json(await courseRows(db,user));
    if (parts[0]==="api"&&parts[1]==="courses"&&parts.length===3&&method==="GET") {
      var course=await courseBySlug(db,user,parts[2]); return course?json(course):fail("Curso não encontrado.",404);
    }
    if (path==="/api/dashboard"&&method==="GET") {
      requireRole(user,["student","instructor","admin"]);
      if (user.role==="instructor") {
        var instructorStats=await dashboard(db,user), own=await courseRows(db,user);
        instructorStats.instructor_courses=own.filter(function(c){return c.instructor_id===user.id;}).length;
        return json(instructorStats);
      }
      return json(await dashboard(db,user));
    }
    if (path==="/api/enrollments"&&method==="POST") {
      requireRole(user,["student"]);
      var enrollBody=await bodyJson(request), courseId=enrollBody.course_id;
      var found=await db.prepare("SELECT id FROM courses WHERE id=? AND status='published'").bind(courseId).first();
      if (!found) return fail("Curso não encontrado.",404);
      await db.prepare("INSERT OR IGNORE INTO enrollments(id,user_id,course_id) VALUES(?,?,?)").bind(id("enr"),user.id,courseId).run();
      return json({ok:true});
    }
    if (parts[0]==="api"&&parts[1]==="lessons"&&parts[3]==="complete"&&method==="POST") {
      requireRole(user,["student"]);
      var lessonId=parts[2];
      var access=await db.prepare("SELECT l.id,c.id AS course_id FROM lessons l JOIN modules m ON m.id=l.module_id JOIN courses c ON c.id=m.course_id JOIN enrollments e ON e.course_id=c.id AND e.user_id=? WHERE l.id=?").bind(user.id,lessonId).first();
      if (!access) return fail("A aula não está disponível para esta conta.",403);
      var now=new Date().toISOString();
      await db.prepare("INSERT INTO lesson_progress(id,user_id,lesson_id,is_completed,last_position_seconds,completed_at,updated_at) VALUES(?,?,?,1,0,?,?) ON CONFLICT(user_id,lesson_id) DO UPDATE SET is_completed=1,completed_at=excluded.completed_at,updated_at=excluded.updated_at").bind(id("progress"),user.id,lessonId,now,now).run();
      var certificate=await maybeCertificate(db,user.id,access.course_id);
      return json({ok:true,certificate:certificate});
    }
    if (parts[0]==="api"&&parts[1]==="materials"&&parts.length===3&&method==="GET") {
      requireRole(user,["student"]);
      var material=await db.prepare("SELECT l.material_title,l.material_text,c.id AS course_id FROM lessons l JOIN modules m ON m.id=l.module_id JOIN courses c ON c.id=m.course_id JOIN enrollments e ON e.course_id=c.id AND e.user_id=? WHERE l.id=?").bind(user.id,parts[2]).first();
      if (!material||!material.material_text) return fail("Material não encontrado.",404);
      var filename=slugify(material.material_title||"material")+".txt";
      return new Response("DEGRÃO · MATERIAL DE APOIO\n\n"+material.material_title+"\n\n"+material.material_text+"\n\nMaterial de apoio da plataforma Degrão.",{headers:{"content-type":"text/plain; charset=utf-8","content-disposition":"attachment; filename=\""+filename+"\"","cache-control":"no-store"}});
    }
    if (parts[0]==="api"&&parts[1]==="quizzes"&&parts.length===3&&method==="GET") {
      var quiz=await getQuiz(db,user,parts[2]); return quiz?json(quiz):fail("Avaliação não encontrada.",404);
    }
    if (parts[0]==="api"&&parts[1]==="quizzes"&&parts[3]==="attempts"&&method==="POST") {
      requireRole(user,["student"]);
      var quizId=parts[2], quizRow=await db.prepare("SELECT q.id,q.pass_score,q.attempt_limit,m.course_id FROM quizzes q JOIN modules m ON m.id=q.module_id WHERE q.id=?").bind(quizId).first();
      if (!quizRow) return fail("Avaliação não encontrada.",404);
      if (!await db.prepare("SELECT id FROM enrollments WHERE user_id=? AND course_id=?").bind(user.id,quizRow.course_id).first()) return fail("Você precisa estar matriculado para responder.",403);
      var attemptCount=await db.prepare("SELECT COUNT(*) AS total FROM quiz_attempts WHERE user_id=? AND quiz_id=?").bind(user.id,quizId).first();
      if (Number(attemptCount.total||0)>=Number(quizRow.attempt_limit)) return fail("O limite de tentativas desta avaliação foi atingido.",409);
      var attemptBody=await bodyJson(request), answers=attemptBody.answers||{};
      var qs=await db.prepare("SELECT id,prompt,options_json,correct_option,explanation FROM quiz_questions WHERE quiz_id=? ORDER BY position").bind(quizId).all();
      if (!qs.results||!qs.results.length) return fail("Esta avaliação ainda não tem questões.",409);
      if (Object.keys(answers).length!==qs.results.length || (qs.results||[]).some(function(q){return !Number.isInteger(Number(answers[q.id])) || Number(answers[q.id])<0 || Number(answers[q.id])>=JSON.parse(q.options_json).length;})) return fail("Responda todas as questões com uma alternativa válida.",400);
      var correct=0,feedback=[];
      (qs.results||[]).forEach(function(q){var picked=Number(answers[q.id]), ok=Number.isInteger(picked)&&picked===Number(q.correct_option); if(ok) correct++; var opts=JSON.parse(q.options_json); feedback.push({question:q.prompt,correct:ok,selected:Number.isInteger(picked)?opts[picked]||"Sem resposta":"Sem resposta",answer:opts[q.correct_option],explanation:q.explanation});});
      var score=Math.round(correct*100/qs.results.length),passed=score>=Number(quizRow.pass_score),at= new Date().toISOString();
      await db.prepare("INSERT INTO quiz_attempts(id,user_id,quiz_id,answers_json,score,passed,attempted_at) VALUES(?,?,?,?,?,?,?)").bind(id("attempt"),user.id,quizId,JSON.stringify(answers),score,passed?1:0,at).run();
      var cert=passed?await maybeCertificate(db,user.id,quizRow.course_id):null;
      return json({score:score,passed:passed,feedback:feedback,attempt_number:Number(attemptCount.total||0)+1,certificate:cert});
    }
    if (path==="/api/certificates"&&method==="GET") {
      requireRole(user,["student"]); return json(await certificatesFor(db,user.id));
    }
    if (method==="POST"&&path==="/api/courses") {
      requireRole(user,["instructor","admin"]);
      var cbody=await bodyJson(request), title=String(cbody.title||"").trim();
      if (title.length<4||title.length>100) return fail("O título deve ter entre 4 e 100 caracteres.");
      var slug=slugify(title)+"-"+crypto.randomUUID().slice(0,4), courseid=id("course");
      await db.prepare("INSERT INTO courses(id,slug,title,tagline,description,category,level,duration_minutes,image_url,instructor_id,status,completion_score) VALUES(?,?,?,?,?,?,?,?,?,?,'published',70)").bind(courseid,slug,title,String(cbody.tagline||"Novo percurso").slice(0,180),String(cbody.description||"Conteúdo introdutório.").slice(0,2000),String(cbody.category||"Design").slice(0,50),String(cbody.level||"Iniciante").slice(0,30),Math.max(15,Math.min(2000,Number(cbody.duration_minutes)||60)),safeUrl(cbody.image_url)||"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=82",user.id).run();
      return json({ok:true,id:courseid,slug:slug},201);
    }
    if (parts[0]==="api"&&parts[1]==="courses"&&parts.length===3&&method==="PATCH") {
      var courseId=parts[2]; await canManage(db,user,courseId);
      var edit=await bodyJson(request), allowed=["title","tagline","description","category","level","duration_minutes","image_url"], sets=[], values=[];
      allowed.forEach(function(k){if(edit[k]!==undefined){sets.push(k+"=?");values.push(k==="duration_minutes"?Number(edit[k]):k==="image_url"?safeUrl(edit[k]):String(edit[k]).slice(0,k==="description"?2000:180));}});
      if(!sets.length)return fail("Nenhuma alteração foi enviada.");
      sets.push("updated_at=?");values.push(new Date().toISOString());values.push(courseId);
      var updateStatement=db.prepare("UPDATE courses SET "+sets.join(",")+" WHERE id=?");
      await updateStatement.bind(...values).run();
      return json({ok:true});
    }
    if (parts[0]==="api"&&parts[1]==="courses"&&parts[3]==="modules"&&method==="POST") {
      var parentId=parts[2]; await canManage(db,user,parentId);
      var mb=await bodyJson(request), titleM=String(mb.title||"").trim(); if(!titleM)return fail("Informe o título do módulo.");
      var pos=await db.prepare("SELECT COALESCE(MAX(position),0)+1 AS p FROM modules WHERE course_id=?").bind(parentId).first();
      await db.prepare("INSERT INTO modules(id,course_id,title,summary,position) VALUES(?,?,?,?,?)").bind(id("mod"),parentId,titleM.slice(0,100),String(mb.summary||"").slice(0,500),Number(pos.p)).run(); return json({ok:true},201);
    }
    if (parts[0]==="api"&&parts[1]==="modules"&&parts[2]&&method==="PATCH") {
      var moduleRow=await db.prepare("SELECT course_id FROM modules WHERE id=?").bind(parts[2]).first(); if(!moduleRow)return fail("Módulo não encontrado.",404);
      await canManage(db,user,moduleRow.course_id); var me=await bodyJson(request);
      await db.prepare("UPDATE modules SET title=?,summary=? WHERE id=?").bind(String(me.title||"").slice(0,100),String(me.summary||"").slice(0,500),parts[2]).run(); return json({ok:true});
    }
    if (parts[0]==="api"&&parts[1]==="modules"&&parts[3]==="lessons"&&method==="POST") {
      var moduleId=parts[2], mod=await db.prepare("SELECT course_id FROM modules WHERE id=?").bind(moduleId).first(); if(!mod)return fail("Módulo não encontrado.",404);
      await canManage(db,user,mod.course_id); var lb=await bodyJson(request), lessonTitle=String(lb.title||"").trim(); if(!lessonTitle)return fail("Informe o título da aula.");
      var lessonVideoUrl=safeLessonVideoUrl(lb.video_url); if(!lessonVideoUrl)return fail("Informe um link público válido de vídeo do YouTube para esta aula.");
      var lp=await db.prepare("SELECT COALESCE(MAX(position),0)+1 AS p FROM lessons WHERE module_id=?").bind(moduleId).first();
      await db.prepare("INSERT INTO lessons(id,module_id,title,type,content,video_url,duration_minutes,material_title,material_text,is_required,position) VALUES(?,?,?,?,?,?,?,?,?,1,?)").bind(id("lesson"),moduleId,lessonTitle.slice(0,120),"video",String(lb.content||"").slice(0,10000),lessonVideoUrl,Math.max(1,Math.min(240,Number(lb.duration_minutes)||10)),lb.material_text?"Resumo da aula":null,String(lb.material_text||"").slice(0,5000)||null,Number(lp.p)).run();
      return json({ok:true},201);
    }
    if (parts[0]==="api"&&parts[1]==="lessons"&&parts.length===3&&method==="PATCH") {
      var lrow=await db.prepare("SELECT m.course_id FROM lessons l JOIN modules m ON m.id=l.module_id WHERE l.id=?").bind(parts[2]).first(); if(!lrow)return fail("Aula não encontrada.",404);
      await canManage(db,user,lrow.course_id); var le=await bodyJson(request);
      var editedLessonVideoUrl=safeLessonVideoUrl(le.video_url); if(!editedLessonVideoUrl)return fail("Informe um link público válido de vídeo do YouTube para esta aula.");
      await db.prepare("UPDATE lessons SET title=?,type='video',content=?,video_url=?,duration_minutes=?,material_title=?,material_text=? WHERE id=?").bind(String(le.title||"").slice(0,120),String(le.content||"").slice(0,10000),editedLessonVideoUrl,Math.max(1,Math.min(240,Number(le.duration_minutes)||10)),le.material_text?"Resumo da aula":null,String(le.material_text||"").slice(0,5000)||null,parts[2]).run(); return json({ok:true});
    }
    if (parts[0]==="api"&&parts[1]==="modules"&&parts[3]==="quizzes"&&method==="POST") {
      var mid=parts[2], moduleQuiz=await db.prepare("SELECT course_id FROM modules WHERE id=?").bind(mid).first(); if(!moduleQuiz)return fail("Módulo não encontrado.",404);
      await canManage(db,user,moduleQuiz.course_id); var qb=await bodyJson(request), qtitle=String(qb.title||"").trim(); if(!qtitle)return fail("Informe o título da avaliação.");
      var qid=id("quiz"); await db.prepare("INSERT INTO quizzes(id,module_id,title,pass_score,attempt_limit,is_required) VALUES(?,?,?,?,?,1)").bind(qid,mid,qtitle.slice(0,120),Math.max(1,Math.min(100,Number(qb.pass_score)||70)),Math.max(1,Math.min(10,Number(qb.attempt_limit)||3))).run(); return json({ok:true,id:qid},201);
    }
    if (parts[0]==="api"&&parts[1]==="quizzes"&&parts.length===3&&method==="PATCH") {
      var qrow=await db.prepare("SELECT m.course_id FROM quizzes q JOIN modules m ON m.id=q.module_id WHERE q.id=?").bind(parts[2]).first(); if(!qrow)return fail("Avaliação não encontrada.",404);
      await canManage(db,user,qrow.course_id); var qe=await bodyJson(request);
      await db.prepare("UPDATE quizzes SET title=?,pass_score=?,attempt_limit=? WHERE id=?").bind(String(qe.title||"").slice(0,120),Math.max(1,Math.min(100,Number(qe.pass_score)||70)),Math.max(1,Math.min(10,Number(qe.attempt_limit)||3)),parts[2]).run(); return json({ok:true});
    }
    if (parts[0]==="api"&&parts[1]==="quizzes"&&parts[3]==="questions"&&method==="POST") {
      var questionQuiz=await db.prepare("SELECT m.course_id FROM quizzes q JOIN modules m ON m.id=q.module_id WHERE q.id=?").bind(parts[2]).first(); if(!questionQuiz)return fail("Avaliação não encontrada.",404);
      await canManage(db,user,questionQuiz.course_id); var qbdy=await bodyJson(request), opts=Array.isArray(qbdy.options)?qbdy.options.map(function(x){return String(x).slice(0,300);}).filter(Boolean):[];
      if(!String(qbdy.prompt||"").trim()||opts.length!==4||!Number.isInteger(Number(qbdy.correct_option))||Number(qbdy.correct_option)<0||Number(qbdy.correct_option)>=opts.length)return fail("Preencha a questão, as quatro alternativas e o gabarito.");
      var qp=await db.prepare("SELECT COALESCE(MAX(position),0)+1 AS p FROM quiz_questions WHERE quiz_id=?").bind(parts[2]).first();
      await db.prepare("INSERT INTO quiz_questions(id,quiz_id,prompt,options_json,correct_option,explanation,position) VALUES(?,?,?,?,?,?,?)").bind(id("question"),parts[2],String(qbdy.prompt).slice(0,500),JSON.stringify(opts),Number(qbdy.correct_option),String(qbdy.explanation||"").slice(0,1000),Number(qp.p)).run(); return json({ok:true},201);
    }
    if (parts[0]==="api"&&parts[1]==="questions"&&parts.length===3&&method==="PATCH") {
      var questionRow=await db.prepare("SELECT q.quiz_id,m.course_id FROM quiz_questions q JOIN quizzes z ON z.id=q.quiz_id JOIN modules m ON m.id=z.module_id WHERE q.id=?").bind(parts[2]).first();
      if(!questionRow)return fail("Questão não encontrada.",404);
      await canManage(db,user,questionRow.course_id);
      var qe=await bodyJson(request), options=Array.isArray(qe.options)?qe.options.map(function(x){return String(x).slice(0,300);}).filter(Boolean):[];
      if(!String(qe.prompt||"").trim()||options.length!==4||!Number.isInteger(Number(qe.correct_option))||Number(qe.correct_option)<0||Number(qe.correct_option)>=options.length)return fail("Preencha a questão, as quatro alternativas e o gabarito.");
      await db.prepare("UPDATE quiz_questions SET prompt=?,options_json=?,correct_option=?,explanation=? WHERE id=?").bind(String(qe.prompt).slice(0,500),JSON.stringify(options),Number(qe.correct_option),String(qe.explanation||"").slice(0,1000),parts[2]).run();
      return json({ok:true});
    }
    if (parts[0]==="api"&&parts[1]==="admin"&&method==="GET") { requireRole(user,["admin"]); return json(await dashboard(db,user)); }
    return fail("Recurso não encontrado.",404);
  } catch (error) {
    var message=error && error.message ? error.message : "Falha inesperada.";
    var status=message.includes("Entre em")?401:message.includes("Origem")||message.includes("permissão")||message.includes("Instrutores")?403:500;
    return fail(message,status);
  }
}
export default {
  async fetch(request,env) {
    var path=new URL(request.url).pathname;
    if (path.startsWith("/api/")) return apiRoute(request,env);
    return new Response("Not found",{status:404,headers:{"content-type":"text/plain; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff"}});
  }
};
