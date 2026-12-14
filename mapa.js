// Arcana Agenda - Calculadora de mapa astral (planos Caminho e Reino)
// Posições dos planetas: biblioteca astronomy-engine (MIT), carregada só quando a tela abre.
// Casas: sistema Placidus (o mais usado no Brasil). Zodíaco tropical.

const SIGNOS = [
  ['Áries', '♈', 'Fogo', 'coragem, iniciativa, impulso de começar'], ['Touro', '♉', 'Terra', 'estabilidade, prazer, paciência'],
  ['Gêmeos', '♊', 'Ar', 'comunicação, curiosidade, troca'], ['Câncer', '♋', 'Água', 'acolhimento, memória, família'],
  ['Leão', '♌', 'Fogo', 'brilho, criatividade, generosidade'], ['Virgem', '♍', 'Terra', 'cuidado, detalhe, serviço'],
  ['Libra', '♎', 'Ar', 'harmonia, parcerias, beleza'], ['Escorpião', '♏', 'Água', 'intensidade, transformação, mistério'],
  ['Sagitário', '♐', 'Fogo', 'fé, expansão, busca de sentido'], ['Capricórnio', '♑', 'Terra', 'disciplina, ambição, estrutura'],
  ['Aquário', '♒', 'Ar', 'liberdade, originalidade, coletivo'], ['Peixes', '♓', 'Água', 'sensibilidade, intuição, entrega'],
];
const ASTROS = [
  ['Sun', 'Sol', '☉', 'essência e vitalidade'], ['Moon', 'Lua', '☽', 'emoções e necessidades'], ['Mercury', 'Mercúrio', '☿', 'mente e comunicação'],
  ['Venus', 'Vênus', '♀', 'amor e valores'], ['Mars', 'Marte', '♂', 'ação e desejo'], ['Jupiter', 'Júpiter', '♃', 'sorte e expansão'],
  ['Saturn', 'Saturno', '♄', 'limites e lições'], ['Uranus', 'Urano', '♅', 'mudanças e liberdade'], ['Neptune', 'Netuno', '♆', 'sonhos e espiritualidade'],
  ['Pluto', 'Plutão', '♇', 'transformação profunda'],
];
const CASAS_DESC = ['eu e aparência', 'dinheiro e recursos', 'comunicação e irmãos', 'lar e raízes', 'criatividade e romances', 'rotina e saúde',
  'parcerias e casamento', 'crises e heranças', 'estudos, viagens e fé', 'carreira e reputação', 'amigos e projetos', 'espiritualidade e o oculto'];
const ASPECTOS = [[0, 'Conjunção', '☌', 8], [60, 'Sextil', '⚹', 5], [90, 'Quadratura', '□', 7], [120, 'Trígono', '△', 7], [180, 'Oposição', '☍', 8]];
// Cidades: [nome, latitude, longitude, fuso em horas]
const CIDADES = [
  ['São Paulo - SP', -23.55, -46.63, -3], ['Rio de Janeiro - RJ', -22.91, -43.17, -3], ['Belo Horizonte - MG', -19.92, -43.94, -3],
  ['Vitória - ES', -20.32, -40.34, -3], ['Curitiba - PR', -25.43, -49.27, -3], ['Florianópolis - SC', -27.59, -48.55, -3],
  ['Porto Alegre - RS', -30.03, -51.23, -3], ['Brasília - DF', -15.79, -47.88, -3], ['Goiânia - GO', -16.68, -49.25, -3],
  ['Campo Grande - MS', -20.47, -54.62, -4], ['Cuiabá - MT', -15.60, -56.10, -4], ['Salvador - BA', -12.97, -38.50, -3],
  ['Aracaju - SE', -10.91, -37.07, -3], ['Maceió - AL', -9.67, -35.74, -3], ['Recife - PE', -8.05, -34.88, -3],
  ['João Pessoa - PB', -7.12, -34.86, -3], ['Natal - RN', -5.79, -35.21, -3], ['Fortaleza - CE', -3.72, -38.54, -3],
  ['Teresina - PI', -5.09, -42.80, -3], ['São Luís - MA', -2.53, -44.30, -3], ['Belém - PA', -1.46, -48.50, -3],
  ['Macapá - AP', 0.03, -51.07, -3], ['Palmas - TO', -10.18, -48.33, -3], ['Manaus - AM', -3.12, -60.02, -4],
  ['Boa Vista - RR', 2.82, -60.67, -4], ['Porto Velho - RO', -8.76, -63.90, -4], ['Rio Branco - AC', -9.97, -67.81, -5],
  ['Campinas - SP', -22.91, -47.06, -3], ['Santos - SP', -23.96, -46.33, -3], ['Ribeirão Preto - SP', -21.18, -47.81, -3],
  ['Niterói - RJ', -22.88, -43.10, -3], ['Juiz de Fora - MG', -21.76, -43.35, -3], ['Uberlândia - MG', -18.92, -48.28, -3],
  ['Londrina - PR', -23.31, -51.16, -3], ['Joinville - SC', -26.30, -48.85, -3], ['Caxias do Sul - RS', -29.17, -51.18, -3],
  ['Feira de Santana - BA', -12.27, -38.97, -3], ['Lisboa - Portugal', 38.72, -9.14, 0], ['Porto - Portugal', 41.15, -8.61, 0],
];

