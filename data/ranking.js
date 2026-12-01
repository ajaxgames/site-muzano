/* ==========================================================
   MUZANO — Ranking (exemplo)
   Rota sugerida da API: GET /ranking  ->  [ { ...jogador } ]
   Servidor sem reset: o ranking geral é por level (máx. 10.000).
   avatar: imagem do personagem (pode trocar por versões em alta).
   ========================================================== */
window.MUZANO_DATA = window.MUZANO_DATA || {};

MUZANO_DATA.ranking = [
  { nome: 'AjaxBK',      classe: 'Blade Knight',     guild: 'MUZANO',    level: 10000, kills: 10620, mortes: 3415, online: true,  avatar: 'img/ranking/avatar-1.png' },
  { nome: 'HunterDL',    classe: 'Dark Lord',        guild: 'Warlords',  level: 9874,  kills: 9584,  mortes: 6139, online: true,  avatar: 'img/ranking/avatar-2.png' },
  { nome: 'ElfaTop',     classe: 'High Elf',         guild: 'EliteMu',   level: 9651,  kills: 9278,  mortes: 7021, online: true,  avatar: 'img/ranking/avatar-3.png' },
  { nome: 'ZeusMG',      classe: 'Magic Gladiator',  guild: 'Legion',    level: 9420,  kills: 8120,  mortes: 5210, online: true,  avatar: 'img/ranking/avatar-4.png' },
  { nome: 'SombraSM',    classe: 'Soul Master',      guild: 'Templarios',level: 9318,  kills: 7810,  mortes: 4402, online: false, avatar: 'img/ranking/avatar-5.png' },
  { nome: 'DarkLegend',  classe: 'Blade Knight',     guild: 'Ares',      level: 9105,  kills: 7344,  mortes: 6930, online: true,  avatar: 'img/ranking/avatar-6.png' },
  { nome: 'LordZeus',    classe: 'Dark Lord',        guild: 'DragonS',   level: 8977,  kills: 6980,  mortes: 3120, online: false, avatar: 'img/ranking/avatar-7.png' },
  { nome: 'ELFdivina',   classe: 'High Elf',         guild: 'Supremes',  level: 8840,  kills: 5410,  mortes: 2205, online: true,  avatar: 'img/ranking/avatar-8.png' },
  { nome: 'StrikerMG',   classe: 'Magic Gladiator',  guild: 'WarZone',   level: 8712,  kills: 6650,  mortes: 5880, online: true,  avatar: 'img/ranking/avatar-9.png' },
  { nome: 'Valkyrie',    classe: 'Muse Elf',         guild: 'Immortals', level: 8590,  kills: 4120,  mortes: 1980, online: false, avatar: 'img/ranking/avatar-10.png' },
  { nome: 'KnightRed',   classe: 'Blade Knight',     guild: 'MUZANO',    level: 8433,  kills: 6011,  mortes: 4321, online: true,  avatar: 'img/ranking/avatar-6.png' },
  { nome: 'Merlin',      classe: 'Soul Master',      guild: 'Legion',    level: 8302,  kills: 3988,  mortes: 2650, online: false, avatar: 'img/ranking/avatar-5.png' },
  { nome: 'Arwen',       classe: 'Muse Elf',         guild: 'EliteMu',   level: 8190,  kills: 2890,  mortes: 1720, online: true,  avatar: 'img/ranking/avatar-8.png' },
  { nome: 'Ragnar',      classe: 'Dark Lord',        guild: 'Ares',      level: 8044,  kills: 5544,  mortes: 3990, online: true,  avatar: 'img/ranking/avatar-7.png' },
  { nome: 'Tempest',     classe: 'Magic Gladiator',  guild: 'Warlords',  level: 7911,  kills: 4870,  mortes: 3302, online: false, avatar: 'img/ranking/avatar-9.png' },
  { nome: 'Nyx',         classe: 'Soul Master',      guild: 'Immortals', level: 7820,  kills: 3301,  mortes: 2911, online: true,  avatar: 'img/ranking/avatar-4.png' },
  { nome: 'Blaze',       classe: 'Blade Knight',     guild: 'DragonS',   level: 7702,  kills: 6120,  mortes: 6400, online: false, avatar: 'img/ranking/avatar-1.png' },
  { nome: 'Lyra',        classe: 'High Elf',         guild: 'Supremes',  level: 7655,  kills: 2410,  mortes: 1311, online: true,  avatar: 'img/ranking/avatar-3.png' },
  { nome: 'Kratos',      classe: 'Dark Lord',        guild: 'WarZone',   level: 7530,  kills: 5021,  mortes: 4110, online: true,  avatar: 'img/ranking/avatar-2.png' },
  { nome: 'Morgana',     classe: 'Soul Master',      guild: 'Templarios',level: 7418,  kills: 2988,  mortes: 2004, online: false, avatar: 'img/ranking/avatar-10.png' }
];
