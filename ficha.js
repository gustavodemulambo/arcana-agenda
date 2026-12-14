// Arcana Agenda - Ficha espiritual do cliente (planos Caminho e Reino)
// Signo solar, número cabalístico (numerologia) e atalho para o mapa astral.
const SIGNO_DATAS = [[1, 20, 'Capricórnio'], [2, 19, 'Aquário'], [3, 21, 'Peixes'], [4, 20, 'Áries'], [5, 21, 'Touro'], [6, 21, 'Gêmeos'], [7, 23, 'Câncer'], [8, 23, 'Leão'], [9, 23, 'Virgem'], [10, 23, 'Libra'], [11, 22, 'Escorpião'], [12, 22, 'Sagitário'], [12, 32, 'Capricórnio']];
const NUM_DESC = { 1: 'liderança e começo', 2: 'parceria e sensibilidade', 3: 'comunicação e alegria', 4: 'trabalho e estrutura', 5: 'liberdade e mudança', 6: 'amor e família', 7: 'espiritualidade e estudo', 8: 'poder e prosperidade', 9: 'compaixão e encerramentos', 11: 'número mestre: intuição e inspiração', 22: 'número mestre: grande construtor', 33: 'número mestre: amor que cura' };
// Signo pelo dia (aproximado: na virada do signo pode variar 1 dia, o mapa astral mostra o exato)
function signoSolar(iso) { const [, m, d] = iso.split('-').map(Number); return SIGNO_DATAS.find(([mm, dd]) => m < mm || (m === mm && d < dd))[2]; }
const reduzir = (n) => { while (n > 9 && ![11, 22, 33].includes(n)) n = String(n).split('').reduce((t, x) => t + Number(x), 0); return n; };
const numeroDestino = (iso) => reduzir(iso.replace(/\D/g, '').split('').reduce((t, x) => t + Number(x), 0));
// Número do nome (tabela pitagórica: A=1 ... I=9, J=1 ...)
const numeroNome = (nome) => reduzir(nome.normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase().split('').reduce((t, ch) => t + ((ch.charCodeAt(0) - 65) % 9) + 1, 0));
const idade = (iso) => { const [y, m, d] = iso.split('-').map(Number), [Y, M, D] = hojeSP().split('-').map(Number); return Y - y - (M < m || (M === m && D < d) ? 1 : 0); };

async function fichaEspiritual(c) {
  if (!PLANOS[(await perfil()).plano || 'A'].ficha) return '';
  if (!('nascimento' in c)) return `<section><h2>Ficha espiritual</h2><div class="aviso">Falta rodar o arquivo 14-ficha-espiritual.sql no Supabase.</div></section>`;
  const n = c.nascimento;
  const info = n ? (() => { const dest = numeroDestino(n), nom = numeroNome(c.nome);
    return `<div class="stats"><div class="stat dest"><span class="num">${signoSolar(n)}</span>signo solar · ${idade(n)} anos</div>
      <div class="stat"><span class="num">${dest}</span>número cabalístico (destino): ${NUM_DESC[dest]}</div>
      <div class="stat"><span class="num">${nom}</span>número do nome: ${NUM_DESC[nom]}</div></div>`; })() : '<p class="nota">Coloque a data de nascimento para ver signo e números.</p>';
  return `<section id="ficha-esp"><h2>Ficha espiritual <span>${ic('spark', 'style="width:14px;height:14px"')}</span></h2>${info}
    <form class="painel ficha-form" onsubmit="return salvarFicha(event,'${c.id}')">
      <div><label>Nascimento</label><input name="dia" placeholder="dd/mm/aaaa" inputmode="numeric" maxlength="10" value="${n ? dataBR(n) : ''}"></div>
      <div><label>Hora (se souber)</label><input name="hora" placeholder="14:30" inputmode="numeric" maxlength="5" value="${esc(c.hora_nascimento || '')}"></div>
      <div><label>Cidade onde nasceu</label><input name="cidade" placeholder="Ex.: Salvador - BA" value="${esc(c.cidade_nascimento || '')}"></div>
      <button class="btn ghost">Salvar</button><p id="msg" class="nota" role="alert" style="grid-column:1/-1;margin:0"></p></form>
    ${n && PLANOS[cachePerfil.plano || 'A'].mapa ? `<button class="mini" style="margin-top:12px" onclick="mapaDoCliente('${c.id}')">${ic('astro')}Ver mapa astral completo</button>` : ''}</section>`;
}
async function salvarFicha(e, id) { e.preventDefault(); const d = dados(e); let nasc = null, hora = null;
  if (d.dia.trim()) { if (!normDia(d)) return false; if (d.dia > hojeSP()) return msg('A data de nascimento não pode ser no futuro.'), false; nasc = d.dia; }
  if (d.hora.trim()) { if (!normHora(d, 'hora')) return false; hora = d.hora; }
  const reg = { nascimento: nasc, hora_nascimento: hora, cidade_nascimento: d.cidade.trim() || null };
  const { error } = await db.from('clientes').update(reg).eq('id', id); if (error) return msg(error.message), false;
  Object.assign(clientes.find((x) => x.id === id), reg); aviso('Ficha salva ✓'); abrirCliente(id); return false; }
// Abre o mapa astral já preenchido com os dados do cliente
async function mapaDoCliente(id) {
  const c = clientes.find((x) => x.id === id); location.hash = '#/mapa';
  for (let i = 0; i < 40 && !document.querySelector('.mapa-form'); i++) await new Promise((r) => setTimeout(r, 100));
  const f = document.querySelector('.mapa-form'); if (!f) return;
  f.nome.value = c.nome; f.dia.value = dataBR(c.nascimento); f.hora.value = c.hora_nascimento || '12:00';
  const cid = (c.cidade_nascimento || '').toLowerCase(), i = CIDADES.findIndex((x) => cid && x[0].toLowerCase().startsWith(cid.split(/[-,]/)[0].trim()));
  if (i >= 0) f.cidade.value = i;
  if (!c.hora_nascimento) aviso('Sem hora de nascimento: usei 12:00. Ascendente e casas podem não estar certos.');
  if (i < 0 && c.cidade_nascimento) aviso('Não achei a cidade na lista. Confira antes de calcular.'); else f.requestSubmit();
}