let _astro = null;
function carregarAstro() {
  if (window.Astronomy) return Promise.resolve();
  return _astro ||= new Promise((ok, erro) => { const s = document.createElement('script'); s.src = 'astronomy.min.js?v=' + VERSAO; s.onload = ok; s.onerror = () => { _astro = null; erro(new Error('Não foi possível carregar o cálculo. Verifique a internet.')); }; document.head.appendChild(s); });
}

const rad = Math.PI / 180, n360 = (x) => ((x % 360) + 360) % 360;
const signoDe = (lon) => SIGNOS[Math.floor(n360(lon) / 30)];
const grauTxt = (lon) => { const g = n360(lon) % 30, gi = Math.floor(g), m = Math.floor((g - gi) * 60); return `${gi}°${String(m).padStart(2, '0')}'`; };
// Converte ascensão reta (no equador) em longitude na eclíptica
const raParaLon = (ra, eps) => n360(Math.atan2(Math.sin(ra * rad), Math.cos(ra * rad) * Math.cos(eps * rad)) / rad);

function calcularMapa({ dia, hora, lat, lon, fuso }) {
  const [a, m, d] = dia.split('-').map(Number), [h, mi] = hora.split(':').map(Number);
  const data = new Date(Date.UTC(a, m - 1, d, h, mi) - fuso * 3600e3), t = Astronomy.MakeTime(data);
  const T = t.tt / 36525, eps = 23.4392911 - 0.0130042 * T; // inclinação da Terra
  const posicao = (corpo, tt) => corpo === 'Moon' ? Astronomy.EclipticGeoMoon(tt).lon : Astronomy.Ecliptic(Astronomy.GeoVector(corpo, tt, true)).elon;
  const planetas = ASTROS.map(([corpo, nome, sim, desc]) => {
    const l = n360(posicao(corpo, t)), l2 = n360(posicao(corpo, t.AddDays(1)));
    return { corpo, nome, sim, desc, lon: l, retro: corpo !== 'Sun' && corpo !== 'Moon' && ((l2 - l + 540) % 360) - 180 < 0 };
  });
  // Meio do céu e ascendente
  const ramc = n360(Astronomy.SiderealTime(t) * 15 + lon), mc = raParaLon(ramc, eps);
  const asc = n360(Math.atan2(Math.cos(ramc * rad), -(Math.sin(ramc * rad) * Math.cos(eps * rad) + Math.tan(lat * rad) * Math.sin(eps * rad))) / rad);
  const casas = Math.abs(lat) < 66 ? placidus(ramc, eps, lat, mc, asc) : null;
  // Sem Placidus (perto dos polos) usamos casas iguais a partir do ascendente
  const cus = casas || Array.from({ length: 12 }, (_, i) => n360(asc + 30 * i));
  const casaDe = (l) => { for (let i = 0; i < 12; i++) { const ini = cus[i], fim = cus[(i + 1) % 12]; if (n360(l - ini) < n360(fim - ini)) return i + 1; } return 1; };
  planetas.forEach((p) => (p.casa = casaDe(p.lon)));
  const pontos = [...planetas, { nome: 'Ascendente', sim: 'AC', lon: asc }, { nome: 'Meio do Céu', sim: 'MC', lon: mc }];
  const aspectos = [];
  for (let i = 0; i < pontos.length; i++) for (let j = i + 1; j < pontos.length; j++) {
    if (i >= planetas.length && j >= planetas.length) continue;
    const dif = Math.abs(((pontos[j].lon - pontos[i].lon + 540) % 360) - 180);
    for (const [ang, nome, sim, orbe] of ASPECTOS) if (Math.abs(dif - ang) <= orbe) aspectos.push({ a: pontos[i], b: pontos[j], nome, sim, ang, orbe: Math.abs(dif - ang) });
  }
  aspectos.sort((x, y) => x.orbe - y.orbe);
  const elementos = { Fogo: 0, Terra: 0, Ar: 0, Água: 0 };
  planetas.slice(0, 7).forEach((p) => elementos[signoDe(p.lon)[2]]++); elementos[signoDe(asc)[2]]++;
  return { planetas, asc, mc, cus, sistema: casas ? 'Placidus' : 'Casas iguais', aspectos, elementos, utc: data };
}

