/* MUZANO — Criar conta (o site só cria a conta; loja e doações ficam dentro do jogo) */
(function () {
  const { icon, esc, toast, modal } = window.Muz;
  const fCriar = document.getElementById('form-criar');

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
  fCriar.addEventListener('input', e => { if (e.target.name) erro(fCriar, e.target.name, ''); });

  fCriar.addEventListener('submit', async e => {
    e.preventDefault();
    if (!validarCriar()) {
      const primeiro = fCriar.querySelector('[aria-invalid="true"]');
      primeiro && primeiro.focus();
      return;
    }
    // Enquanto o servidor não estiver online, o cadastro não é feito (não finge sucesso).
    if (!API.online) {
      modal({
        titulo: 'Cadastro em breve',
        html: '<p>O cadastro pelo site abre junto com o servidor. Acompanhe as <a class="link-red" href="noticias.html">Notícias</a> para saber a data de abertura.</p>' +
          '<div class="modal-acoes"><button class="btn" type="button" data-fechar>Entendi</button></div>'
      });
      return;
    }
    const f = fCriar.elements;
    const btn = fCriar.querySelector('button[type="submit"]');
    const texto = btn.textContent;
    btn.disabled = true; btn.textContent = 'Aguarde...';
    try {
      await API.post('/conta/cadastro', { usuario: f.usuario.value, email: f.email.value.trim(), senha: f.senha.value, codigo: f.codigo.value });
      const u = f.usuario.value;
      fCriar.reset();
      modal({
        titulo: 'Conta criada!',
        html: '<p>A conta <b>' + esc(u) + '</b> foi criada. Agora é só baixar o jogo e entrar com o seu usuário e a sua senha.</p>' +
          '<div class="modal-acoes"><a class="btn" href="download.html">' + icon('download') + 'Baixar o jogo</a></div>'
      });
    } catch (err) {
      toast(esc(err.message), 'erro');
    } finally {
      btn.disabled = false; btn.textContent = texto;
    }
  });

  /* ---------- Termos ---------- */
  function termos() {
    modal({
      titulo: 'Termos de uso',
      html: '<ul class="lista-check">' + [
        'É proibido o uso de programas de terceiros (hacks, bots, macros) — punição: banimento.',
        'Respeite todos os jogadores e a equipe. Ofensas e discriminação resultam em punição.',
        'A conta é pessoal: não compartilhe sua senha nem seu código pessoal.',
        'Compras e doações são feitas somente dentro do jogo e não são reembolsáveis após o uso.',
        'A equipe pode alterar regras e eventos a qualquer momento, sempre avisando nas Notícias.',
        'MUZANO é um servidor privado, sem vínculo com a Webzen Inc.'
      ].map(t => '<li>' + icon('check') + '<span>' + t + '</span></li>').join('') + '</ul>' +
        '<div class="modal-acoes"><button class="btn" type="button" data-fechar id="aceito">Entendi</button></div>',
      aoAbrir(box) { box.querySelector('#aceito').addEventListener('click', () => { fCriar.elements.termos.checked = true; erro(fCriar, 'termos', ''); }); }
    });
  }
  document.getElementById('ver-termos').addEventListener('click', e => { e.preventDefault(); termos(); });
  if (location.hash === '#termos') termos();
})();