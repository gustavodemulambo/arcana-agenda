// Arcana Agenda - etapa 2: visual e navegação (dados de exemplo, sem banco ainda)
const ic = (n, s = '') => `<svg class="ic" ${s}><use href="#${n}"/></svg>`;
const menu = [
  ['hoje', 'sun', 'Hoje'], ['agenda', 'cal', 'Agenda'], ['clientes', 'users', 'Clientes'],
  ['servicos', 'spark', 'Serviços'], ['mensagens', 'msg', 'Mensagens'], ['financeiro', 'wallet', 'Financeiro'],
];
const tema = () => { document.body.classList.toggle('claro'); localStorage.tema = document.body.classList.contains('claro') ? 'claro' : 'escuro'; };
if (localStorage.tema === 'claro') document.body.classList.add('claro');

function casca(atual, conteudo) {
  const itens = menu.map(([r, i, t]) => `<a class="nav ${r === atual ? 'on' : ''}" href="#/${r}">${ic(i)}${t}</a>`).join('');
  return `<div class="shell"><aside class="side" aria-label="Menu"><div class="logo">Arcana <i>Agenda</i></div>${itens}
  <div class="fim"><button class="nav" onclick="tema()">${ic('moon')}Tema claro / escuro</button>
  <a class="nav ${atual === 'config' ? 'on' : ''}" href="#/config">${ic('cog')}Configurações</a>
  <button class="nav" onclick="sair()">${ic('send')}Sair</button></div></aside>
  <main>${conteudo}</main></div>
  <nav class="barra" aria-label="Menu"><a class="${atual === 'hoje' ? 'on' : ''}" href="#/hoje">${ic('sun')}Hoje</a>
  <a class="${atual === 'agenda' ? 'on' : ''}" href="#/agenda">${ic('cal')}Agenda</a>
  <a class="mais" href="#/agenda" aria-label="Marcar atendimento">${ic('plus', 'style="width:26px;height:26px"')}</a>
  <a class="${atual === 'clientes' ? 'on' : ''}" href="#/clientes">${ic('users')}Clientes</a>
  <a class="${atual === 'mais' ? 'on' : ''}" href="#/mais">${ic('menu')}Mais</a></nav>`;
}
const topo = (peq, titulo, botao = '') => `<div class="topo"><div><small>${peq}</small><h1>${titulo}</h1></div>${botao}</div>`;
const lua = `<svg viewBox="0 0 60 60" fill="none" stroke="#D9B45B" stroke-width="1.2"><circle cx="30" cy="30" r="22" opacity=".35"/><path d="M36 14a16 16 0 1 0 10 24 13 13 0 1 1-10-24z"/></svg>`;
const linha = (a, b, c = '') => `<div class="row" style="grid-template-columns:1fr auto auto"><div>${a}</div>${b}${c}</div>`;

const publica = (conteudo) => `<div class="pub"><div class="arte"><h1>Você atende.<br><i>A Arcana organiza.</i></h1>
<p>A secretária de quem trabalha com a espiritualidade: agenda, clientes, valores, regras e lembretes em um só lugar.</p></div>
<div class="form">${conteudo}</div></div>`;

