// As chaves são os nomes aceitos pela API. O id identifica a ficha pública na URL.
export const heroDossiers = {
  Superman: {
    id: 'superman', name: 'Superman', universe: 'DC', identity: 'Clark Kent / Kal-El',
    intro: 'Um repórter criado no Kansas que escolheu usar seus poderes para proteger a Terra.',
    origin: 'Krypton e Smallville', abilities: 'Voo, superforça e visão de calor',
    trivia: 'Como repórter do Planeta Diário, Clark trabalha ao lado de Lois Lane e Jimmy Olsen.',
    theme: { ink: '#1c4780', accent: '#da5552', motif: 'rays' },
    panels: [
      { title: 'Um novo lar', narration: 'Antes da destruição de Krypton, os pais de Kal-El o enviaram à Terra. Martha e Jonathan Kent acolheram o bebê em Smallville e o chamaram de Clark.' },
      { title: 'Acima de Metrópolis', narration: 'O sol amarelo da Terra deu poderes a Clark. Já adulto, ele se mudou para Metrópolis, onde passou a investigar notícias como repórter e a salvar vidas como Superman.' },
    ],
  },
  Batman: {
    id: 'batman', name: 'Batman', universe: 'DC', identity: 'Bruce Wayne',
    intro: 'O detetive de Gotham fez do morcego um símbolo de medo para quem já intimidava a cidade.',
    origin: 'Gotham City', abilities: 'Investigação, artes marciais e tecnologia',
    trivia: 'A Batcaverna fica sob a Mansão Wayne e serve de laboratório, garagem e centro de investigação.',
    theme: { ink: '#14243f', accent: '#e9c452', motif: 'spotlight' },
    panels: [
      { title: 'A promessa', narration: 'Ainda criança, Bruce Wayne viu seus pais serem assassinados. Anos de estudo e treinamento o prepararam para voltar a Gotham e enfrentar o crime.' },
      { title: 'O sinal no céu', narration: 'Bruce adotou a figura do morcego para intimidar criminosos. Entre pistas de laboratório e rondas noturnas, conquistou a confiança do comissário Gordon, que passou a chamá-lo com um holofote.' },
    ],
  },
  'Wonder Woman': {
    id: 'mulher-maravilha', name: 'Mulher-Maravilha', universe: 'DC', identity: 'Diana de Themyscira',
    intro: 'Uma amazona que deixou sua ilha para levar ao mundo o que aprendeu sobre coragem e verdade.',
    origin: 'Themyscira', abilities: 'Superforça, voo e Laço da Verdade',
    trivia: 'Com seus braceletes, Diana rebate projéteis. Com o laço, pode levar alguém a dizer a verdade.',
    theme: { ink: '#902f39', accent: '#e7b442', motif: 'rays' },
    panels: [
      { title: 'Além da ilha', narration: 'Criada entre as amazonas de Themyscira, Diana ganha o direito de levar o piloto Steve Trevor de volta ao mundo dos humanos depois que ele cai perto da ilha.' },
      { title: 'Uma missão de paz', narration: 'Diana se torna embaixadora das amazonas. Ela enfrenta ameaças como Ares e leva para a Liga da Justiça a mesma disposição para lutar e para negociar.' },
    ],
  },
  Flash: {
    id: 'flash', name: 'Flash', universe: 'DC', identity: 'Barry Allen',
    intro: 'O perito de Central City que consegue cruzar uma cidade antes que um relógio dê o próximo tique.',
    origin: 'Central City', abilities: 'Supervelocidade e travessia de matéria por vibração',
    trivia: 'Barry guarda uma versão compacta de seu uniforme em um anel.',
    theme: { ink: '#981e37', accent: '#ffcc43', motif: 'speed' },
    panels: [
      { title: 'Um raio no laboratório', narration: 'Um raio atinge o laboratório de Barry Allen e o banha em produtos químicos. Quando volta a si, ele descobre que consegue se mover em uma velocidade inacreditável.' },
      { title: 'O segundo Flash', narration: 'Barry adota o nome Flash em homenagem a Jay Garrick. A Força de Aceleração dá ao perito ferramentas para salvar a cidade e também abre caminho para encontros com outros velocistas.' },
    ],
  },
  Aquaman: {
    id: 'aquaman', name: 'Aquaman', universe: 'DC', identity: 'Arthur Curry',
    intro: 'Filho de dois mundos, Arthur leva a Atlântida a sério mesmo quando os dois lados do mar entram em conflito.',
    origin: 'Costa da superfície e Atlântida', abilities: 'Telepatia marinha, superforça e respiração subaquática',
    trivia: 'Arthur já dividiu o trono de Atlântida com Mera, que consegue controlar a água.',
    theme: { ink: '#0f5a58', accent: '#edaa54', motif: 'waves' },
    panels: [
      { title: 'Entre dois mundos', narration: 'Filho de um faroleiro e da atlante Atlanna, Arthur cresce na superfície. Sua ligação com o oceano o aproxima de um povo que ele ainda está aprendendo a conhecer.' },
      { title: 'Um trono no fundo do mar', narration: 'Ao assumir o trono de Atlântida, Arthur precisa defender seu povo e negociar com a superfície. Na Liga da Justiça, ele dá voz às ameaças que começam longe da terra firme.' },
    ],
  },
  'Green Lantern': {
    id: 'lanterna-verde', name: 'Lanterna Verde', universe: 'DC', identity: 'Hal Jordan',
    intro: 'Um piloto de testes que transforma força de vontade em luz sólida.',
    origin: 'Coast City e a Tropa dos Lanternas Verdes', abilities: 'Construtos de luz, campos de força e voo',
    trivia: 'O anel de Hal é recarregado em uma bateria em forma de lanterna.',
    theme: { ink: '#075b43', accent: '#87db86', motif: 'rings' },
    panels: [
      { title: 'O último voo de Abin Sur', narration: 'Quando a nave de Abin Sur cai na Terra, o alienígena moribundo passa seu anel a Hal Jordan. Junto do anel vem a tarefa de proteger um setor inteiro do espaço.' },
      { title: 'A imaginação vira matéria', narration: 'Hal aprende a moldar a energia do anel com a própria vontade. Na Tropa, enfrenta ameaças cósmicas e chega a combater Sinestro, um antigo aliado que passou a usar o medo como fonte de poder.' },
    ],
  },
  Cyborg: {
    id: 'cyborg', name: 'Ciborgue', universe: 'DC', identity: 'Victor Stone',
    intro: 'Um ex-atleta que transformou a tecnologia usada para salvá-lo em um meio de ajudar outras pessoas.',
    origin: 'Laboratório dos pais de Victor', abilities: 'Integração com máquinas, superforça e sensores',
    trivia: 'Na origem clássica dos Novos Titãs, os cientistas Silas e Elinore Stone são os pais de Victor.',
    theme: { ink: '#414962', accent: '#fc786e', motif: 'grid' },
    panels: [
      { title: 'Depois do acidente', narration: 'Victor Stone sofre ferimentos graves em um acidente no laboratório dos pais. Seu pai, Silas, o salva ao substituir partes de seu corpo por componentes cibernéticos.' },
      { title: 'Lugar entre os Titãs', narration: 'Victor encontra nos Novos Titãs um grupo em que pode reconstruir sua vida. Seus sensores e sua capacidade de se conectar a máquinas se tornam recursos da equipe.' },
    ],
  },
  'Martian Manhunter': {
    id: 'cacador-de-marte', name: 'Caçador de Marte', universe: 'DC', identity: 'J’onn J’onzz / John Jones',
    aliases: ['Ajax', 'Caçador Marciano'],
    intro: 'Um sobrevivente de Marte que fez da Terra seu segundo lar e da Liga da Justiça sua equipe.',
    origin: 'Marte', abilities: 'Telepatia, mudança de forma e intangibilidade',
    trivia: 'Na Terra, ele usa a identidade do detetive John Jones para investigar sem revelar que veio de Marte.',
    theme: { ink: '#285943', accent: '#e87d6b', motif: 'rings' },
    panels: [
      { title: 'Uma chegada inesperada', narration: 'Um experimento de teletransporte traz J’onn J’onzz de Marte à Terra. Longe de casa, ele usa sua capacidade de mudar de forma para viver entre os humanos.' },
      { title: 'Uma mente em comum', narration: 'J’onn ajuda a fundar a Liga da Justiça. Mesmo quando a equipe está espalhada, sua telepatia permite que os colegas compartilhem o que sabem e ajam em conjunto.' },
    ],
  },
  Shazam: {
    id: 'shazam', name: 'Shazam', universe: 'DC', identity: 'Billy Batson',
    aliases: ['Capitão Marvel'],
    intro: 'Um garoto que se torna campeão da magia ao pronunciar o nome do mago que o escolheu.',
    origin: 'Rocha da Eternidade', abilities: 'Voo, superforça e relâmpagos mágicos',
    trivia: 'Seu nome reúne iniciais de seis figuras lendárias, entre elas Salomão, Hércules e Zeus.',
    theme: { ink: '#972331', accent: '#ffcf59', motif: 'speed' },
    panels: [
      { title: 'A escolha do mago', narration: 'Billy Batson é chamado à Rocha da Eternidade. Lá, um mago entrega ao garoto o poder de assumir a forma de um campeão adulto sempre que disser uma palavra.' },
      { title: 'O poder compartilhado', narration: 'Billy enfrenta adversários como Adão Negro, que também conhece a origem desses poderes. Quando seus irmãos adotivos entram em perigo, Billy divide a magia com eles.' },
    ],
  },
  'Green Arrow': {
    id: 'arqueiro-verde', name: 'Arqueiro Verde', universe: 'DC', identity: 'Oliver Queen',
    intro: 'O arqueiro de Star City usa flechas especiais e faz questão de ouvir quem a cidade costuma ignorar.',
    origin: 'Star City e uma ilha isolada', abilities: 'Arquearia, sobrevivência e flechas especiais',
    trivia: 'Entre seus equipamentos está a extravagante flecha com luva de boxe.',
    theme: { ink: '#30552e', accent: '#c9d477', motif: 'speed' },
    panels: [
      { title: 'Arco de sobrevivência', narration: 'Depois de ficar isolado numa ilha, Oliver Queen aprende a caçar e a se defender com um arco. Ele leva essa habilidade de volta a Star City.' },
      { title: 'De volta à cidade', narration: 'Oliver vira vigilante e, depois de perder a fortuna, se aproxima ainda mais das lutas de quem vive à margem. Ao lado da Canário Negro, encara tanto criminosos quanto abusos de poder.' },
    ],
  },
  'Black Canary': {
    id: 'canario-negro', name: 'Canário Negro', universe: 'DC', identity: 'Dinah Laurel Lance',
    aliases: ['Canária Negra'],
    intro: 'Uma lutadora que consegue virar uma batalha com a própria voz.',
    origin: 'Legado de Dinah Drake, a primeira Canário Negro', abilities: 'Artes marciais e Grito do Canário',
    trivia: 'Barbara Gordon, na identidade de Oráculo, é uma de suas principais parceiras nas Aves de Rapina.',
    theme: { ink: '#42334f', accent: '#f2ca63', motif: 'waves' },
    panels: [
      { title: 'Um nome de família', narration: 'Dinah Laurel Lance assume o nome usado por sua mãe, Dinah Drake. Anos de treino lhe dão a técnica para lutar mesmo quando precisa guardar seu grito supersônico.' },
      { title: 'Aves de Rapina', narration: 'Dinah passa a atuar nas missões organizadas por Oráculo. Sua experiência nas ruas e seu grito ajudam a equipe a abrir caminho em operações em que uma luta longa colocaria outras pessoas em risco.' },
    ],
  },
  Hawkman: {
    id: 'gaviao-negro', name: 'Gavião Negro', universe: 'DC', identity: 'Carter Hall / príncipe Khufu',
    intro: 'Um arqueólogo para quem a história antiga inclui lembranças da própria vida.',
    origin: 'Egito antigo, em uma vida anterior', abilities: 'Voo com metal enésimo e combate com armas antigas',
    trivia: 'O metal enésimo contraria a gravidade e permite que Carter voe com seu equipamento.',
    theme: { ink: '#694227', accent: '#e6ae58', motif: 'facets' },
    panels: [
      { title: 'Ecos do Egito', narration: 'O arqueólogo Carter Hall redescobre uma vida passada como o príncipe egípcio Khufu. Ao compreender essa ligação, recupera conhecimento sobre um metal capaz de desafiar a gravidade.' },
      { title: 'As asas de Carter Hall', narration: 'Com asas, cinturão e armamento, Carter assume o nome Gavião Negro. Torna-se um dos heróis da Sociedade da Justiça, onde usa o conhecimento do passado para lidar com ameaças do presente.' },
    ],
  },
  Hawkgirl: {
    id: 'mulher-gaviao', name: 'Mulher-Gavião', universe: 'DC', identity: 'Kendra Saunders',
    aliases: ['Moça-Gavião'],
    intro: 'Uma guerreira alada que carrega um legado de outras vidas e decide o que fazer com ele.',
    origin: 'Linhas de reencarnação ligadas a Shiera Hall', abilities: 'Voo, força ampliada e combate com maça',
    trivia: 'Kendra trabalhou como curadora de museu na série Hawkman iniciada em 2002.',
    theme: { ink: '#76432f', accent: '#e3a451', motif: 'facets' },
    panels: [
      { title: 'Asas herdadas', narration: 'Kendra Saunders descobre sua ligação com Shiera Hall, uma Mulher-Gavião de outra geração. Ela aceita as asas e passa a combater ao lado da Sociedade da Justiça.' },
      { title: 'Trajeto próprio', narration: 'Kendra leva sua experiência à Liga da Justiça. Depois de muitas batalhas em equipe, vai para Metrópolis em busca de um recomeço e continua defendendo a cidade por conta própria.' },
    ],
  },
  'Spider-Man': {
    id: 'homem-aranha', name: 'Homem-Aranha', universe: 'Marvel', identity: 'Peter Parker',
    intro: 'Um jovem do Queens que aprendeu, a um custo alto, quando precisa agir.',
    origin: 'Queens, Nova York', abilities: 'Sentido de aranha, agilidade e aderência a superfícies',
    trivia: 'Peter projetou os próprios lançadores de teia e a fórmula do fluido.',
    theme: { ink: '#22518d', accent: '#eb554c', motif: 'web' },
    panels: [
      { title: 'A picada', narration: 'Uma aranha radioativa pica Peter Parker durante uma demonstração científica. De repente, o estudante do Queens consegue aderir às paredes e se mover com uma agilidade que jamais teve.' },
      { title: 'A escolha de Peter', narration: 'Peter deixa um ladrão escapar e depois descobre que o mesmo homem matou seu tio Ben. A partir daí, ele passa a usar seus poderes para ajudar as pessoas que antes teria deixado para trás.' },
    ],
  },
  'Iron Man': {
    id: 'homem-de-ferro', name: 'Homem de Ferro', universe: 'Marvel', identity: 'Tony Stark',
    intro: 'Um inventor que saiu do cativeiro dentro de uma armadura que construiu com o que tinha à mão.',
    origin: 'Uma oficina improvisada no cativeiro', abilities: 'Engenharia, voo e raios repulsores',
    trivia: 'A primeira armadura das HQs era cinza. O vermelho e o dourado vieram em modelos posteriores.',
    theme: { ink: '#8e2934', accent: '#f4be4d', motif: 'grid' },
    panels: [
      { title: 'A primeira armadura', narration: 'Ferido e capturado, Tony Stark trabalha com o cientista Ho Yinsen para construir uma armadura. A invenção protege seu coração e abre uma rota de fuga.' },
      { title: 'Uma invenção muda de rumo', narration: 'De volta para casa, Tony aperfeiçoa a tecnologia e a usa como Homem de Ferro. Seu trabalho o coloca entre os fundadores dos Vingadores e o obriga a lidar com os efeitos das próprias invenções.' },
    ],
  },
  'Captain America': {
    id: 'capitao-america', name: 'Capitão América', universe: 'Marvel', identity: 'Steve Rogers',
    intro: 'Um voluntário da Segunda Guerra que acordou décadas depois e encontrou uma nova equipe.',
    origin: 'Projeto Renascimento, durante a Segunda Guerra Mundial', abilities: 'Capacidades físicas ampliadas, tática e combate com escudo',
    trivia: 'Nas primeiras histórias, Steve usava um escudo triangular antes do modelo redondo.',
    theme: { ink: '#244b7e', accent: '#df6254', motif: 'rays' },
    panels: [
      { title: 'O voluntário', narration: 'Steve Rogers quer servir na Segunda Guerra, mas é recusado no alistamento. Ele se oferece para o Projeto Renascimento, cujo soro faz dele o Capitão América.' },
      { title: 'Um mundo que seguiu em frente', narration: 'Steve fica congelado no fim da guerra e é encontrado pelos Vingadores décadas mais tarde. Ele volta à ação com o escudo e aprende a liderar uma equipe num mundo que já não conhece.' },
    ],
  },
  Thor: {
    id: 'thor', name: 'Thor', universe: 'Marvel', identity: 'Thor Odinson / Donald Blake',
    intro: 'O deus do trovão aprendeu na Terra que a força de Asgard vem acompanhada de deveres.',
    origin: 'Asgard', abilities: 'Força asgardiana, trovões e o martelo Mjolnir',
    trivia: 'Na fase clássica, a bengala de Donald Blake se transforma em Mjolnir ao tocar o chão.',
    theme: { ink: '#415180', accent: '#e1c1ff', motif: 'speed' },
    panels: [
      { title: 'Uma vida na Terra', narration: 'Na origem clássica, Odin envia o filho à Terra para aprender humildade na identidade do médico Donald Blake. Ao encontrar uma bengala numa caverna, Blake recupera o poder de Thor.' },
      { title: 'Entre Midgard e Asgard', narration: 'Com Mjolnir em mãos, Thor protege a Terra e volta a Asgard quando seu povo precisa dele. Uma armadilha de Loki acaba reunindo os heróis que fundam os Vingadores.' },
    ],
  },
  Hulk: {
    id: 'hulk', name: 'Hulk', universe: 'Marvel', identity: 'Bruce Banner',
    intro: 'O cientista que sobreviveu à radiação gama divide a vida com o gigante que ela despertou.',
    origin: 'Campo de testes de uma bomba gama', abilities: 'Força crescente, resistência e regeneração',
    trivia: 'Hulk apareceu cinza em sua primeira edição antes de ganhar a cor verde.',
    theme: { ink: '#3b5941', accent: '#ba9bda', motif: 'rays' },
    panels: [
      { title: 'O teste gama', narration: 'Bruce Banner corre para tirar Rick Jones de um campo de testes. Ele salva o rapaz, mas é atingido pela explosão da bomba gama e passa a se transformar no Hulk.' },
      { title: 'Duas vontades', narration: 'Perseguido pelo general Ross, Banner tenta entender suas transformações. Hulk, por sua vez, procura espaço para viver longe das pessoas que o tratam como uma ameaça.' },
    ],
  },
  'Black Widow': {
    id: 'viuva-negra', name: 'Viúva Negra', universe: 'Marvel', identity: 'Natasha Romanoff / Natalia Romanova',
    intro: 'Uma agente treinada para seguir ordens que acabou escolhendo para quem valia a pena trabalhar.',
    origin: 'União Soviética e Sala Vermelha', abilities: 'Espionagem, infiltração e combate corpo a corpo',
    trivia: 'Seus braceletes disparam descargas conhecidas como Mordida da Viúva.',
    theme: { ink: '#482834', accent: '#dd6256', motif: 'grid' },
    panels: [
      { title: 'A Sala Vermelha', narration: 'Natasha é treinada como espiã pelo programa soviético da Sala Vermelha. Em suas primeiras missões nas HQs, ela cruza o caminho do Homem de Ferro e envolve Clint Barton em seus planos.' },
      { title: 'Uma lealdade escolhida', narration: 'Natasha rompe com seus antigos comandantes e passa a atuar com a S.H.I.E.L.D. e os Vingadores. Sua experiência permite que ela assuma missões em que uma equipe inteira chamaria atenção.' },
    ],
  },
  Hawkeye: {
    id: 'gaviao-arqueiro', name: 'Gavião Arqueiro', universe: 'Marvel', identity: 'Clint Barton',
    intro: 'Um arqueiro de circo que encontrou nos Vingadores uma chance de mudar sua reputação.',
    origin: 'Um circo itinerante', abilities: 'Pontaria, combate e flechas especiais',
    trivia: 'Clint compartilha o codinome Gavião Arqueiro com Kate Bishop.',
    theme: { ink: '#523c79', accent: '#c09de6', motif: 'rings' },
    panels: [
      { title: 'Pontaria de picadeiro', narration: 'Clint Barton aprende arquearia no circo. Ao tentar agir como herói, é confundido com um ladrão e acaba ajudando Natasha Romanoff em missões contra o Homem de Ferro.' },
      { title: 'Uma vaga nos Vingadores', narration: 'Clint muda de rumo e entra para os Vingadores. Mesmo cercado de gente com poderes, ele se destaca ao improvisar com seu arco e com a flecha certa para cada situação.' },
    ],
  },
  'Doctor Strange': {
    id: 'doutor-estranho', name: 'Doutor Estranho', universe: 'Marvel', identity: 'Stephen Strange',
    intro: 'Um cirurgião que foi procurar a cura para as mãos e encontrou uma vocação na magia.',
    origin: 'Treinamento com o Ancião, no Himalaia', abilities: 'Feitiços, projeção astral e viagens entre dimensões',
    trivia: 'Seu Sanctum Sanctorum fica no número 177A da Bleecker Street, em Nova York.',
    theme: { ink: '#4a347c', accent: '#ed9764', motif: 'rings' },
    panels: [
      { title: 'Mãos de cirurgião', narration: 'Um acidente de carro tira a precisão das mãos do cirurgião Stephen Strange. À procura de uma cura, ele encontra o Ancião e decide aprender as artes místicas.' },
      { title: 'A porta de outra dimensão', narration: 'Strange assume a defesa da Terra contra ameaças mágicas. No Sanctum Sanctorum, prepara os feitiços com que confronta inimigos como Dormammu, da Dimensão Negra.' },
    ],
  },
  'Scarlet Witch': {
    id: 'feiticeira-escarlate', name: 'Feiticeira Escarlate', universe: 'Marvel', identity: 'Wanda Maximoff',
    intro: 'Uma feiticeira que vem aprendendo a usar a magia do caos em favor de quem precisa dela.',
    origin: 'Leste Europeu, criada com seu irmão Pietro', abilities: 'Magia do caos, feitiços e alteração de probabilidades',
    trivia: 'Na série de 2023, a Última Porta da loja de Wanda recebe quem já esgotou suas opções.',
    theme: { ink: '#8c2752', accent: '#f587a4', motif: 'rings' },
    panels: [
      { title: 'Uma saída da Irmandade', narration: 'Wanda e seu irmão Pietro começam a atuar na Irmandade de Magneto. Os dois saem do grupo e entram para os Vingadores, onde ela aprende a usar seus dons ao lado de uma equipe.' },
      { title: 'O estudo do caos', narration: 'Com a ajuda de Agatha Harkness, Wanda estuda feitiçaria e passa a entender melhor seu poder. Anos depois, usa a magia para atender pessoas que chegam à sua loja em busca de socorro.' },
    ],
  },
  Vision: {
    id: 'visao', name: 'Visão', universe: 'Marvel', identity: 'Visão, o sintozoide',
    intro: 'Criado por Ultron para derrotar os Vingadores, ele escolheu fazer parte da equipe.',
    origin: 'Laboratório de Ultron', abilities: 'Controle de densidade, voo e disparos de energia',
    trivia: 'O padrão mental de Simon Williams, o Magnum, foi usado na criação de sua mente.',
    theme: { ink: '#285747', accent: '#e67980', motif: 'grid' },
    panels: [
      { title: 'A ordem de Ultron', narration: 'Ultron constrói o Visão e o envia para atacar os Vingadores. Ao conhecer a equipe, o sintozoide se volta contra seu criador e ajuda a deter o próprio ataque.' },
      { title: 'Uma vida escolhida', narration: 'Como Vingador, o Visão aprende a construir vínculos e se casa com Wanda Maximoff. Seu controle de densidade permite atravessar paredes e se tornar resistente a impactos.' },
    ],
  },
  Falcon: {
    id: 'falcao', name: 'Falcão', universe: 'Marvel', identity: 'Sam Wilson',
    intro: 'Parceiro de Steve Rogers, Sam criou uma maneira própria de patrulhar a cidade pelo ar.',
    origin: 'Harlem, Nova York', abilities: 'Voo com asas tecnológicas e ligação psíquica com aves',
    trivia: 'Nas HQs, Asa Vermelha é uma ave que acompanha Sam nas patrulhas.',
    theme: { ink: '#8d3342', accent: '#e4b085', motif: 'speed' },
    panels: [
      { title: 'Uma aliança improvável', narration: 'Sam Wilson conhece Steve Rogers numa ilha dominada pelo Caveira Vermelha. Ele se junta a Steve para ajudar os habitantes e adota a identidade de Falcão.' },
      { title: 'Primeiro as asas, depois o escudo', narration: 'Com asas fornecidas por Wakanda, Sam ganha alcance para suas patrulhas. Depois de anos como parceiro de Steve, assume o escudo e se torna uma das pessoas a atuar como Capitão América.' },
    ],
  },
  'Winter Soldier': {
    id: 'soldado-invernal', name: 'Soldado Invernal', universe: 'Marvel', identity: 'James Buchanan “Bucky” Barnes',
    intro: 'O antigo parceiro de Steve Rogers teve de recuperar suas memórias para poder escolher seu próximo passo.',
    origin: 'Segunda Guerra Mundial e programa soviético Soldado Invernal', abilities: 'Espionagem, combate e braço cibernético',
    trivia: 'Bucky também assumiu o escudo do Capitão América em uma fase das HQs.',
    theme: { ink: '#3d4e65', accent: '#e57872', motif: 'grid' },
    panels: [
      { title: 'Desaparecido em missão', narration: 'Uma explosão durante a Segunda Guerra separa Bucky de Steve Rogers. Agentes soviéticos o resgatam, substituem seu braço e reprogramam sua memória para usá-lo em operações secretas.' },
      { title: 'A memória volta', narration: 'Décadas depois, Steve usa o Cubo Cósmico para restaurar as memórias de Bucky. Com o passado de volta, ele precisa lidar com o que fez como Soldado Invernal e decidir como reparar parte desse dano.' },
    ],
  },
  'Ant-Man': {
    id: 'homem-formiga', name: 'Homem-Formiga', universe: 'Marvel', identity: 'Scott Lang',
    intro: 'Um técnico em eletrônica que vestiu um traje roubado para salvar a filha.',
    origin: 'Tecnologia desenvolvida por Hank Pym', abilities: 'Mudança de tamanho e comunicação com formigas',
    trivia: 'Cassie Lang, sua filha, também se tornou heroína e já usou o codinome Estatura.',
    theme: { ink: '#53414c', accent: '#ec6f63', motif: 'rings' },
    panels: [
      { title: 'O traje emprestado', narration: 'Quando Cassie fica gravemente doente, Scott rouba o traje de Hank Pym para resgatar a médica que pode salvá-la. As partículas Pym permitem que ele entre onde ninguém esperaria encontrá-lo.' },
      { title: 'Um novo Homem-Formiga', narration: 'Depois de descobrir por que Scott pegou o traje, Hank permite que ele fique com o equipamento. Scott leva seu talento com eletrônica para as missões e usa o capacete para trabalhar com formigas.' },
    ],
  },
  Wasp: {
    id: 'vespa', name: 'Vespa', universe: 'Marvel', identity: 'Janet van Dyne',
    intro: 'A heroína que deu nome aos Vingadores e chegou a liderar a equipe.',
    origin: 'Experimentos de Hank Pym com mudança de tamanho', abilities: 'Encolhimento, voo e rajadas bioelétricas',
    trivia: 'Janet é estilista e desenhou vários dos uniformes que usou como Vespa.',
    theme: { ink: '#695025', accent: '#f3cc62', motif: 'facets' },
    panels: [
      { title: 'O tamanho de uma vespa', narration: 'Depois que uma criatura alienígena mata seu pai, Janet busca a ajuda de Hank Pym. Com o processo desenvolvido por ele, ela consegue encolher, voar e ajudar a deter a criatura.' },
      { title: 'Nasce uma equipe', narration: 'Janet sugere o nome Vingadores quando os heróis se unem para uma missão. Anos depois, volta ao centro das decisões como líder da equipe.' },
    ],
  },
  'Captain Marvel': {
    id: 'capita-marvel', name: 'Capitã Marvel', universe: 'Marvel', identity: 'Carol Danvers',
    intro: 'Uma piloto que levou da Força Aérea para o espaço o hábito de assumir o comando quando precisa.',
    origin: 'Descendência humana e kree', abilities: 'Voo, absorção de energia e rajadas fotônicas',
    trivia: 'Carol usou o nome Ms. Marvel décadas antes de Kamala Khan adotá-lo.',
    theme: { ink: '#23467c', accent: '#f0c654', motif: 'rays' },
    panels: [
      { title: 'Um poder desperta', narration: 'A oficial Carol Danvers é atingida pela explosão de um dispositivo kree. Histórias posteriores revelam que sua mãe era kree e que o acidente despertou capacidades que ela já carregava.' },
      { title: 'O nome no uniforme', narration: 'Depois de atuar como Ms. Marvel e enfrentar ameaças cósmicas, Carol assume o título Capitã Marvel. O nome homenageia Mar-Vell e marca sua decisão de transformar o espaço em parte da sua missão.' },
    ],
  },
  'Black Panther': {
    id: 'pantera-negra', name: 'Pantera Negra', universe: 'Marvel', identity: 'T’Challa',
    intro: 'O líder de Wakanda reúne preparo científico, tradição e habilidade de luta para defender seu povo.',
    origin: 'Wakanda', abilities: 'Sentidos aguçados, artes marciais e tecnologia de vibranium',
    trivia: 'Em sua apresentação nas HQs, T’Challa convida o Quarteto Fantástico a Wakanda e põe o grupo à prova.',
    theme: { ink: '#432765', accent: '#e4b752', motif: 'facets' },
    panels: [
      { title: 'O herdeiro de Wakanda', narration: 'T’Challa perde o pai, T’Chaka, num ataque de Ulysses Klaw. Ele se prepara para assumir o manto do Pantera Negra e proteger o país que guarda as reservas de vibranium.' },
      { title: 'Uma porta para o mundo', narration: 'Como rei, T’Challa precisa decidir quando guardar os segredos de Wakanda e quando confiar em outros heróis. Suas alianças com o Quarteto Fantástico e os Vingadores colocam essa escolha à prova.' },
    ],
  },
  Daredevil: {
    id: 'demolidor', name: 'Demolidor', universe: 'Marvel', identity: 'Matt Murdock',
    intro: 'O advogado de Hell’s Kitchen defende o bairro no tribunal e nas ruas.',
    origin: 'Hell’s Kitchen, Nova York', abilities: 'Sentidos ampliados, percepção espacial e acrobacia',
    trivia: 'O bastão do Demolidor pode se dividir e esconder um cabo para se balançar entre prédios.',
    theme: { ink: '#892735', accent: '#ee6d65', motif: 'waves' },
    panels: [
      { title: 'O acidente', narration: 'Matt Murdock empurra um homem para fora do caminho de um caminhão. A carga radioativa o deixa cego, mas amplia os outros sentidos. Com Stick, ele aprende a interpretá-los em combate.' },
      { title: 'Duas formas de defender o bairro', narration: 'Depois do assassinato de seu pai, Matt investiga quem o matou. Já advogado, divide a defesa de Hell’s Kitchen entre seu escritório com Foggy Nelson e a identidade do Demolidor.' },
    ],
  },
  Punisher: {
    id: 'justiceiro', name: 'Justiceiro', universe: 'Marvel', identity: 'Frank Castle',
    intro: 'Um veterano que seguiu o caminho da vingança e entrou em choque com os heróis de Nova York.',
    origin: 'Nova York', abilities: 'Treinamento militar e investigação de redes criminosas',
    trivia: 'O personagem estreou numa história do Homem-Aranha, que ele perseguiu após ser enganado pelo Chacal.',
    theme: { ink: '#333d4c', accent: '#c9c1b1', motif: 'speed' },
    panels: [
      { title: 'O dia no parque', narration: 'Frank Castle e sua família presenciam um crime no Central Park. Sua família é morta, e Frank responde à perda abandonando a vida que levava para perseguir os responsáveis.' },
      { title: 'Uma linha que divide', narration: 'Frank assume o nome Justiceiro e leva a perseguição a outras organizações criminosas. O modo como age o coloca em confronto com heróis como o Homem-Aranha e o Demolidor.' },
    ],
  },
};

const nameById = new Map(Object.entries(heroDossiers).map(([nome, { id }]) => [id, nome]));

export function dossierName(id) {
  return nameById.get(id);
}

export function dossierPath(nome) {
  return `/herois/${heroDossiers[nome].id}`;
}

export function displayName(nome) {
  return heroDossiers[nome]?.name ?? nome;
}
