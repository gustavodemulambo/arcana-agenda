// Arcana Agenda - Relatórios (planos Caminho e Reino)
let rel = { periodo: 'mes', dados: null };
const PERIODOS = { mes: 'Este mês', mesant: 'Mês passado', tri: 'Últimos 3 meses', ano: 'Este ano' };

telas.relatorios = () => casca('relatorios', `<div class="topo"><div><small>Como está o seu trabalho</small><h1>Relatórios</h1></div>
  <div class="tabs">${Object.entries(PERIODOS).map(([k, t]) => `<button class="chip ${rel.periodo === k ? 'on' : ''}" onclick="rel.periodo='${k}';abrir()">${t}</button>`).join('')}</div></div><div id="rel-box"><p class="nota">Carregando...</p></div>`);

function intervaloRel() {
  const h = hojeSP(), [y, m] = h.split('-').map(Number), mesIni = (yy, mm) => new Date(Date.UTC(yy, mm - 1, 1)).toISOString().slice(0, 10);
  return { mes: [mesIni(y, m), mesIni(y, m + 1)], mesant: [mesIni(y, m - 1), mesIni(y, m)], tri: [mesIni(y, m - 2), mesIni(y, m + 1)], ano: [`${y}-01-01`, `${y + 1}-01-01`] }[rel.periodo];
}
// Barras simples em SVG: [[rótulo, valor]]
function barras(itens, fmt = (v) => v) {
  if (!itens.length) return '<p class="nota">Nada no período.</p>'; const max = Math.max(1, ...itens.map((i) => i[1]));
  return `<div class="rel-barras" style="display:grid;gap:8px;margin-top:8px">${itens.map(([r, v]) => `<div class="rel-linha" style="display:grid;grid-template-columns:minmax(70px,34%) 1fr auto;gap:10px;align-items:center"><span>${esc(r)}</span><i style="display:block;height:10px;border-radius:9px;background:rgba(127,110,160,.25);overflow:hidden"><b style="display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#6A45E0,#D9B45B);width:${v / max * 100}%"></b></i><em style="font-style:normal;text-align:right">${fmt(v)}</em></div>`).join('')}</div>`;
}
const somaPor = (lista, chave, val = () => 1) => Object.entries(lista.reduce((o, x) => { const k = chave(x); o[k] = (o[k] || 0) + val(x); return o; }, {})).sort((a, b) => b[1] - a[1]);

