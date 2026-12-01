/* MUZANO — Página Ranking */
(function () {
  const { icon, fmt, esc } = window.Muz;
  const POR_PAGINA = 10;
  const slug = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '-');

  const TIPOS = {
    geral: { col: 'Level', valor: j => j.level, ordem: (a, b) => b.level - a.level || b.kills - a.kills },
    pvp:   { col: 'Kills', valor: j => j.kills, ordem: (a, b) => b.kills - a.kills },
    pk:    { col: 'Mortes', valor: j => j.mortes, ordem: (a, b) => b.mortes - a.mortes },
    level: { col: 'Level', valor: j => j.level, ordem: (a, b) => b.level - a.level || a.nome.localeCompare(b.nome) }
  };

  let dados = [], tipo = 'geral', pagina = 1;
  const corpo = document.getElementById('rank-body');
  const pager = document.getElementById('rank-pager');
  const fClasse = document.getElementById('f-classe');
  const fBusca = document.getElementById('f-busca');

  function podio(lista) {
    const top = lista.slice().sort(TIPOS.geral.ordem).slice(0, 3);
    const ordemVisual = [1, 0, 2]; // 2º, 1º, 3º
    document.getElementById('podio').innerHTML = ordemVisual.map(i => {
      const j = top[i];
      if (!j) return '';
      return '<article class="frame podio-card p' + (i + 1) + '">' +
        '<img class="emblema" src="img/ranking/podio-' + (i + 1) + '.png" alt="' + (i + 1) + 'º lugar">' +
        '<h3>' + esc(j.nome) + '</h3>' +
        '<span class="lvl-pill">Level ' + fmt(j.level) + '</span>' +
        '<div class="podio-stats">' +
          '<div><b>' + icon('swords') + fmt(j.kills) + '</b><small>Kills</small></div>' +
          '<div><b>' + icon('skull') + fmt(j.mortes) + '</b><small>Mortes</small></div>' +
        '</div></article>';
    }).join('');
  }

  function render() {
    const t = TIPOS[tipo];
    const busca = fBusca.value.trim().toLowerCase();
    const classe = fClasse.value;
    // posição calculada no ranking completo do tipo, antes dos filtros
    const ordenado = dados.slice().sort(t.ordem).map((j, i) => Object.assign({ pos: i + 1 }, j));
    const filtrado = ordenado.filter(j => (!classe || j.classe === classe) && (!busca || j.nome.toLowerCase().includes(busca)));

    document.getElementById('col-valor').textContent = t.col;
    const paginas = Math.max(1, Math.ceil(filtrado.length / POR_PAGINA));
    if (pagina > paginas) pagina = paginas;
    const fatia = filtrado.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);

    corpo.innerHTML = fatia.length ? fatia.map(j =>
      '<tr>' +
        '<td class="c-pos">' + (j.pos <= 3 ? '<img class="medalha" src="img/ranking/medalha-' + j.pos + '.png" alt="' + j.pos + 'º">' : j.pos) + '</td>' +
        '<td class="c-av"><img src="' + esc(j.avatar) + '" alt="" loading="lazy"></td>' +
        '<td><span class="c-nome"><span class="dot' + (j.online ? ' dot--on' : '') + '" title="' + (j.online ? 'Online' : 'Offline') + '"></span>' + esc(j.nome) + '</span></td>' +
        '<td class="c-cls"><span class="classe classe--' + slug(j.classe) + '">' + esc(j.classe) + '</span></td>' +
        '<td class="c-guild">' + esc(j.guild) + '</td>' +
        '<td class="c-lvl">' + fmt(t.valor(j)) + '</td>' +
      '</tr>'
    ).join('') : '<tr><td colspan="6" class="vazio">Nenhum personagem encontrado.</td></tr>';

    pager.innerHTML = paginas > 1
      ? Array.from({ length: paginas }, (_, i) => '<button type="button" data-p="' + (i + 1) + '"' + (i + 1 === pagina ? ' class="is-active" aria-current="page"' : '') + '>' + (i + 1) + '</button>').join('')
      : '';
  }

  document.querySelectorAll('.rank-tab').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.rank-tab').forEach(x => { x.classList.remove('is-active'); x.setAttribute('aria-selected', 'false'); });
    b.classList.add('is-active'); b.setAttribute('aria-selected', 'true');
    tipo = b.dataset.tipo; pagina = 1; render();
  }));
  fClasse.addEventListener('change', () => { pagina = 1; render(); });
  fBusca.addEventListener('input', () => { pagina = 1; render(); });
  pager.addEventListener('click', e => {
    const b = e.target.closest('button[data-p]');
    if (b) { pagina = Number(b.dataset.p); render(); }
  });

  API.get('ranking').then(lista => {
    dados = lista;
    const classes = [...new Set(lista.map(j => j.classe))].sort();
    fClasse.insertAdjacentHTML('beforeend', classes.map(c => '<option>' + esc(c) + '</option>').join(''));
    podio(lista);
    render();
  });
})();
