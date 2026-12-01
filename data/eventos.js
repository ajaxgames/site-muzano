/* ==========================================================
   MUZANO — Eventos (exemplo)
   Rota sugerida da API: GET /eventos  ->  [ { ...evento } ]

   horarios : horários de início (horário de Brasília, "HH:MM")
   dias     : (opcional) dias da semana em que acontece
              0 = domingo ... 6 = sábado. Sem "dias" = todo dia.
   duracao  : em minutos (usado para saber se está "AO VIVO")

   Grade atual: um evento a cada 20 minutos, cada um repetindo a cada 2h:
     horas pares  :00 Blood Castle   :20 Devil Square   :40 Chaos Castle
     horas ímpares :00 Invasão Dourada :20 Castle Siege :40 Caça ao Boss
   ========================================================== */
window.MUZANO_DATA = window.MUZANO_DATA || {};

(function () {
  // a cada N horas a partir de uma hora/minuto: cadaHoras(2, 1, 30) -> 01:30, 03:30 ...
  function cadaHoras(passo, horaInicial, minuto) {
    var lista = [];
    for (var h = horaInicial; h < 24; h += passo) {
      lista.push(String(h).padStart(2, '0') + ':' + String(minuto).padStart(2, '0'));
    }
    return lista;
  }

  MUZANO_DATA.eventos = [
    {
      id: 'blood-castle', nome: 'Blood Castle',
      imagem: 'img/eventos/blood-castle.png', icone: 'img/eventos/icone-blood-castle.png',
      frequencia: 'A cada 2 horas', horarios: cadaHoras(2, 0, 0), duracao: 15, levelMinimo: 15,
      recompensas: 'Itens Excelente + EXP',
      descricao: 'Invada o castelo, derrube o portão e entregue a arma ao arcanjo antes do tempo acabar.'
    },
    {
      id: 'devil-square', nome: 'Devil Square',
      imagem: 'img/eventos/devil-square.png', icone: 'img/eventos/icone-devil-square.png',
      frequencia: 'A cada 2 horas', horarios: cadaHoras(2, 0, 20), duracao: 15, levelMinimo: 15,
      recompensas: 'Joias + Box of Kundun',
      descricao: 'Sobreviva às ondas de monstros da praça e some o máximo de pontos.'
    },
    {
      id: 'chaos-castle', nome: 'Chaos Castle',
      imagem: 'img/eventos/chaos-castle.png', icone: 'img/eventos/icone-chaos-castle.png',
      frequencia: 'A cada 2 horas', horarios: cadaHoras(2, 0, 40), duracao: 10, levelMinimo: 15,
      recompensas: 'Jewel of Creation + Zen',
      descricao: 'Todos contra todos: seja o último de pé dentro do castelo.'
    },
    {
      id: 'invasao-dourada', nome: 'Invasão Dourada',
      imagem: 'img/eventos/invasao-dourada.png', icone: 'img/eventos/icone-invasao-dourada.png',
      destaque: 'img/eventos/destaque-invasao.png',
      frequencia: 'A cada 2 horas', horarios: cadaHoras(2, 1, 0), duracao: 15, levelMinimo: 15,
      recompensas: 'Itens Dourados + Box',
      descricao: 'Derrote os monstros dourados, colete itens raros e garanta grandes recompensas!'
    },
    {
      id: 'castle-siege', nome: 'Castle Siege',
      imagem: 'img/eventos/castle-siege.png', icone: 'img/eventos/icone-castle-siege.png',
      frequencia: 'A cada 2 horas', horarios: cadaHoras(2, 1, 20), duracao: 20, levelMinimo: 400,
      recompensas: 'Domínio do Castelo + Zen',
      descricao: 'Guerra entre guilds pelo controle do Castelo de Valley of Loren.'
    },
    {
      id: 'caca-ao-boss', nome: 'Caça ao Boss',
      imagem: 'img/eventos/caca-ao-boss.png', icone: 'img/eventos/icone-caca-ao-boss.png',
      frequencia: 'A cada 2 horas', horarios: cadaHoras(2, 1, 40), duracao: 15, levelMinimo: 15,
      recompensas: 'Itens Exclusivos + Zen',
      descricao: 'Chefes poderosos aparecem pelo continente. Una forças e derrube-os.'
    }
  ];
})();
