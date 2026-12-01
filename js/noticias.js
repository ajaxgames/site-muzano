/* MUZANO — Notícias (lista em noticias.html e notícia aberta em noticia.html) */
(function () {
  const { icon, esc, dataCurta, dataLonga, parseData, MESES, toast } = window.Muz;
  const ROTULO = { evento: 'Evento', promocao: 'Promoção', atualizacao: 'Atualização', novidade: 'Novidade' };
  const pagina = document.body.dataset.page; // 'noticias' | 'noticia'
  const idAberto = new URLSearchParams(location.search).get('id');
  const link = n => 'noticia.html?id=' + encodeURIComponent(n.id);
  const badge = n => '<span class="badge badge--' + esc(n.categoria) + '">' + (ROTULO[n.categoria] || 'Notícia') + '</span>';

  let todas = [];
  let tipoAtual = 'noticia';

  /* ---------- Lateral: abas + meses ---------- */
  function renderLateral() {
    const lista = todas.filter(n => n.tipo === tipoAtual);
    const grupos = [];
    lista.forEach(n => {
      const d = parseData(n.data);
      const chave = d.ano + '-' + d.mes;
      let g = grupos.find(x => x.chave === chave);
      if (!g) { g = { chave, nome: MESES[d.mes - 1] + ' ' + d.ano, itens: [] }; grupos.push(g); }
      g.itens.push(n);
    });
    const box = document.getElementById('nt-meses');
    box.innerHTML = grupos.length ? grupos.map((g, i) =>
      '<div class="nt-mes">' +
        '<button class="nt-mes-btn" type="button" aria-expanded="true" aria-controls="mes-' + i + '">' + icon('calendar') +
          '<span>' + esc(g.nome) + ' (' + g.itens.length + ')</span>' + icon('chevronDown') + '</button>' +
        '<ul class="nt-mes-lista" id="mes-' + i + '">' + g.itens.map(n =>
          '<li><a class="nt-item' + (n.id === idAberto ? ' is-active' : '') + '" href="' + link(n) + '"' + (n.id === idAberto ? ' aria-current="page"' : '') + '>' +
            '<img src="' + esc(n.thumb) + '" alt="" loading="lazy">' +
            '<span>' + badge(n) + '<strong>' + esc(n.titulo) + '</strong><small>' + icon('calendar') + dataCurta(n.data) + '</small></span>' +
          '</a></li>').join('') +
        '</ul></div>'
    ).join('') : '<p class="vazio">Nada por aqui ainda.</p>';
  }

  document.querySelectorAll('.nt-tab').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.nt-tab').forEach(x => { x.classList.remove('is-active'); x.setAttribute('aria-selected', 'false'); });
    b.classList.add('is-active'); b.setAttribute('aria-selected', 'true');
    tipoAtual = b.dataset.tipo;
    renderLateral();
    if (pagina === 'noticias') renderLista();
  }));
  document.getElementById('nt-meses').addEventListener('click', e => {
    const b = e.target.closest('.nt-mes-btn');
    if (!b) return;
    const aberto = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', aberto ? 'false' : 'true');
    document.getElementById(b.getAttribute('aria-controls')).hidden = aberto;
  });

  /* ---------- Lista (noticias.html) ---------- */
  function renderLista() {
    const lista = todas.filter(n => n.tipo === tipoAtual);
    const alvo = document.getElementById('nt-conteudo');
    document.getElementById('migalha-atual').textContent = tipoAtual === 'patch' ? 'Patch Notes' : 'Notícias';
    document.getElementById('t-pag').innerHTML = tipoAtual === 'patch'
      ? '<span class="txt-silver">Patch </span><span class="txt-red">Notes</span>'
      : '<span class="txt-silver">Últimas </span><span class="txt-red">Notícias</span>';
    document.getElementById('nt-sub').textContent = tipoAtual === 'patch'
      ? 'Todas as atualizações e correções aplicadas no servidor.'
      : 'Fique por dentro de tudo o que acontece no MUZANO.';
    if (!lista.length) { alvo.innerHTML = '<p class="vazio">Nenhuma publicação.</p>'; return; }
    const [d, ...resto] = lista;
    alvo.innerHTML =
      '<a class="nt-destaque" href="' + link(d) + '">' +
        '<img src="' + esc(d.banner || d.destaque || d.thumb) + '" alt="">' +
        '<div class="nt-destaque-txt">' + badge(d) +
          '<h2>' + esc(d.titulo) + '</h2>' +
          '<div class="nt-meta"><span>' + icon('crown') + esc(d.autor) + '</span><span>' + icon('calendar') + dataCurta(d.data) + '</span></div>' +
          '<p>' + esc(d.resumo) + '</p>' +
          '<span class="ler-mais">Ler notícia ' + icon('chevronRight') + '</span>' +
        '</div>' +
      '</a>' +
      '<div class="nt-lista">' + resto.map(n =>
        '<a class="nt-card" href="' + link(n) + '">' +
          '<img src="' + esc(n.thumb) + '" alt="" loading="lazy">' +
          '<div>' + badge(n) + '<h3>' + esc(n.titulo) + '</h3><p>' + esc(n.resumo) + '</p>' +
            '<div class="nt-meta"><span>' + icon('calendar') + dataCurta(n.data) + '</span><span class="ler-mais">Ler mais ' + icon('chevronRight') + '</span></div>' +
          '</div>' +
        '</a>').join('') + '</div>';
  }

  /* ---------- Notícia aberta (noticia.html) ---------- */
  function bloco(b) {
    switch (b.tipo) {
      case 'paragrafo':
        return '<p>' + b.texto + '</p>';
      case 'secao':
        return '<div class="art-sec' + (b.imagem ? ' com-img' : '') + '">' +
          '<div><h3>' + icon(b.icone || 'info') + esc(b.titulo) + '</h3><p>' + b.texto + '</p></div>' +
          (b.imagem ? '<figure><img src="' + esc(b.imagem) + '" alt="' + esc(b.legenda || '') + '" loading="lazy">' + (b.legenda ? '<figcaption>' + esc(b.legenda) + '</figcaption>' : '') + '</figure>' : '') +
        '</div>';
      case 'periodo':
        return '<div class="art-bloco"><h3>' + icon('calendar') + 'Período do evento</h3><ul class="periodo">' +
          '<li>' + icon('play', 'i-ini') + '<span><strong>Início:</strong> ' + esc(b.inicio) + '</span></li>' +
          '<li>' + icon('stop', 'i-fim') + '<span><strong>Término:</strong> ' + esc(b.termino) + '</span></li>' +
          (b.mapas ? '<li>' + icon('pin', 'i-map') + '<span><strong>Mapas:</strong> ' + esc(b.mapas) + '</span></li>' : '') +
        '</ul></div>';
      case 'recompensas':
        return '<div class="art-bloco"><h3>' + icon('gift') + 'Recompensas</h3>' + (b.texto ? '<p style="margin:0">' + esc(b.texto) + '</p>' : '') +
          '<div class="recompensas">' + b.itens.map(it => '<div class="recompensa"><img src="' + esc(it.imagem) + '" alt="" loading="lazy"><span>' + esc(it.nome) + '</span></div>').join('') + '</div></div>';
      case 'lista':
        return '<div class="art-bloco"><h3>' + icon(b.icone || 'list') + esc(b.titulo) + '</h3><ul class="art-lista">' + b.itens.map(i => '<li>' + esc(i) + '</li>').join('') + '</ul></div>';
      default:
        return '';
    }
  }

  function renderArtigo() {
    const art = document.getElementById('artigo');
    const n = todas.find(x => x.id === idAberto) || todas[0];
    if (!n) { art.innerHTML = '<p class="vazio">Notícia não encontrada.</p>'; return; }
    tipoAtual = n.tipo;
    document.querySelectorAll('.nt-tab').forEach(b => { const on = b.dataset.tipo === n.tipo; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
    document.title = n.titulo + ' — Muzano 97D';

    const i = n.titulo.indexOf(':');
    const titulo = i > -1
      ? '<span class="txt-silver">' + esc(n.titulo.slice(0, i + 1)) + ' </span><span class="txt-red">' + esc(n.titulo.slice(i + 1).trim()) + '</span>'
      : '<span class="txt-silver">' + esc(n.titulo) + '</span>';
    const relacionadas = todas.filter(x => x.id !== n.id).slice(0, 3);

    art.innerHTML =
      '<nav class="migalha" aria-label="Você está em">' +
        '<a class="home" href="index.html">' + icon('home') + 'Início</a>' + icon('chevronRight') +
        '<a href="noticias.html">Notícias</a>' + icon('chevronRight') + '<b>' + esc(n.titulo) + '</b>' +
      '</nav>' +
      '<header class="art-cab">' + badge(n) +
        '<h1 class="art-titulo">' + titulo + '</h1>' +
        '<div class="art-linha">' +
          '<span class="autor">' + icon('crown') + esc(n.autor) + '</span>' +
          '<span class="data">' + icon('calendar') + dataLonga(n.data) + '</span>' +
          '<a class="btn btn--dark btn--sm" href="noticias.html">' + icon('arrowLeft') + 'Voltar</a>' +
        '</div>' +
      '</header>' +
      (n.banner ? '<div class="art-banner"><img src="' + esc(n.banner) + '" alt=""></div>' : '<div style="height:20px"></div>') +
      '<div class="art-corpo">' + (n.conteudo || []).map(bloco).join('') + '</div>' +
      '<div class="art-acoes">' +
        '<button class="btn-orn btn-orn--prata btn-orn--sm" type="button" id="compartilhar">' + icon('share') + 'Compartilhar</button>' +
        '<a class="btn-orn btn-orn--sm" href="noticias.html">' + icon('list') + 'Ver todas</a>' +
      '</div>' +
      (relacionadas.length ? '<h3 class="sec-title sec-title--red">' + icon('link') + 'Notícias relacionadas</h3>' +
        '<div class="relacionadas">' + relacionadas.map(r =>
          '<a class="rel-card" href="' + link(r) + '"><img src="' + esc(r.thumb) + '" alt="" loading="lazy">' +
          '<span>' + badge(r) + '<strong>' + esc(r.titulo) + '</strong><small>' + dataCurta(r.data) + '</small></span></a>').join('') + '</div>' : '');

    document.getElementById('compartilhar').addEventListener('click', async () => {
      const dados = { title: n.titulo, text: n.resumo, url: location.href };
      try {
        if (navigator.share) { await navigator.share(dados); return; }
        await navigator.clipboard.writeText(location.href);
        toast('Link copiado!');
      } catch (e) { /* cancelado */ }
    });
  }

  API.get('noticias').then(lista => {
    todas = lista.slice().sort((a, b) => b.data.localeCompare(a.data));
    if (pagina === 'noticia') renderArtigo(); else renderLista();
    renderLateral();
  });
})();
