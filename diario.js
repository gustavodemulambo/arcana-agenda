// Arcana Agenda - Diário de tiragens (planos Caminho e Reino)
const TIPOS_TIRAGEM = ['Tarô', 'Baralho cigano', 'Búzios', 'Runas', 'Oráculo', 'Pêndulo', 'Outro'];
let diario = { lista: [], clientes: [], filtro: '' };

telas.diario = () => casca('diario', topo('Suas leituras guardadas', 'Diário de <i>tiragens</i>') + `<div id="diario-box"><p class="nota">Carregando...</p></div>`);

async function carregarDiario() {
  const box = document.getElementById('diario-box'), p = db ? await perfil() : {};
  if (!PLANOS[p.plano || 'A'].diario) return box.innerHTML = `<div class="vazio" style="margin-top:32px">${lua}<p>O diário de tiragens faz parte dos planos <b>${PLANOS.B.nome}</b> e <b>${PLANOS.C.nome}</b>. <a class="link" href="#/plano">Ver planos</a></p></div>`;
  const [t, c] = await Promise.all([db.from('tiragens').select('*, clientes(nome)').order('data', { ascending: false }).order('criado_em', { ascending: false }).limit(300), db.from('clientes').select('id,nome').order('nome')]);
  if (t.error) return box.innerHTML = '<div class="aviso">Falta rodar o arquivo 10-diario.sql no Supabase.</div>';
  diario.lista = t.data; diario.clientes = c.data || [];
  box.innerHTML = `<form class="painel" style="margin-top:32px" onsubmit="return salvarTiragem(event)">
    <div class="diario-campos"><div><label>Para quem</label><select name="cliente"><option value="">Para mim (tiragem pessoal)</option>${diario.clientes.map((x) => `<option value="${x.id}">${esc(x.nome)}</option>`).join('')}</select></div>
    <div><label>Oráculo</label><select name="tipo">${TIPOS_TIRAGEM.map((x) => `<option>${x}</option>`).join('')}</select></div>
    <div><label>Dia</label><input name="dia" value="${dataBR(hojeSP())}" inputmode="numeric" maxlength="10" required></div></div>
    <label>Pergunta</label><input name="pergunta" placeholder="Ex.: Como fica minha vida amorosa nos próximos meses?">
    <label>Cartas ou peças que saíram</label><input name="cartas" placeholder="Ex.: O Louco, A Estrela, 10 de Copas">
    <label>Leitura e anotações</label><textarea name="leitura" rows="4" placeholder="O que você viu e orientou."></textarea>
    <button class="btn gold">${ic('plus')}Guardar tiragem</button><p id="msg" class="nota" role="alert"></p></form>
    <div class="topo" style="margin-top:32px"><div><h2 style="margin:0">Tiragens <span class="nota">${diario.lista.length}</span></h2></div>
    <input id="diario-busca" placeholder="Buscar por nome, carta ou palavra" style="max-width:320px;margin:0" oninput="diario.filtro=this.value;listarTiragens()"></div><div id="diario-lista"></div>`;
  listarTiragens();
}
function listarTiragens() {
  const f = diario.filtro.trim().toLowerCase(), l = diario.lista.filter((x) => !f || [x.clientes?.nome, x.tipo, x.pergunta, x.cartas, x.leitura].join(' ').toLowerCase().includes(f));
  document.getElementById('diario-lista').innerHTML = l.length ? l.map((x) => `<div class="painel tiragem"><div class="tiragem-cab"><div><strong>${esc(x.clientes?.nome || 'Tiragem pessoal')}</strong><span class="d">${dataBR(x.data)} · ${esc(x.tipo)}</span></div>
    <button class="mini" style="color:var(--muted);border-color:var(--line)" onclick="apagarTiragem('${x.id}')">Apagar</button></div>
    ${x.pergunta ? `<p class="tiragem-perg">“${esc(x.pergunta)}”</p>` : ''}${x.cartas ? `<p class="tiragem-cartas">${x.cartas.split(/[,;\n]/).map((c) => c.trim()).filter(Boolean).map((c) => `<span class="chip">${esc(c)}</span>`).join('')}</p>` : ''}
    ${x.leitura ? `<p style="white-space:pre-line">${esc(x.leitura)}</p>` : ''}</div>`).join('') : `<div class="vazio">${lua}<p>${f ? 'Nada encontrado.' : 'Nenhuma tiragem guardada ainda.'}</p></div>`;
}
async function salvarTiragem(e) { e.preventDefault(); const d = dados(e); if (!normDia(d)) return false;
  if (!d.pergunta.trim() && !d.cartas.trim() && !d.leitura.trim()) return msg('Escreva pelo menos a pergunta, as cartas ou a leitura.'), false;
  const { error } = await db.from('tiragens').insert({ cliente: d.cliente || null, tipo: d.tipo, data: d.dia, pergunta: d.pergunta.trim() || null, cartas: d.cartas.trim() || null, leitura: d.leitura.trim() || null });
  if (error) return msg(error.message), false; aviso('Tiragem guardada ✓'); carregarDiario(); return false; }
async function apagarTiragem(id) { if (!(await confirmar('Apagar esta tiragem?'))) return; const { error } = await db.from('tiragens').delete().eq('id', id); if (error) return aviso(error.message); carregarDiario(); }
// Na ficha do cliente: últimas tiragens dessa pessoa
async function tiragensDoCliente(id) {
  if (!PLANOS[(await perfil()).plano || 'A'].diario) return '';
  const { data, error } = await db.from('tiragens').select('data,tipo,pergunta,cartas').eq('cliente', id).order('data', { ascending: false }).limit(5); if (error) return '';
  return `<section><h2>Tiragens <span>${data.length}</span></h2>${data.length ? data.map((x) => linha(`${dataBR(x.data)} · ${esc(x.tipo)}<span class="d">${esc(x.pergunta || x.cartas || '')}</span>`, '')).join('') : '<p class="nota">Nenhuma tiragem guardada para esta pessoa.</p>'}<a class="link" href="#/diario">Abrir o diário</a></section>`;
}
