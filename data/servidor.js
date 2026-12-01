/* ==========================================================
   MUZANO — Dados do servidor (exemplo)
   Para ligar numa API: em js/api.js preencha API_BASE e a
   rota "servidor" deve devolver este mesmo formato em JSON.
   ========================================================== */
window.MUZANO_DATA = window.MUZANO_DATA || {};

MUZANO_DATA.servidor = {
  nome: 'Muzano',
  versao: '97D',
  experiencia: '400x',
  drop: '400%',
  levelMaximo: 10000,
  reset: false,                 // servidor sem reset
  online: 1248,
  totalGuilds: 153,
  totalContas: 8742,
  fuso: 'America/Sao_Paulo',    // horários dos eventos são em Brasília

  discord: {
    nome: 'Comunidade Muzano',
    convite: 'https://discord.gg/muzano',
    membros: 3420,
    online: 812
  },

  redes: [
    { rede: 'discord',   nome: 'Discord',   url: 'https://discord.gg/muzano' },
    { rede: 'instagram', nome: 'Instagram', url: 'https://instagram.com/muzano' },
    { rede: 'youtube',   nome: 'YouTube',   url: 'https://youtube.com/@muzano' },
    { rede: 'facebook',  nome: 'Facebook',  url: 'https://facebook.com/muzano' },
    { rede: 'whatsapp',  nome: 'WhatsApp',  url: 'https://wa.me/5500000000000' }
  ]
};
