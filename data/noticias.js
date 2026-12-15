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
    id: 'evento-territorio-de-lorencia',
    titulo: 'Novo Evento: Território de Lorencia',
    tipo: 'noticia', categoria: 'evento',
    data: '2026-12-15T15:30', autor: 'ADM Ajax',
    thumb: 'img/noticias/thumb-territorio.png',
    destaque: 'img/noticias/destaque-territorio.png',
    banner: 'img/noticias/banner-territorio.png',
    resumo: 'Guerra de guilds pelo domínio de Lorencia! Todo sábado e domingo às 17h, 19h e 21h um estandarte aparece no mapa: segure a área com a sua guild e conquiste o território.',
    conteudo: [
      { tipo: 'paragrafo', texto: 'Chegou um dos primeiros eventos do MUZANO: o <strong>Território de Lorencia</strong>, uma guerra de guilds pelo domínio da cidade! Em cada rodada um <strong>Estandarte de Domínio</strong> aparece em um ponto de Lorencia, cercado por um círculo de runas. A guild que segurar a área por 5 minutos conquista o território e coloca o seu emblema no estandarte.' },
      { tipo: 'periodo', inicio: 'Todo sábado e domingo, às 17:00, 19:00 e 21:00 (horário de Brasília)', termino: 'Cada rodada dura no máximo 30 minutos ou até uma guild conquistar', mapas: 'Lorencia' },
      { tipo: 'secao', icone: 'swords', titulo: 'Como funciona?', imagem: 'img/noticias/print-territorio.png', legenda: 'Território de Lorencia (imagem do jogo)',
        texto: '5 minutos antes de cada rodada o servidor avisa no chat global. Na hora marcada o estandarte surge em um lugar sorteado de Lorencia (o local muda a cada rodada). Não precisa de comando nem de botão: basta entrar no círculo de runas com a sua guild e ficar lá dentro, vivo. A barra de <strong>Captura do Território</strong> vai enchendo e, quando chega a 100%, a sua guild vira dona de Lorencia.' },
      { tipo: 'lista', icone: 'list', titulo: 'Quem pode participar', itens: [
        'Estar em uma guild.',
        'Ter level 1.000 ou mais.',
        'A guild precisa ter pelo menos 5 membros online no servidor.',
        'Pelo menos 3 membros da guild precisam estar vivos dentro do círculo para a captura andar.',
        'Só os 10 primeiros membros de cada guild na área contam para a disputa.'
      ] },
      { tipo: 'lista', icone: 'swords', titulo: 'Regras da batalha', itens: [
        'A guild precisa segurar a área por 5 minutos para conquistar.',
        'Se duas guilds estiverem dentro do círculo ao mesmo tempo, a captura fica contestada e para até alguém sair ou morrer.',
        'Se a sua guild sair da área, a captura começa a cair depois de alguns segundos.',
        'Matar inimigos dentro da área do evento não deixa o personagem PK.',
        'Quem não pode participar (sem guild ou abaixo do level 1.000) não ataca e não é atacado dentro da área.',
        'Depois de uma conquista, o território fica protegido por 60 minutos.',
        'Uma guild pode dominar no máximo 3 territórios ao mesmo tempo.'
      ] },
      { tipo: 'lista', icone: 'pin', titulo: 'Como achar o estandarte', itens: [
        'Durante a rodada aparece na tela o painel de captura com a guild dona, a guild que está atacando e o tempo que falta.',
        'Uma seta na tela aponta para o estandarte e mostra a distância.',
        'Aperte a tecla N para abrir o Mapa Tático de Lorencia: ele mostra o estandarte e os membros da sua guild.'
      ] },
      { tipo: 'secao', icone: 'trophy', titulo: 'O que a guild vencedora ganha', texto: 'A guild que conquistar passa a ser a dona de Lorencia: o <strong>emblema da guild aparece no estandarte</strong> e o nome dela fica como dona do território até outra guild tomar. Na rodada seguinte, quem é dono defende: se ninguém conquistar, o servidor anuncia que a guild defendeu o território.' }
    ]
  },
  {
    id: 'novo-evento-invasao-dourada',
    titulo: 'Novo Evento: Invasão Dourada',
    tipo: 'noticia', categoria: 'evento',
    data: '2026-11-28T18:00', autor: 'ADM Ajax',
    thumb: 'img/noticias/thumb-invasao.png',
    destaque: 'img/noticias/destaque-invasao.png',
    banner: 'img/noticias/banner-invasao.png',
    resumo: 'Participe e garanta recompensas exclusivas! Monstros dourados invadem Lorencia, Dungeon, Devias e Atlans.',
    conteudo: [
      { tipo: 'paragrafo', texto: 'O MUZANO traz para todos os jogadores o aguardado evento <strong>Invasão Dourada</strong>! Prepare-se para enfrentar poderosas criaturas douradas, conquistar recompensas incríveis e garantir itens exclusivos por tempo limitado!' },
      { tipo: 'secao', icone: 'swords', titulo: 'Como funciona?', imagem: 'img/noticias/print-boss.png', legenda: 'Invasão Dourada (Boss)',
        texto: 'Durante o período do evento, monstros especiais da Invasão Dourada irão surgir em mapas cercados por grande perigo e muitas recompensas. Derrote-os, colete os itens especiais e troque por prêmios exclusivos no NPC do evento.' },
      { tipo: 'periodo', inicio: '28/11/2026 às 20:00', termino: '05/12/2026 às 23:59', mapas: 'Lorencia, Dungeon, Devias e Atlans' },
      { tipo: 'recompensas', texto: 'Durante o evento você poderá conquistar diversos itens valiosos, como:',
        itens: [
          { nome: 'Box Invasão Dourada', imagem: 'img/noticias/recompensa-box.png' },
          { nome: 'Set Dourado (Exclusivo)', imagem: 'img/noticias/recompensa-set-dourado.png' },
          { nome: 'Armas Douradas (+15)', imagem: 'img/noticias/recompensa-armas.png' },
          { nome: 'Zen (Bônus)', imagem: 'img/noticias/recompensa-zen.png' },
          { nome: 'Jóias Especiais', imagem: 'img/noticias/recompensa-joias.png' },
          { nome: 'Itens de Evolução', imagem: 'img/noticias/recompensa-evolucao.png' }
        ] }
    ]
  },
  {
    id: 'promocoes-especiais-no-jogo',
    titulo: 'Promoções Especiais Dentro do Jogo',
    tipo: 'noticia', categoria: 'promocao',
    data: '2026-11-25T12:00', autor: 'ADM Ajax',
    thumb: 'img/noticias/thumb-promocao.png',
    resumo: 'Descontos em Zen nos NPCs, Chaos Machine mais generosa e eventos com prêmios dobrados durante esta semana.',
    conteudo: [
      { tipo: 'paragrafo', texto: 'Durante esta semana o MUZANO está com <strong>promoções especiais dentro do jogo</strong>. Não é preciso comprar nada: basta entrar e aproveitar.' },
      { tipo: 'lista', icone: 'gift', titulo: 'O que está em promoção', itens: ['Poções e munição com 30% de desconto em Zen nos NPCs.', 'Chaos Machine com +10% de chance de sucesso nas combinações de asas.', 'Blood Castle e Devil Square com prêmios em dobro.', 'Golden Invasion com drop dobrado de Box of Kundun.'] },
      { tipo: 'secao', icone: 'calendar', titulo: 'Validade', texto: 'As promoções valem de 25/11/2026 até 02/12/2026 às 23:59 (horário de Brasília).' }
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
    id: 'evento-caca-boss-global',
    titulo: 'Evento: Caça ao BOSS Global',
    tipo: 'noticia', categoria: 'evento',
    data: '2026-10-31T19:00', autor: 'GM Athena',
    thumb: 'img/noticias/thumb-boss.png',
    resumo: 'Chefes globais aparecem a cada 2 horas em todo o continente. Una sua guild!',
    conteudo: [
      { tipo: 'paragrafo', texto: 'A partir de hoje, a <strong>Caça ao Boss</strong> acontece a cada 2 horas. Os chefes surgem em mapas aleatórios e o servidor avisa o local no chat global.' },
      { tipo: 'secao', icone: 'gift', titulo: 'Recompensas', texto: 'Itens exclusivos, Zen e chance de Box of Kundun +5 para quem der o último golpe.' }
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
  {
    id: 'sistema-conquistas',
    titulo: 'Sistema de Conquistas (Achievements)',
    tipo: 'noticia', categoria: 'novidade',
    data: '2026-10-10T16:00', autor: 'ADM Ajax',
    thumb: 'img/noticias/thumb-conquistas.png',
    resumo: 'Complete desafios, ganhe títulos e receba itens exclusivos como recompensa.',
    conteudo: [
      { tipo: 'paragrafo', texto: 'Agora o MUZANO tem um sistema de conquistas! Complete desafios de level, PvP e eventos para receber títulos e itens exclusivos.' },
      { tipo: 'lista', icone: 'trophy', titulo: 'Exemplos de conquistas', itens: ['Alcançar o level 1.000', 'Vencer 10 Blood Castles', 'Derrotar 100 jogadores em PvP', 'Chegar ao level 100.000'] }
    ]
  }
];

/* Notícias curtas que aparecem na home ao lado do destaque */
MUZANO_DATA.noticiasHome = [
  { titulo: 'Evento de Bônus +400% de Experiência', data: '2026-12-01T10:00', thumb: 'img/noticias/thumb-bonus-exp.png', link: 'noticias.html' },
  { titulo: 'Invasão do Kundun Confira os horários!', data: '2026-11-30T10:00', thumb: 'img/noticias/thumb-kundun.png', link: 'noticias.html' }
];
