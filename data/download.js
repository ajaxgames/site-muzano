/* ==========================================================
   MUZANO — Download (exemplo)
   Rota sugerida da API: GET /download
   Troque os "url" pelos links reais do cliente e do patch.
   ========================================================== */
window.MUZANO_DATA = window.MUZANO_DATA || {};

MUZANO_DATA.download = {
  cliente: {
    nome: 'Cliente Completo',
    versao: '97D',
    tamanho: '1,2 GB',
    atualizado: '28/11/2026',
    imagem: 'img/caixa.png',
    url: '#',
    espelhos: [
      { nome: 'Google Drive', icone: 'img/download/google-drive.png', url: '#' },
      { nome: 'MEGA',         icone: 'img/download/mega.png',         url: '#' },
      { nome: 'MediaFire',    icone: 'img/download/mediafire.png',    url: '#' }
    ]
  },
  patch: {
    titulo: 'Patch de Atualização',
    texto: 'Corrige falhas, melhora a estabilidade e mantém seu cliente na versão mais recente.',
    imagem: 'img/download/icone-patch.png',
    url: '#'
  },
  passos: [
    { icone: 'download', titulo: 'Baixe o cliente',    texto: 'Clique em "Download Direto" ou em um dos espelhos.' },
    { icone: 'layers',   titulo: 'Extraia os arquivos', texto: 'Use o WinRAR ou 7-Zip para extrair a pasta do jogo.' },
    { icone: 'monitor',  titulo: 'Abra o Launcher',    texto: 'Acesse a pasta extraída e execute o arquivo: Muzano.exe.' },
    { icone: 'userplus', titulo: 'Crie sua conta',     texto: 'No launcher, clique em "Cadastrar" e crie sua conta para jogar.' }
  ],
  requisitos: [
    { icone: 'windows', componente: 'Sistema',       minimo: 'Windows 7 (32/64 bits)',           recomendado: 'Windows 10 ou 11 (64 bits)' },
    { icone: 'cpu',     componente: 'Processador',   minimo: 'Dual Core 2.0 GHz',                recomendado: 'Intel Core i3 ou superior' },
    { icone: 'ram',     componente: 'Memória RAM',   minimo: '2 GB',                             recomendado: '4 GB ou mais' },
    { icone: 'gpu',     componente: 'Placa de Vídeo',minimo: 'GeForce 9600 / ATI HD 4650 (256 MB)', recomendado: 'GTX 650 / RX 550 (1 GB ou superior)' },
    { icone: 'disk',    componente: 'Espaço em Disco', minimo: '2 GB livres',                    recomendado: '5 GB livres (SSD recomendado)' }
  ],
  programas: [
    { nome: 'DirectX',        texto: 'Biblioteca gráfica necessária para o jogo.',      imagem: 'img/download/directx.png', url: 'https://www.microsoft.com/pt-br/download/details.aspx?id=35' },
    { nome: 'Visual C++',     texto: 'Componentes essenciais para o funcionamento.',     imagem: 'img/download/vcpp.png',    url: 'https://learn.microsoft.com/pt-br/cpp/windows/latest-supported-vc-redist' },
    { nome: '.NET Framework', texto: 'Suporte necessário para o launcher e o cliente.',  imagem: 'img/download/dotnet.png',  url: 'https://dotnet.microsoft.com/pt-br/download/dotnet-framework' }
  ],
  launcher: {
    imagem: 'img/download/previa-launcher.png'
  }
};