const telas = {
  entrar: () => publica(`<div class="logo" style="font-size:32px;margin-bottom:32px">Arcana <i>Agenda</i></div><h2>Entrar</h2>
    <form onsubmit="return entrar(event)"><label>E-mail</label><input name="email" type="email" required placeholder="voce@email.com" autocomplete="email"><label>Senha</label><input name="senha" type="password" required autocomplete="current-password">
    <button class="btn gold w100">Entrar</button><p id="msg" class="nota" role="alert"></p></form>
    <p class="cent"><a class="link" href="#/esqueci">Esqueci minha senha</a> · <a class="link" href="#/criar">Criar conta</a></p>`),
  criar: () => publica(`<h2>Criar conta</h2><form onsubmit="return criar(event)"><label>Seu nome</label><input name="nome" required><label>E-mail</label><input name="email" type="email" required><label>Senha (mínimo 8 caracteres)</label><input name="senha" type="password" minlength="8" required autocomplete="new-password">
    <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" required style="width:auto;margin:0">Li os <a class="link" href="#/termos">Termos</a> e a <a class="link" href="#/privacidade">Privacidade</a></label><br>
    <button class="btn gold w100">Criar conta</button><p id="msg" class="nota" role="alert"></p></form><p class="cent">Já tem conta? <a class="link" href="#/entrar">Entrar</a></p>`),
  esqueci: () => publica(`<h2>Esqueci minha senha</h2><p class="nota" style="margin:-12px 0 20px">Enviaremos um link para você criar uma nova senha.</p>
    <form onsubmit="return esqueci(event)"><label>E-mail</label><input name="email" type="email" required><button class="btn gold w100">Enviar link</button><p id="msg" class="nota" role="alert"></p></form><p class="cent"><a class="link" href="#/entrar">Voltar</a></p>`),

  assistente: () => `<div class="cx"><div class="logo" style="padding:0">Arcana <i>Agenda</i></div>
    <p class="nota">Passo 3 de 8 · Configuração inicial</p><div class="prog"><div style="width:37%"></div></div>
    <h2 style="font-size:40px">Quanto custa a <i>Leitura de tarô</i>?</h2>
    <div class="painel"><label>Valor em reais</label><input placeholder="Ex.: 120"><div class="chips"><button class="chip">R$ 80</button><button class="chip on">R$ 120</button><button class="chip">R$ 150</button><button class="chip">${ic('mic')} Falar</button></div></div>
    <p style="margin-top:24px;display:flex;gap:8px"><button class="btn ghost">Voltar</button><button class="btn gold">Continuar</button></p>
    <p class="nota"><a class="link" href="#/hoje">Pular e fazer depois</a></p></div>`,

  hoje: () => casca('hoje', topo('14 de dezembro de 2026', 'Hoje, <i>segunda-feira</i>', `<a class="btn gold" href="#/agenda">${ic('plus')}Marcar atendimento</a>`) + `
    <div class="stats"><div class="stat dest"><span class="num">3</span>atendimentos hoje · o próximo às 14:00</div><div class="stat"><span class="num">2</span>lembretes para enviar</div><div class="stat"><span class="num">R$ 240</span>falta receber</div></div>
    <section><h2>Atendimentos <span>3 hoje</span></h2>
    <div class="row"><span class="hora">14:00</span><div><strong>Marina S.</strong><span class="d">Leitura de tarô · 60 min · R$ 120</span></div><span class="st ok">${ic('check')}Pago</span><button class="mini" disabled>${ic('check')}Lembrete enviado</button></div>
    <div class="row"><span class="hora">15:30</span><div><strong>João P.</strong><span class="d">Jogo de búzios · 45 min · R$ 150</span></div><span class="st warn">${ic('clock')}Falta pagar</span><button class="mini">${ic('send')}Enviar lembrete</button></div>
    <div class="row"><span class="hora">17:00</span><div><strong>Carla M.</strong><span class="d">Mapa numerológico · 90 min · R$ 90</span></div><span class="st warn">${ic('clock')}Falta pagar</span><button class="mini">${ic('send')}Enviar lembrete</button></div></section>
    <div class="duas"><section><h2>Falta pagar <span>R$ 240</span></h2>
    ${linha('<strong>João P.</strong><span class="d">Hoje · Jogo de búzios · R$ 150</span>', `<button class="mini">${ic('check')}Marcar pago</button>`)}
    ${linha('<strong>Carla M.</strong><span class="d">Hoje · Mapa numerológico · R$ 90</span>', `<button class="mini">${ic('check')}Marcar pago</button>`)}</section>
    <section><h2>Amanhã <span>terça, 15/12</span></h2><div class="vazio">${lua}<p>Nenhum atendimento marcado. Toque em <b>Marcar atendimento</b> ou envie seu link de agendamento.</p></div></section></div>`),

  agenda: () => {
    const dias = ['Seg 14', 'Ter 15', 'Qua 16', 'Qui 17', 'Sex 18', 'Sáb 19', 'Dom 20'];
    const ev = { '10-0': 'Marina · Tarô', '10-2': 'Rita · Reiki', '14-0': 'João · Búzios', '14-3': 'Carla · Tarô', '14-4': 'Lia', '17-0': 'Carla · Num.', '10-5': 'Pedro' };
    let g = '<div class="cab"></div>' + dias.map((d, i) => `<div class="cab ${i === 6 ? 'bloq' : ''}">${d}</div>`).join('');
    for (const h of [10, 14, 17]) { g += `<div class="cab">${h}h</div>`; for (let d = 0; d < 7; d++) g += `<div class="${d === 6 ? 'bloq' : ''}">${ev[h + '-' + d] ? `<span class="ev">${ev[h + '-' + d]}</span>` : ''}</div>`; }
    return casca('agenda', topo('Semana de 14 a 20 de dezembro', 'Agenda', `<div class="tabs"><button class="chip">Dia</button><button class="chip on">Semana</button><button class="chip">Mês</button><a class="btn ghost" href="#/imprevisto">${ic('ban')}Bloquear dia</a><button class="btn gold">${ic('plus')}Marcar</button></div>`) +
      `<div class="grade">${g}</div><p class="nota">Domingo está bloqueado. O sistema não deixa marcar dois clientes no mesmo horário.</p>`);
  },

  imprevisto: () => casca('agenda', topo('Imprevisto', 'Desativar <i>quinta, 17/12</i>') + `
    <p class="nota" style="margin:16px 0 24px">1 pessoa estava marcada. A mensagem de remarcação já está pronta:</p>
    <section>${linha('<strong>Carla M.</strong><span class="d">14:00 · Leitura de tarô</span>', `<button class="mini">${ic('send')}Enviar no WhatsApp</button>`)}</section>
    <div class="painel"><p>Olá, Carla! Tive um imprevisto e não poderei atender na quinta, 17/12, às 14:00. Podemos remarcar? Me diga o melhor dia para você.</p></div>
    <p style="margin-top:24px"><a class="btn gold" href="#/agenda">Confirmar e desativar o dia</a></p>`),

  clientes: () => casca('clientes', topo('42 de 50 contatos · Plano Semente', 'Clientes', `<button class="btn gold">${ic('plus')}Novo cliente</button>`) + `
    <div class="duas lista" style="margin-top:32px"><div><input placeholder="Buscar cliente">
      <div class="cliente on"><strong>Marina Silva</strong><span class="nota" style="margin:0">8 atend.</span></div>
      <div class="cliente"><span>João Pereira</span><span class="nota" style="margin:0">2 atend.</span></div>
      <div class="cliente"><span>Carla Mendes</span><span class="nota" style="margin:0">1 atend.</span></div></div>
    <div><h2 style="font-size:36px">Marina Silva</h2><p class="nota">WhatsApp (11) 98765-4321 · Regras aceitas em 02/11/2026 às 19:42</p>
      <p style="margin:16px 0"><button class="mini">${ic('send')}Abrir WhatsApp</button></p>
      <section><h2>Histórico</h2>${linha('14/12 · Leitura de tarô', '<span class="st ok">Pago</span>')}${linha('30/11 · Leitura de tarô', '<span class="st ok">Pago</span>')}</section>
      <section><h2>Anotações privadas <span>${ic('shield', 'style="width:14px;height:14px"')} só você vê</span></h2><textarea rows="4">Prefere atendimento à noite.</textarea></section></div></div>`),

  servicos: () => casca('servicos', topo('3 serviços', 'Serviços', `<button class="btn gold">${ic('plus')}Novo serviço</button>`) + `<section style="margin-top:32px">
    ${linha('<strong>Leitura de tarô</strong><span class="d">60 min · R$ 120 · pagamento antecipado</span>', '<span class="st ok">Ativo</span>', '<button class="mini">Editar</button>')}
    ${linha('<strong>Jogo de búzios</strong><span class="d">45 min · R$ 150</span>', '<span class="st ok">Ativo</span>', '<button class="mini">Editar</button>')}
    ${linha('<strong>Mapa numerológico</strong><span class="d">90 min · R$ 90</span>', '<span class="st" style="color:var(--muted)">Inativo</span>', '<button class="mini">Editar</button>')}</section>`),

  mensagens: () => casca('mensagens', topo('Modelos editáveis', 'Mensagens') + `
    <div class="tabs" style="margin:32px 0 16px"><button class="chip on">Confirmação</button><button class="chip">Lembrete do dia</button><button class="chip">Remarcação</button></div>
    <div class="painel"><p>Olá, <span class="var">{nome}</span>! Seu atendimento de <span class="var">{serviço}</span> está confirmado para <span class="var">{data}</span> às <span class="var">{hora}</span>. Valor: <span class="var">{valor}</span>. Pagamento: <span class="var">{pagamento}</span>. Leia e aceite as regras: <span class="var">{link_regras}</span></p></div>
    <p class="nota">Toque numa palavra entre chaves para inserir. Ao enviar, o WhatsApp abre com o texto pronto.</p><p style="margin-top:16px"><button class="btn gold">Salvar modelo</button></p>`),

  financeiro: () => casca('financeiro', topo('Dezembro de 2026', 'Financeiro') + `
    <div class="stats"><div class="stat dest"><span class="num">R$ 2.340</span>recebido no mês</div><div class="stat"><span class="num">R$ 480</span>pendente</div><div class="stat"><span class="num">24</span>atendimentos</div></div>
    <section><h2>Lançamentos</h2>
    ${linha('<strong>João P.</strong><span class="d">14/12 · Jogo de búzios · R$ 150</span>', '<span class="st warn">Pendente</span>', `<button class="mini">${ic('check')}Marcar pago</button>`)}
    ${linha('<strong>Marina S.</strong><span class="d">14/12 · Leitura de tarô · R$ 120</span>', '<span class="st ok">Pago</span>', '')}</section>`),

  config: () => casca('config', topo('Sua conta', 'Configurações') + `<section style="margin-top:32px">
    ${linha('<strong>Horários de atendimento</strong><span class="d">Seg a sáb, 10h às 20h</span>', '<button class="mini">Editar</button>')}
    ${linha('<strong>Formas de pagamento e chave Pix</strong><span class="d">Pix, dinheiro</span>', '<button class="mini">Editar</button>')}
    ${linha('<strong>Assistente de configuração</strong><span class="d">Refazer as perguntas iniciais</span>', '<a class="mini" href="#/assistente">Abrir</a>')}
    ${linha('<strong>Link de agendamento</strong><span class="d">Desligado</span>', '<button class="mini">Ligar</button>')}
    ${linha('<strong>Exportar meus dados</strong><span class="d">Baixa um arquivo com tudo</span>', '<button class="mini" onclick="exportar()">Exportar</button>')}
    ${linha('<strong>Excluir conta</strong><span class="d">Apaga todos os dados para sempre</span>', '<button class="mini" style="color:#E57373;border-color:#E57373" onclick="excluirConta()">Excluir</button>')}</section>
    <p class="nota"><a class="link" href="#/termos">Termos de Uso</a> · <a class="link" href="#/privacidade">Política de Privacidade</a> · <a class="link" href="#/admin">Administrador</a></p>`),

  mais: () => casca('mais', topo('', 'Mais') + `<section style="margin-top:24px">${[['servicos', 'Serviços'], ['mensagens', 'Mensagens'], ['financeiro', 'Financeiro'], ['config', 'Configurações']].map(([r, t]) => linha(`<a href="#/${r}"><strong>${t}</strong></a>`, '')).join('')}
    ${linha('<strong>Tema claro / escuro</strong>', '<button class="mini" onclick="tema()">Trocar</button>')}</section>`),

  admin: () => `<div class="cx" style="max-width:760px">${topo('Somente o dono do sistema', 'Administrador')}
    <section style="margin-top:32px">${linha('<strong>ana@exemplo.com</strong><span class="d">desde 01/12 · 42 contatos</span>', '<div class="tabs"><button class="chip on">Semente</button><button class="chip">Caminho</button><button class="chip">Reino</button></div>')}
    ${linha('<strong>pai.jose@exemplo.com</strong><span class="d">desde 05/12 · 180 contatos</span>', '<div class="tabs"><button class="chip">Semente</button><button class="chip on">Caminho</button><button class="chip">Reino</button></div>')}</section>
    <p class="nota">Este painel não mostra clientes nem anotações de ninguém.</p></div>`,

  aceite: () => `<div class="cx"><div class="logo" style="padding:0 0 24px">Arcana <i>Agenda</i></div><h2 style="font-size:40px">Regras do <i>atendimento</i></h2>
    <div class="painel"><p>Pagamento antecipado via Pix.<br>Remarcação com 24 horas de antecedência.<br>Atrasos acima de 15 minutos reduzem o tempo da sessão.</p>
    <p style="margin-top:20px"><button class="btn gold w100">Li e aceito</button></p></div><p class="nota">Esta página não mostra nenhum outro dado.</p></div>`,

  termos: () => `<div class="doc"><h1>Termos de <i>Uso</i></h1><div class="aviso">Rascunho para revisão por um advogado.</div><h2>1. O serviço</h2><p>O texto completo será escrito na etapa 3.</p><p class="nota"><a class="link" href="javascript:history.back()">Voltar</a></p></div>`,
  privacidade: () => `<div class="doc"><h1>Política de <i>Privacidade</i></h1><div class="aviso">Rascunho para revisão. Dados podem revelar religião e são sensíveis pela LGPD.</div><h2>1. Dados que guardamos</h2><p>O texto completo será escrito na etapa 3.</p><p class="nota"><a class="link" href="javascript:history.back()">Voltar</a></p></div>`,
};


