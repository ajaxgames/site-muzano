/* MUZANO — Eventos: relógio do servidor e contagens regressivas */
(function () {
  const { icon, fmt, esc, pad } = window.Muz;
  const DIA = 86400;
  const DIAS_SEMANA = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  let FUSO = 'America/Sao_Paulo';
  let eventos = [];

  // Hora atual no fuso do servidor: { dow, segs (desde 00:00), texto }
  function agoraServidor() {
    const partes = new Intl.DateTimeFormat('en-US', {
      timeZone: FUSO, hourCycle: 'h23', weekday: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit'
    }).formatToParts(new Date());
    const v = t => (partes.find(p => p.type === t) || {}).value;
    const h = Number(v('hour')) % 24, m = Number(v('minute')), s = Number(v('second'));
    return { dow: DIAS_SEMANA[v('weekday')], segs: h * 3600 + m * 60 + s, texto: pad(h) + ':' + pad(m) + ':' + pad(s) };
  }
  const paraSegs = hhmm => { const [h, m] = hhmm.split(':').map(Number); return h * 3600 + m * 60; };

  // Todas as ocorrências (ainda não encerradas) de um evento, de ontem até daqui a 7 dias.
  // t = segundos até começar (<= 0 = já começou), fim = segundos até terminar.
  function ocorrencias(ev, agora) {
    const lista = [];
    for (let d = -1; d <= 7; d++) {
      const dow = (agora.dow + d + 7) % 7;
      if (ev.dias && !ev.dias.includes(dow)) continue;
      ev.horarios.forEach(h => {
        const t = d * DIA + paraSegs(h) - agora.segs;
        const fim = t + ev.duracao * 60;
        if (fim > 0) lista.push({ ev, t, fim, hora: h, dia: d });
      });
    }
    return lista.sort((a, b) => a.t - b.t);
  }

  function formatar(segs) {
    segs = Math.max(0, Math.floor(segs));
    const d = Math.floor(segs / DIA);
    const h = Math.floor((segs % DIA) / 3600), m = Math.floor((segs % 3600) / 60), s = segs % 60;
    return (d ? d + 'd ' : '') + pad(h) + ':' + pad(m) + ':' + pad(s);
  }

  function montarCards() {
    document.getElementById('ev-grid').innerHTML = eventos.map(ev =>
      '<article class="frame ev-card" id="ev-' + esc(ev.id) + '">' +
        '<div class="ev-card-head"><h3>' + esc(ev.nome) + '</h3><span class="ao-vivo" hidden>Ao vivo</span></div>' +
        '<div class="ev-body">' +
          '<img src="' + esc(ev.imagem) + '" alt="" loading="lazy">' +
          '<ul class="ev-info">' +
            '<li>' + icon('calendar') + '<span>' + esc(ev.frequencia) + '</span></li>' +
            '<li>' + icon('hourglass') + '<span>Duração: ' + ev.duracao + ' minutos</span></li>' +
            '<li>' + icon('bars') + '<span>Level mínimo: ' + fmt(ev.levelMinimo) + '+</span></li>' +
            '<li>' + icon('gift') + '<span><b>Recompensas:</b>' + esc(ev.recompensas) + '</span></li>' +
          '</ul>' +
        '</div>' +
        '<div class="ev-prox"><small>Próximo em:</small><b>--:--:--</b></div>' +
      '</article>'
    ).join('');
  }

  function tick() {
    const agora = agoraServidor();
    document.getElementById('relogio').textContent = agora.texto;

    const todas = [];
    eventos.forEach(ev => {
      const occ = ocorrencias(ev, agora);
      todas.push(...occ);
      const card = document.getElementById('ev-' + ev.id);
      if (!card || !occ.length) return;
      const o = occ[0];
      const live = o.t <= 0;
      const caixa = card.querySelector('.ev-prox');
      caixa.classList.toggle('live', live);
      caixa.querySelector('small').innerHTML = live ? icon('play') + 'Em andamento' : 'Próximo em:';
      caixa.querySelector('b').textContent = formatar(live ? o.fim : o.t);
      card.querySelector('.ao-vivo').hidden = !live;
    });

    // Próximo evento a começar (ignora os que já estão em andamento)
    const prox = todas.filter(o => o.t > 0).sort((a, b) => a.t - b.t)[0];
    if (prox) {
      const ev = prox.ev;
      const nomeEl = document.getElementById('pe-nome');
      if (nomeEl.dataset.id !== ev.id) {
        nomeEl.dataset.id = ev.id;
        const partes = ev.nome.split(' ');
        const ult = partes.pop();
        nomeEl.innerHTML = (partes.length ? '<span class="txt-silver">' + esc(partes.join(' ')) + ' </span>' : '') + '<span class="txt-gold">' + esc(ult) + '</span>';
        document.getElementById('pe-desc').textContent = ev.descricao || '';
        document.getElementById('pe-img').src = ev.destaque || ev.imagem;
      }
      const total = Math.floor(prox.t);
      const horas = Math.floor(total / 3600);
      document.getElementById('pe-h').textContent = pad(horas);
      document.getElementById('pe-m').textContent = pad(Math.floor((total % 3600) / 60));
      document.getElementById('pe-s').textContent = pad(total % 60);
    }

    // Agenda: uma linha por evento, ordenada pelo próximo horário
    const agenda = eventos.map(ev => todas.find(o => o.ev === ev)).filter(Boolean).sort((a, b) => a.t - b.t);
    document.getElementById('agenda').innerHTML = agenda.map(o => {
      const live = o.t <= 0;
      const h = o.ev.horarios;
      return '<tr' + (live ? ' class="is-live"' : '') + '>' +
        '<td class="a-hora">' + o.hora + (live ? '<span class="a-dia c-green">ao vivo</span>' : o.dia === 1 ? '<span class="a-dia">amanhã</span>' : '') + '</td>' +
        '<td class="a-ev"><span><img src="' + esc(o.ev.icone) + '" alt="">' + esc(o.ev.nome) + '</span></td>' +
        '<td class="a-freq">' + esc(o.ev.frequencia) + '<span class="a-dia">' + h[0] + ', ' + h[1] + ' … ' + h[h.length - 1] + '</span></td>' +
        '<td>' + o.ev.duracao + ' min</td>' +
        '<td>' + fmt(o.ev.levelMinimo) + '+</td>' +
        '<td class="a-rec">' + esc(o.ev.recompensas) + '</td>' +
      '</tr>';
    }).join('');
  }

  Promise.all([API.get('eventos'), API.get('servidor').catch(() => ({}))]).then(([lista, s]) => {
    if (s && s.fuso) FUSO = s.fuso;
    eventos = lista;
    montarCards();
    tick();
    // alinha ao início de cada segundo
    setTimeout(() => { tick(); setInterval(tick, 1000); }, 1000 - (Date.now() % 1000));
  });
})();
