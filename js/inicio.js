/* MUZANO — Página Início */
(function () {
  const { icon, fmt, esc, dataCurta } = window.Muz;

  // Estatísticas do servidor
  API.get('servidor').then(s => {
    document.getElementById('stat-level').textContent = fmt(s.levelMaximo);
    document.getElementById('stat-reset').textContent = s.reset ? 'Com reset' : 'Sem reset';
    document.getElementById('stat-exp').textContent = s.experiencia;
    document.getElementById('stat-drop').textContent = s.drop;
    document.getElementById('stat-versao').textContent = s.versao;
  });

  // Carrossel de destaques + notícias curtas
  Promise.all([API.get('noticias'), API.get('noticiasHome')]).then(([noticias, curtas]) => {
    const destaques = noticias.slice(0, 3);
    const slider = document.getElementById('slider');
    const ROTULO = { evento: 'Evento Especial', promocao: 'Promoção', atualizacao: 'Atualização', novidade: 'Novidade' };

    slider.innerHTML = destaques.map((n, i) => {
      // primeira palavra(s) brancas e o resto dourado, como na referência
      const partes = n.titulo.replace(':', '').split(' ');
      const corte = Math.ceil(partes.length / 2);
      return '<a class="slide' + (i === 0 ? ' is-active' : '') + '" href="noticia.html?id=' + encodeURIComponent(n.id) + '" aria-label="' + esc(n.titulo) + '">' +
        '<div class="slide-img"><img src="' + esc(n.destaque || n.thumb) + '" alt=""></div>' +
        '<div class="slide-txt">' +
          '<span class="slide-tag">' + (ROTULO[n.categoria] || 'Notícia') + '</span>' +
          '<h3>' + esc(partes.slice(0, corte).join(' ')) + '<span>' + esc(partes.slice(corte).join(' ')) + '</span></h3>' +
          '<p>' + esc(n.resumo) + '</p>' +
        '</div></a>';
    }).join('') +
      '<div class="slider-dots">' + destaques.map((n, i) => '<button type="button" aria-label="Destaque ' + (i + 1) + '"' + (i === 0 ? ' class="is-active"' : '') + '></button>').join('') + '</div>';

    const slides = slider.querySelectorAll('.slide');
    const dots = slider.querySelectorAll('.slider-dots button');
    let atual = 0, timer;
    const ir = i => {
      slides[atual].classList.remove('is-active'); dots[atual].classList.remove('is-active');
      atual = (i + slides.length) % slides.length;
      slides[atual].classList.add('is-active'); dots[atual].classList.add('is-active');
    };
    const auto = () => { clearInterval(timer); timer = setInterval(() => ir(atual + 1), 6000); };
    dots.forEach((d, i) => d.addEventListener('click', () => { ir(i); auto(); }));
    slider.addEventListener('mouseenter', () => clearInterval(timer));
    slider.addEventListener('mouseleave', auto);
    auto();

    document.getElementById('news-mini').innerHTML = curtas.map(n =>
      '<a href="' + esc(n.link) + '"><img src="' + esc(n.thumb) + '" alt="" loading="lazy">' +
      '<span><strong>' + esc(n.titulo) + '</strong><small>' + dataCurta(n.data) + '</small></span></a>'
    ).join('');
  });

  // Top 5 do ranking
  API.get('ranking').then(lista => {
    const top = lista.slice().sort((a, b) => b.level - a.level).slice(0, 5);
    document.getElementById('rank-mini').innerHTML = top.map((j, i) =>
      '<tr>' +
        '<td>' + (i < 3 ? '<img class="medalha" src="img/ranking/medalha-' + (i + 1) + '.png" alt="' + (i + 1) + 'º">' : (i + 1)) + '</td>' +
        '<td><span class="jog"><img src="' + esc(j.avatar) + '" alt="" loading="lazy">' + esc(j.nome) + '</span></td>' +
        '<td class="cls">' + esc(j.classe) + '</td>' +
        '<td>' + fmt(j.level) + '</td>' +
      '</tr>'
    ).join('');
  });
})();
