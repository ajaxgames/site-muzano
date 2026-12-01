/* MUZANO — Shop (painel do jogador) */
(function () {
  const { icon, fmt, brl, esc, dataCurta, modal, fecharModal, toast, sessao } = window.Muz;
  let SHOP = null;

  /* ---------- Abas / painéis ---------- */
  function abrirPainel(nome) {
    document.querySelectorAll('.loja-painel').forEach(p => { p.hidden = p.dataset.painel !== nome; });
    document.querySelectorAll('.loja-tab').forEach(t => {
      const on = t.dataset.painel === nome;
      t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    document.querySelectorAll('.conta-menu a[data-painel]').forEach(a => {
      const alvo = a.dataset.painel === 'resumo' ? 'resumo' : a.dataset.painel;
      a.classList.toggle('is-active', alvo === nome);
    });
  }
  document.querySelectorAll('[data-painel]').forEach(el => {
    if (el.classList.contains('loja-painel')) return;
    el.addEventListener('click', e => {
      e.preventDefault();
      abrirPainel(el.dataset.painel);
      if (window.innerWidth <= 980) document.getElementById('t-loja').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ---------- Compra (demonstração) ---------- */
  function comprar(item, valor) {
    const formas = SHOP.formasPagamento.map((f, i) =>
      '<label class="opcao-pag"><input type="radio" name="forma" value="' + esc(f.id) + '"' + (i === 0 ? ' checked' : '') + '>' +
      '<span><strong>' + esc(f.nome) + '</strong><small>' + esc(f.detalhe) + '</small></span></label>'
    ).join('');
    modal({
      titulo: 'Confirmar compra',
      html:
        '<div class="resumo-pedido"><span>' + esc(item) + '</span><strong>' + brl(valor) + '</strong></div>' +
        '<p>Escolha a forma de pagamento:</p>' +
        '<div class="opcoes-pag">' + formas + '</div>' +
        '<div class="modal-acoes">' +
          '<button class="btn btn--dark" type="button" data-fechar>Cancelar</button>' +
          '<button class="btn" type="button" id="btn-pagar">' + icon('lock') + 'Ir para o pagamento</button>' +
        '</div>',
      aoAbrir(box) {
        box.querySelector('#btn-pagar').addEventListener('click', async ev => {
          const b = ev.currentTarget;
          b.disabled = true; b.textContent = 'Gerando pedido...';
          const forma = box.querySelector('input[name="forma"]:checked').value;
          try {
            await API.post('/shop/pedido', { item, valor, forma });
            fecharModal();
            toast('Pedido de <b>' + esc(item) + '</b> criado! (demonstração: ligue a API para cobrar de verdade)');
          } catch (err) {
            b.disabled = false; b.textContent = 'Tentar novamente';
            toast(esc(err.message), 'erro');
          }
        });
      }
    });
  }

  function beneficiosVip() {
    modal({
      titulo: 'Benefícios do VIP',
      html: '<ul class="lista-check">' + SHOP.vip.beneficios.map(b => '<li>' + icon('check') + '<span>' + esc(b) + '</span></li>').join('') + '</ul>' +
        '<div class="modal-acoes"><button class="btn" type="button" id="vip-modal-comprar">' + icon('cart') + 'Comprar por ' + brl(SHOP.vip.preco) + '</button></div>',
      aoAbrir(box) { box.querySelector('#vip-modal-comprar').addEventListener('click', () => comprar(SHOP.vip.nome, SHOP.vip.preco)); }
    });
  }

  /* ---------- Render ---------- */
  function renderConta(c) {
    const s = sessao();
    const nome = s && s.usuario ? s.usuario : c.usuario;
    document.getElementById('conta-card').innerHTML =
      '<img src="' + esc(c.avatar) + '" alt="">' +
      '<div>' +
        '<p class="conta-ola">Olá, <span class="c-red">' + esc(nome) + '</span></p>' +
        '<div class="conta-linha">' + icon('coins') + 'Saldo: <b>' + fmt(c.saldo) + '</b> WCoin</div>' +
        '<div class="conta-linha">' + icon('crown') + 'Status: ' + (c.vip && c.vip.ativo ? '<b class="c-red">VIP (' + c.vip.diasRestantes + ' dias)</b>' : '<b>Free</b>') + '</div>' +
      '</div>';

    document.getElementById('resumo-cards').innerHTML =
      '<div class="frame resumo-card"><small>Saldo</small><strong>' + fmt(c.saldo) + ' WCoin</strong></div>' +
      '<div class="frame resumo-card"><small>Status</small><strong>' + (c.vip && c.vip.ativo ? 'VIP · ' + c.vip.diasRestantes + ' dias' : 'Free') + '</strong></div>' +
      '<div class="frame resumo-card"><small>Compras</small><strong>' + c.compras.length + '</strong></div>';

    document.getElementById('compras').innerHTML = c.compras.length
      ? c.compras.map(p => '<tr><td>' + esc(p.pedido) + '</td><td>' + esc(p.item) + '</td><td>' + brl(p.valor) + '</td><td>' + dataCurta(p.data) + '</td><td class="status-ok">' + esc(p.status) + '</td></tr>').join('')
      : '<tr><td colspan="5" class="vazio">Nenhuma compra ainda.</td></tr>';

    document.getElementById('personagens').innerHTML = c.personagens.map(p =>
      '<tr><td>' + esc(p.nome) + '</td><td>' + esc(p.classe) + '</td><td class="c-red"><b>' + fmt(p.level) + '</b></td></tr>'
    ).join('');
  }

  function renderInfo(s) {
    const linhas = [
      ['versao', 'Versão', s.versao],
      ['bars', 'Experiência', s.experiencia],
      ['gem', 'Drop', s.drop],
      ['star', 'Level Máximo', fmt(s.levelMaximo)],
      ['swords', 'Total de Guilds', fmt(s.totalGuilds)],
      ['users', 'Total de Contas', fmt(s.totalContas)]
    ];
    document.getElementById('info-lista').innerHTML = linhas.map(l => '<li>' + icon(l[0]) + l[1] + ':<b>' + esc(l[2]) + '</b></li>').join('');
    const d = s.discord || {};
    document.getElementById('btn-suporte').href = d.convite || '#';
  }

  function renderEquipe(lista) {
    const ICONE = { admin: 'crown', gm: 'swords', suporte: 'headset' };
    document.getElementById('equipe-lista').innerHTML = lista.map(m =>
      '<li>' + icon(ICONE[m.tipo] || 'user', m.tipo === 'admin' ? 'crown' : '') +
      '<span class="dot' + (m.online ? ' dot--on' : '') + '"></span>' + esc(m.nome) +
      '<span class="cargo cargo--' + esc(m.tipo) + '">' + esc(m.cargo) + '</span></li>'
    ).join('');
  }

  function renderLoja(shop) {
    const v = shop.vip;
    const [n1, n2] = v.nome.split(/\s*-\s*/);
    document.getElementById('vip-box').innerHTML =
      '<div class="vip-arte">' +
        '<img src="' + esc(v.imagem) + '" alt="" width="196" height="86">' +
        '<h3><span class="txt-silver">' + esc(n1) + '&nbsp;–&nbsp;</span><span class="txt-gold">' + esc(n2 || '') + '</span></h3>' +
        '<p>' + esc(v.descricao) + '</p>' +
      '</div>' +
      '<div class="vip-preco">' +
        '<small>Por apenas</small>' +
        '<strong class="txt-gold">' + brl(v.preco) + '</strong>' +
        '<button class="btn btn--dark" type="button" id="vip-beneficios">' + icon('info') + 'Ver benefícios</button>' +
        '<button class="btn-orn" type="button" id="vip-comprar">' + icon('cart') + 'Comprar</button>' +
      '</div>';
    document.getElementById('vip-beneficios').addEventListener('click', beneficiosVip);
    document.getElementById('vip-comprar').addEventListener('click', () => comprar(v.nome, v.preco));

    document.getElementById('pacotes').innerHTML = shop.pacotes.map(p => {
      const total = Math.round(p.quantidade * (1 + p.bonus / 100));
      return '<article class="frame frame--glow pacote">' +
        '<img src="' + esc(p.imagem) + '" alt="" loading="lazy" width="148" height="96">' +
        '<h4>' + fmt(p.quantidade) + ' WCoin</h4>' +
        '<span class="bonus">Bônus <b>+' + p.bonus + '%</b></span>' +
        '<small>Total: ' + fmt(total) + ' WCoin</small>' +
        '<strong class="preco">' + brl(p.preco) + '</strong>' +
        '<button class="btn" type="button" data-pacote="' + esc(p.id) + '">' + icon('cart') + 'Comprar</button>' +
      '</article>';
    }).join('');
    document.getElementById('pacotes').addEventListener('click', e => {
      const b = e.target.closest('[data-pacote]');
      if (!b) return;
      const p = shop.pacotes.find(x => x.id === b.dataset.pacote);
      comprar(fmt(p.quantidade) + ' WCoin (+' + p.bonus + '%)', p.preco);
    });

    document.getElementById('pag-lista').innerHTML = shop.formasPagamento.map(f =>
      '<div class="frame pag-item">' + icon(f.id === 'pix' ? 'bolt' : f.id === 'cartao' ? 'card' : 'receipt') +
      '<strong>' + esc(f.nome) + '</strong><small>' + esc(f.detalhe) + '</small></div>'
    ).join('');

    // Quantidade personalizada
    const cfg = shop.personalizado;
    const qtd = document.getElementById('custom-qtd');
    const totalEl = document.getElementById('custom-total');
    const dica = document.getElementById('custom-dica');
    dica.textContent = 'Mínimo ' + fmt(cfg.minimo) + ' e máximo ' + fmt(cfg.maximo) + ' WCoin · ' + brl(cfg.precoPor1000) + ' a cada 1.000 WCoin.';
    const ler = () => Number(qtd.value.replace(/\D/g, '')) || 0;
    qtd.addEventListener('input', () => {
      const n = Math.min(ler(), cfg.maximo);
      qtd.value = n ? fmt(n) : '';
      totalEl.textContent = brl(n / 1000 * cfg.precoPor1000);
      qtd.closest('.input').classList.remove('is-erro');
    });
    document.getElementById('form-custom').addEventListener('submit', e => {
      e.preventDefault();
      const n = ler();
      if (n < cfg.minimo) {
        qtd.closest('.input').classList.add('is-erro');
        toast('A quantidade mínima é ' + fmt(cfg.minimo) + ' WCoin.', 'erro');
        qtd.focus();
        return;
      }
      comprar(fmt(n) + ' WCoin', n / 1000 * cfg.precoPor1000);
    });
  }

  Promise.all([API.get('conta'), API.get('servidor'), API.get('equipe'), API.get('shop')]).then(([c, s, eq, shop]) => {
    SHOP = shop;
    renderConta(c);
    renderInfo(s);
    renderEquipe(eq);
    renderLoja(shop);
    if (location.hash === '#vip') document.getElementById('vip-box').scrollIntoView();
  });
})();
