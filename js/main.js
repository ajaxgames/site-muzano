/* ==========================================================
   MUZANO — Script comum a todas as páginas
   - menu (igual em todas as páginas) e rodapé
   - ícones SVG ( <i data-icon="nome"></i> )
   - utilitários: formatação, toast, modal, sessão
   ========================================================== */
(function () {
  'use strict';

  /* ---------------- Ícones ---------------- */
  const I = {
    home: '<path d="M3 11 12 3l9 8"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>',
    trophy: '<path d="M8 21h8M12 16.5V21M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a4 4 0 0 1-4 4M7 5H4v2a4 4 0 0 0 4 4"/>',
    cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.7 12.4a1.5 1.5 0 0 0 1.5 1.1h8.6a1.5 1.5 0 0 0 1.4-1.1L21 7H6"/>',
    news: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h4M7 16h4M14 12h3v4h-3z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M7 14h2M11 14h2M15 14h2M7 17.5h2M11 17.5h2"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 17v3h16v-3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    userplus: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M19 8v6M16 11h6"/>',
    play: '<path d="M7 4v16l13-8z" fill="currentColor" stroke="none"/>',
    users: '<circle cx="12" cy="8" r="3.5"/><circle cx="5" cy="10" r="2.5"/><circle cx="19" cy="10" r="2.5"/><path d="M6 20a6 6 0 0 1 12 0M1 19a4 4 0 0 1 5.5-3.7M23 19a4 4 0 0 0-5.5-3.7"/>',
    gem: '<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3 7.5 9 12 21l4.5-12L15 3"/>',
    versao: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 3v4.5M12 16.5V21M3 12h4.5M16.5 12H21M5.6 5.6l3.2 3.2M15.2 15.2l3.2 3.2M5.6 18.4l3.2-3.2M15.2 8.8l3.2-3.2"/>',
    exp: '<path d="M4.5 19C1.5 15 1.8 8.5 5.5 5M19.5 19c3-4 2.7-10.5-1-14"/><text x="12" y="15.2" font-size="8" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none" font-family="Arial,sans-serif">EXP</text>',
    megaphone: '<path d="M3 10v4h3l8 5V5l-8 5z"/><path d="M17 9a4 4 0 0 1 0 6M20 6a8 8 0 0 1 0 12"/>',
    chevronRight: '<path d="m9 6 6 6-6 6"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    swords: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2M14.5 6.5 18 3h3v3l-3.5 3.5M5 14l4 4M7 17l-3 3M3 19l2 2"/>',
    skull: '<path d="M12 3a8 8 0 0 0-8 8c0 3 1.5 4.5 3 5.5V20h10v-3.5c1.5-1 3-2.5 3-5.5a8 8 0 0 0-8-8z"/><circle cx="9" cy="11" r="1.6"/><circle cx="15" cy="11" r="1.6"/><path d="M10.5 20v-2M13.5 20v-2"/>',
    bars: '<path d="M5 20v-6M10 20V9M15 20v-8M20 20V4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    headset: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="2.5" y="13" width="4" height="6" rx="1.5"/><rect x="17.5" y="13" width="4" height="6" rx="1.5"/><path d="M20 19c0 1.5-2 2.5-5 2.5"/>',
    receipt: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
    crown: '<path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 11H5z"/><path d="M5 21h14"/>',
    coins: '<ellipse cx="9" cy="6.5" rx="6" ry="2.5"/><path d="M3 6.5v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4M3 10.5v4c0 1.4 2.7 2.5 6 2.5M3 14.5v3c0 1.4 2.7 2.5 6 2.5"/><ellipse cx="16" cy="14" rx="5" ry="2.2"/><path d="M11 14v4c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2v-4"/>',
    sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    hourglass: '<path d="M6 2h12M6 22h12M7 2l10 10L7 22M17 2 7 12l10 10"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8S10 3 7.5 4 9 8 12 8zm0 0s2-5 4.5-4S15 8 12 8z"/>',
    pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
    list: '<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01" stroke-width="3"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M16 7l3 3M14 9l2 2"/>',
    check: '<path d="M5 12.5 10 17 19 7"/>',
    monitor: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    refresh: '<path d="M21 12a9 9 0 0 1-15.5 6.2M3 12A9 9 0 0 1 18.5 5.8M18.5 2v4h-4M5.5 22v-4h4"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    layers: '<rect x="3" y="4" width="8" height="7" rx="1"/><rect x="3" y="13" width="8" height="7" rx="1"/><path d="M14 6h7M14 9h5M14 15h7M14 18h5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    grid: '<rect x="3.5" y="3.5" width="4" height="4"/><rect x="10" y="3.5" width="4" height="4"/><rect x="16.5" y="3.5" width="4" height="4"/><rect x="3.5" y="10" width="4" height="4"/><rect x="10" y="10" width="4" height="4"/><rect x="16.5" y="10" width="4" height="4"/><rect x="3.5" y="16.5" width="4" height="4"/><rect x="10" y="16.5" width="4" height="4"/><rect x="16.5" y="16.5" width="4" height="4"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    stop: '<rect x="5" y="5" width="14" height="14" fill="currentColor" stroke="none"/>',
    windows: '<path fill="currentColor" stroke="none" d="M3 5.5 10.5 4.5v7H3zM11.5 4.3 21 3v8.5h-9.5zM3 12.5h7.5v7L3 18.5zM11.5 12.5H21V21l-9.5-1.3z"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="1"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    ram: '<rect x="2" y="7" width="20" height="10" rx="1"/><path d="M6 17v3M10 17v3M14 17v3M18 17v3M6 10v4M10 10v4M14 10v4M18 10v4"/>',
    gpu: '<rect x="2" y="6" width="20" height="12" rx="1"/><circle cx="9" cy="12" r="3"/><path d="M15 10h4M15 14h4M4 18v2"/>',
    disk: '<path d="M4 14 6.5 5h11L20 14v5H4z"/><path d="M4 14h16M16 16.5h.01"/>',
    discord: '<path fill="currentColor" stroke="none" d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.6 1.3a18.4 18.4 0 0 0-5.6 0L8.6 3a19.7 19.7 0 0 0-4.9 1.5C.6 9.1-.3 13.7.1 18.2a19.9 19.9 0 0 0 6 3l1.3-2.1a12.9 12.9 0 0 1-2-1l.5-.4a14.2 14.2 0 0 0 12.2 0l.5.4a12.9 12.9 0 0 1-2 1l1.3 2.1a19.8 19.8 0 0 0 6-3c.5-5.2-.9-9.8-3.6-13.8zM8 15.5c-1.2 0-2.2-1.1-2.2-2.4S6.8 10.7 8 10.7s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01" stroke-width="3"/>',
    youtube: '<path fill="currentColor" stroke="none" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1z"/>',
    facebook: '<path fill="currentColor" stroke="none" d="M14 8.5V6.6c0-.9.6-1.1 1-1.1h2.6V1.6H14c-4 0-4.9 3-4.9 4.9v2H6.8v4h2.3v9.9H14v-9.9h3.3l.4-4z"/>',
    whatsapp: '<path d="M3 21l1.6-4.7A9 9 0 1 1 8 19.6z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 1c-1.2-.5-2.3-1.6-2.9-2.9l1-1-1-2z"/>'
  };

  function icon(nome, cls) {
    const p = I[nome];
    if (!p) return '';
    return '<svg class="ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }

  function hydrateIcons(raiz) {
    (raiz || document).querySelectorAll('i[data-icon]').forEach(el => {
      el.outerHTML = icon(el.dataset.icon, el.className);
    });
  }

  /* ---------------- Utilitários ---------------- */
  const fmt = n => Number(n).toLocaleString('pt-BR');
  const brl = v => Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

  function parseData(iso) {
    const [d, h] = String(iso).split('T');
    const [a, m, dia] = d.split('-').map(Number);
    const [hh, mm] = (h || '00:00').split(':').map(Number);
    return { ano: a, mes: m, dia, hora: hh, min: mm };
  }
  const pad = n => String(n).padStart(2, '0');
  function dataCurta(iso) { const d = parseData(iso); return pad(d.dia) + '/' + pad(d.mes) + '/' + d.ano; }
  function dataLonga(iso) { const d = parseData(iso); return d.dia + ' de ' + MESES[d.mes - 1] + ' de ' + d.ano + ' – ' + pad(d.hora) + ':' + pad(d.min); }

  /* ---------------- Sessão (demonstração) ---------------- */
  const SESSAO = 'muzano_sessao';
  function sessao() {
    try { return JSON.parse(localStorage.getItem(SESSAO)); } catch (e) { return null; }
  }
  function setSessao(v) {
    try { v ? localStorage.setItem(SESSAO, JSON.stringify(v)) : localStorage.removeItem(SESSAO); } catch (e) { /* sem storage */ }
  }

  /* ---------------- Menu ---------------- */
  const NAV_ESQ = [
    { id: 'inicio', label: 'Início', href: 'index.html', icon: 'home' },
    { id: 'noticias', label: 'Notícias', href: 'noticias.html', icon: 'news' }
  ];
  const NAV_DIR = [
    { id: 'download', label: 'Download', href: 'download.html', icon: 'download' },
    { id: 'conta', label: 'Criar Conta', href: 'conta.html', icon: 'userplus', destaque: true }
  ];

  function navLinks(lista, atual) {
    return lista.map(l =>
      '<a class="nav-link' + (l.id === atual ? ' is-active' : '') + (l.destaque ? ' nav-link--conta' : '') + '" href="' + l.href + '"' +
      (l.id === atual ? ' aria-current="page"' : '') + '>' + icon(l.icon) + '<span>' + l.label + '</span></a>'
    ).join('');
  }

  function renderHeader() {
    const alvo = document.getElementById('site-header');
    if (!alvo) return;
    const atual = document.body.dataset.nav || document.body.dataset.page;
    alvo.outerHTML =
      '<header class="topbar">' +
        '<div class="topbar-bar">' +
          '<button class="nav-toggle" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu-principal">' + icon('menu') + '</button>' +
          '<nav class="nav" id="menu-principal" aria-label="Menu principal">' +
            '<div class="nav-group nav-group--left">' + navLinks(NAV_ESQ, atual) + '</div>' +
            '<div class="nav-gap" aria-hidden="true"></div>' +
            '<div class="nav-group nav-group--right">' + navLinks(NAV_DIR, atual) + '</div>' +
          '</nav>' +
          '<a class="nav-conta-mobile" href="conta.html" aria-label="Criar Conta">' + icon('userplus') + '</a>' +
        '</div>' +
        '<a class="brand" href="index.html" aria-label="Muzano — página inicial"><img src="img/logo-menu.png" alt="Muzano" width="720" height="505"></a>' +
      '</header>' +
      '<div class="nav-backdrop" hidden></div>';

    const btn = document.querySelector('.nav-toggle');
    const backdrop = document.querySelector('.nav-backdrop');
    const abrir = on => {
      document.body.classList.toggle('menu-aberto', on);
      btn.setAttribute('aria-expanded', on ? 'true' : 'false');
      btn.setAttribute('aria-label', on ? 'Fechar menu' : 'Abrir menu');
      btn.innerHTML = icon(on ? 'x' : 'menu');
      backdrop.hidden = !on;
    };
    btn.addEventListener('click', () => abrir(!document.body.classList.contains('menu-aberto')));
    backdrop.addEventListener('click', () => abrir(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') abrir(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 1100) abrir(false); });
  }

  /* ---------------- Rodapé ---------------- */
  function renderFooter() {
    const alvo = document.getElementById('site-footer');
    if (!alvo) return;
    const s = (window.MUZANO_DATA || {}).servidor || {};
    const d = s.discord || { nome: 'Comunidade Muzano', convite: '#', membros: 0, online: 0 };
    const redes = (s.redes || []).map(r =>
      '<a class="social" href="' + esc(r.url) + '" target="_blank" rel="noopener" aria-label="' + esc(r.nome) + '" title="' + esc(r.nome) + '">' + icon(r.rede) + '</a>'
    ).join('');
    const links = NAV_ESQ.concat(NAV_DIR).map(l => '<li><a href="' + l.href + '">' + l.label + '</a></li>').join('');

    alvo.outerHTML =
      '<div class="page-end" aria-hidden="true"><img src="img/ui/emblema-z.png" alt="" width="110" height="74"></div>' +
      '<footer class="footer">' +
        '<div class="container footer-grid">' +
          '<div class="footer-brand">' +
            '<a href="index.html" class="footer-logo"><img src="img/logo-menu.png" alt="Muzano" width="720" height="505" loading="lazy"></a>' +
            '<p>Servidor clássico de MU Online. Experiência ' + esc(s.experiencia || '400x') + ', drop ' + esc(s.drop || '40%') + ' e level máximo ' + fmt(s.levelMaximo || 100000) + ', sem reset.</p>' +
            '<div class="socials">' + redes + '</div>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Navegação</h4><ul>' + links + '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Servidor</h4>' +
            '<ul class="footer-info">' +
              '<li><span>Experiência</span><b>' + esc(s.experiencia || '400x') + '</b></li>' +
              '<li><span>Drop</span><b>' + esc(s.drop || '40%') + '</b></li>' +
              '<li><span>Level máximo</span><b>' + fmt(s.levelMaximo || 100000) + '</b></li>' +
              '<li><span>Reset</span><b>Sem reset</b></li>' +
            '</ul>' +
          '</div>' +
          '<div class="discord-card">' +
            '<div class="discord-top">' +
              '<span class="discord-ico">' + icon('discord') + '</span>' +
              '<div><strong>' + esc(d.nome) + '</strong><small>Servidor oficial no Discord</small></div>' +
            '</div>' +
            (d.online || d.membros ? '<div class="discord-stats">' +
              (d.online ? '<span><i class="dot dot--on"></i>' + fmt(d.online) + ' online</span>' : '') +
              (d.membros ? '<span><i class="dot"></i>' + fmt(d.membros) + ' membros</span>' : '') +
            '</div>' : '') +
            '<p>Tire dúvidas, encontre party e fique por dentro das novidades.</p>' +
            '<a class="btn btn--discord" href="' + esc(d.convite) + '" target="_blank" rel="noopener">' + icon('discord') + 'Entrar no Discord</a>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<div class="container">' +
            '<span>© ' + new Date().getFullYear() + ' MUZANO. Todos os direitos reservados.</span>' +
            '<span>MU Online é marca registrada da Webzen Inc. Este é um servidor privado sem vínculo com a Webzen.</span>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  /* ---------------- Toast ---------------- */
  function toast(msg, tipo) {
    let box = document.querySelector('.toasts');
    if (!box) { box = document.createElement('div'); box.className = 'toasts'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
    const t = document.createElement('div');
    t.className = 'toast' + (tipo ? ' toast--' + tipo : '');
    t.innerHTML = icon(tipo === 'erro' ? 'info' : 'check') + '<span>' + msg + '</span>';
    box.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 3800);
  }

  /* ---------------- Modal ---------------- */
  function modal(opts) {
    fecharModal();
    const m = document.createElement('div');
    m.className = 'modal';
    m.innerHTML =
      '<div class="modal-box frame" role="dialog" aria-modal="true" aria-labelledby="modal-titulo">' +
        '<button class="modal-x" type="button" aria-label="Fechar">' + icon('x') + '</button>' +
        '<h3 class="modal-titulo" id="modal-titulo">' + (opts.titulo || '') + '</h3>' +
        '<div class="modal-corpo">' + (opts.html || '') + '</div>' +
      '</div>';
    document.body.appendChild(m);
    document.body.classList.add('modal-aberto');
    const fechar = () => fecharModal();
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('.modal-x') || e.target.closest('[data-fechar]')) fechar(); });
    document.addEventListener('keydown', escModal);
    requestAnimationFrame(() => m.classList.add('show'));
    const foco = m.querySelector('input, button:not(.modal-x), a');
    (foco || m.querySelector('.modal-x')).focus();
    if (opts.aoAbrir) opts.aoAbrir(m.querySelector('.modal-box'));
    return m;
  }
  function escModal(e) { if (e.key === 'Escape') fecharModal(); }
  function fecharModal() {
    const m = document.querySelector('.modal');
    if (!m) return;
    m.remove();
    document.body.classList.remove('modal-aberto');
    document.removeEventListener('keydown', escModal);
  }

  /* ---------------- Exporta ---------------- */
  window.Muz = { icon, hydrateIcons, fmt, brl, esc, pad, parseData, dataCurta, dataLonga, MESES, toast, modal, fecharModal, sessao, setSessao };

  renderHeader();
  renderFooter();
  hydrateIcons();
  // Na pagina inicial, o logo e o "Inicio" nao recarregam a pagina: so sobem para o topo.
  if (document.body.dataset.page === 'inicio') {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href="index.html"]');
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (document.body.classList.contains('menu-aberto')) document.querySelector('.nav-toggle').click();
    });
  }
  // So mostra a pagina quando o fundo ja carregou (evita a piscada ao trocar de pagina).
  (function mostrar() {
    const html = document.documentElement;
    let feito = false;
    const pronto = () => { if (feito) return; feito = true; requestAnimationFrame(() => html.classList.remove('carregando')); };
    const img = new Image();
    img.onload = img.onerror = pronto;
    img.src = 'img/bg.jpg';
    if (img.complete) pronto();
    setTimeout(pronto, 1200);
  })();
})();
