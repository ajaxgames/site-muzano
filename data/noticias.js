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
    id: 'saldo-em-reais-no-shop',
    titulo: 'Shop Agora com Saldo em Reais',
    tipo: 'noticia', categoria: 'novidade',
    data: '2026-11-15T15:00', autor: 'ADM Ajax',
    thumb: 'img/noticias/thumb-itens-shop.png',
    resumo: 'O saldo da loja agora é em reais, sempre 1 para 1: cada R$ 1,00 pago vira R$ 1,00 de saldo.',
    conteudo: [
      { tipo: 'paragrafo', texto: 'O Shop agora mostra o seu <strong>saldo em reais</strong>. A conversão é sempre <strong>1 para 1</strong>: cada R$ 1,00 pago vira R$ 1,00 de saldo, sem letras miúdas.' },
      { tipo: 'lista', icone: 'coins', titulo: 'Pacotes disponíveis', itens: ['R$ 20,00 = R$ 20,00 de saldo', 'R$ 50,00 = R$ 50,00 de saldo', 'R$ 100,00 = R$ 100,00 de saldo', 'R$ 200,00 = R$ 200,00 de saldo', 'Valor personalizado: de R$ 1,00 a R$ 1.000,00'] },
      { tipo: 'secao', icone: 'bolt', titulo: 'Entrega automática', texto: 'O saldo é creditado na conta logada assim que o pagamento é confirmado. O Shop vende saldo e o Plano VIP.' }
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
      { tipo: 'lista', icone: 'trophy', titulo: 'Exemplos de conquistas', itens: ['Alcançar o level 1.000', 'Vencer 10 Blood Castles', 'Derrotar 100 jogadores em PvP', 'Chegar ao level 10.000'] }
    ]
  }
];

/* Notícias curtas que aparecem na home ao lado do destaque */
MUZANO_DATA.noticiasHome = [
  { titulo: 'Evento de Bônus +400% de Experiência', data: '2026-12-01T10:00', thumb: 'img/noticias/thumb-bonus-exp.png', link: 'noticias.html' },
  { titulo: 'Invasão do Kundun Confira os horários!', data: '2026-11-30T10:00', thumb: 'img/noticias/thumb-kundun.png', link: 'eventos.html' },
  { titulo: 'Shop agora com saldo em reais (1 para 1)!', data: '2026-11-28T10:00', thumb: 'img/noticias/thumb-recompensas.png', link: 'noticia.html?id=saldo-em-reais-no-shop' }
];
