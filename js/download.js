/* MUZANO — Download */
(function () {
  const { icon, esc } = window.Muz;
  const externo = url => /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : '';

  API.get('download').then(d => {
    const c = d.cliente;
    document.getElementById('dl-cliente').innerHTML =
      '<img src="' + esc(c.imagem) + '" alt="Caixa do cliente Muzano" width="194" height="246">' +
      '<div>' +
        '<h3>' + icon('monitor') + esc(c.nome) + '</h3>' +
        '<ul class="dl-specs">' +
          (c.versao ? '<li>' + icon('monitor') + 'Versão: ' + esc(c.versao) + '</li>' : '') +
          '<li>' + icon('database') + 'Tamanho: ' + esc(c.tamanho) + '</li>' +
          '<li>' + icon('calendar') + 'Atualizado em: ' + esc(c.atualizado) + '</li>' +
        '</ul>' +
        '<a class="btn-orn btn-orn--serif" href="' + esc(c.url) + '"' + externo(c.url) + '>' + icon('download') + 'Download Direto</a>' +
        '<div class="espelhos">' + c.espelhos.map(e =>
          '<a class="espelho" href="' + esc(e.url) + '"' + externo(e.url) + '><img src="' + esc(e.icone) + '" alt="">' + esc(e.nome) + '</a>'
        ).join('') + '</div>' +
      '</div>';

    const p = d.patch;
    document.getElementById('dl-patch').innerHTML =
      '<img src="' + esc(p.imagem) + '" alt="" width="92" height="80">' +
      '<h3>' + esc(p.titulo) + '</h3><p>' + esc(p.texto) + '</p>' +
      '<a class="btn-orn btn-orn--prata" href="' + esc(p.url) + '"' + externo(p.url) + '>' + icon('download') + 'Baixar Patch</a>';

    document.getElementById('passos').innerHTML = d.passos.map((s, i) =>
      '<li><span class="num">' + (i + 1) + '</span>' + icon(s.icone) + '<span><strong>' + esc(s.titulo) + '</strong><small>' + esc(s.texto) + '</small></span></li>'
    ).join('');

    document.getElementById('requisitos').innerHTML = d.requisitos.map(r =>
      '<tr><td>' + icon(r.icone) + esc(r.componente) + '</td><td>' + esc(r.minimo) + '</td><td>' + esc(r.recomendado) + '</td></tr>'
    ).join('');

    document.getElementById('programas').innerHTML = d.programas.map(g =>
      '<li><img src="' + esc(g.imagem) + '" alt="" loading="lazy">' +
      '<span><strong>' + esc(g.nome) + '</strong><small>' + esc(g.texto) + '</small></span>' +
      '<a class="btn btn--outline btn--sm" href="' + esc(g.url) + '"' + externo(g.url) + '>' + icon('download') + 'Download</a></li>'
    ).join('');

    document.getElementById('launcher').src = d.launcher.imagem;
  });
})();
