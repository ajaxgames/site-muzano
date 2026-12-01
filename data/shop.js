/* ==========================================================
   MUZANO — Shop / painel do jogador (exemplo)
   Rotas sugeridas da API:
     GET  /conta            -> dados do jogador logado
     GET  /shop             -> vip, pacotes e preço por WCoin
     GET  /equipe           -> equipe do servidor
     POST /shop/pedido      -> cria o pedido de pagamento
   ========================================================== */
window.MUZANO_DATA = window.MUZANO_DATA || {};

MUZANO_DATA.conta = {
  usuario: 'ajax',
  avatar: 'img/shop/avatar-conta.png',
  saldo: 5000,
  vip: { ativo: true, diasRestantes: 30 },
  personagens: [
    { nome: 'AjaxBK', classe: 'Blade Knight', level: 10000 },
    { nome: 'AjaxElf', classe: 'Muse Elf', level: 6420 }
  ],
  compras: [
    { pedido: '#10482', item: 'VIP - 30 dias', valor: 25.00, data: '2026-11-02', status: 'Aprovado' },
    { pedido: '#10311', item: '200.000 WCoin', valor: 40.00, data: '2026-10-18', status: 'Aprovado' },
    { pedido: '#10077', item: '100.000 WCoin', valor: 25.00, data: '2026-09-30', status: 'Aprovado' }
  ]
};

MUZANO_DATA.shop = {
  moeda: 'WCoin',
  vip: {
    nome: 'VIP - 30 DIAS',
    dias: 30,
    preco: 25.00,
    imagem: 'img/shop/coroa-vip.png',
    descricao: 'Acesse benefícios exclusivos, evolua mais rápido e tenha uma experiência completa no MUZANO!',
    beneficios: [
      '+20% de experiência em todos os mapas',
      '+10% de drop de joias',
      'Comando /post colorido e sem espera',
      'Taxa de Chaos Machine +5%',
      'Acesso ao mapa VIP',
      'Tag VIP no ranking'
    ]
  },
  pacotes: [
    { id: 'wc-100k', quantidade: 100000, bonus: 10, preco: 25.00,  imagem: 'img/shop/wcoin-100k.png' },
    { id: 'wc-200k', quantidade: 200000, bonus: 15, preco: 40.00,  imagem: 'img/shop/wcoin-200k.png' },
    { id: 'wc-300k', quantidade: 300000, bonus: 20, preco: 70.00,  imagem: 'img/shop/wcoin-300k.png' },
    { id: 'wc-500k', quantidade: 500000, bonus: 25, preco: 120.00, imagem: 'img/shop/wcoin-500k.png' }
  ],
  personalizado: {
    precoPor1000: 0.25,   // R$ 0,25 a cada 1.000 WCoin
    minimo: 10000,
    maximo: 2000000
  },
  formasPagamento: [
    { id: 'pix', nome: 'Pix', detalhe: 'Aprovação imediata' },
    { id: 'cartao', nome: 'Cartão de crédito', detalhe: 'Em até 12x' },
    { id: 'boleto', nome: 'Boleto', detalhe: 'Até 2 dias úteis' }
  ]
};

MUZANO_DATA.equipe = [
  { nome: 'ADM Ajax',   cargo: 'Administrador', tipo: 'admin',   online: true },
  { nome: 'GM Zeus',    cargo: 'Game Master',   tipo: 'gm',      online: true },
  { nome: 'GM Athena',  cargo: 'Game Master',   tipo: 'gm',      online: true },
  { nome: 'SUP Orion',  cargo: 'Suporte',       tipo: 'suporte', online: true },
  { nome: 'SUP Luna',   cargo: 'Suporte',       tipo: 'suporte', online: true }
];