// ---------- Etapa 3: login, banco e segurança ----------
const cfg = window.ARCANA || {};
const db = (window.supabase && cfg.SUPABASE_URL && !cfg.SUPABASE_URL.startsWith('COLE'))
  ? supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY) : null;
const PUBLICAS = ['entrar', 'criar', 'esqueci', 'novasenha', 'aceite', 'termos', 'privacidade'];
const msg = (t) => { const m = document.getElementById('msg'); if (m) m.textContent = t; };
const dados = (e) => Object.fromEntries(new FormData(e.target));
const erroPt = (e) => ({ 'Invalid login credentials': 'E-mail ou senha incorretos.', 'User already registered': 'Este e-mail já tem conta.', 'Email not confirmed': 'Confirme seu e-mail pelo link que enviamos.' }[e.message] || e.message);
const semBanco = () => { msg('O banco ainda não foi ligado (falta preencher config.js).'); return false; };

async function entrar(e) { e.preventDefault(); if (!db) return semBanco(); msg('Entrando...');
  const d = dados(e); const { error } = await db.auth.signInWithPassword({ email: d.email, password: d.senha });
  error ? msg(erroPt(error)) : (location.hash = '#/hoje'); return false; }
async function criar(e) { e.preventDefault(); if (!db) return semBanco(); msg('Criando...');
  const d = dados(e); const { data, error } = await db.auth.signUp({ email: d.email, password: d.senha, options: { data: { nome: d.nome }, emailRedirectTo: location.origin + location.pathname } });
  if (error) return msg(erroPt(error)), false;
  data.session ? (location.hash = '#/assistente') : msg('Conta criada! Abra seu e-mail e clique no link de confirmação.'); return false; }
