/* ==========================================================
   MUZANO — Notícias (exemplo)
   Rota sugerida da API: GET /noticias  ->  [ { ...noticia } ]

   tipo      : 'noticia' ou 'patch' (abas "Notícias" / "Patch Notes")
   categoria : evento | promocao | atualizacao | novidade
   data      : 'AAAA-MM-DDTHH:MM' (horário de Brasília)
   conteudo  : blocos exibidos na página da notícia aberta
               { tipo:'paragrafo', texto }
               { tipo:'secao', icone, titulo, texto, imagem? }
               { tipo:'periodo', inicio, termino, mapas }
               { tipo:'recompensas', texto, itens:[{ nome, imagem }] }
               { tipo:'lista', icone, titulo, itens:[ '...' ] }
   ========================================================== */
window.MUZANO_DATA = window.MUZANO_DATA || {};

MUZANO_DATA.noticias = [
  {
    id: 'atualizacao-1-0-5-personagens-femininos',
    titulo: 'Atualização 1.0.5: Personagens Femininos e Evolução Automática',
    tipo: 'noticia', categoria: 'atualizacao',
    data: '2027-01-01T00:40', autor: 'ADM Ajax',
    thumb: 'img/noticias/thumb-femininas.png',
    destaque: 'img/noticias/destaque-femininas.png',
    banner: 'img/noticias/banner-femininas.png',
    resumo: 'Agora as cinco classes têm versão feminina, com corpo, rosto, cabelo e magias próprios. Além disso, a evolução passa a ser automática no level 100 e os novos personagens começam com 100 pontos para distribuir.',
    conteudo: [
      { tipo: 'paragrafo', texto: 'A <strong>atualização 1.0.5</strong> traz as <strong>personagens femininas</strong> para todas as classes do MuZano: <strong>Dark Wizard, Dark Knight, Elfa, Magic Gladiator e Dark Lord</strong>. Na criação do personagem, é só escolher o gênero: a aparência, o retrato e as magias acompanham a sua escolha.' },
      { tipo: 'secao', icone: 'list', titulo: 'Cinco classes, dois gêneros', imagem: 'img/noticias/print-femininas-10.png', legenda: 'Os 10 personagens: masculino e feminino de cada classe',
        texto: 'As personagens femininas ganharam corpo, rosto, mãos e cabelo novos, com proporções mais naturais e as roupas da própria classe. A Elfa também foi renovada. As texturas dos dez personagens ficaram mais nítidas e o brilho branco exagerado do cabelo do Dark Lord foi removido.' },
      { tipo: 'lista', icone: 'list', titulo: 'Retratos por gênero', itens: [
        'O retrato da janela de atributos (C) mostra o rosto certo da classe e do gênero.',
        'Vale também para o painel do celular e para a seleção de personagens.',
        'O retrato continua certo depois da evolução.'
      ] },
      { tipo: 'secao', icone: 'swords', titulo: 'Magias femininas', imagem: 'img/noticias/print-femininas-magia.png', legenda: 'Electric Spike: Dark Lord masculino à esquerda e feminino à direita',
        texto: 'As personagens femininas lançam as magias com efeitos próprios: cores diferentes, brilhos, pétalas, rastro da arma e poses de conjuração. A Elfa e a Dark Lord ganharam os efeitos mais marcantes. <strong>É só visual:</strong> dano, alcance, velocidade, consumo de mana e tempo de recarga continuam iguais aos do masculino.' },
      { tipo: 'lista', icone: 'swords', titulo: 'Evolução automática no level 100', itens: [
        'O comando /evo foi removido.',
        'Ao chegar ao level 100, o personagem evolui sozinho: Dark Wizard vira Soul Master, Dark Knight vira Blade Knight e Elfa vira Muse Elf.',
        'Quem já passou do level 100 sem evoluir evolui automaticamente na próxima vez que entrar no jogo.',
        'Uma mensagem de parabéns avisa quando a evolução acontece.',
        'Gênero, equipamentos, atributos, habilidades e progresso são mantidos, e a evolução nunca se repete.'
      ] },
      { tipo: 'lista', icone: 'list', titulo: 'Novos personagens', itens: [
        'Todo personagem novo começa no level 1, com todos os atributos em 0 e 100 pontos para distribuir como quiser.',
        'Personagens que já existem não mudam.'
      ] }
    ]
  },
  {
    id: 'muzano-mobile',
    titulo: 'MuZano Mobile: jogue também no celular',
    tipo: 'noticia', categoria: 'novidade',
    data: '2027-01-01T00:35', autor: 'ADM Ajax',
    thumb: 'img/noticias/thumb-mobile.png',
    destaque: 'img/noticias/destaque-mobile.png',
    banner: 'img/noticias/banner-mobile.png',
    resumo: 'O MuZano chegou ao Android! Jogue no celular com a mesma conta e os mesmos personagens do PC, no mesmo servidor, com controles de toque e atualização automática.',
    conteudo: [
      { tipo: 'paragrafo', texto: 'O <strong>MuZano Mobile</strong> chegou! Agora você pode jogar no <strong>celular Android</strong> com a <strong>mesma conta e os mesmos personagens</strong> do PC, no mesmo servidor e junto com quem está no computador.' },
      { tipo: 'secao', icone: 'pin', titulo: 'Feito para a tela do celular', imagem: 'img/noticias/print-mobile.png', legenda: 'MuZano Mobile no Android',
        texto: 'O jogo tem controles de toque: direcional para andar, botões de habilidades e poções, painel de HP, MP, SD e AG com o retrato do personagem, além de acesso às janelas do jogo.' },
      { tipo: 'lista', icone: 'list', titulo: 'Destaques', itens: [
        'Mesma conta, mesmos personagens e mesmo servidor do PC.',
        'Atualização automática: ao abrir, o aplicativo baixa sozinho os arquivos novos do jogo.',
        'Leve e pensado para celulares intermediários.',
        'Compatível com Android 8.0 ou superior.'
      ] }
    ]
  },
  {
    id: 'evento-labirinto-dos-condenados',
    titulo: 'Novo Evento: Labirinto dos Condenados',
    tipo: 'noticia', categoria: 'evento',
    data: '2026-12-20T01:20', autor: 'ADM Ajax',
    thumb: 'img/noticias/thumb-labirinto.png',
    destaque: 'img/noticias/destaque-labirinto.png',
    banner: 'img/noticias/banner-labirinto.png',
    resumo: 'Uma cripta com 48 salas, monstros, baús, armadilhas e outros jogadores. Junte relíquias, roube as dos inimigos e saia vivo por um portal: cada relíquia vira 1 GP. Todos os dias às 15h e às 21h, level 5.000 e no mínimo 5 jogadores.',
    conteudo: [
      { tipo: 'paragrafo', texto: 'Chegou o <strong>Labirinto dos Condenados</strong>, um mapa novo e um evento de sobrevivência! Uma cripta subterrânea com <strong>48 salas</strong> ligadas por corredores, cheia de monstros, baús, armadilhas e outros jogadores. Entre, junte o máximo de <strong>Relíquias do Abismo</strong> que conseguir e saia vivo por um portal de extração. Quem morre perde as relíquias, nunca os itens.' },
      { tipo: 'periodo', inicio: 'Todos os dias às 15:00 e às 21:00 (horário de Brasília). A inscrição fica aberta por 5 minutos', termino: 'Cada partida dura 20 minutos', mapas: 'Labirinto dos Condenados' },
      { tipo: 'lista', icone: 'list', titulo: 'Quem pode participar', itens: [
        'Ter level 5.000 ou mais.',
        'O evento só começa com no mínimo 5 jogadores. Se não juntar 5, ele é cancelado e todo mundo volta para Lorencia.',
        'Máximo de 50 jogadores por partida.',
        'Não precisa de item nem de moeda para entrar.'
      ] },
      { tipo: 'secao', icone: 'pin', titulo: 'Como entrar', imagem: 'img/noticias/print-labirinto.png', legenda: 'Labirinto dos Condenados: 48 salas, o reliquário no centro e os portais nos cantos',
        texto: '5 minutos antes o servidor avisa no chat global. Quando a inscrição abrir, digite <strong>/labirinto</strong>: você vai para o lobby, uma sala segura e isolada. Quando a inscrição fecha, cada jogador nasce em um dos <strong>8 setores de nascimento</strong>, espalhados pelo labirinto, com alguns segundos de proteção. Depois de 10 segundos a partida começa.' },
      { tipo: 'lista', icone: 'swords', titulo: 'Como funciona a partida', itens: [
        'Vale PvE e PvP: monstros e outros jogadores. Matar jogador dentro do labirinto não deixa PK.',
        'Monstros dão relíquias: normal 2, elite 10 e guardião 25.',
        'Baús de prata (comuns) dão de 8 a 15 relíquias. Baús dourados raros dão de 30 a 45, mas só abrem com a sala limpa.',
        'O baú lendário fica no reliquário, no centro do mapa: 120 relíquias, mas só abre depois que os guardiões caírem.',
        'Para abrir um baú, clique nele e fique perto por 3 segundos. Se levar dano, a abertura é cancelada.',
        'Os baús e as armadilhas mudam de lugar a cada partida.',
        'Armadilhas: espinhos, fogo, veneno e gelo (deixa preso por alguns segundos). O painel avisa antes de disparar e elas nunca matam.',
        'Não dá para sair com /move nem por teleporte: a única saída é pelos portais.'
      ] },
      { tipo: 'secao', icone: 'swords', titulo: 'Roube as relíquias dos inimigos', texto: 'As relíquias ficam com você até a extração. <strong>Se você derrotar outro jogador, todas as relíquias dele passam para você</strong>: elas saem do corpo dele como bolas de luz dourada e entram no seu personagem, como um poder. Mas cuidado: o mesmo pode acontecer com você!' },
      { tipo: 'lista', icone: 'gift', titulo: 'Portais de extração', itens: [
        'No minuto 8, abrem 2 dos 4 portais de extração (sorteados entre os 4 cantos do mapa). O painel mostra quais estão abertos.',
        'Nos últimos 3 minutos, todos os portais abrem.',
        'Para sair, fique 8 segundos parado em cima do portal. Se você se mexer, levar dano ou atacar, a contagem recomeça.',
        'Saiu pelo portal: as relíquias viram prêmio e você volta para Lorencia.',
        'Morreu, desconectou ou o tempo acabou sem extrair: perde as relíquias da partida. Equipamento e inventário nunca são tocados.'
      ] },
      { tipo: 'recompensas', texto: 'Cada relíquia extraída vale 1 GP, que vai direto para a sua conta. Use o GP na Roleta GP: aperte V, clique em Roleta e escolha a aba Roleta GP. No fim de cada partida, os 3 melhores do ranking são anunciados no chat.', itens: [
        { nome: '1 relíquia = 1 GP', imagem: 'img/noticias/recompensa-joias.png' }
      ] },
      { tipo: 'lista', icone: 'info', titulo: 'Painel na tela', itens: [
        'Durante o evento aparece um painel no canto superior direito com a fase, o tempo, os jogadores vivos, as suas relíquias, baús, abates e os portais abertos.',
        'Avisos importantes (armadilha, relíquias ganhas) aparecem no meio da tela.',
        'Na extração, uma barra mostra quanto falta para sair.'
      ] }
    ]
  },
  {
    id: 'evento-covil-do-abismo',
    titulo: 'Novo Evento: Covil do Abismo',
    tipo: 'noticia', categoria: 'evento',
    data: '2026-12-19T23:55', autor: 'ADM Ajax',
    thumb: 'img/noticias/thumb-covil.png',
    destaque: 'img/noticias/destaque-covil.png',
    banner: 'img/noticias/banner-covil.png',
    resumo: 'Um mapa novo cercado de lava e um boss diferente a cada vez! O Covil do Abismo acontece todos os dias, de 3 a 6 vezes, sem horário fixo: só quem está online vê o aviso. Level 5.000 e no mínimo 5 jogadores.',
    conteudo: [
      { tipo: 'paragrafo', texto: 'Chegou o <strong>Covil do Abismo</strong>, um mapa novo feito para batalhas contra bosses! Uma arena de pedra no meio de um rio de lava, iluminada por tochas, com um altar no centro onde o boss desperta. E aqui ninguém sabe quem vem: <strong>a cada evento nasce um boss diferente</strong>.' },
      { tipo: 'periodo', inicio: 'Todos os dias, de 3 a 6 vezes por dia, em horários sorteados', termino: 'Cada luta dura no máximo 15 minutos', mapas: 'Covil do Abismo' },
      { tipo: 'secao', icone: 'pin', titulo: 'Sem horário fixo: fique online!', imagem: 'img/noticias/print-covil.png', legenda: 'Covil do Abismo: a praça de chegada, a ponte sobre a lava e a arena do boss',
        texto: 'O evento pode acontecer <strong>3, 4, 5 ou até 6 vezes no mesmo dia</strong>, e os horários mudam todo dia. Não tem agenda divulgada: <strong>para saber, tem que estar online</strong>. 5 minutos antes o servidor avisa no chat global e, na hora, a entrada abre por apenas <strong>1 minuto</strong>. É só digitar o comando que aparece no aviso.' },
      { tipo: 'lista', icone: 'list', titulo: 'Quem pode participar', itens: [
        'Ter level 5.000 ou mais.',
        'Entrar pelo comando do aviso durante o minuto em que a entrada fica aberta.',
        'O evento só começa com no mínimo 5 jogadores. Se não juntar 5, ele é cancelado e todo mundo volta para Lorencia.'
      ] },
      { tipo: 'lista', icone: 'swords', titulo: 'Como funciona', itens: [
        'Quem entra aparece no lobby: a praça com o círculo mágico. Enquanto a entrada estiver aberta, ninguém sai de lá.',
        'Quando o minuto acaba, o boss desperta no altar da arena e o lobby abre: atravesse a ponte sobre a lava e suba a rampa até a arena.',
        'O boss é sorteado a cada evento e nunca repete o anterior. Pode ser o Balgass, a Medusa, a Phoenix of Darkness e outros.',
        'Morreu? Você volta para o lobby e pode atravessar a ponte de novo para continuar a luta.',
        'Vocês têm 15 minutos para derrotar o boss. Se o tempo acabar ou não sobrar ninguém, o boss vence e todos voltam para Lorencia.'
      ] },
      { tipo: 'recompensas', texto: 'Quando o boss cai, uma chuva de joias cai em volta do altar: são 50 joias (Bless, Soul, Chaos, Life e Creation) e qualquer participante pode pegar. Vocês têm 1 minuto para recolher tudo antes de voltar para Lorencia.', itens: [
        { nome: '50 joias no chão', imagem: 'img/noticias/recompensa-joias.png' }
      ] }
    ]
  },
  {
    id: 'sistema-caido-territorio',
    titulo: 'Novo Sistema: Caído no Território',
    tipo: 'noticia', categoria: 'atualizacao',
    data: '2026-12-18T18:50', autor: 'ADM Ajax',
    thumb: 'img/noticias/thumb-caido.png',
    destaque: 'img/noticias/destaque-caido.png',
    banner: 'img/noticias/banner-caido.png',
    resumo: 'No Território de Lorencia e no Território de Arena, quem leva o golpe final não morre na hora: o personagem cai de joelhos e um aliado da guild tem 15 segundos para levantá-lo. Ninguém veio? Ele morre e volta para a cidade de Lorencia.',
    conteudo: [
      { tipo: 'paragrafo', texto: 'As guerras de território ficaram mais estratégicas! Agora, durante uma rodada, quem é derrotado por uma guild inimiga <strong>não morre na hora</strong>: o personagem <strong>cai de joelhos com a arma cravada no chão</strong> e fica esperando um companheiro de guild vir salvá-lo. Proteger os aliados caídos (ou acabar com os inimigos caídos) agora pode decidir quem domina o território.' },
      { tipo: 'secao', icone: 'swords', titulo: 'Como funciona?', imagem: 'img/noticias/print-caido.png', legenda: 'Personagem caído no Território de Lorencia (imagem do jogo)',
        texto: 'Quando o seu personagem leva o golpe final de um inimigo de outra guild <strong>dentro da área do território</strong>, ele cai de joelhos com 1 de vida. A partir daí começa a contagem de <strong>15 segundos</strong>: se um aliado chegar a tempo, você levanta e volta para a luta. Se ninguém vier, o personagem morre.' },
      { tipo: 'lista', icone: 'list', titulo: 'Enquanto estiver caído', itens: [
        'O personagem fica ajoelhado e atordoado: não anda, não ataca, não usa skills e não usa itens.',
        'Nos primeiros 5 segundos depois de cair ele não leva dano. Isso dá tempo para o aliado chegar.',
        'Depois desses 5 segundos, qualquer inimigo pode finalizar o caído com mais um golpe, e ele morre na hora.',
        'Quem está caído não segura a área: ele não conta para a captura da guild.',
        'O chat avisa quanto tempo falta para alguém te salvar (10, 5 e 3 segundos).'
      ] },
      { tipo: 'lista', icone: 'gift', titulo: 'Como salvar um aliado', itens: [
        'Vá até o companheiro de guild caído e fique colado nele (até 2 passos de distância).',
        'Fique parado ao lado dele por 3 segundos, vivo e de pé.',
        'Pronto: ele levanta com 30% da vida e já pode voltar a lutar.',
        'Atenção: cada personagem só pode ser salvo uma vez por vida. Se cair de novo depois de ser salvo, morre direto, sem nova chance.'
      ] },
      { tipo: 'secao', icone: 'pin', titulo: 'Ninguém veio te salvar?', texto: 'Se os 15 segundos acabarem e nenhum aliado te levantar, o personagem morre e <strong>renasce na cidade de Lorencia</strong>, tanto no Território de Lorencia quanto no Território de Arena. A chance de ser salvo volta quando você morre e também quando a rodada termina.' },
      { tipo: 'lista', icone: 'info', titulo: 'Onde vale', itens: [
        'Só dentro da área do território (o círculo de runas), durante uma rodada.',
        'Só contra inimigos de outra guild. Fora da área ou fora das rodadas, a morte continua normal.',
        'Vale para o Território de Lorencia (sábado e domingo às 17:00 e 19:30) e para o Território de Arena (sábado e domingo às 22:00).'
      ] }
    ]
  },
  {
    id: 'evento-territorio-de-arena',
    titulo: 'Novo Evento: Território de Arena',
    tipo: 'noticia', categoria: 'evento',
    data: '2026-12-17T00:10', autor: 'ADM Ajax',
    thumb: 'img/noticias/thumb-territorio.png',
    destaque: 'img/noticias/destaque-territorio.png',
    banner: 'img/noticias/banner-territorio.png',
    resumo: 'A guerra de guilds chegou na Arena! Todo sábado e domingo às 22h o estandarte aparece sempre no mesmo lugar da Arena. A guild vencedora ganha 1.000 GP para cada membro.',
    conteudo: [
      { tipo: 'paragrafo', texto: 'Depois de Lorencia, agora é a vez da <strong>Arena</strong>! O Território de Arena funciona como o de Lorencia, com uma diferença: o <strong>Estandarte de Domínio aparece sempre no mesmo lugar</strong>, na parte de cima da Arena. Junte a sua guild, segure a área por 5 minutos e domine a Arena.' },
      { tipo: 'periodo', inicio: 'Todo sábado e domingo, às 22:00 (horário de Brasília)', termino: 'Cada rodada dura no máximo 30 minutos ou até uma guild conquistar', mapas: 'Arena' },
      { tipo: 'secao', icone: 'swords', titulo: 'Como funciona?',
        texto: '5 minutos antes da rodada o servidor avisa no chat global. Na hora marcada o estandarte surge na Arena, cercado pelo círculo de runas. Entre no círculo com a sua guild e fique lá dentro, vivo: a barra de <strong>Captura do Território</strong> vai enchendo e, quando chega a 100%, a sua guild vira dona da Arena.' },
      { tipo: 'lista', icone: 'list', titulo: 'Quem pode participar', itens: [
        'Estar em uma guild.',
        'Ter level 5.000 ou mais.',
        'A guild precisa ter pelo menos 5 membros online no servidor.',
        'Pelo menos 3 membros da guild precisam estar vivos dentro do círculo para a captura andar.',
        'Só os 10 primeiros membros de cada guild na área contam para a disputa.'
      ] },
      { tipo: 'lista', icone: 'swords', titulo: 'Regras da batalha', itens: [
        'A guild precisa segurar a área por 5 minutos para conquistar.',
        'Se duas guilds estiverem dentro do círculo ao mesmo tempo, a captura fica contestada e para até alguém sair ou morrer.',
        'Durante a rodada, quem morrer na Arena renasce na área do Arena 9, cada um num ponto diferente. Assim ninguém renasce em cima do estandarte.',
        'Novo: quem é derrotado por outra guild dentro da área cai de joelhos e pode ser salvo por um aliado em até 15 segundos. Se ninguém salvar, renasce na cidade de Lorencia. Veja a notícia Caído no Território.',
        'Matar inimigos dentro da área do evento não deixa o personagem PK.',
        'Quem não pode participar (sem guild ou abaixo do level 5.000) não ataca e não é atacado dentro da área.',
        'Uma guild pode dominar no máximo 3 territórios ao mesmo tempo.'
      ] },
      { tipo: 'lista', icone: 'pin', titulo: 'Como chegar', itens: [
        'Use /move arena e siga a seta na tela até o estandarte.',
        'Aperte a tecla N para abrir o Mapa Tático da Arena: ele mostra o estandarte e os membros da sua guild.'
      ] },
      { tipo: 'secao', icone: 'trophy', titulo: 'O que a guild vencedora ganha', texto: 'Cada membro da guild vencedora com level 5.000 ou mais ganha <strong>1.000 GP</strong> (o prêmio vai uma vez por conta). A guild que fica com o território no fim da rodada é a vencedora: quem conquista e também quem defende. Depois do evento, a <strong>bandeira com o emblema da guild fica no lugar do estandarte</strong> até a próxima rodada.' },
      { tipo: 'lista', icone: 'list', titulo: 'Onde usar o GP', itens: [
        'O GP fica na sua conta e vale para todos os personagens.',
        'Use na Roleta: aperte V, clique em Roleta e escolha a aba Roleta GP.',
        'A outra aba, Roleta ZP, continua sendo paga em ZP.'
      ] }
    ]
  },
  {
    id: 'evento-territorio-de-lorencia',
    titulo: 'Novo Evento: Território de Lorencia',
    tipo: 'noticia', categoria: 'evento',
    data: '2026-12-17T00:05', autor: 'ADM Ajax',
    thumb: 'img/noticias/thumb-territorio.png',
    destaque: 'img/noticias/destaque-territorio.png',
    banner: 'img/noticias/banner-territorio.png',
    resumo: 'Guerra de guilds pelo domínio de Lorencia! Todo sábado e domingo às 17h e às 19h30 um estandarte aparece no mapa: segure a área com a sua guild, conquiste o território e ganhe 500 GP para cada membro.',
    conteudo: [
      { tipo: 'paragrafo', texto: '<strong>ATUALIZAÇÃO (17/12/2026):</strong> o Território de Lorencia agora acontece todo sábado e domingo às <strong>17:00 e 19:30</strong>, o level mínimo passou para <strong>5.000</strong> e a guild vencedora ganha <strong>500 GP</strong> para cada membro. Veja também o novo <strong>Território de Arena</strong>, aos sábados e domingos às 22:00.' },
      { tipo: 'paragrafo', texto: 'Chegou um dos primeiros eventos do MUZANO: o <strong>Território de Lorencia</strong>, uma guerra de guilds pelo domínio da cidade! Em cada rodada um <strong>Estandarte de Domínio</strong> aparece em um ponto de Lorencia, cercado por um círculo de runas. A guild que segurar a área por 5 minutos conquista o território e coloca o seu emblema no estandarte.' },
      { tipo: 'periodo', inicio: 'Todo sábado e domingo, às 17:00 e às 19:30 (horário de Brasília)', termino: 'Cada rodada dura no máximo 30 minutos ou até uma guild conquistar', mapas: 'Lorencia' },
      { tipo: 'secao', icone: 'swords', titulo: 'Como funciona?', imagem: 'img/noticias/print-territorio.png', legenda: 'Território de Lorencia (imagem do jogo)',
        texto: '5 minutos antes de cada rodada o servidor avisa no chat global. Na hora marcada o estandarte surge em um lugar sorteado de Lorencia (o local muda a cada rodada). Não precisa de comando nem de botão: basta entrar no círculo de runas com a sua guild e ficar lá dentro, vivo. A barra de <strong>Captura do Território</strong> vai enchendo e, quando chega a 100%, a sua guild vira dona de Lorencia.' },
      { tipo: 'lista', icone: 'list', titulo: 'Quem pode participar', itens: [
        'Estar em uma guild.',
        'Ter level 5.000 ou mais.',
        'A guild precisa ter pelo menos 5 membros online no servidor.',
        'Pelo menos 3 membros da guild precisam estar vivos dentro do círculo para a captura andar.',
        'Só os 10 primeiros membros de cada guild na área contam para a disputa.'
      ] },
      { tipo: 'lista', icone: 'swords', titulo: 'Regras da batalha', itens: [
        'A guild precisa segurar a área por 5 minutos para conquistar.',
        'Se duas guilds estiverem dentro do círculo ao mesmo tempo, a captura fica contestada e para até alguém sair ou morrer.',
        'Se a sua guild sair da área, a captura começa a cair depois de alguns segundos.',
        'Novo: quem é derrotado por outra guild dentro da área cai de joelhos e pode ser salvo por um aliado em até 15 segundos. Se ninguém salvar, renasce na cidade de Lorencia. Veja a notícia Caído no Território.',
        'Matar inimigos dentro da área do evento não deixa o personagem PK.',
        'Quem não pode participar (sem guild ou abaixo do level 5.000) não ataca e não é atacado dentro da área.',
        'Depois de uma conquista, o território fica protegido por 60 minutos.',
        'Uma guild pode dominar no máximo 3 territórios ao mesmo tempo.'
      ] },
      { tipo: 'lista', icone: 'pin', titulo: 'Como achar o estandarte', itens: [
        'Durante a rodada aparece na tela o painel de captura com a guild dona, a guild que está atacando e o tempo que falta.',
        'Uma seta na tela aponta para o estandarte e mostra a distância.',
        'Aperte a tecla N para abrir o Mapa Tático de Lorencia: ele mostra o estandarte e os membros da sua guild.'
      ] },
      { tipo: 'secao', icone: 'trophy', titulo: 'O que a guild vencedora ganha', texto: 'Cada membro da guild vencedora com level 5.000 ou mais ganha <strong>500 GP</strong> (o prêmio vai uma vez por conta). A guild que fica com o território no fim da rodada é a vencedora: quem conquista e também quem defende. Depois do evento, a <strong>bandeira com o emblema da guild fica no lugar do estandarte</strong>, mostrando para todo mundo quem domina Lorencia, até a próxima rodada começar.' },
      { tipo: 'lista', icone: 'list', titulo: 'Onde usar o GP', itens: [
        'O GP fica na sua conta e vale para todos os personagens.',
        'Use na Roleta: aperte V, clique em Roleta e escolha a aba Roleta GP.',
        'A outra aba, Roleta ZP, continua sendo paga em ZP.'
      ] }
    ]
  },
  {
    id: 'sistema-missoes',
    titulo: 'Sistema de Missões',
    tipo: 'noticia', categoria: 'novidade',
    data: '2026-12-15T15:25', autor: 'ADM Ajax',
    thumb: 'img/noticias/thumb-missoes.png',
    destaque: 'img/noticias/destaque-missoes.png',
    banner: 'img/noticias/banner-missoes.png',
    resumo: 'Dentro do jogo você tem Jornada, Diárias, Semanais, Lendárias e Recompensa por Level, com prêmios em ZP, níveis e joias até o level 100.000.',
    conteudo: [
      { tipo: 'paragrafo', texto: 'O MUZANO tem um <strong>sistema de missões dentro do jogo</strong>. Aperte a tecla <strong>L</strong> (ou digite <strong>/missoes</strong>, ou abra pelo Menu do inventário) e escolha o que fazer. Cada missão mostra as tarefas, o seu progresso e o prêmio, e os avisos de progresso aparecem no alto da tela mesmo com a janela fechada.' },
      { tipo: 'secao', icone: 'list', titulo: 'Jornada', imagem: 'img/noticias/print-missoes.png', legenda: 'Janela de Missões (imagem do jogo)',
        texto: 'São <strong>20 capítulos em sequência</strong>, do level 100 até o level 100.000, passando por Lorencia, Devias, Dungeon, Lost Tower, Atlans, Tarkan, Icarus, Aida, Kanturu, Raklion, Kalima e o próprio Kundun. Cada capítulo pede um level e algumas tarefas (matar monstros em certos mapas, ficar online ou entregar joias) e paga em ZP, joias e, a partir do level 5.000, níveis extras.' },
      { tipo: 'lista', icone: 'calendar', titulo: 'Diárias e Semanais', itens: [
        'As diárias renovam todo dia à meia-noite e já começam ativas.',
        'Terminando TODAS as diárias do dia você ganha o bônus da Sequência: cada dia seguido aumenta o prêmio em 10% (até +100%), e a cada 7 dias seguidos vem um bônus extra de ZP.',
        'As semanais renovam toda segunda-feira e já começam ativas.'
      ] },
      { tipo: 'lista', icone: 'trophy', titulo: 'Lendárias', itens: [
        'São poucas vagas para o servidor inteiro: quem entregar primeiro leva.',
        'Quando alguém conquista uma lendária, o servidor anuncia para todos.'
      ] },
      { tipo: 'secao', icone: 'gift', titulo: 'Recompensa por Level', texto: 'A cada <strong>5.000 levels</strong> (do 5.000 ao 100.000) você recebe um prêmio de ZP e joias. Cada prêmio é entregue uma vez por personagem.' }
    ]
  },
  {
    id: 'marketplace',
    titulo: 'Marketplace: Mercado dos Jogadores',
    tipo: 'noticia', categoria: 'novidade',
    data: '2026-12-15T15:20', autor: 'ADM Ajax',
    thumb: 'img/noticias/thumb-marketplace.png',
    destaque: 'img/noticias/destaque-marketplace.png',
    banner: 'img/noticias/banner-marketplace.png',
    resumo: 'Venda os seus itens e compre itens de outros jogadores dentro do jogo, usando ZP.',
    conteudo: [
      { tipo: 'paragrafo', texto: 'O <strong>Marketplace</strong> é o mercado dentro do jogo onde os jogadores compram e vendem itens entre si. Abra com a tecla <strong>K</strong>, com o comando <strong>/mercado</strong> ou pelo Menu do inventário.' },
      { tipo: 'secao', icone: 'list', titulo: 'Como vender', imagem: 'img/noticias/print-mercado.png', legenda: 'Marketplace, aba Vender (imagem do jogo)',
        texto: 'Na aba <strong>Vender</strong>, clique nos itens da sua mochila (pode anunciar um item ou um pacote de até 10 itens), digite o preço em ZP, escolha por quanto tempo o anúncio fica no mercado (12, 24 ou 48 horas) e clique em Anunciar. Se o tempo acabar sem venda, ou se você cancelar, o item volta para você.' },
      { tipo: 'lista', icone: 'gift', titulo: 'Como comprar', itens: [
        'Na aba Mercado você busca pelo nome, filtra por categoria (Armas, Sets, Asas, Joias, Pets e Anéis, Pacotes e Outros) e ordena por mais recentes, menor preço, maior preço ou terminando.',
        'Clique em Visualizar para ver o item e depois em Comprar.',
        'A aba Meus Itens mostra os seus anúncios ativos, os itens para retirar e as suas últimas vendas.'
      ] },
      { tipo: 'lista', icone: 'info', titulo: 'Regras', itens: [
        'A moeda do Marketplace é o ZP. Ele fica na conta e vale para todos os seus personagens (digite /zp para ver o saldo).',
        'Quem vende paga uma taxa de 5% quando o item é vendido. Quem compra paga o preço anunciado.',
        'Anúncios ao mesmo tempo: Free 3, VIP Gold 6, VIP Platinum 10 e VIP Diamond 15.'
      ] }
    ]
  },
  {
    id: 'shopping',
    titulo: 'Shopping: Exclusivos e Promoções',
    tipo: 'noticia', categoria: 'novidade',
    data: '2026-12-15T15:15', autor: 'ADM Ajax',
    thumb: 'img/noticias/thumb-shopping.png',
    destaque: 'img/noticias/destaque-shopping.png',
    banner: 'img/noticias/banner-shopping.png',
    resumo: 'A loja oficial dentro do jogo: itens exclusivos com estoque limitado e kits completos +15 em promoção.',
    conteudo: [
      { tipo: 'paragrafo', texto: 'O <strong>Shopping</strong> é a loja oficial do MUZANO, dentro do jogo. As compras usam o saldo em R$ da sua conta (o mesmo do Depósito) e vão para o <strong>Guardião de Brindes</strong>, o NPC ao lado da roleta, onde você retira quando quiser.' },
      { tipo: 'secao', icone: 'gift', titulo: 'Promoção', imagem: 'img/noticias/print-shopping.png', legenda: 'Shopping, aba Promoção (imagem do jogo)',
        texto: 'Kits completos por um valor único: set inteiro +15 com todas as opções excelentes e uma asa +15, como Dragon Knight, Venom Mist, Sylphid Ray, Sunlight, Ashcrow, Great Dragon, Dark Soul, Red Spirit e Dark Master.' },
      { tipo: 'lista', icone: 'trophy', titulo: 'Itens Exclusivos', itens: [
        'Asas, capas, peças de set e pets separados por categoria.',
        'Cada exclusivo tem estoque limitado e numerado (ex.: unidade 1 de 10). Quando acaba, fica esgotado.',
        'O servidor anuncia para todos quando alguém compra um exclusivo.'
      ] },
      { tipo: 'secao', icone: 'info', titulo: 'Como abrir', texto: 'Pelo Menu do inventário ou com o comando <strong>/shopping</strong>. Abrir o Shopping de qualquer lugar do mapa é um benefício das contas <strong>VIP Platinum</strong> e <strong>VIP Diamond</strong>.' }
    ]
  },
  {
    id: 'roleta-da-sorte',
    titulo: 'Roleta da Sorte',
    tipo: 'noticia', categoria: 'novidade',
    data: '2026-12-15T15:10', autor: 'ADM Ajax',
    thumb: 'img/noticias/thumb-roleta.png',
    destaque: 'img/noticias/destaque-roleta.png',
    banner: 'img/noticias/banner-roleta.png',
    resumo: 'Gire a roleta dentro do jogo e ganhe asas, armaduras, joias e montarias. A chance de cada prêmio fica à mostra.',
    conteudo: [
      { tipo: 'paragrafo', texto: 'A <strong>Roleta da Sorte</strong> fica dentro do jogo, no NPC da roleta em Lorencia, e também abre pelo Menu do inventário. Escolha um kit, veja os prêmios e gire!' },
      { tipo: 'lista', icone: 'gift', titulo: 'Kits da roleta', itens: [
        'Kit Asas: asas +11 a +15.',
        'Kit Armaduras: armaduras +11 a +15, muitas com opções excelentes.',
        'Kit Joias: joias e montarias.'
      ] },
      { tipo: 'lista', icone: 'info', titulo: 'Como funciona', itens: [
        'A janela mostra todos os itens do kit e a chance de cada um, antes de você girar.',
        'Cada giro usa o saldo em R$ da sua conta (o mesmo do Depósito e do Shopping).',
        'Dá para escolher giros seguidos: a roleta gira de novo sozinha depois de cada animação.',
        'O prêmio vai para o Guardião de Brindes, o NPC ao lado da roleta.'
      ] }
    ]
  },
  {
    id: 'deposito',
    titulo: 'Depósito: Saldo em R$ Dentro do Jogo',
    tipo: 'noticia', categoria: 'novidade',
    data: '2026-12-15T15:05', autor: 'ADM Ajax',
    thumb: 'img/noticias/thumb-deposito.png',
    destaque: 'img/noticias/destaque-deposito.png',
    banner: 'img/noticias/banner-deposito.png',
    resumo: 'Coloque saldo na sua conta direto pelo jogo: cada R$ 1,00 pago vira R$ 1,00 de saldo.',
    conteudo: [
      { tipo: 'paragrafo', texto: 'O <strong>Depósito</strong> fica dentro do jogo, no Menu do inventário. Com ele você coloca saldo na sua conta sem sair do MU: <strong>cada R$ 1,00 pago vira R$ 1,00 de saldo</strong>.' },
      { tipo: 'lista', icone: 'list', titulo: 'Como depositar', itens: [
        'Abra o Menu do inventário e clique em Depósito.',
        'Escolha um valor pronto (R$ 20, R$ 50, R$ 100 ou R$ 200) ou digite outro valor de R$ 1 a R$ 1.000.',
        'Gere o pedido e faça o pagamento. O pedido sem pagamento expira em 30 minutos.',
        'Assim que o pagamento é confirmado, o saldo entra na conta sozinho. A janela mostra os seus últimos pedidos e a situação de cada um.'
      ] },
      { tipo: 'secao', icone: 'gift', titulo: 'Onde usar o saldo', texto: 'O saldo fica na conta e vale para todos os seus personagens. Ele é usado no <strong>Shopping</strong>, na <strong>Roleta da Sorte</strong> e no <strong>Skill Shop</strong>.' }
    ]
  },
  {
    id: 'ranking',
    titulo: 'Ranking Dentro do Jogo',
    tipo: 'noticia', categoria: 'novidade',
    data: '2026-12-15T15:00', autor: 'ADM Ajax',
    thumb: 'img/noticias/thumb-ranking.png',
    destaque: 'img/noticias/destaque-ranking.png',
    banner: 'img/noticias/banner-ranking.png',
    resumo: 'Veja os melhores do servidor sem sair do jogo: Level, Kill e Morte e Mata-Mata.',
    conteudo: [
      { tipo: 'paragrafo', texto: 'O <strong>Ranking</strong> fica dentro do jogo, no Menu do inventário. Ele mostra os <strong>50 melhores</strong> de cada ranking e a sua posição fica marcada.' },
      { tipo: 'lista', icone: 'trophy', titulo: 'Rankings', itens: [
        'Level: os personagens de level mais alto do servidor.',
        'Kill e Morte: kills, mortes e o saldo (kills menos mortes). Clique no título da coluna para mudar a ordem.',
        'Mata-Mata: 1º, 2º e 3º lugares no evento e a pontuação (1º vale 3 pontos, 2º vale 2 e 3º vale 1).'
      ] },
      { tipo: 'secao', icone: 'info', titulo: 'Veja o equipamento de quem está no topo', imagem: 'img/noticias/print-menu.png', legenda: 'Menu do inventário (imagem do jogo)', texto: 'Clique em um personagem da lista para abrir a ficha dele, com a classe e os itens que ele está usando. Contas de GM e contas bloqueadas não entram no ranking.' }
    ]
  },
  {
    id: 'patch-2-4-6',
    titulo: 'Patch 2.4.6 - Balanceamento',
    tipo: 'patch', categoria: 'atualizacao',
    data: '2026-11-20T10:00', autor: 'GM Zeus',
    thumb: 'img/noticias/thumb-patch-246.png',
    resumo: 'Ajustes de dano entre classes, correção de drops e melhorias no Chaos Castle.',
    conteudo: [
      { tipo: 'paragrafo', texto: 'O patch 2.4.6 já está disponível. O launcher atualiza o cliente automaticamente ao ser aberto.' },
      { tipo: 'lista', icone: 'swords', titulo: 'Balanceamento', itens: ['Magic Gladiator: dano do Power Slash reduzido em 5%.', 'Muse Elf: buff de defesa agora dura 60 segundos.', 'Dark Lord: Fire Burst com alcance corrigido.'] },
      { tipo: 'lista', icone: 'gear', titulo: 'Correções', itens: ['Drop de joias no Devil Square normalizado.', 'Chaos Castle não fecha mais antes do tempo.', 'Corrigido travamento ao trocar de personagem.'] }
    ]
  },
  {
    id: 'patch-2-4-5',
    titulo: 'Patch 2.4.5 - Correções e Melhorias',
    tipo: 'patch', categoria: 'atualizacao',
    data: '2026-10-24T10:00', autor: 'GM Zeus',
    thumb: 'img/noticias/thumb-patch-245.png',
    resumo: 'Correções de estabilidade, melhorias de desempenho e novo launcher.',
    conteudo: [
      { tipo: 'lista', icone: 'gear', titulo: 'Melhorias', itens: ['Novo launcher com barra de progresso.', 'Redução de lag em Lorencia e Devias.', 'Correção de textos em português.'] }
    ]
  },
];

/* Notícias curtas que aparecem na home ao lado do destaque */
MUZANO_DATA.noticiasHome = [
  { titulo: 'Atualização 1.0.5: Personagens Femininos e Evolução Automática', data: '2027-01-01T00:40', thumb: 'img/noticias/thumb-femininas.png', link: 'noticia.html?id=atualizacao-1-0-5-personagens-femininos' },
  { titulo: 'MuZano Mobile: jogue também no celular', data: '2027-01-01T00:35', thumb: 'img/noticias/thumb-mobile.png', link: 'noticia.html?id=muzano-mobile' }
];
