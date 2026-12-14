// Arcana Agenda - Painel lateral (telas largas): céu de hoje, carta do dia, próximos atendimentos e meta
const ARCANOS = [['O Louco', 'Comece algo novo com leveza e confiança.'], ['O Mago', 'Você tem as ferramentas: é hora de agir.'], ['A Sacerdotisa', 'Escute a intuição antes de decidir.'],
  ['A Imperatriz', 'Dia fértil para criar e cuidar.'], ['O Imperador', 'Organize, estruture e lidere.'], ['O Hierofante', 'Valorize o aprendizado e a tradição.'],
  ['Os Enamorados', 'Escolhas do coração pedem verdade.'], ['O Carro', 'Foco e determinação levam longe.'], ['A Força', 'Gentileza firme vence qualquer resistência.'],
  ['O Eremita', 'Um tempo em silêncio traz respostas.'], ['A Roda da Fortuna', 'Ciclos mudam: aproveite o movimento.'], ['A Justiça', 'Equilíbrio e honestidade em tudo.'],
  ['O Enforcado', 'Mude o ponto de vista e entregue o controle.'], ['A Morte', 'Encerrar abre espaço para o novo.'], ['A Temperança', 'Paciência e medida certa.'],
  ['O Diabo', 'Perceba o que te prende e se liberte.'], ['A Torre', 'O inesperado limpa o que não servia.'], ['A Estrela', 'Esperança e cura estão no caminho.'],
  ['A Lua', 'Nem tudo é o que parece: confie na intuição.'], ['O Sol', 'Alegria, clareza e sucesso.'], ['O Julgamento', 'Desperte para o seu chamado.'], ['O Mundo', 'Conclusão e realização.']];
const ROMANOS = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
// A mesma carta o dia inteiro (sorteio fixo pela data)
const cartaDoDia = () => { const h = hojeSP(); let n = 0; for (const c of h) n = (n * 31 + c.charCodeAt(0)) % 9973; return n % 22; };

async function carregarPainelDir() {
  const box = document.getElementById('painel-dir'); if (!box || !db || innerWidth < 1600) return;
  const c = cartaDoDia(), p = cachePerfil || {};
  const proxP = db.from('atendimentos').select('inicio, clientes(nome), servicos(nome)').gte('inicio', new Date().toISOString()).neq('status', 'cancelado').order('inicio').limit(4);
  let ceu = '';
  try { await carregarAstro(); const t = Astronomy.MakeTime(new Date()), ret = retrogradosAgora(t), sL = SIGNOS[signoNum(lonDe('Moon', t))], sS = SIGNOS[signoNum(lonDe('Sun', t))];
    ceu = `<p class="pd-linha">☽ Lua em <b>${sL[0]}</b><span>${sL[3]}</span></p><p class="pd-linha">☉ Sol em <b>${sS[0]}</b></p><p class="pd-linha">${ret.length ? `℞ Retrógrados: <b>${ret.join(', ')}</b>` : 'Nenhum planeta retrógrado'}</p>`;
  } catch { ceu = ''; }
  const { data: prox } = await proxP;
  if (!document.getElementById('painel-dir')) return;
  box.innerHTML = `<div class="pd-bloco pd-ceu"><small>Céu de hoje</small>${luaHoje()}${ceu}${PLANOS[p.plano || 'A'].calendario ? '<a class="link" href="#/calendario">Ver calendário</a>' : ''}</div>
    <div class="pd-bloco pd-carta"><small>Carta do dia</small><div class="pd-arcano"><span class="pd-num">${ROMANOS[c]}</span><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="20" fill="none" stroke="#D9B45B" stroke-width=".8" opacity=".6"/><path d="M30 12l3.5 13 13 5-13 5-3.5 13-3.5-13-13-5 13-5z" fill="#D9B45B" opacity=".9"/></svg><strong>${ARCANOS[c][0]}</strong></div><p>${ARCANOS[c][1]}</p></div>
    <div class="pd-bloco"><small>Próximos atendimentos</small>${prox?.length ? prox.map((a) => `<p class="pd-linha"><b>${diaSP(a.inicio) === hojeSP() ? 'Hoje' : nomeDia(diaSP(a.inicio))} · ${horaSP(a.inicio)}</b><span>${esc(a.clientes?.nome || '')} · ${esc(a.servicos?.nome || '')}</span></p>`).join('') : '<p class="nota">Nenhum atendimento marcado.</p>'}<a class="link" href="#/agenda">Abrir agenda</a></div>
    ${'assinante_desde' in p && !p.cortesia ? `<div class="pd-bloco"><small>Seu desconto</small><p class="pd-linha">Bata as metas e pague até <b>${METAS.teto}% menos</b>.</p><a class="link" href="#/plano">Ver minhas metas</a></div>` : ''}`;
}
// A janela do app instalado pode abrir pequena e crescer depois: carrega o painel quando ficar larga o bastante
let _tPainel; addEventListener('resize', () => { clearTimeout(_tPainel); _tPainel = setTimeout(() => { const b = document.getElementById('painel-dir'); if (b && !b.innerHTML.trim() && innerWidth >= 1600) carregarPainelDir(); }, 300); });
