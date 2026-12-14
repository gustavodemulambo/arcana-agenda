// Arcana Agenda - Calendário lunar e astrológico (planos Caminho e Reino)
// Usa a mesma biblioteca do mapa astral (astronomy.min.js), calculado no aparelho.
let calMes = hojeSP().slice(0, 7);
const FASES = ['Lua nova', 'Quarto crescente', 'Lua cheia', 'Quarto minguante'], FASES_SIM = ['🌑', '🌓', '🌕', '🌗'];

telas.calendario = () => casca('calendario', `<div class="topo"><div><small>Lua e céu do mês</small><h1 id="cal-tit">Calendário</h1></div>
  <div class="tabs"><button class="chip" onclick="mesCal(-1)" aria-label="Mês anterior">‹</button><button class="chip" onclick="calMes=hojeSP().slice(0,7);carregarCalendario()">Este mês</button><button class="chip" onclick="mesCal(1)" aria-label="Próximo mês">›</button></div></div><div id="cal-box"><p class="nota">Calculando...</p></div>`);
function mesCal(n) { const x = new Date(calMes + '-01T12:00:00Z'); x.setUTCMonth(x.getUTCMonth() + n); calMes = x.toISOString().slice(0, 7); carregarCalendario(); }

const lonDe = (corpo, t) => corpo === 'Moon' ? Astronomy.EclipticGeoMoon(t).lon : Astronomy.Ecliptic(Astronomy.GeoVector(corpo, t, true)).elon;
const signoNum = (l) => Math.floor(n360(l) / 30);
const quandoSP = (d) => ({ dia: d.toLocaleDateString('en-CA', { timeZone: TZ }), hora: d.toLocaleTimeString('pt-BR', { timeZone: TZ, hour: '2-digit', minute: '2-digit' }) });
// Procura, hora a hora, quando um astro muda de signo ou de direção
function eventosDoMes(ini, fim) {
  const ev = [];
  for (let q = Astronomy.SearchMoonQuarter(ini); q.time.date < fim; q = Astronomy.NextMoonQuarter(q)) ev.push({ data: q.time.date, tipo: 'fase', q: q.quarter, txt: `${FASES_SIM[q.quarter]} ${FASES[q.quarter]} em ${SIGNOS[signoNum(lonDe('Moon', q.time))][0]}` });
  const corpos = [['Moon', 2], ['Sun', 6], ['Mercury', 6], ['Venus', 6], ['Mars', 6], ['Jupiter', 12], ['Saturn', 12]];
  for (const [c, passo] of corpos) {
    const nome = ASTROS.find((a) => a[0] === c)[1]; let t = Astronomy.MakeTime(ini), l = lonDe(c, t), dir = null;
    while (t.date < fim) {
      const t2 = t.AddDays(passo / 24), l2 = lonDe(c, t2), d = ((l2 - l + 540) % 360) - 180 < 0 ? 'R' : 'D';
      if (signoNum(l2) !== signoNum(l)) { const s = SIGNOS[signoNum(l2)]; let a = t, z = t2; // acha o minuto exato
        for (let k = 0; k < 20; k++) { const meio = a.AddDays((z.ut - a.ut) / 2); if (signoNum(lonDe(c, meio)) === signoNum(l)) a = meio; else z = meio; }
        ev.push({ data: z.date, tipo: c === 'Moon' ? 'lua' : 'signo', txt: `${nome} entra em ${s[0]} ${s[1]}︎` }); }
      if (c !== 'Sun' && c !== 'Moon' && dir && d !== dir) ev.push({ data: t2.date, semHora: true, tipo: 'retro', txt: d === 'R' ? `${nome} fica retrógrado` : `${nome} volta a andar direto` });
      dir = d; t = t2; l = l2;
    }
  }
  for (let e = Astronomy.SearchLunarEclipse(ini); e.peak.date < fim; e = Astronomy.NextLunarEclipse(e.peak)) ev.push({ data: e.peak.date, tipo: 'eclipse', txt: `Eclipse lunar ${{ penumbral: 'penumbral', partial: 'parcial', total: 'total' }[e.kind]}` });
  for (let e = Astronomy.SearchGlobalSolarEclipse(ini); e.peak.date < fim; e = Astronomy.NextGlobalSolarEclipse(e.peak)) ev.push({ data: e.peak.date, tipo: 'eclipse', txt: `Eclipse solar ${{ partial: 'parcial', annular: 'anular', total: 'total', hybrid: 'híbrido' }[e.kind]}` });
  return ev.sort((a, b) => a.data - b.data);
}
function retrogradosAgora(t) { return ASTROS.slice(2).filter(([c]) => { const a = lonDe(c, t), b = lonDe(c, t.AddDays(1)); return ((b - a + 540) % 360) - 180 < 0; }).map((a) => a[1]); }