async function esqueci(e) { e.preventDefault(); if (!db) return semBanco();
  const { error } = await db.auth.resetPasswordForEmail(dados(e).email, { redirectTo: location.origin + location.pathname + '#/novasenha' });
  msg(error ? erroPt(error) : 'Pronto! Se o e-mail tiver conta, você vai receber o link.'); return false; }
async function novaSenha(e) { e.preventDefault();
  const { error } = await db.auth.updateUser({ password: dados(e).senha });
  error ? msg(erroPt(error)) : (location.hash = '#/hoje'); return false; }
async function sair() { if (db) await db.auth.signOut(); location.hash = '#/entrar'; }
async function exportar() {
  const tabelas = ['perfis', 'servicos', 'horarios_semanais', 'bloqueios', 'clientes', 'atendimentos', 'modelos_mensagem', 'aceites'];
  const tudo = {}; for (const t of tabelas) tudo[t] = (await db.from(t).select('*')).data;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(tudo, null, 2)], { type: 'application/json' }));
  a.download = 'arcana-meus-dados.json'; a.click(); }
async function excluirConta() {
  if (prompt('Isto apaga TODOS os seus dados para sempre. Digite EXCLUIR para confirmar:') !== 'EXCLUIR') return;
  const { error } = await db.rpc('excluir_minha_conta'); if (error) return alert(error.message);
  await db.auth.signOut(); location.hash = '#/entrar'; }

