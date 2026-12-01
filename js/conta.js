/* MUZANO — Minha Conta: Entrar / Criar conta */
(function () {
  const { icon, esc, toast, modal, sessao, setSessao } = window.Muz;
  const fEntrar = document.getElementById('form-entrar');
  const fCriar = document.getElementById('form-criar');
  const tabEntrar = document.getElementById('tab-entrar');
  const tabCriar = document.getElementById('tab-criar');

  /* ---------- Abas ---------- */
  function aba(qual) {
    const criar = qual === 'criar';
    fEntrar.hidden = criar; fCriar.hidden = !criar;
    tabEntrar.classList.toggle('is-active', !criar); tabEntrar.setAttribute('aria-selected', String(!criar));
    tabCriar.classList.toggle('is-active', criar); tabCriar.setAttribute('aria-selected', String(criar));
    history.replaceState(null, '', criar ? '#cadastro' : location.pathname + location.search);
  }
  tabEntrar.addEventListener('click', () => aba('entrar'));
  tabCriar.addEventListener('click', () => aba('criar'));
  document.querySelectorAll('[data-ir]').forEach(b => b.addEventListener('click', () => aba(b.dataset.ir)));

  /* ---------- Mostrar/ocultar senha ---------- */
  document.querySelectorAll('.olho').forEach(b => b.addEventListener('click', () => {
    const inp = b.parentElement.querySelector('input');
    const ver = inp.type === 'password';
    inp.type = ver ? 'text' : 'password';
    b.innerHTML = icon(ver ? 'eyeOff' : 'eye');
    b.setAttribute('aria-label', ver ? 'Ocultar senha' : 'Mostrar senha');
  }));

  // Código pessoal: só números
  const codigo = fCriar.elements.codigo;
  codigo.addEventListener('input', () => { codigo.value = codigo.value.replace(/\D/g, '').slice(0, 7); });

  /* ---------- Validação ---------- */
  const RE_USUARIO = /^[A-Za-z0-9]{4,10}$/;
  const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function erro(form, campo, msg) {
    const el = form.querySelector('[data-erro="' + campo + '"]');
    if (el) el.textContent = msg || '';
    const inp = form.elements[campo];
    const box = inp && inp.closest('.input');
    if (box) box.classList.toggle('is-erro', !!msg);
    if (inp) inp.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }

  function validarCriar() {
    const f = fCriar.elements;
    const r = [
      erro(fCriar, 'usuario', RE_USUARIO.test(f.usuario.value) ? '' : 'Use de 4 a 10 letras ou números, sem espaços.'),
      erro(fCriar, 'email', RE_EMAIL.test(f.email.value.trim()) ? '' : 'Informe um e-mail válido.'),
      erro(fCriar, 'senha', /^\S{4,10}$/.test(f.senha.value) ? '' : 'A senha deve ter de 4 a 10 caracteres.'),
      erro(fCriar, 'confirmar', f.confirmar.value && f.confirmar.value === f.senha.value ? '' : 'As senhas não conferem.'),
      erro(fCriar, 'codigo', /^\d{7}$/.test(f.codigo.value) ? '' : 'O código pessoal deve ter exatamente 7 números.'),
      erro(fCriar, 'termos', f.termos.checked ? '' : 'Você precisa aceitar os termos para continuar.')
    ];
    return r.every(Boolean);
  }
  function validarEntrar() {
    const f = fEntrar.elements;
    return [
      erro(fEntrar, 'usuario', f.usuario.value.trim() ? '' : 'Informe seu usuário.'),
      erro(fEntrar, 'senha', f.senha.value ? '' : 'Informe sua senha.')
    ].every(Boolean);
  }
  [fEntrar, fCriar].forEach(form => form.addEventListener('input', e => {
    if (e.target.name) erro(form, e.target.name, '');
  }));

  async function enviar(form, rota, corpo, okMsg, depois) {
    const btn = form.querySelector('button[type="submit"]');
    const texto = btn.textContent;
    btn.disabled = true; btn.textContent = 'Aguarde...';
    try {
      await API.post(rota, corpo);
      toast(okMsg);
      depois && depois();
    } catch (err) {
      toast(esc(err.message), 'erro');
    } finally {
      btn.disabled = false; btn.textContent = texto;
    }
  }

  fEntrar.addEventListener('submit', e => {
    e.preventDefault();
    if (!validarEntrar()) return;
    const f = fEntrar.elements;
    enviar(fEntrar, '/conta/login', { usuario: f.usuario.value.trim(), senha: f.senha.value, lembrar: f.lembrar.checked },
      'Login realizado! Redirecionando para o painel...', () => {
        setSessao({ usuario: f.usuario.value.trim() });
        setTimeout(() => { location.href = 'shop.html'; }, 900);
      });
  });

  fCriar.addEventListener('submit', e => {
    e.preventDefault();
    if (!validarCriar()) {
      const primeiro = fCriar.querySelector('[aria-invalid="true"]');
      primeiro && primeiro.focus();
      return;
    }
    const f = fCriar.elements;
    enviar(fCriar, '/conta/cadastro', { usuario: f.usuario.value, email: f.email.value.trim(), senha: f.senha.value, codigo: f.codigo.value },
      'Conta <b>' + esc(f.usuario.value) + '</b> criada com sucesso! Agora é só entrar.', () => {
        const u = f.usuario.value;
        fCriar.reset();
        aba('entrar');
        fEntrar.elements.usuario.value = u;
        fEntrar.elements.senha.focus();
      });
  });

  /* ---------- Esqueci a senha / Termos ---------- */
  document.getElementById('esqueci').addEventListener('click', e => {
    e.preventDefault();
    modal({
      titulo: 'Recuperar senha',
      html: '<p>Informe o e-mail cadastrado e o seu código pessoal de 7 números. Enviaremos as instruções para o seu e-mail.</p>' +
        '<form id="form-rec" novalidate>' +
          '<label class="field"><span>E-mail</span><span class="input">' + icon('mail') + '<input name="email" type="email" required placeholder="seu@email.com"></span></label>' +
          '<label class="field"><span>Código pessoal</span><span class="input">' + icon('key') + '<input name="codigo" inputmode="numeric" maxlength="7" required placeholder="7 números"></span></label>' +
          '<div class="modal-acoes"><button class="btn btn--dark" type="button" data-fechar>Cancelar</button><button class="btn" type="submit">Enviar</button></div>' +
        '</form>',
      aoAbrir(box) {
        box.querySelector('#form-rec').addEventListener('submit', async ev => {
          ev.preventDefault();
          const f = ev.target.elements;
          if (!RE_EMAIL.test(f.email.value.trim()) || !/^\d{7}$/.test(f.codigo.value)) { toast('Confira o e-mail e o código de 7 números.', 'erro'); return; }
          await API.post('/conta/recuperar', { email: f.email.value.trim(), codigo: f.codigo.value });
          Muz.fecharModal();
          toast('Se os dados estiverem corretos, você receberá um e-mail em instantes.');
        });
      }
    });
  });

  function termos() {
    modal({
      titulo: 'Termos de uso',
      html: '<ul class="lista-check">' + [
        'É proibido o uso de programas de terceiros (hacks, bots, macros) — punição: banimento.',
        'Respeite todos os jogadores e a equipe. Ofensas e discriminação resultam em punição.',
        'A conta é pessoal: não compartilhe sua senha nem seu código pessoal.',
        'Compras no Shop são creditadas na conta logada e não são reembolsáveis após o uso.',
        'A equipe pode alterar regras e eventos a qualquer momento, sempre avisando nas Notícias.',
        'MUZANO é um servidor privado, sem vínculo com a Webzen Inc.'
      ].map(t => '<li>' + icon('check') + '<span>' + t + '</span></li>').join('') + '</ul>' +
        '<div class="modal-acoes"><button class="btn" type="button" data-fechar id="aceito">Entendi</button></div>',
      aoAbrir(box) { box.querySelector('#aceito').addEventListener('click', () => { fCriar.elements.termos.checked = true; erro(fCriar, 'termos', ''); }); }
    });
  }
  document.getElementById('ver-termos').addEventListener('click', e => { e.preventDefault(); termos(); });

  /* ---------- Já logado (demonstração) ---------- */
  const s = sessao();
  if (s && s.usuario) {
    const conta = (window.MUZANO_DATA || {}).conta || {};
    const box = document.getElementById('logado');
    document.getElementById('acesso').hidden = true;
    box.hidden = false;
    box.innerHTML =
      (conta.avatar ? '<img src="' + esc(conta.avatar) + '" alt="">' : '') +
      '<h2>Olá, <span class="c-red">' + esc(s.usuario) + '</span></h2>' +
      '<p>Você já está conectado.</p>' +
      '<div class="acoes">' +
        '<a class="btn btn--lg" href="shop.html">' + icon('cart') + 'Ir para o painel / Shop</a>' +
        '<button class="btn btn--dark btn--lg" type="button" id="sair">' + icon('logout') + 'Sair da conta</button>' +
      '</div>';
    document.getElementById('sair').addEventListener('click', () => { setSessao(null); location.reload(); });
  }

  if (location.hash === '#cadastro') aba('criar');
  if (location.hash === '#termos') termos();
})();