async function carregarRelatorios() {
  const box = document.getElementById('rel-box'); if (!box) return; const p = await perfil();
  if (!PLANOS[p.plano || 'A'].relatorios) return box.innerHTML = `<div class="vazio" style="margin-top:32px">${lua}<p>Os relatórios fazem parte dos planos <b>${PLANOS.B.nome}</b> e <b>${PLANOS.C.nome}</b>. <a class="link" href="#/plano">Ver planos</a></p></div>`;
  const [ini, fim] = intervaloRel();
  const [a, d, c] = await Promise.all([
    db.from('atendimentos').select('inicio,valor,pago,status,forma_pagamento,cliente,clientes(nome),servicos(nome)').gte('inicio', ts(ini, '00:00')).lt('inicio', ts(fim, '00:00')).order('inicio'),
    db.from('despesas').select('data,valor,categoria,descricao').gte('data', ini).lt('data', fim),
    db.from('clientes').select('id,criado_em').gte('criado_em', ts(ini, '00:00')).lt('criado_em', ts(fim, '00:00'))]);
  if (a.error) return box.innerHTML = `<div class="aviso">${esc(a.error.message)}</div>`;
  const todos = a.data, canc = todos.filter((x) => x.status === 'cancelado'), at = todos.filter((x) => x.status !== 'cancelado');
  const pagos = at.filter((x) => x.pago), receb = pagos.reduce((t, x) => t + Number(x.valor || 0), 0), areceber = at.filter((x) => !x.pago).reduce((t, x) => t + Number(x.valor || 0), 0);
  const desp = d.error ? [] : d.data, totDesp = desp.reduce((t, x) => t + Number(x.valor), 0), clientesUnicos = new Set(at.map((x) => x.cliente)).size;
  const porMes = somaPor(pagos, (x) => diaSP(x.inicio).slice(0, 7), (x) => Number(x.valor || 0)).sort((x, y) => x[0] < y[0] ? -1 : 1).map(([k, v]) => [MESES[+k.slice(5) - 1].slice(0, 3) + '/' + k.slice(2, 4), v]);
  rel.dados = { ini, fim, at, desp };
  box.innerHTML = `<div class="stats" style="margin-top:24px"><div class="stat dest"><span class="num">${brl(receb - totDesp)}</span>lucro (recebido − despesas)</div>
    <div class="stat"><span class="num">${brl(receb)}</span>recebido</div><div class="stat"><span class="num">${brl(areceber)}</span>a receber</div><div class="stat"><span class="num">${brl(totDesp)}</span>despesas</div></div>
    <div class="stats"><div class="stat"><span class="num">${at.length}</span>atendimentos</div><div class="stat"><span class="num">${brl(at.length ? (receb + areceber) / at.length : 0)}</span>valor médio</div>
    <div class="stat"><span class="num">${clientesUnicos}</span>${clientesUnicos === 1 ? 'cliente atendido' : 'clientes atendidos'}</div><div class="stat"><span class="num">${c.data?.length || 0}</span>clientes novos cadastrados</div><div class="stat"><span class="num">${canc.length}</span>cancelados${todos.length ? ` (${Math.round(canc.length / todos.length * 100)}%)` : ''}</div></div>
    ${at.length ? `<div class="mapa-grade">
      <div class="painel"><h3>Serviços mais procurados</h3>${barras(somaPor(at, (x) => x.servicos?.nome || 'Sem serviço').slice(0, 8))}</div>
      <div class="painel"><h3>Clientes que mais voltam</h3>${barras(somaPor(at, (x) => x.clientes?.nome || '?').slice(0, 8))}</div>
      <div class="painel"><h3>Dias mais movimentados</h3>${barras([1, 2, 3, 4, 5, 6, 0].map((i) => [DIAS[i], at.filter((x) => dow(diaSP(x.inicio)) === i).length]))}</div>
      <div class="painel"><h3>Horários mais procurados</h3>${barras(somaPor(at, (x) => horaSP(x.inicio).slice(0, 2) + 'h').sort((x, y) => x[0] < y[0] ? -1 : 1))}</div>
      <div class="painel"><h3>Formas de pagamento</h3>${barras(somaPor(pagos, (x) => x.forma_pagamento || 'Não informado', (x) => Number(x.valor || 0)), brl)}</div>
      ${porMes.length > 1 ? `<div class="painel"><h3>Recebido por mês</h3>${barras(porMes, brl)}</div>` : `<div class="painel"><h3>Despesas por tipo</h3>${desp.length ? barras(somaPor(desp, (x) => x.categoria, (x) => Number(x.valor)), brl) : '<p class="nota">Nenhuma despesa no período.</p>'}</div>`}
    </div>` : `<div class="vazio">${lua}<p>Nenhum atendimento neste período.</p></div>`}
    <p style="margin-top:24px"><button class="btn ghost" onclick="baixarRelatorio()">Baixar planilha (CSV)</button></p>
    <p class="nota">Período: ${dataBR(ini)} a ${dataBR(addDias(fim, -1))}. A planilha abre no Excel ou no Google Planilhas.</p>`;
}
function baixarRelatorio() {
  const r = rel.dados; if (!r) return; const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const linhas = [['Tipo', 'Data', 'Hora', 'Cliente ou descrição', 'Serviço ou categoria', 'Valor', 'Pago', 'Forma de pagamento'].map(q).join(';'),
    ...r.at.map((x) => ['Atendimento', dataBR(diaSP(x.inicio)), horaSP(x.inicio), x.clientes?.nome, x.servicos?.nome, String(x.valor ?? 0).replace('.', ','), x.pago ? 'Sim' : 'Não', x.forma_pagamento].map(q).join(';')),
    ...r.desp.map((x) => ['Despesa', dataBR(x.data), '', x.descricao, x.categoria, '-' + String(x.valor).replace('.', ','), 'Sim', ''].map(q).join(';'))];
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + linhas.join('\n')], { type: 'text/csv;charset=utf-8' })); a.download = `arcana-relatorio-${r.ini}.csv`; a.click();
}