telas.novasenha = () => publica(`<h2>Nova senha</h2><form onsubmit="return novaSenha(event)"><label>Nova senha (mínimo 8)</label><input name="senha" type="password" minlength="8" required><button class="btn gold w100">Salvar</button><p id="msg" class="nota" role="alert"></p></form>`);

// Utilidades
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const brl = (v) => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const soDigitos = (t) => String(t || '').replace(/\D/g, '');
const waLink = (fone, texto = '') => { let n = soDigitos(fone); if (n && !n.startsWith('55')) n = '55' + n; return `https://wa.me/${n}${texto ? '?text=' + encodeURIComponent(texto) : ''}`; };
const fmtData = (d) => new Date(d).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const erroAmigavel = (e) => e.message.includes('Limite') ? e.message + ' Fale com o suporte para mudar de plano.' : e.message;

// ---------- Etapa 4: SERVIÇOS ----------
let servicos = [], editServ = null;
const servicosExemplo = telas.servicos;
telas.servicos = () => !db ? servicosExemplo() : casca('servicos', topo('O que você oferece', 'Serviços', `<button class="btn gold" onclick="formServico()">${ic('plus')}Novo serviço</button>`) +
  `<div id="form-serv"></div><section id="lista-serv" style="margin-top:32px"><p class="nota">Carregando...</p></section>`);