function placidus(ramc, eps, lat, mc, asc) {
  const cusp = (alvo) => { // alvo(sda, nsa) devolve a ascensão reta da cúspide
    let l = n360(ramc + 30);
    for (let k = 0; k < 60; k++) {
      const dec = Math.asin(Math.sin(eps * rad) * Math.sin(l * rad)) / rad;
      const x = Math.tan(lat * rad) * Math.tan(dec * rad); if (Math.abs(x) >= 1) return null;
      const ad = Math.asin(x) / rad, novo = raParaLon(alvo(90 + ad, 90 - ad), eps);
      if (Math.abs(((novo - l + 540) % 360) - 180) < 1e-7) return novo; l = novo;
    }
    return l;
  };
  const c11 = cusp((s) => ramc + s / 3), c12 = cusp((s) => ramc + 2 * s / 3), c2 = cusp((s, n) => ramc + 180 - 2 * n / 3), c3 = cusp((s, n) => ramc + 180 - n / 3);
  if ([c11, c12, c2, c3].includes(null)) return null;
  const c = [asc, c2, c3, n360(mc + 180), n360(c11 + 180), n360(c12 + 180), n360(asc + 180), n360(c2 + 180), n360(c3 + 180), mc, c11, c12];
  return c;
}

// Desenho da roda do mapa (SVG)
function rodaMapa(r) {
  const C = 200, pos = (lon, raio) => { const a = (180 + r.asc - lon) * rad; return [C + raio * Math.cos(a), C - raio * Math.sin(a)]; };
  let s = `<svg class="roda" viewBox="0 0 400 400" role="img" aria-label="Roda do mapa astral"><circle cx="200" cy="200" r="190" class="r-fora"/><circle cx="200" cy="200" r="158" class="r-meio"/><circle cx="200" cy="200" r="92" class="r-dentro"/>`;
  for (let i = 0; i < 12; i++) {
    const [x1, y1] = pos(i * 30, 158), [x2, y2] = pos(i * 30, 190), [tx, ty] = pos(i * 30 + 15, 174);
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="r-linha"/><text x="${tx}" y="${ty}" class="r-signo r-${SIGNOS[i][2]}">${SIGNOS[i][1]}&#xFE0E;</text>`;
  }
  r.cus.forEach((c, i) => {
    const [x1, y1] = pos(c, 92), [x2, y2] = pos(c, 158), [tx, ty] = pos(c + n360(r.cus[(i + 1) % 12] - c) / 2, 102);
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${i % 3 === 0 ? 'r-eixo' : 'r-casa'}"/><text x="${tx}" y="${ty}" class="r-num">${i + 1}</text>`;
  });
  r.aspectos.filter((a) => a.ang && a.a.corpo && a.b.corpo).forEach((a) => {
    const [x1, y1] = pos(a.a.lon, 88), [x2, y2] = pos(a.b.lon, 88);
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="r-asp ${a.ang === 90 || a.ang === 180 ? 'tenso' : 'suave'}"/>`;
  });
  // Afasta planetas muito próximos para não sobrepor
  const ord = [...r.planetas].sort((a, b) => a.lon - b.lon), lugar = {}; let ant = -99;
  ord.forEach((p) => { let l = p.lon; if (l - ant < 9) l = ant + 9; lugar[p.nome] = l; ant = l; });
  r.planetas.forEach((p) => {
    const [x, y] = pos(lugar[p.nome], 136), [x1, y1] = pos(p.lon, 158), [x2, y2] = pos(p.lon, 150);
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="r-marca"/><text x="${x}" y="${y}" class="r-astro"><title>${p.nome} em ${signoDe(p.lon)[0]}</title>${p.sim}&#xFE0E;</text>`;
  });
  const [ax, ay] = pos(r.asc, 197), [mx, my] = pos(r.mc, 197);
  return s + `<text x="${ax - 14}" y="${ay}" class="r-ac">AC</text><text x="${mx}" y="${my - 6}" class="r-ac">MC</text></svg>`;
}

