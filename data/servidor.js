/* ==========================================================
   MUZANO — Dados do servidor (exemplo)
   Para ligar numa API: em js/api.js preencha API_BASE e a
   rota "servidor" deve devolver este mesmo formato em JSON.
   ========================================================== */
window.MUZANO_DATA = window.MUZANO_DATA || {};

MUZANO_DATA.servidor = {
  nome: 'Muzano',
  experiencia: '400x',
  drop: '40%',
  levelMaximo: 100000,
  reset: false,                 // servidor sem reset
  fuso: 'America/Sao_Paulo',    // horários dos eventos são em Brasília

  // Inauguração (contagem regressiva na página inicial).
  // Vazio = mostra "data anunciada em breve". Para ligar, ponha a data e a hora de Brasília, por exemplo:
  //   inauguracao: '2027-03-26T19:00:00-03:00',
  inauguracao: '2027-03-26T19:00:00-03:00',

  discord: {
    nome: 'Comunidade Muzano',
    convite: 'https://discord.gg/muzano',
    membros: 0,                 // 0 = nao mostra o numero
    online: 0
  },

  redes: [
    { rede: 'discord',   nome: 'Discord',   url: 'https://discord.gg/muzano' },
    { rede: 'instagram', nome: 'Instagram', url: 'https://instagram.com/muzano' },
    { rede: 'youtube',   nome: 'YouTube',   url: 'https://youtube.com/@muzano' },
    { rede: 'facebook',  nome: 'Facebook',  url: 'https://facebook.com/muzano' },
    { rede: 'whatsapp',  nome: 'WhatsApp',  url: 'https://wa.me/5500000000000' }
  ]
};
