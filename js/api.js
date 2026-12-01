/* ==========================================================
   MUZANO — Camada de dados
   Hoje lê os arquivos de exemplo da pasta data/.
   Para usar uma API de verdade, preencha API_BASE, ex.:
       const API_BASE = 'https://api.muzano.net';
   e cada chamada passa a buscar  API_BASE + ROTAS[nome]  (JSON
   no mesmo formato dos arquivos de data/).
   ========================================================== */
(function () {
  const API_BASE = '';

  const ROTAS = {
    servidor: '/servidor',
    ranking: '/ranking',
    eventos: '/eventos',
    noticias: '/noticias',
    noticiasHome: '/noticias/home',
    conta: '/conta',
    shop: '/shop',
    equipe: '/equipe',
    download: '/download'
  };

  function local(nome) {
    const dados = (window.MUZANO_DATA || {})[nome];
    if (dados === undefined) return Promise.reject(new Error('Dados "' + nome + '" não carregados. Inclua data/*.js na página.'));
    return Promise.resolve(dados);
  }

  async function get(nome) {
    if (!API_BASE) return local(nome);
    const resp = await fetch(API_BASE + (ROTAS[nome] || '/' + nome), { credentials: 'include' });
    if (!resp.ok) throw new Error('Erro ' + resp.status + ' ao buscar ' + nome);
    return resp.json();
  }

  // Envio de formulários (cadastro, login, pedido). Sem API_BASE, simula sucesso.
  async function post(rota, corpo) {
    if (!API_BASE) {
      await new Promise(r => setTimeout(r, 700));
      return { ok: true, demo: true };
    }
    const resp = await fetch(API_BASE + rota, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(corpo)
    });
    const json = await resp.json().catch(() => ({}));
    if (!resp.ok) throw new Error(json.mensagem || 'Erro ' + resp.status);
    return json;
  }

  window.API = { get, post };
})();