telas.mapa = () => casca('mapa', topo('Tropical · Placidus', 'Mapa <i>astral</i>') + `<div id="mapa-box"><p class="nota">Carregando...</p></div>`);

async function carregarMapa() {
  const box = document.getElementById('mapa-box'), p = db ? await perfil() : { plano: window.PL || 'B' };
  if (!PLANOS[p.plano || 'A'].mapa) return box.innerHTML = `<div class="vazio" style="margin-top:32px">${lua}<p>A calculadora de mapa astral faz parte dos planos <b>${PLANOS.B.nome}</b> e <b>${PLANOS.C.nome}</b>. <a class="link" href="#/plano">Ver planos</a></p></div>`;
  let cli = [];
  if (db) { const { data } = await db.from('clientes').select('id,nome,telefone').order('nome'); cli = data || []; }
  box.innerHTML = `<form class="painel mapa-form" style="margin-top:32px" onsubmit="return gerarMapa(event)">
    <div class="mapa-campos">
      <div><label>Nome da pessoa</label><input name="nome" list="mapa-cli" placeholder="Ex.: Ana Souza" required autocomplete="off"><datalist id="mapa-cli">${cli.map((c) => `<option value="${esc(c.nome)}">`).join('')}</datalist></div>
      <div><label>Data de nascimento</label><input name="dia" placeholder="dd/mm/aaaa" inputmode="numeric" required></div>
      <div><label>Hora de nascimento</label><input name="hora" placeholder="Ex.: 14:30" inputmode="numeric" required></div>
      <div><label>Cidade onde nasceu</label><select name="cidade" onchange="document.getElementById('mapa-outra').hidden=this.value!=='outra'">${CIDADES.map((c, i) => `<option value="${i}">${c[0]}</option>`).join('')}<option value="outra">Outra cidade (digitar)</option></select></div>
    </div>
    <div id="mapa-outra" class="mapa-campos" hidden>
      <div><label>Latitude</label><input name="lat" placeholder="Ex.: -23.55" inputmode="decimal"></div>
      <div><label>Longitude</label><input name="lon" placeholder="Ex.: -46.63" inputmode="decimal"></div>
      <div><label>Fuso (horas)</label><input name="fuso" value="-3" inputmode="decimal"></div>
      <p class="nota" style="grid-column:1/-1">Não sabe? Pesquise no Google "latitude e longitude de" + nome da cidade. Sul é negativo, oeste é negativo.</p>
    </div>
    <label class="mapa-verao"><input type="checkbox" name="verao"> Nasceu em horário de verão (adiantar 1 hora)</label>
    <p class="nota">O horário de verão valeu no Sul, Sudeste e Centro-Oeste, mais ou menos de outubro a fevereiro, até 2019. Na dúvida, confira na certidão ou pesquise o ano.</p>
    <button class="btn gold">${ic('spark')}Calcular mapa</button><p id="msg" class="nota" role="alert"></p></form><div id="mapa-res"></div>`;
}

