/* ==========================================================
   MUZANO — Shop / painel do jogador (exemplo)
   Rotas sugeridas da API:
     GET  /conta            -> dados do jogador logado
     GET  /shop             -> vip, pacotes de saldo e limites do valor personalizado
   Saldo em reais, sempre 1 para 1: cada R$ 1,00 pago vira R$ 1,00 de saldo.
     GET  /equipe           -> equipe do servidor
     POST /shop/pedido      -> cria o pedido de pagamento
   ========================================================== */
window.MUZANO_DATA = window.MUZANO_DATA || {};

MUZANO_DATA.conta = {
  usuario: 'ajax',
  avatar: 'img/shop/avatar-conta.png',
  saldo: 50.00,                 // em reais (R$)
  vip: { ativo: true, diasRestantes: 30 },
  personagens: [
    { nome: 'AjaxBK', classe: 'Blade Knight', level: 10000 },
    { nome: 'AjaxElf', classe: 'Muse Elf', level: 6420 }
  ],
  compras: [
    { pedido: '#10482', item: 'VIP - 30 dias', valor: 25.00, data: '2026-11-02', status: 'Aprovado' },
    { pedido: '#10311', item: 'Saldo de R$ 50,00', valor: 50.00, data: '2026-10-18', status: 'Aprovado' },
    { pedido: '#10077', item: 'Saldo de R$ 20,00', valor: 20.00, data: '2026-09-30', status: 'Aprovado' }
  ]
};

MUZANO_DATA.shop = {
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
  // valor = quanto o jogador paga = quanto recebe de saldo (1 para 1, sem bônus)
  pacotes: [
    { id: 'saldo-20',  valor: 20.00,  imagem: 'img/shop/saldo-20.png' },
    { id: 'saldo-50',  valor: 50.00,  imagem: 'img/shop/saldo-50.png' },
    { id: 'saldo-100', valor: 100.00, imagem: 'img/shop/saldo-100.png' },
    { id: 'saldo-200', valor: 200.00, imagem: 'img/shop/saldo-200.png' }
  ],
  // valor personalizado em reais, também 1 para 1
  personalizado: {
    minimo: 1.00,
    maximo: 1000.00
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