async function carregarServicos() {
  const { data, error } = await db.from('servicos').select('*').order('ativo', { ascending: false }).order('nome');
  const box = document.getElementById('lista-serv'); if (!box) return;
  if (error) return box.innerHTML = `<p class="nota">${esc(error.message)}</p>`;
  servicos = data;
  box.innerHTML = data.length ? data.map((s) => linha(`<strong>${esc(s.nome)}</strong><span class="d">${s.duracao_min} min · ${brl(s.valor)}${s.regras ? ' · ' + esc(s.regras.slice(0, 60)) : ''}</span>`,
    `<button class="st ${s.ativo ? 'ok' : ''}" style="${s.ativo ? '' : 'color:var(--muted)'}" onclick="alternarServico('${s.id}',${!s.ativo})" title="Clique para ${s.ativo ? 'desativar' : 'ativar'}">${s.ativo ? 'Ativo' : 'Inativo'}</button>`,
    `<button class="mini" onclick="formServico('${s.id}')">Editar</button>`)).join('')
    : `<div class="vazio">${lua}<p>Você ainda não tem serviços. Clique em <b>Novo serviço</b> e cadastre o primeiro, por exemplo "Leitura de tarô".</p></div>`;
}
function formServico(id) {
  const s = servicos.find((x) => x.id === id) || { nome: '', valor: '', duracao_min: 60, regras: '', ativo: true }; editServ = id || null;
  document.getElementById('form-serv').innerHTML = `<form class="painel" style="margin-top:32px" onsubmit="return salvarServico(event)">
    <h2 style="font-size:28px;margin-bottom:16px">${id ? 'Editar serviço' : 'Novo serviço'}</h2>
    <label>Nome</label><input name="nome" required value="${esc(s.nome)}" placeholder="Ex.: Leitura de tarô">
    <div class="duas" style="gap:16px"><div><label>Valor (R$)</label><input name="valor" required inputmode="decimal" value="${s.valor === '' ? '' : String(s.valor).replace('.', ',')}" placeholder="120,00"></div>
    <div><label>Duração (minutos)</label><input name="duracao" type="number" min="5" step="5" required value="${s.duracao_min}"></div></div>
    <label>Regras (aparecem para o cliente aceitar)</label><textarea name="regras" rows="3" placeholder="Ex.: pagamento antecipado; remarcação com 24h">${esc(s.regras)}</textarea>
    <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="ativo" ${s.ativo ? 'checked' : ''} style="width:auto;margin:0">Serviço ativo</label><br>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn gold">Salvar</button><button type="button" class="btn ghost" onclick="document.getElementById('form-serv').innerHTML=''">Cancelar</button>
    ${id ? `<button type="button" class="btn ghost" style="color:#E57373" onclick="apagarServico('${id}')">Apagar</button>` : ''}</div></form>`;
  const f = document.querySelector('#form-serv input'); f.focus(); f.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
async function salvarServico(e) { e.preventDefault(); const d = dados(e);
  const valor = Number(String(d.valor).replace(/\./g, '').replace(',', '.'));
  if (isNaN(valor) || valor < 0) return alert('Valor inválido. Use, por exemplo, 120,00'), false;
  const reg = { nome: d.nome.trim(), valor, duracao_min: Number(d.duracao), regras: d.regras.trim() || null, ativo: !!d.ativo };
  const { error } = editServ ? await db.from('servicos').update(reg).eq('id', editServ) : await db.from('servicos').insert(reg);
  if (error) return alert(error.message), false;
  document.getElementById('form-serv').innerHTML = ''; carregarServicos(); return false; }
async function alternarServico(id, ativo) { await db.from('servicos').update({ ativo }).eq('id', id); carregarServicos(); }
async function apagarServico(id) { if (!confirm('Apagar este serviço? Os atendimentos antigos continuam guardados.')) return;
  const { error } = await db.from('servicos').delete().eq('id', id); if (error) return alert(error.message);
  document.getElementById('form-serv').innerHTML = ''; carregarServicos(); }

// ---------- Etapa 4: CLIENTES ----------
let clientes = [], clienteAberto = null;
const clientesExemplo = telas.clientes;
telas.clientes = () => !db ? clientesExemplo() : casca('clientes', `<div id="topo-cli">${topo('Carregando...', 'Clientes', `<button class="btn gold" onclick="formCliente()">${ic('plus')}Novo cliente</button>`)}</div>
  <div class="duas lista" style="margin-top:32px"><div><input id="busca" placeholder="Buscar por nome ou WhatsApp" oninput="listarClientes()"><div id="lista-cli"></div></div><div id="ficha"></div></div>`);
async function carregarClientes(abrirId) {
  const [{ data, error }, { data: perfil }] = await Promise.all([db.from('clientes').select('*').order('nome'), db.from('perfis').select('plano').single()]);
  if (error) return document.getElementById('lista-cli').innerHTML = `<p class="nota">${esc(error.message)}</p>`;
  clientes = data; const lim = { A: 50, B: 300 }[perfil?.plano]; const nomes = { A: 'Semente', B: 'Caminho', C: 'Reino' };
  document.querySelector('#topo-cli small').textContent = `${data.length}${lim ? ' de ' + lim : ''} contatos · Plano ${nomes[perfil?.plano] || ''}`;
  listarClientes(); if (abrirId || clienteAberto) abrirCliente(abrirId || clienteAberto); else if (!data.length) formCliente();
}
function listarClientes() {
  const q = (document.getElementById('busca')?.value || '').toLowerCase(); const qd = soDigitos(q);
  const lista = clientes.filter((c) => c.nome.toLowerCase().includes(q) || (qd && soDigitos(c.whatsapp).includes(qd)));
  document.getElementById('lista-cli').innerHTML = lista.length ? lista.map((c) => `<button class="cliente w100 ${c.id === clienteAberto ? 'on' : ''}" onclick="abrirCliente('${c.id}')"><span>${esc(c.nome)}</span><span class="nota" style="margin:0">${esc(c.whatsapp || '')}</span></button>`).join('')
    : `<p class="nota">${clientes.length ? 'Ninguém encontrado com essa busca.' : 'Nenhum cliente ainda.'}</p>`;
}
async function abrirCliente(id) {
  clienteAberto = id; listarClientes(); const c = clientes.find((x) => x.id === id); if (!c) return;
  const { data: hist } = await db.from('atendimentos').select('inicio,valor,pago,status,servicos(nome)').eq('cliente', id).order('inicio', { ascending: false });
  const { data: ac } = await db.from('aceites').select('aceito_em').eq('cliente', id).not('aceito_em', 'is', null).order('aceito_em', { ascending: false }).limit(1);
  document.getElementById('ficha').innerHTML = `<h2 style="font-size:36px">${esc(c.nome)}</h2>
    <p class="nota" style="margin-top:4px">${c.whatsapp ? 'WhatsApp ' + esc(c.whatsapp) : 'Sem WhatsApp'}${ac?.length ? ' · Regras aceitas em ' + fmtData(ac[0].aceito_em) : ' · Regras ainda não aceitas'}</p>
    <p style="margin:16px 0;display:flex;gap:8px;flex-wrap:wrap">${c.whatsapp ? `<a class="mini" target="_blank" rel="noopener" href="${waLink(c.whatsapp)}">${ic('send')}Abrir WhatsApp</a>` : ''}<button class="mini" onclick="formCliente('${c.id}')">Editar</button></p>
    <section><h2>Histórico <span>${hist?.length || 0} atendimentos</span></h2>${hist?.length ? hist.map((h) => linha(`${fmtData(h.inicio)} · ${esc(h.servicos?.nome || 'Serviço')}<span class="d">${brl(h.valor)}${h.status === 'cancelado' ? ' · cancelado' : ''}</span>`, `<span class="st ${h.pago ? 'ok' : 'warn'}">${h.pago ? 'Pago' : 'Pendente'}</span>`)).join('') : '<p class="nota">Nenhum atendimento ainda. Eles aparecem aqui quando você marcar na Agenda.</p>'}</section>
    <section><h2>Anotações privadas <span>${ic('shield', 'style="width:14px;height:14px"')} só você vê</span></h2><textarea id="notas" rows="5" placeholder="Escreva aqui o que quiser lembrar sobre esta pessoa.">${esc(c.anotacoes)}</textarea>
    <button class="btn ghost" onclick="salvarNotas('${c.id}')">Salvar anotações</button> <span id="notas-ok" class="nota"></span></section>`;
}
async function salvarNotas(id) { const t = document.getElementById('notas').value;
  const { error } = await db.from('clientes').update({ anotacoes: t }).eq('id', id); if (error) return alert(error.message);
  clientes.find((x) => x.id === id).anotacoes = t; document.getElementById('notas-ok').textContent = 'Salvo ✓'; }
function formCliente(id) {
  const c = clientes.find((x) => x.id === id) || { nome: '', whatsapp: '' };
  document.getElementById('ficha').innerHTML = `<form class="painel" onsubmit="return salvarCliente(event,'${id || ''}')"><h2 style="font-size:28px;margin-bottom:16px">${id ? 'Editar cliente' : 'Novo cliente'}</h2>
    <label>Nome</label><input name="nome" required value="${esc(c.nome)}"><label>WhatsApp com DDD</label><input name="whatsapp" inputmode="tel" value="${esc(c.whatsapp)}" placeholder="(11) 90000-0000">
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn gold">Salvar</button>${id ? `<button type="button" class="btn ghost" onclick="abrirCliente('${id}')">Cancelar</button><button type="button" class="btn ghost" style="color:#E57373" onclick="apagarCliente('${id}')">Apagar cliente</button>` : ''}</div><p id="msg" class="nota" role="alert"></p></form>`;
  document.querySelector('#ficha input').focus();
}
async function salvarCliente(e, id) { e.preventDefault(); const d = dados(e);
  const fone = soDigitos(d.whatsapp); if (fone && (fone.length < 10 || fone.length > 13)) return msg('WhatsApp inválido. Coloque o DDD, por exemplo (11) 98765-4321.'), false;
  const reg = { nome: d.nome.trim(), whatsapp: d.whatsapp.trim() || null };
  const r = id ? await db.from('clientes').update(reg).eq('id', id).select().single() : await db.from('clientes').insert(reg).select().single();
  if (r.error) return msg(erroAmigavel(r.error)), false;
  carregarClientes(r.data.id); return false; }
async function apagarCliente(id) { if (!confirm('Apagar este cliente e todo o histórico dele? Não dá para desfazer.')) return;
  const { error } = await db.from('clientes').delete().eq('id', id); if (error) return alert(error.message);
  clienteAberto = null; document.getElementById('ficha').innerHTML = ''; carregarClientes(); }


// Admin real
telas.admin = () => `<div class="cx" style="max-width:760px">${topo('Somente o dono do sistema', 'Administrador')}<section id="admin" style="margin-top:32px"><p class="nota">Carregando...</p></section><p class="nota">Este painel não mostra clientes nem anotações de ninguém.</p></div>`;
async function carregarAdmin() {
  const box = document.getElementById('admin'); if (!box || !db) return;
  const { data, error } = await db.rpc('admin_usuarios'); if (error) return box.innerHTML = `<p class="nota">${esc(error.message)}</p>`;
  const nomes = { A: 'Semente', B: 'Caminho', C: 'Reino' };
  box.innerHTML = data.map((u) => linha(`<strong>${esc(u.email)}</strong><span class="d">desde ${new Date(u.desde).toLocaleDateString('pt-BR')} · ${u.contatos} contatos</span>`,
    `<div class="tabs">${'ABC'.split('').map((p) => `<button class="chip ${u.plano === p ? 'on' : ''}" onclick="mudarPlano('${u.id}','${p}')">${nomes[p]}</button>`).join('')}</div>`)).join(''); }
async function mudarPlano(id, p) { const { error } = await db.rpc('admin_mudar_plano', { p_id: id, p_plano: p }); error ? alert(error.message) : carregarAdmin(); }

// Aceite público real: #/aceite/TOKEN
async function carregarAceite(token) {
  const box = document.getElementById('regras'); if (!box || !db || !token) return;
  const { data } = await db.rpc('ver_regras', { p_token: token });
  box.innerHTML = data ? `<p style="white-space:pre-line">${esc(data)}</p><p style="margin-top:20px"><button class="btn gold w100" onclick="aceitar('${esc(token)}')">Li e aceito</button></p>` : '<p>Link inválido.</p>'; }
async function aceitar(token) { await db.rpc('aceitar_regras', { p_token: token }); document.getElementById('regras').innerHTML = '<p>Obrigado! Seu aceite foi registrado.</p>'; }
const aceiteExemplo = telas.aceite;
telas.aceite = () => aceiteExemplo().replace('<div class="painel">', '<div class="painel" id="regras">');

async function abrir() {
  const [r, extra] = (location.hash.replace('#/', '') || 'entrar').split('/');
  const rota = telas[r] ? r : 'entrar';
  if (db && !PUBLICAS.includes(rota)) {
    const { data } = await db.auth.getSession();
    if (!data.session) { location.hash = '#/entrar'; return; }
  }
  document.getElementById('app').innerHTML = telas[rota]();
  window.scrollTo(0, 0);
  if (rota === 'clientes') carregarClientes();
  if (rota === 'servicos') carregarServicos();
  if (rota === 'admin') carregarAdmin();
  if (rota === 'aceite') carregarAceite(extra);
}
if (db) db.auth.onAuthStateChange((ev) => { if (ev === 'PASSWORD_RECOVERY') location.hash = '#/novasenha'; });
addEventListener('hashchange', abrir); abrir();