let ultimoMapa = null;
async function gerarMapa(e) {
  e.preventDefault(); const d = dados(e); if (!normDia(d) || !normHora(d, 'hora')) return false;
  let lat, lon, fuso, local;
  if (d.cidade === 'outra') {
    [lat, lon, fuso] = [d.lat, d.lon, d.fuso].map((v) => Number(String(v).replace(',', '.')));
    if (!d.lat || !d.lon || isNaN(lat) || isNaN(lon) || isNaN(fuso) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return msg('Confira latitude, longitude e fuso.'), false;
    local = `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
  } else [local, lat, lon, fuso] = CIDADES[+d.cidade];
  if (d.verao) fuso += 1;
  msg('Calculando...');
  try { await carregarAstro(); } catch (err) { return msg(err.message), false; }
  const r = calcularMapa({ dia: d.dia, hora: d.hora, lat, lon, fuso });
  ultimoMapa = { ...r, nome: d.nome.trim(), dia: d.dia, hora: d.hora, local };
  msg(''); mostrarMapa(ultimoMapa); return false;
}

function mostrarMapa(r) {
  const sol = r.planetas[0], luaP = r.planetas[1], sAsc = signoDe(r.asc);
  const big = [['Sol', signoDe(sol.lon), sol.lon, 'quem a pessoa é na essência'], ['Lua', signoDe(luaP.lon), luaP.lon, 'como sente e o que precisa'], ['Ascendente', sAsc, r.asc, 'como chega no mundo']];
  const el = Object.entries(r.elementos).sort((a, b) => b[1] - a[1]);
  document.getElementById('mapa-res').innerHTML = `<section class="mapa-res">
    <div class="topo" style="margin-top:32px"><div><small>${dataBR(r.dia)} · ${r.hora} · ${esc(r.local)}</small><h2 style="margin:0">${esc(r.nome)}</h2></div>
    <div class="tabs"><button class="btn" onclick="enviarMapa()">${ic('send')}Enviar no WhatsApp</button><button class="btn" onclick="print()">Imprimir</button></div></div>
    <div class="stats">${big.map(([t, s, l, d]) => `<div class="stat dest"><span class="num">${s[1]}&#xFE0E; ${s[0]}</span>${t} ${grauTxt(l)} · ${d}</div>`).join('')}</div>
    <div class="mapa-grade"><div class="painel">${rodaMapa(r)}</div>
    <div class="painel"><h3>Planetas</h3>${r.planetas.map((p) => { const s = signoDe(p.lon); return `<div class="row mapa-linha"><span class="mapa-sim">${p.sim}&#xFE0E;</span><div><strong>${p.nome} em ${s[0]}${p.retro ? ' <span class="st warn" title="Retrógrado">R</span>' : ''}</strong><span class="d">${grauTxt(p.lon)} · casa ${p.casa} · ${p.desc}</span></div></div>`; }).join('')}
      <div class="row mapa-linha"><span class="mapa-sim">AC</span><div><strong>Ascendente em ${sAsc[0]}</strong><span class="d">${grauTxt(r.asc)}</span></div></div>
      <div class="row mapa-linha"><span class="mapa-sim">MC</span><div><strong>Meio do Céu em ${signoDe(r.mc)[0]}</strong><span class="d">${grauTxt(r.mc)} · carreira e vocação</span></div></div></div></div>
    <div class="mapa-grade"><div class="painel"><h3>Casas (${r.sistema})</h3>${r.cus.map((c, i) => `<div class="row mapa-linha"><span class="mapa-sim">${i + 1}</span><div><strong>${signoDe(c)[0]} ${grauTxt(c)}</strong><span class="d">${CASAS_DESC[i]}</span></div></div>`).join('')}</div>
    <div class="painel"><h3>Elementos</h3><p class="nota">Predomina <b>${el[0][0]}</b>${el[1][1] === el[0][1] ? ` e <b>${el[1][0]}</b>` : ''}. Menos presente: <b>${el[3][0]}</b>.</p>
      ${el.map(([k, v]) => `<div class="mapa-barra"><span>${k}</span><i style="width:${v * 12.5}%"></i><b>${v}</b></div>`).join('')}
      <h3 style="margin-top:24px">Principais aspectos</h3>${r.aspectos.slice(0, 12).map((a) => `<div class="row mapa-linha"><span class="mapa-sim">${a.sim}</span><div><strong>${a.a.nome} ${a.nome.toLowerCase()} ${a.b.nome}</strong><span class="d">orbe ${a.orbe.toFixed(1)}°</span></div></div>`).join('') || '<p class="nota">Nenhum aspecto forte.</p>'}</div></div>
    <p class="nota">Sol em ${signoDe(sol.lon)[0]}: ${signoDe(sol.lon)[3]}. Lua em ${signoDe(luaP.lon)[0]}: ${signoDe(luaP.lon)[3]}. Ascendente em ${sAsc[0]}: ${sAsc[3]}.</p>
    <p class="nota">Cálculo feito no seu aparelho, sem enviar dados para fora. Se a hora de nascimento não for exata, o Ascendente e as casas podem mudar.</p></section>`;
  document.getElementById('mapa-res').scrollIntoView({ behavior: 'smooth' });
}

function enviarMapa() {
  const r = ultimoMapa; if (!r) return;
  const t = `✨ Mapa astral de ${r.nome}\n${dataBR(r.dia)} às ${r.hora} · ${r.local}\n\n` + r.planetas.map((p) => `${p.nome}: ${signoDe(p.lon)[0]} ${grauTxt(p.lon)} (casa ${p.casa})${p.retro ? ' R' : ''}`).join('\n') +
    `\nAscendente: ${signoDe(r.asc)[0]} ${grauTxt(r.asc)}\nMeio do Céu: ${signoDe(r.mc)[0]} ${grauTxt(r.mc)}`;
  window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank');
}