async function carregarCalendario() {
  const box = document.getElementById('cal-box'); if (!box) return; const p = db ? await perfil() : {};
  const [y, m] = calMes.split('-').map(Number); document.getElementById('cal-tit').innerHTML = `${MESES[m - 1][0].toUpperCase() + MESES[m - 1].slice(1)} <i>${y}</i>`;
  if (!PLANOS[p.plano || 'A'].calendario) return box.innerHTML = `<div class="vazio" style="margin-top:32px">${lua}<p>O calendário lunar e astrológico faz parte dos planos <b>${PLANOS.B.nome}</b> e <b>${PLANOS.C.nome}</b>. <a class="link" href="#/plano">Ver planos</a></p></div>`;
  try { await carregarAstro(); } catch (e) { return box.innerHTML = `<div class="aviso">${esc(e.message)}</div>`; }
  const ini = new Date(ts(`${calMes}-01`, '00:00')), fimD = new Date(Date.UTC(y, m, 1, 3)), ev = eventosDoMes(ini, fimD);
  const porDia = {}; ev.forEach((e) => { const k = quandoSP(e.data).dia; (porDia[k] ||= []).push(e); });
  const hoje = hojeSP(), retro = retrogradosAgora(Astronomy.MakeTime(new Date()));
  const primeiro = `${calMes}-01`, ndias = new Date(Date.UTC(y, m, 0)).getUTCDate();
  let cel = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((x) => `<div class="cab">${x}</div>`).join('') + '<div></div>'.repeat((dow(primeiro) + 6) % 7);
  for (let i = 1; i <= ndias; i++) {
    const d = `${calMes}-${String(i).padStart(2, '0')}`, t = Astronomy.MakeTime(new Date(ts(d, '12:00'))), s = SIGNOS[signoNum(lonDe('Moon', t))];
    const ilum = Math.round(Astronomy.Illumination('Moon', t).phase_fraction * 100), fase = (porDia[d] || []).find((e) => e.tipo === 'fase'), esp = (porDia[d] || []).filter((e) => e.tipo !== 'lua' && e.tipo !== 'fase');
    cel += `<div class="mes-dia cal-dia ${d === hoje ? 'hoje' : ''}"><b>${i}</b><span class="cal-lua" title="${ilum}% iluminada">${fase ? FASES_SIM[fase.q] : ''} ☽ ${s[0]}</span>${esp.map((e) => `<span class="cal-ev ${e.tipo}">${esc(e.txt)}</span>`).join('')}</div>`;
  }
  box.innerHTML = `${calMes === hoje.slice(0, 7) ? `<div class="stats" style="margin-top:24px"><div class="stat dest"><span class="num">☽ ${SIGNOS[signoNum(lonDe('Moon', Astronomy.MakeTime(new Date())))][0]}</span>Lua agora</div><div class="stat"><span class="num">☉ ${SIGNOS[signoNum(lonDe('Sun', Astronomy.MakeTime(new Date())))][0]}</span>Sol agora</div><div class="stat"><span class="num">${retro.length || 'Nenhum'}</span>${retro.length ? 'retrógrado' + (retro.length > 1 ? 's' : '') + ': ' + retro.join(', ') : 'planeta retrógrado'}</div></div>` : ''}
    <div class="mes cal-grade" style="margin-top:24px">${cel}</div>
    <section style="margin-top:24px"><h2>Acontecimentos do mês</h2>${ev.filter((e) => e.tipo !== 'lua').map((e) => { const q = quandoSP(e.data); return linha(`<strong>${esc(e.txt)}</strong><span class="d">${nomeDia(q.dia)}${e.semHora ? '' : ' às ' + q.hora}</span>`, ''); }).join('') || '<p class="nota">Nada especial.</p>'}</section>
    <p class="nota">Horários de Brasília. A Lua troca de signo a cada 2 ou 3 dias; o signo mostrado em cada dia é o do meio-dia.</p>`;
}
