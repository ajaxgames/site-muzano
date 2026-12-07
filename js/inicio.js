/* MUZANO — Página Início */
(function () {
  const { icon, fmt, esc, dataCurta } = window.Muz;

  // Estatísticas do servidor
  API.get('servidor').then(s => {
    document.getElementById('stat-level').textContent = fmt(s.levelMaximo);
    document.getElementById('stat-reset').textContent = s.reset ? 'Com reset' : 'Sem reset';
    document.getElementById('stat-exp').textContent = s.experiencia;
    document.getElementById('stat-drop').textContent = s.drop;
  });

  // Contagem regressiva da inauguração (data em data/servidor.js -> inauguracao)
  API.get('servidor').then(s => {
    const alvo = s.inauguracao ? new Date(s.inauguracao).getTime() : NaN;
    const box = document.getElementById('contagem');
    if (!box) return;
    const el = id => document.getElementById(id);
    const dois = n => String(n).padStart(2, '0');
    if (isNaN(alvo)) { box.classList.add('inaug--breve'); return; }
    const d = new Date(alvo);
    const partes = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', weekday: 'long' }).formatToParts(d)
      .reduce((o, p) => (o[p.type] = p.value, o), {});
    el('cd-data').textContent = 'Abertura ' + partes.weekday + ', ' + partes.day + '/' + partes.month + '/' + partes.year + ' às ' + partes.hour + 'h' + (partes.minute !== '00' ? partes.minute : '') + ' (horário de Brasília)';
    const tique = () => {
      let r = Math.floor((alvo - Date.now()) / 1000);
      if (r <= 0) {
        box.classList.add('inaug--aberto');
        ['cd-d', 'cd-h', 'cd-m', 'cd-s'].forEach(i => el(i).textContent = '00');
        el('cd-data').textContent = 'O servidor está ONLINE! Baixe o jogo e venha jogar.';
        clearInterval(timer);
        return;
      }
      el('cd-d').textContent = dois(Math.floor(r / 86400)); r %= 86400;
      el('cd-h').textContent = dois(Math.floor(r / 3600)); r %= 3600;
      el('cd-m').textContent = dois(Math.floor(r / 60));
      el('cd-s').textContent = dois(r % 60);
    };
    const timer = setInterval(tique, 1000);
    tique();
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
})();
