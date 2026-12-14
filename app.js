const VERSAO = 47;
// Fase da lua de hoje (cálculo aproximado, sem internet)
function luaHoje() {
  const ciclo = 29.530588853, ref = Date.UTC(2000, 0, 6, 18, 14) / 864e5, f = (((Date.now() / 864e5 - ref) % ciclo) + ciclo) % ciclo / ciclo;
  const nomes = ['Lua nova', 'Lua crescente', 'Quarto crescente', 'Crescente gibosa', 'Lua cheia', 'Minguante gibosa', 'Quarto minguante', 'Lua minguante'];
  const nome = nomes[Math.round(f * 8) % 8], ilum = Math.round((1 - Math.cos(2 * Math.PI * f)) / 2 * 100);
  const r = 14, k = Math.cos(2 * Math.PI * f) * r, cresc = f < .5; // desenho da sombra
  const d = `M16 2 A14 14 0 0 ${cresc ? 1 : 0} 16 30 A${Math.abs(k)} 14 0 0 ${(k > 0) === cresc ? 0 : 1} 16 2Z`;
  return `<div class="lua-hoje" title="${nome}, ${ilum}% iluminada"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" class="lua-fundo"/><path d="${d}" class="lua-luz"/></svg><div><b>${nome}</b><span>${ilum}% iluminada</span></div></div>`;
}
// Planos (valores de teste: mude aqui quando quiser)
const PLANOS = {
  A: { nome: 'Semente', preco: 29.90, limite: 50, frase: 'Para começar a organizar seus atendimentos.', recursos: ['Até 50 contatos|Ideal para quem está começando', 'Agenda sem conflito|Marque, remarque e veja o dia, a semana e o mês. O sistema nunca deixa dois atendimentos no mesmo horário', 'Cadastro de clientes|Nome, WhatsApp, histórico e anotações de cada consulente', 'Serviços e valores|Tarô, banho, mapa... cada um com preço e duração', 'Horários de atendimento|Seus dias e horas de trabalho, com folgas e imprevistos', 'Lembretes no WhatsApp|A mensagem já vai pronta: é só apertar enviar', 'Modelos de mensagem|Confirmação, véspera e agradecimento, do seu jeito', 'Regras de atendimento|O cliente aceita suas regras por um link antes da consulta'], financeiro: false, link: false, mapa: false, diario: false, calendario: false, relatorios: false, ficha: false },
  B: { nome: 'Caminho', preco: 59.90, limite: 300, frase: 'Para quem vive do seu dom e quer crescer.', recursos: ['Até 300 contatos|6 vezes mais espaço que o Semente', 'Tudo do Semente|Agenda, clientes, serviços, lembretes e regras', 'Financeiro completo|Quem pagou, quem falta pagar, despesas e o seu lucro real do mês', 'Link de agendamento|O cliente escolhe o horário sozinho e você só aprova', 'Mapa astral|Calcule o mapa do cliente na hora, com casas e aspectos', 'Diário de tiragens|Guarde cada tiragem, as cartas que saíram e o que aconteceu depois', 'Calendário lunar e astrológico|Fases da lua, eclipses e planetas retrógrados para planejar seus trabalhos', 'Relatórios|Seus melhores meses, serviços e clientes em gráficos', 'Ficha espiritual|Signo solar, idade e números cabalísticos (destino e nome) de cada cliente'], financeiro: true, link: true, mapa: true, diario: true, calendario: true, relatorios: true, ficha: true },
  C: { nome: 'Reino', preco: 119.90, limite: null, frase: 'Para casas, terreiros e agendas cheias, sem limite nenhum.', recursos: ['Contatos ilimitados|Cadastre quantos consulentes quiser, para sempre', 'Agenda sem conflito|Marque, remarque e veja o dia, a semana e o mês. O sistema nunca deixa dois atendimentos no mesmo horário', 'Cadastro de clientes|Nome, WhatsApp, histórico e anotações de cada consulente', 'Serviços e valores|Tarô, banho, mapa... cada um com preço e duração', 'Horários de atendimento|Seus dias e horas de trabalho, com folgas e imprevistos', 'Lembretes no WhatsApp|A mensagem já vai pronta: é só apertar enviar', 'Modelos de mensagem|Confirmação, véspera e agradecimento, do seu jeito', 'Regras de atendimento|O cliente aceita suas regras por um link antes da consulta', 'Financeiro completo|Quem pagou, quem falta pagar, despesas e o seu lucro real do mês', 'Link de agendamento|O cliente escolhe o horário sozinho e você só aprova', 'Mapa astral|Calcule o mapa do cliente na hora, com casas e aspectos', 'Diário de tiragens|Guarde cada tiragem, as cartas que saíram e o que aconteceu depois', 'Calendário lunar e astrológico|Fases da lua, eclipses e planetas retrógrados para planejar seus trabalhos', 'Relatórios|Seus melhores meses, serviços e clientes em gráficos', 'Ficha espiritual|Signo solar, idade e números cabalísticos (destino e nome) de cada cliente', 'Maior desconto em reais|As metas e o tempo de casa descontam sobre o valor maior'], financeiro: true, link: true, mapa: true, diario: true, calendario: true, relatorios: true, ficha: true },
};
// Arcana Agenda - etapa 2: visual e navegação (dados de exemplo, sem banco ainda)
const ic = (n, s = '') => `<svg class="ic" ${s}><use href="#${n}"/></svg>`;
const menu = [
  ['hoje', 'sun', 'Hoje'], ['agenda', 'cal', 'Agenda'], ['clientes', 'users', 'Clientes'],
  ['servicos', 'spark', 'Serviços'], ['mensagens', 'msg', 'Mensagens'], ['financeiro', 'wallet', 'Financeiro'], ['mapa', 'astro', 'Mapa astral'], ['diario', 'book', 'Diário de tiragens'], ['calendario', 'moon', 'Calendário lunar'], ['relatorios', 'chart', 'Relatórios'],
];
// Menu separado por assunto
const GRUPOS = [['Dia a dia', ['hoje', 'agenda', 'clientes']], ['Gestão', ['servicos', 'mensagens', 'financeiro', 'relatorios']], ['Espiritual', ['mapa', 'diario', 'calendario']]];
const tema = () => { document.body.classList.toggle('claro'); localStorage.tema = document.body.classList.contains('claro') ? 'claro' : 'escuro'; };
if (localStorage.tema === 'claro') document.body.classList.add('claro');

function casca(atual, conteudo) {
  const itens = GRUPOS.map(([g, rs]) => `<small class="nav-grupo">${g}</small>` + rs.map((r) => menu.find((m) => m[0] === r)).map(([r, i, t]) => `<a class="nav ${r === atual ? 'on' : ''}" href="#/${r}">${ic(i)}${t}</a>`).join('')).join('');
  return `<div class="shell"><aside class="side" aria-label="Menu"><div class="logo"><svg class="estrela" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>Arcana <i>Agenda</i></div>${itens}
  <div class="fim">${luaHoje()}<button class="nav" onclick="tema()">${ic('moon')}Tema claro / escuro</button>
  <a class="nav ${atual === 'config' ? 'on' : ''}" href="#/config">${ic('cog')}Configurações</a>
  <button class="nav" onclick="sair()">${ic('send')}Sair</button><small class="nota" style="padding:0 12px">Versão ${VERSAO}</small></div></aside>
  <main>${conteudo}</main><aside class="painel-dir" id="painel-dir" aria-label="Painel do dia"></aside></div>
  <nav class="barra" aria-label="Menu"><a class="${atual === 'hoje' ? 'on' : ''}" href="#/hoje">${ic('sun')}Hoje</a>
  <a class="${atual === 'agenda' ? 'on' : ''}" href="#/agenda">${ic('cal')}Agenda</a>
  <a class="mais" href="#/agenda" aria-label="Marcar atendimento">${ic('plus', 'style="width:26px;height:26px"')}</a>
  <a class="${atual === 'clientes' ? 'on' : ''}" href="#/clientes">${ic('users')}Clientes</a>
  <a class="${atual === 'mais' ? 'on' : ''}" href="#/mais">${ic('menu')}Mais</a></nav>`;
}
const topo = (peq, titulo, botao = '') => `<div class="topo"><div><small>${peq}</small><h1>${titulo}</h1></div>${botao}</div>`;
const lua = `<svg viewBox="0 0 60 60" fill="none" stroke="#D9B45B" stroke-width="1.2"><circle cx="30" cy="30" r="22" opacity=".35"/><path d="M36 14a16 16 0 1 0 10 24 13 13 0 1 1-10-24z"/></svg>`;
const linha = (a, b, c = '') => `<div class="row" style="grid-template-columns:1fr auto auto"><div>${a}</div>${b}${c}</div>`;

const publica = (conteudo) => `<div class="pub"><div class="arte"><div class="orbita" aria-hidden="true"></div><svg viewBox="-25 0 610 430" role="img" aria-label="Três cartas: Lua, Estrela e Sol"><circle cx="331" cy="77" r="1.6" fill="#F3E3B5" opacity="0.59"/><circle cx="74" cy="420" r="0.6" fill="#F3E3B5" opacity="0.42"/><circle cx="59" cy="259" r="0.8" fill="#F3E3B5" opacity="0.22"/><circle cx="444" cy="214" r="0.6" fill="#F3E3B5" opacity="0.34"/><circle cx="434" cy="30" r="0.6" fill="#F3E3B5" opacity="0.77"/><circle cx="63" cy="295" r="1.6" fill="#F3E3B5" opacity="0.23"/><circle cx="226" cy="23" r="0.8" fill="#F3E3B5" opacity="0.37"/><circle cx="147" cy="276" r="0.6" fill="#F3E3B5" opacity="0.54"/><circle cx="185" cy="52" r="0.8" fill="#F3E3B5" opacity="0.42"/><circle cx="560" cy="364" r="0.6" fill="#F3E3B5" opacity="0.54"/><circle cx="210" cy="254" r="1.6" fill="#F3E3B5" opacity="0.67"/><circle cx="476" cy="299" r="1.6" fill="#F3E3B5" opacity="0.42"/><circle cx="254" cy="406" r="0.8" fill="#F3E3B5" opacity="0.62"/><circle cx="249" cy="41" r="1" fill="#F3E3B5" opacity="0.52"/><circle cx="351" cy="373" r="1.6" fill="#F3E3B5" opacity="0.37"/><circle cx="74" cy="60" r="1.6" fill="#F3E3B5" opacity="0.30"/><circle cx="350" cy="77" r="1.6" fill="#F3E3B5" opacity="0.45"/><circle cx="79" cy="391" r="1" fill="#F3E3B5" opacity="0.40"/><circle cx="358" cy="304" r="1.6" fill="#F3E3B5" opacity="0.55"/><circle cx="467" cy="35" r="0.6" fill="#F3E3B5" opacity="0.77"/><circle cx="485" cy="356" r="0.6" fill="#F3E3B5" opacity="0.24"/><circle cx="317" cy="331" r="1.6" fill="#F3E3B5" opacity="0.37"/><circle cx="395" cy="342" r="1" fill="#F3E3B5" opacity="0.21"/><circle cx="472" cy="181" r="0.8" fill="#F3E3B5" opacity="0.57"/><circle cx="505" cy="30" r="0.8" fill="#F3E3B5" opacity="0.66"/><circle cx="132" cy="378" r="0.8" fill="#F3E3B5" opacity="0.44"/><circle cx="508" cy="41" r="0.8" fill="#F3E3B5" opacity="0.47"/><circle cx="284" cy="70" r="1.6" fill="#F3E3B5" opacity="0.72"/><circle cx="285" cy="361" r="1.6" fill="#F3E3B5" opacity="0.79"/><circle cx="389" cy="118" r="0.8" fill="#F3E3B5" opacity="0.25"/><circle cx="154" cy="118" r="0.8" fill="#F3E3B5" opacity="0.21"/><circle cx="186" cy="134" r="1" fill="#F3E3B5" opacity="0.20"/><circle cx="429" cy="273" r="1" fill="#F3E3B5" opacity="0.57"/><circle cx="326" cy="64" r="0.6" fill="#F3E3B5" opacity="0.47"/><circle cx="401" cy="203" r="1.6" fill="#F3E3B5" opacity="0.44"/><circle cx="493" cy="324" r="1.6" fill="#F3E3B5" opacity="0.24"/><circle cx="68" cy="106" r="1.6" fill="#F3E3B5" opacity="0.30"/><circle cx="348" cy="307" r="0.6" fill="#F3E3B5" opacity="0.26"/><circle cx="154" cy="274" r="0.6" fill="#F3E3B5" opacity="0.77"/><circle cx="26" cy="36" r="0.8" fill="#F3E3B5" opacity="0.57"/><circle cx="152" cy="324" r="1" fill="#F3E3B5" opacity="0.77"/><circle cx="372" cy="242" r="0.6" fill="#F3E3B5" opacity="0.27"/><circle cx="499" cy="238" r="1.6" fill="#F3E3B5" opacity="0.49"/><circle cx="87" cy="73" r="0.6" fill="#F3E3B5" opacity="0.65"/><circle cx="271" cy="245" r="0.8" fill="#F3E3B5" opacity="0.51"/><circle cx="210" cy="270" r="1" fill="#F3E3B5" opacity="0.29"/><circle cx="556" cy="13" r="1" fill="#F3E3B5" opacity="0.79"/><circle cx="93" cy="356" r="1" fill="#F3E3B5" opacity="0.51"/><circle cx="171" cy="182" r="0.8" fill="#F3E3B5" opacity="0.52"/><circle cx="514" cy="168" r="0.8" fill="#F3E3B5" opacity="0.57"/><circle cx="199" cy="412" r="0.8" fill="#F3E3B5" opacity="0.69"/><circle cx="232" cy="102" r="1.6" fill="#F3E3B5" opacity="0.41"/><circle cx="29" cy="14" r="1" fill="#F3E3B5" opacity="0.48"/><circle cx="198" cy="354" r="1" fill="#F3E3B5" opacity="0.47"/><circle cx="357" cy="186" r="0.6" fill="#F3E3B5" opacity="0.33"/><circle cx="232" cy="240" r="0.8" fill="#F3E3B5" opacity="0.40"/><circle cx="494" cy="319" r="0.6" fill="#F3E3B5" opacity="0.49"/><circle cx="352" cy="409" r="0.6" fill="#F3E3B5" opacity="0.70"/><circle cx="122" cy="198" r="0.8" fill="#F3E3B5" opacity="0.49"/><circle cx="182" cy="222" r="1" fill="#F3E3B5" opacity="0.25"/><circle cx="405" cy="237" r="1.6" fill="#F3E3B5" opacity="0.65"/><circle cx="86" cy="371" r="0.8" fill="#F3E3B5" opacity="0.30"/><circle cx="130" cy="14" r="0.8" fill="#F3E3B5" opacity="0.55"/><circle cx="476" cy="412" r="0.8" fill="#F3E3B5" opacity="0.57"/><circle cx="485" cy="336" r="1" fill="#F3E3B5" opacity="0.29"/><circle cx="134" cy="10" r="0.6" fill="#F3E3B5" opacity="0.68"/><circle cx="105" cy="269" r="0.8" fill="#F3E3B5" opacity="0.46"/><circle cx="199" cy="422" r="0.8" fill="#F3E3B5" opacity="0.22"/><circle cx="217" cy="149" r="0.8" fill="#F3E3B5" opacity="0.66"/><circle cx="333" cy="132" r="1.6" fill="#F3E3B5" opacity="0.70"/><circle cx="280" cy="215" r="190" fill="none" stroke="#D9B45B" opacity=".18"/><g transform="translate(105,232) rotate(-12)"><rect x="-85" y="-140" width="170" height="280" rx="14" fill="#1C1430" stroke="#D9B45B" stroke-width="1.5"/><rect x="-74" y="-129" width="148" height="258" rx="9" fill="none" stroke="#D9B45B" opacity=".45"/><circle cy="-10" r="46" fill="#D9B45B"/><circle cx="20" cy="-22" r="40" fill="#1C1430"/><text y="112" text-anchor="middle" fill="#F4EEE2" font-family="Cormorant Garamond,Georgia,serif" font-size="17" letter-spacing="3">A LUA</text></g><g transform="translate(455,232) rotate(12)"><rect x="-85" y="-140" width="170" height="280" rx="14" fill="#1C1430" stroke="#D9B45B" stroke-width="1.5"/><rect x="-74" y="-129" width="148" height="258" rx="9" fill="none" stroke="#D9B45B" opacity=".45"/><line x1="40.0" y1="-10.0" x2="68.0" y2="-10.0" stroke="#D9B45B"/><line x1="37.0" y1="5.3" x2="53.6" y2="12.2" stroke="#D9B45B"/><line x1="28.3" y1="18.3" x2="48.1" y2="38.1" stroke="#D9B45B"/><line x1="15.3" y1="27.0" x2="22.2" y2="43.6" stroke="#D9B45B"/><line x1="0.0" y1="30.0" x2="0.0" y2="58.0" stroke="#D9B45B"/><line x1="-15.3" y1="27.0" x2="-22.2" y2="43.6" stroke="#D9B45B"/><line x1="-28.3" y1="18.3" x2="-48.1" y2="38.1" stroke="#D9B45B"/><line x1="-37.0" y1="5.3" x2="-53.6" y2="12.2" stroke="#D9B45B"/><line x1="-40.0" y1="-10.0" x2="-68.0" y2="-10.0" stroke="#D9B45B"/><line x1="-37.0" y1="-25.3" x2="-53.6" y2="-32.2" stroke="#D9B45B"/><line x1="-28.3" y1="-38.3" x2="-48.1" y2="-58.1" stroke="#D9B45B"/><line x1="-15.3" y1="-47.0" x2="-22.2" y2="-63.6" stroke="#D9B45B"/><line x1="-0.0" y1="-50.0" x2="-0.0" y2="-78.0" stroke="#D9B45B"/><line x1="15.3" y1="-47.0" x2="22.2" y2="-63.6" stroke="#D9B45B"/><line x1="28.3" y1="-38.3" x2="48.1" y2="-58.1" stroke="#D9B45B"/><line x1="37.0" y1="-25.3" x2="53.6" y2="-32.2" stroke="#D9B45B"/><circle cy="-10" r="30" fill="#D9B45B"/><text y="112" text-anchor="middle" fill="#F4EEE2" font-family="Cormorant Garamond,Georgia,serif" font-size="17" letter-spacing="3">O SOL</text></g><g transform="translate(280,205) rotate(0)"><rect x="-85" y="-140" width="170" height="280" rx="14" fill="#1C1430" stroke="#D9B45B" stroke-width="1.5"/><rect x="-74" y="-129" width="148" height="258" rx="9" fill="none" stroke="#D9B45B" opacity=".45"/><path d="M0 -76 L13 -23 L66 -10 L13 3 L0 56 L-13 3 L-66 -10 L-13 -23Z" fill="#D9B45B"/><circle cy="-10" r="72" fill="none" stroke="#D9B45B" opacity=".4"/><text y="112" text-anchor="middle" fill="#F4EEE2" font-family="Cormorant Garamond,Georgia,serif" font-size="17" letter-spacing="3">A ESTRELA</text></g></svg>
<h1>Você atende.<br><i>A Arcana organiza.</i></h1><p>A secretária de quem trabalha com a espiritualidade: agenda, clientes, valores, regras e lembretes em um só lugar.</p>
<ul class="vantagens"><li>✦ Agenda que não deixa marcar dois no mesmo horário</li><li>✦ Mensagens prontas no WhatsApp em um clique</li><li>✦ Seus dados protegidos, só você vê seus clientes</li></ul></div>
<div class="form"><div class="cartao-login">${conteudo}</div></div></div>`;

const telas = {
  entrar: () => publica(`<div class="logo" style="font-size:32px;margin-bottom:32px">Arcana <i>Agenda</i></div><h2>Entrar</h2>
    <form onsubmit="return entrar(event)"><label>E-mail</label><input name="email" type="email" required placeholder="voce@email.com" autocomplete="email"><label>Senha</label><input name="senha" type="password" required autocomplete="current-password">
    <button class="btn gold w100">Entrar</button><p id="msg" class="nota" role="alert"></p></form>
    <p class="cent"><a class="link" href="#/esqueci">Esqueci minha senha</a> · <a class="link" href="#/criar">Criar conta</a></p>`),
  criar: () => publica(`<h2>Criar conta</h2><form onsubmit="return criar(event)"><label>Seu nome</label><input name="nome" required><label>E-mail</label><input name="email" type="email" required><label>Senha (mínimo 8 caracteres)</label><input name="senha" type="password" minlength="8" required autocomplete="new-password">
    <label>Código de indicação (opcional)</label><input name="codigo" value="${esc(localStorage.ref || '')}" autocapitalize="characters" placeholder="Se alguém te indicou">
    <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" required style="width:auto;margin:0">Li os <a class="link" href="#/termos">Termos</a> e a <a class="link" href="#/privacidade">Privacidade</a></label><br>
    <button class="btn gold w100">Criar conta</button><p id="msg" class="nota" role="alert"></p></form><p class="cent">Já tem conta? <a class="link" href="#/entrar">Entrar</a></p>`),
  esqueci: () => publica(`<h2>Esqueci minha senha</h2><p class="nota" style="margin:-12px 0 20px">Enviaremos um link para você criar uma nova senha.</p>
    <form onsubmit="return esqueci(event)"><label>E-mail</label><input name="email" type="email" required><button class="btn gold w100">Enviar link</button><p id="msg" class="nota" role="alert"></p></form><p class="cent"><a class="link" href="#/entrar">Voltar</a></p>`),

  assistente: () => `<div class="cx"><div class="logo" style="padding:0">Arcana <i>Agenda</i></div><div class="aviso">O assistente chega na etapa 7. Esta tela ainda é só um desenho. <a class="link" href="#/hoje">Ir para Hoje</a></div>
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

  financeiro: () => casca('financeiro', topo('Dezembro de 2026', 'Financeiro') + `<div class="aviso">Esta tela ainda é só um desenho. O financeiro funciona de verdade na etapa 8. Por enquanto, marque pagamentos na tela Hoje ou na Agenda.</div>
    <div class="stats"><div class="stat dest"><span class="num">R$ 2.340</span>recebido no mês</div><div class="stat"><span class="num">R$ 480</span>pendente</div><div class="stat"><span class="num">24</span>atendimentos</div></div>
    <section><h2>Lançamentos</h2>
    ${linha('<strong>João P.</strong><span class="d">14/12 · Jogo de búzios · R$ 150</span>', '<span class="st warn">Pendente</span>', `<button class="mini">${ic('check')}Marcar pago</button>`)}
    ${linha('<strong>Marina S.</strong><span class="d">14/12 · Leitura de tarô · R$ 120</span>', '<span class="st ok">Pago</span>', '')}</section>`),

  config: () => casca('config', topo('Sua conta', 'Configurações') + `<section style="margin-top:32px">${estaInstalado() ? '' : `<div class="painel" style="margin-bottom:24px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div style="flex:1;min-width:220px"><b>Arcana na tela inicial</b><p class="nota" style="margin:4px 0 0">Abra a Arcana com um toque, como um aplicativo, no celular ou no computador.</p></div><button class="btn gold" onclick="mostrarInstalar(true)">${ic('plus')}Instalar o Arcana</button></div>`}<div class="painel" style="margin-bottom:24px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div style="flex:1;min-width:220px"><b>Tour pelo app</b><p class="nota" style="margin:4px 0 0">Veja de novo, em 1 minuto, para que serve cada área.</p></div><button class="btn ghost" onclick="abrirTour()">${ic('spark')}Ver o tour</button></div>
    ${linha('<strong>Horários de atendimento</strong><span class="d">Os dias e horas em que você atende, toda semana</span>', '<a class="mini" href="#/horarios">Editar</a>')}
    ${linha('<strong>Seus dados e chave Pix</strong><span class="d">Nome, telefone e chave Pix que vão nas mensagens</span>', '<a class="mini" href="#/perfil">Editar</a>')}
    ${linha(`<strong>Meu plano</strong><span class="d">${PLANOS[cachePerfil?.plano || 'A'].nome} · ${brl(PLANOS[cachePerfil?.plano || 'A'].preco)}/mês</span>`, '<a class="mini" href="#/plano">Ver planos</a>')}
    ${linha('<strong>Assistente de configuração</strong><span class="d">Responder as perguntas iniciais de novo</span>', '<a class="mini" href="#/assistente">Abrir</a>')}
    <div id="cfg-link">${linha('<strong>Link de agendamento</strong><span class="d">Carregando...</span>', '')}</div>
    ${linha('<strong>Exportar meus dados</strong><span class="d">Baixa um arquivo com tudo</span>', '<button class="mini" onclick="exportar()">Exportar</button>')}
    ${linha('<strong>Excluir conta</strong><span class="d">Apaga todos os dados para sempre</span>', '<button class="mini" style="color:#E57373;border-color:#E57373" onclick="excluirConta()">Excluir</button>')}</section>
    <p class="nota"><a class="link" href="#/termos">Termos de Uso</a> · <a class="link" href="#/privacidade">Política de Privacidade</a>${cachePerfil?.admin ? ' · <a class="link" href="#/admin">Administrador</a>' : ''}</p><p class="nota">Arcana Agenda · versão ${VERSAO}</p>`),

  mais: () => casca('mais', topo('', 'Mais') + `<section style="margin-top:24px">${[...GRUPOS.slice(1), ['Conta', ['config']]].map(([g, rs]) => `<h2 style="margin-top:24px">${g}</h2>` + rs.map((r) => linha(`<a href="#/${r}"><strong>${(menu.find((m) => m[0] === r) || [0, 0, 'Configurações'])[2]}</strong></a>`, '')).join('')).join('')}
    ${linha('<strong>Tema claro / escuro</strong>', '<button class="mini" onclick="tema()">Trocar</button>')}</section>`),

  admin: () => `<div class="cx" style="max-width:760px">${topo('Somente o dono do sistema', 'Administrador')}
    <section style="margin-top:32px">${linha('<strong>ana@exemplo.com</strong><span class="d">desde 01/12 · 42 contatos</span>', '<div class="tabs"><button class="chip on">Semente</button><button class="chip">Caminho</button><button class="chip">Reino</button></div>')}
    ${linha('<strong>pai.jose@exemplo.com</strong><span class="d">desde 05/12 · 180 contatos</span>', '<div class="tabs"><button class="chip">Semente</button><button class="chip on">Caminho</button><button class="chip">Reino</button></div>')}</section>
    <p class="nota">Este painel não mostra clientes nem anotações de ninguém.</p></div>`,

  aceite: () => `<div class="cx"><div class="logo" style="padding:0 0 24px">Arcana <i>Agenda</i></div><h2 style="font-size:40px">Regras do <i>atendimento</i></h2>
    <div class="painel"><p>Pagamento antecipado via Pix.<br>Remarcação com 24 horas de antecedência.<br>Atrasos acima de 15 minutos reduzem o tempo da sessão.</p>
    <p style="margin-top:20px"><button class="btn gold w100">Li e aceito</button></p></div><p class="nota">Esta página não mostra nenhum outro dado.</p></div>`,

  termos: () => `<div class="doc"><h1>Termos de <i>Uso</i></h1><div class="aviso">Rascunho para revisão por um advogado antes do lançamento.</div>
    <h2>1. O que é a Arcana Agenda</h2><p>Um sistema on-line que ajuda profissionais de espiritualidade (tarólogos, cartomantes, sacerdotes, numerólogos, terapeutas holísticos e outros) a organizar agenda, clientes, serviços, mensagens e pagamentos.</p>
    <h2>2. Quem pode usar</h2><p>Pessoas maiores de 18 anos, que forneçam dados verdadeiros no cadastro e mantenham a senha em segredo. Você é responsável pelo que acontece na sua conta.</p>
    <h2>3. Seus dados e os dados dos seus clientes</h2><p>Você é o responsável (controlador, pela LGPD) pelos dados dos seus clientes que cadastra. Use-os apenas para os seus atendimentos e tenha base legal para isso, como o consentimento do cliente. A Arcana Agenda atua como operadora: guarda e processa esses dados só para prestar o serviço.</p>
    <h2>4. Mensagens pelo WhatsApp</h2><p>O sistema apenas abre o WhatsApp com um texto pronto. O envio é feito por você, na sua conta de WhatsApp, e é de sua responsabilidade. Não enviamos mensagens automáticas.</p>
    <h2>5. Planos e pagamentos</h2><p>Os planos têm limites de contatos e de recursos descritos na tela de planos. Os valores podem mudar com aviso prévio de 30 dias. Nesta fase não há cobrança automática.</p>
    <h2>6. Uso proibido</h2><p>É proibido usar o sistema para enviar spam, enganar pessoas, prometer resultados garantidos, discriminar, ou violar a lei e direitos de terceiros.</p>
    <h2>7. Disponibilidade</h2><p>Fazemos o possível para o sistema funcionar sempre, mas podem ocorrer interrupções. Recomendamos exportar seus dados de tempos em tempos (Configurações → Exportar).</p>
    <h2>8. Cancelamento</h2><p>Você pode excluir sua conta a qualquer momento em Configurações → Excluir conta. Todos os dados são apagados de forma definitiva.</p>
    <h2>9. Foro</h2><p>Estes termos seguem as leis do Brasil. [Completar: cidade do foro e dados da empresa responsável, CNPJ e contato.]</p>
    <p class="nota" style="margin-top:32px"><a class="link" href="javascript:history.back()">Voltar</a></p></div>`,
  privacidade: () => `<div class="doc"><h1>Política de <i>Privacidade</i></h1><div class="aviso">Rascunho para revisão por um advogado antes do lançamento.</div>
    <h2>1. Quem somos</h2><p>Arcana Agenda. [Completar: nome da empresa, CNPJ e e-mail do encarregado de dados (DPO).]</p>
    <h2>2. Dados que guardamos</h2><p><b>Do profissional:</b> nome, e-mail, telefone, chave Pix, formas de pagamento, horários e serviços. <b>Dos clientes do profissional:</b> nome, WhatsApp, histórico de atendimentos, valores, anotações privadas e o registro de aceite das regras (data, hora e texto aceito).</p>
    <h2>3. Dados sensíveis</h2><p>Como os atendimentos podem revelar crença ou religião, tratamos esses dados como sensíveis pela LGPD (art. 11), com cuidado redobrado: acesso restrito, criptografia na transmissão e separação total entre contas.</p>
    <h2>4. Para que usamos</h2><p>Somente para o funcionamento do sistema: agenda, mensagens, aceite das regras e financeiro. Não vendemos, não alugamos e não usamos esses dados para publicidade.</p>
    <h2>5. Quem tem acesso</h2><p>Cada profissional vê apenas os próprios dados, garantido por regras no banco de dados (Row Level Security). O administrador do sistema vê só e-mail, data de cadastro, plano e quantidade de contatos, nunca clientes ou anotações.</p>
    <h2>6. Onde ficam os dados</h2><p>Em servidores do Supabase (banco de dados e login) e do Cloudflare (site). Esses fornecedores podem armazenar dados fora do Brasil, com garantias contratuais de proteção.</p>
    <h2>7. Seus direitos</h2><p>Você pode acessar, corrigir, exportar (Configurações → Exportar) e apagar seus dados (Configurações → Excluir conta) a qualquer momento. Clientes de um profissional devem pedir seus direitos diretamente a ele.</p>
    <h2>8. Por quanto tempo</h2><p>Enquanto a conta existir. Ao excluir a conta, todos os dados são apagados de forma definitiva.</p>
    <h2>9. Cookies</h2><p>Usamos apenas o armazenamento do navegador necessário para manter você conectado e lembrar o tema escolhido. Não usamos cookies de rastreamento.</p>
    <p class="nota" style="margin-top:32px"><a class="link" href="javascript:history.back()">Voltar</a></p></div>`,
};


// ---------- Etapa 3: login, banco e segurança ----------
const cfg = window.ARCANA || {};
const db = (window.supabase && cfg.SUPABASE_URL && !cfg.SUPABASE_URL.startsWith('COLE'))
  ? supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY) : null;
const PUBLICAS = ['inicio', 'entrar', 'criar', 'esqueci', 'novasenha', 'aceite', 'termos', 'privacidade', 'agendar'];
const msg = (t) => { const m = document.getElementById('msg'); if (m) m.textContent = t; };
const dados = (e) => Object.fromEntries(new FormData(e.target));
const erroPt = (e) => ({ 'Invalid login credentials': 'E-mail ou senha incorretos.', 'User already registered': 'Este e-mail já tem conta.', 'Email not confirmed': 'Confirme seu e-mail pelo link que enviamos.' }[e.message] || e.message);
const semBanco = () => { msg('O banco ainda não foi ligado (falta preencher config.js).'); return false; };

async function entrar(e) { e.preventDefault(); if (!db) return semBanco(); msg('Entrando...');
  const d = dados(e); const { error } = await db.auth.signInWithPassword({ email: d.email, password: d.senha });
  error ? msg(erroPt(error)) : (location.hash = '#/hoje'); return false; }
async function criar(e) { e.preventDefault(); if (!db) return semBanco(); msg('Criando...');
  const d = dados(e); if (d.codigo?.trim()) localStorage.ref = d.codigo.trim().toUpperCase(); const { data, error } = await db.auth.signUp({ email: d.email, password: d.senha, options: { data: { nome: d.nome }, emailRedirectTo: location.origin + location.pathname } });
  if (error) return msg(erroPt(error)), false;
  data.session ? (location.hash = '#/hoje') : msg('Conta criada! Abra seu e-mail e clique no link de confirmação.'); return false; }
async function esqueci(e) { e.preventDefault(); if (!db) return semBanco();
  const { error } = await db.auth.resetPasswordForEmail(dados(e).email, { redirectTo: location.origin + location.pathname + '#/novasenha' });
  msg(error ? erroPt(error) : 'Pronto! Se o e-mail tiver conta, você vai receber o link.'); return false; }
async function novaSenha(e) { e.preventDefault();
  const { error } = await db.auth.updateUser({ password: dados(e).senha });
  error ? msg(erroPt(error)) : (location.hash = '#/hoje'); return false; }
async function sair() { cachePerfil = null; cacheModelos = null; localStorage.removeItem('assistente'); localStorage.removeItem('pulouAssistente'); if (db) await db.auth.signOut(); location.hash = '#/entrar'; }
async function exportar() {
  const tabelas = ['perfis', 'servicos', 'horarios_semanais', 'bloqueios', 'clientes', 'atendimentos', 'modelos_mensagem', 'aceites'];
  const tudo = {}; for (const t of tabelas) tudo[t] = (await db.from(t).select('*')).data;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(tudo, null, 2)], { type: 'application/json' }));
  a.download = 'arcana-meus-dados.json'; a.click(); }
async function excluirConta() {
  if (!(await confirmar('Isto apaga TODOS os seus dados para sempre. Digite EXCLUIR para confirmar.', 'EXCLUIR'))) return;
  const { error } = await db.rpc('excluir_minha_conta'); if (error) return aviso(error.message);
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
  if (isNaN(valor) || valor < 0) return aviso('Valor inválido. Use, por exemplo, 120,00'), false;
  const reg = { nome: d.nome.trim(), valor, duracao_min: Number(d.duracao), regras: d.regras.trim() || null, ativo: !!d.ativo };
  const { error } = editServ ? await db.from('servicos').update(reg).eq('id', editServ) : await db.from('servicos').insert(reg);
  if (error) return aviso(error.message), false;
  document.getElementById('form-serv').innerHTML = ''; carregarServicos(); return false; }
async function alternarServico(id, ativo) { await db.from('servicos').update({ ativo }).eq('id', id); carregarServicos(); }
async function apagarServico(id) { if (!(await confirmar('Apagar este serviço? Os atendimentos antigos continuam guardados.'))) return;
  const { error } = await db.from('servicos').delete().eq('id', id); if (error) return aviso(error.message);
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
  const [fe, tir] = await Promise.all([fichaEspiritual(c), tiragensDoCliente(id)]); if (clienteAberto === id) document.getElementById('ficha')?.insertAdjacentHTML('beforeend', fe + tir);
}
async function salvarNotas(id) { const t = document.getElementById('notas').value;
  const { error } = await db.from('clientes').update({ anotacoes: t }).eq('id', id); if (error) return aviso(error.message);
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
async function apagarCliente(id) { if (!(await confirmar('Apagar este cliente e todo o histórico dele? Não dá para desfazer.'))) return;
  const { error } = await db.from('clientes').delete().eq('id', id); if (error) return aviso(error.message);
  clienteAberto = null; document.getElementById('ficha').innerHTML = ''; carregarClientes(); }



// ---------- Etapa 5: AGENDA, HORÁRIOS E IMPREVISTOS ----------
const TZ = 'America/Sao_Paulo';
const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const hojeSP = () => new Date().toLocaleDateString('en-CA', { timeZone: TZ });
const addDias = (d, n) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
const dow = (d) => new Date(d + 'T12:00:00Z').getUTCDay();
const ts = (d, h) => `${d}T${h}:00-03:00`; // São Paulo não tem horário de verão desde 2019
const diaSP = (iso) => new Date(iso).toLocaleDateString('en-CA', { timeZone: TZ });
const horaSP = (iso) => new Date(iso).toLocaleTimeString('pt-BR', { timeZone: TZ, hour: '2-digit', minute: '2-digit' });
const dataBR = (d) => d.split('-').reverse().join('/');
const nomeDia = (d) => `${DIAS[dow(d)].toLowerCase()}, ${dataBR(d).slice(0, 5)}`;
const hm = (t) => String(t).slice(0, 5);
const minutos = (h) => { const [a, b] = hm(h).split(':').map(Number); return a * 60 + b; };
const deMin = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const erroAgenda = (e) => e.code === '23P01' ? 'Já existe um atendimento nesse horário. Escolha outro.' : e.message;

let ag = { vista: 'semana', data: hojeSP(), horarios: [], bloqueios: [], atend: [], clientes: [], servicos: [] };

async function msgRemarcacao(a) {
  if (!ag.modeloRem) { const { data } = await db.from('modelos_mensagem').select('texto').eq('tipo', 'remarcacao').maybeSingle();
    ag.modeloRem = data?.texto || 'Olá, {nome}! Tive um imprevisto e não poderei atender no dia {data} às {hora} ({serviço}). Podemos remarcar? Me diga o melhor dia para você.'; }
  return ag.modeloRem.replaceAll('{nome}', a.clientes?.nome?.split(' ')[0] || '').replaceAll('{serviço}', a.servicos?.nome || 'atendimento')
    .replaceAll('{data}', dataBR(diaSP(a.inicio))).replaceAll('{hora}', horaSP(a.inicio)).replaceAll('{valor}', brl(a.valor));
}

// --- Meus horários ---
telas.horarios = () => casca('agenda', topo('Repetem toda semana', 'Meus <i>horários</i>') + `<form class="painel" style="margin-top:32px" onsubmit="return salvarHorarios(event)"><div id="hor-lista"><p class="nota">Carregando...</p></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px"><button class="btn gold">Salvar horários</button><a class="btn ghost" href="#/agenda">Voltar para a agenda</a></div><p id="msg" class="nota" role="alert"></p></form>`);
async function carregarHorarios() {
  const { data } = await db.from('horarios_semanais').select('*');
  document.getElementById('hor-lista').innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => { const h = data.find((x) => x.dia_semana === d);
    return `<div class="row" style="grid-template-columns:150px 1fr 1fr"><label style="display:flex;gap:8px;align-items:center;margin:0;color:var(--txt)"><input type="checkbox" name="at${d}" ${h ? 'checked' : ''} style="width:auto;margin:0">${DIAS[d]}</label>
      <div><label>Das</label><input name="ini${d}" inputmode="numeric" maxlength="5" value="${h ? hm(h.inicio) : '09:00'}" style="margin:0"></div><div><label>Às</label><input name="fim${d}" inputmode="numeric" maxlength="5" value="${h ? hm(h.fim) : '18:00'}" style="margin:0"></div></div>`; }).join('');
}
async function salvarHorarios(e) { e.preventDefault(); const d = dados(e); const novos = [];
  for (let i = 0; i < 7; i++) if (d['at' + i]) { if (!normHora(d, 'ini' + i) || !normHora(d, 'fim' + i)) return false; if (d['ini' + i] >= d['fim' + i]) return msg(`${DIAS[i]}: o horário final precisa ser depois do inicial.`), false; novos.push({ dia_semana: i, inicio: d['ini' + i], fim: d['fim' + i] }); }
  const { data: { user } } = await db.auth.getUser();
  let r = await db.from('horarios_semanais').delete().eq('dono', user.id); if (r.error) return msg(r.error.message), false;
  if (novos.length) { r = await db.from('horarios_semanais').insert(novos); if (r.error) return msg(r.error.message), false; }
  msg('Horários salvos ✓ Eles valem para todas as semanas.'); return false; }

// --- Agenda ---
function intervalo() {
  if (ag.vista === 'dia') return [ag.data, addDias(ag.data, 1)];
  if (ag.vista === 'semana') { const ini = addDias(ag.data, -((dow(ag.data) + 6) % 7)); return [ini, addDias(ini, 7)]; }
  const ini = ag.data.slice(0, 8) + '01'; const prox = new Date(ini + 'T12:00:00Z'); prox.setUTCMonth(prox.getUTCMonth() + 1);
  return [ini, prox.toISOString().slice(0, 10)];
}
telas.agenda = () => casca('agenda', `<div class="topo"><div><small id="ag-sub"></small><h1 id="ag-tit">Agenda</h1></div>
  <div class="tabs">${['dia', 'semana', 'mes'].map((v) => `<button class="chip ${ag.vista === v ? 'on' : ''}" onclick="mudarVista('${v}')">${{ dia: 'Dia', semana: 'Semana', mes: 'Mês' }[v]}</button>`).join('')}
  <a class="btn ghost" href="#/imprevisto">${ic('ban')}Bloquear</a><button class="btn gold" onclick="formAtend()">${ic('plus')}Marcar</button></div></div>
  <div class="tabs" style="margin-top:16px"><button class="chip" onclick="andar(-1)" aria-label="Anterior">‹</button><button class="chip" onclick="ag.data=hojeSP();carregarAgenda()">Hoje</button><button class="chip" onclick="andar(1)" aria-label="Próximo">›</button><a class="chip" href="#/horarios">Meus horários</a></div>
  <div id="form-at"></div><div id="ag-corpo" style="margin-top:20px"><p class="nota">Carregando...</p></div>`);
function mudarVista(v) { ag.vista = v; abrir(); }
function andar(n) { if (ag.vista === 'dia') ag.data = addDias(ag.data, n); else if (ag.vista === 'semana') ag.data = addDias(ag.data, 7 * n);
  else { const x = new Date(ag.data.slice(0, 8) + '01T12:00:00Z'); x.setUTCMonth(x.getUTCMonth() + n); ag.data = x.toISOString().slice(0, 10); } carregarAgenda(); }
async function carregarAgenda() {
  const [ini, fim] = intervalo();
  const [h, b, a, c, s] = await Promise.all([
    db.from('horarios_semanais').select('*'),
    db.from('bloqueios').select('*').lt('inicio', ts(fim, '00:00')).gt('fim', ts(ini, '00:00')),
    db.from('atendimentos').select('*, clientes(nome,whatsapp), servicos(nome)').gte('inicio', ts(ini, '00:00')).lt('inicio', ts(fim, '00:00')).neq('status', 'cancelado').order('inicio'),
    db.from('clientes').select('id,nome,whatsapp').order('nome'), db.from('servicos').select('*').eq('ativo', true).order('nome')]);
  const erro = [h, b, a, c, s].find((r) => r.error); if (erro) return document.getElementById('ag-corpo').innerHTML = `<p class="nota">${esc(erro.error.message)}</p>`;
  Object.assign(ag, { horarios: h.data, bloqueios: b.data, atend: a.data, clientes: c.data, servicos: s.data });
  const [y, m] = ag.data.split('-');
  document.getElementById('ag-sub').textContent = ag.vista === 'mes' ? y : ag.vista === 'semana' ? `Semana de ${dataBR(ini).slice(0, 5)} a ${dataBR(addDias(fim, -1)).slice(0, 5)}` : dataBR(ag.data);
  document.getElementById('ag-tit').innerHTML = ag.vista === 'mes' ? `${MESES[m - 1][0].toUpperCase() + MESES[m - 1].slice(1)}` : ag.vista === 'dia' ? `${DIAS[dow(ag.data)]}` : 'Agenda';
  document.getElementById('ag-corpo').innerHTML = ag.vista === 'dia' ? vistaDia() : ag.vista === 'semana' ? vistaSemana(ini) : vistaMes(ini, fim);
}
const horDoDia = (d) => ag.horarios.filter((x) => x.dia_semana === dow(d));
const bloqDoDia = (d) => ag.bloqueios.filter((x) => new Date(x.inicio) < new Date(ts(addDias(d, 1), '00:00')) && new Date(x.fim) > new Date(ts(d, '00:00')));
const diaTodoBloq = (d) => bloqDoDia(d).some((x) => new Date(x.inicio) <= new Date(ts(d, '00:00')) && new Date(x.fim) >= new Date(ts(addDias(d, 1), '00:00')));
const atDoDia = (d) => ag.atend.filter((x) => diaSP(x.inicio) === d);
function vistaSemana(ini) {
  return `<div class="semana">${[0, 1, 2, 3, 4, 5, 6].map((i) => { const d = addDias(ini, i); const hs = horDoDia(d); const bl = diaTodoBloq(d);
    const cab = `<button class="sem-cab ${d === hojeSP() ? 'hoje' : ''}" onclick="ag.data='${d}';mudarVista('dia')">${DIAS[dow(d)].slice(0, 3)} <b>${d.slice(8)}</b></button>`;
    const info = bl ? '<span class="tag-bloq">Bloqueado</span>' : hs.length ? `<span class="d">${hs.map((x) => hm(x.inicio) + '–' + hm(x.fim)).join(', ')}</span>` : '<span class="d">Folga</span>';
    const evs = atDoDia(d).map((a) => `<button class="ev" onclick="detalheAtend('${a.id}')">${horaSP(a.inicio)} · ${esc(a.clientes?.nome?.split(' ')[0])}</button>`).join('');
    const parc = !bl ? bloqDoDia(d).map((x) => `<span class="tag-bloq">${horaSP(x.inicio)}–${horaSP(x.fim)} bloqueado</span>`).join('') : '';
    return `<div class="sem-dia ${bl ? 'bloq' : ''}">${cab}${info}${parc}${evs}</div>`; }).join('')}</div>
    <p class="nota">Clique no dia para ver os horários livres. O sistema não deixa marcar duas pessoas no mesmo horário.</p>`;
}
function vistaMes(ini, fim) {
  let cel = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((x) => `<div class="cab">${x}</div>`).join('') + '<div></div>'.repeat((dow(ini) + 6) % 7);
  for (let d = ini; d < fim; d = addDias(d, 1)) { const n = atDoDia(d).length; const bl = diaTodoBloq(d);
    cel += `<button class="mes-dia ${bl ? 'bloq' : ''} ${d === hojeSP() ? 'hoje' : ''}" onclick="ag.data='${d}';mudarVista('dia')"><b>${Number(d.slice(8))}</b>${n ? `<span class="ev">${n} atend.</span>` : ''}${bl ? '<span class="d">bloqueado</span>' : !horDoDia(d).length ? '<span class="d">folga</span>' : ''}</button>`; }
  return `<div class="mes">${cel}</div>`;
}
function livres(d) {
  if (diaTodoBloq(d)) return [];
  const passo = 30, ocup = [...atDoDia(d).map((a) => [new Date(a.inicio), new Date(a.fim)]), ...bloqDoDia(d).map((b) => [new Date(b.inicio), new Date(b.fim)])];
  const res = []; for (const h of horDoDia(d)) for (let m = minutos(h.inicio); m < minutos(h.fim); m += passo) {
    const t = new Date(ts(d, deMin(m))); if (t < new Date()) continue;
    if (!ocup.some(([a, b]) => t >= a && t < b)) res.push(deMin(m)); }
  return res;
}
function vistaDia() {
  const d = ag.data, at = atDoDia(d), lv = livres(d);
  const bl = diaTodoBloq(d) ? `<div class="aviso">Este dia está bloqueado${bloqDoDia(d)[0]?.motivo ? ': ' + esc(bloqDoDia(d)[0].motivo) : ''}. <button class="link" onclick="desbloquear('${bloqDoDia(d)[0].id}')">Desbloquear</button></div>`
    : bloqDoDia(d).map((b) => `<div class="aviso">${horaSP(b.inicio)}–${horaSP(b.fim)} bloqueado. <button class="link" onclick="desbloquear('${b.id}')">Desbloquear</button></div>`).join('');
  return `${bl}<section><h2>Atendimentos <span>${at.length}</span></h2>${at.length ? at.map((a) => `<div class="row"><span class="hora">${horaSP(a.inicio)}</span><div><strong>${esc(a.clientes?.nome)}</strong><span class="d">${esc(a.servicos?.nome || 'Serviço')} · até ${horaSP(a.fim)} · ${brl(a.valor)}</span></div>
    <span class="st ${a.pago ? 'ok' : 'warn'}">${a.pago ? 'Pago' : 'Falta pagar'}</span><button class="mini" onclick="detalheAtend('${a.id}')">Abrir</button></div>`).join('') : '<p class="nota">Nenhum atendimento neste dia.</p>'}</section>
    <section><h2>Horários livres <span>${lv.length}</span></h2>${lv.length ? `<div class="chips">${lv.map((h) => `<button class="chip" onclick="formAtend('${d}','${h}')">${h}</button>`).join('')}</div>` : `<p class="nota">${horDoDia(d).length ? 'Nenhum horário livre.' : 'Você não atende neste dia da semana. Mude em <a class="link" href="#/horarios">Meus horários</a>.'}</p>`}</section>`;
}
function formAtend(d = ag.data, h = '') {
  if (!ag.clientes.length) return aviso('Cadastre um cliente primeiro, na tela Clientes.');
  if (!ag.servicos.length) return aviso('Cadastre um serviço ativo primeiro, na tela Serviços.');
  document.getElementById('form-at').innerHTML = `<form class="painel" style="margin-top:24px" onsubmit="return salvarAtend(event)"><h2 style="font-size:28px;margin-bottom:16px">Marcar atendimento</h2>
    <div class="duas" style="gap:16px"><div><label>Cliente</label><select name="cliente" required>${ag.clientes.map((c) => `<option value="${c.id}">${esc(c.nome)}</option>`).join('')}</select></div>
    <div><label>Serviço</label><select name="servico" required>${ag.servicos.map((s) => `<option value="${s.id}">${esc(s.nome)} · ${s.duracao_min} min · ${brl(s.valor)}</option>`).join('')}</select></div>
    <div><label>Dia</label>${campoDia(d)}</div><div><label>Hora</label><input name="hora" required value="${h}" inputmode="numeric" placeholder="14:00" maxlength="5"></div>
    <div><label>Forma de pagamento</label><select name="pag">${(cachePerfil?.formas_pagamento || 'Pix, Dinheiro, Cartão, Transferência').split(', ').map((x) => `<option>${esc(x)}</option>`).join('')}</select></div>
    <div><label>Já está pago?</label><select name="pago"><option value="">Não</option><option value="1">Sim</option></select></div></div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn gold">Marcar</button><button type="button" class="btn ghost" onclick="document.getElementById('form-at').innerHTML=''">Cancelar</button></div><p id="msg" class="nota" role="alert"></p></form>`;
  const f = document.querySelector('#form-at select'); f.focus(); f.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
async function salvarAtend(e) { e.preventDefault(); const d = dados(e); if (!normDia(d) || !normHora(d, 'hora')) return false; const s = ag.servicos.find((x) => x.id === d.servico);
  const inicio = new Date(ts(d.dia, d.hora)); const fim = new Date(inicio.getTime() + s.duracao_min * 60000);
  const hs = ag.horarios.filter((x) => x.dia_semana === dow(d.dia));
  const dentro = hs.some((x) => minutos(d.hora) >= minutos(x.inicio) && minutos(d.hora) + s.duracao_min <= minutos(x.fim));
  if (!dentro && !(await confirmar('Este horário está fora dos seus horários de atendimento. Marcar mesmo assim?'))) return false;
  const { error } = await db.from('atendimentos').insert({ cliente: d.cliente, servico: s.id, inicio: inicio.toISOString(), fim: fim.toISOString(), valor: s.valor, forma_pagamento: d.pag, pago: !!d.pago });
  if (error) return msg(erroAgenda(error)), false;
  document.getElementById('form-at').innerHTML = ''; ag.data = d.dia; carregarAgenda(); return false; }
async function detalheAtend(id) { const a = ag.atend.find((x) => x.id === id); const txt = await msgRemarcacao(a);
  document.getElementById('form-at').innerHTML = `<div class="painel" style="margin-top:24px"><h2 style="font-size:28px">${esc(a.clientes?.nome)}</h2>
    <p class="nota" style="margin:4px 0 16px">${nomeDia(diaSP(a.inicio))} · ${horaSP(a.inicio)} às ${horaSP(a.fim)} · ${esc(a.servicos?.nome || '')} · ${brl(a.valor)} · ${esc(a.forma_pagamento || '')}</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="mini" onclick="marcarPago('${id}',${!a.pago})">${ic('check')}${a.pago ? 'Marcar como pendente' : 'Marcar como pago'}</button>
    ${a.clientes?.whatsapp ? `<button class="mini" onclick="enviarMsg('confirmacao','${id}')">${ic('send')}Enviar confirmação</button>` : ''}
    ${a.clientes?.whatsapp ? `<a class="mini" target="_blank" rel="noopener" href="${waLink(a.clientes.whatsapp, txt)}">${ic('send')}Pedir remarcação</a>` : ''}
    <button class="mini" style="color:#E57373;border-color:#E57373" onclick="cancelarAtend('${id}')">Cancelar atendimento</button>
    <button class="mini" style="color:var(--muted);border-color:var(--line)" onclick="document.getElementById('form-at').innerHTML=''">Fechar</button></div></div>`;
  document.getElementById('form-at').scrollIntoView({ behavior: 'smooth', block: 'center' }); }
async function marcarPago(id, pago) { await db.from('atendimentos').update({ pago }).eq('id', id); document.getElementById('form-at').innerHTML = ''; carregarAgenda(); }
async function cancelarAtend(id) { if (!(await confirmar('Cancelar este atendimento? O horário fica livre.'))) return;
  await db.from('atendimentos').update({ status: 'cancelado' }).eq('id', id); document.getElementById('form-at').innerHTML = ''; carregarAgenda(); }
async function desbloquear(id) { await db.from('bloqueios').delete().eq('id', id); carregarAgenda(); }

// --- Bloquear / Imprevisto ---
telas.imprevisto = () => casca('agenda', topo('Imprevisto ou folga', 'Bloquear <i>dia ou horário</i>') + `<form class="painel" style="margin-top:32px" onsubmit="return verImprevisto(event)">
  <div class="duas" style="gap:16px"><div><label>Dia</label>${campoDia(ag.data < hojeSP() ? hojeSP() : ag.data)}</div>
  <div><label>O que bloquear</label><select name="tipo" onchange="document.getElementById('faixa').style.display=this.value==='faixa'?'grid':'none'"><option value="dia">O dia inteiro</option><option value="faixa">Só um horário</option></select></div></div>
  <div id="faixa" class="duas" style="gap:16px;display:none"><div><label>Das</label><input name="ini" value="12:00" inputmode="numeric" maxlength="5"></div><div><label>Às</label><input name="fim" value="14:00" inputmode="numeric" maxlength="5"></div></div>
  <label>Motivo (só você vê)</label><input name="motivo" placeholder="Ex.: viagem, consulta médica">
  <button class="btn gold">Continuar</button><p id="msg" class="nota" role="alert"></p></form><div id="impr"></div>`);
let impr = null;
async function verImprevisto(e) { e.preventDefault(); const d = dados(e); if (!normDia(d) || (d.tipo === 'faixa' && (!normHora(d, 'ini') || !normHora(d, 'fim')))) return false;
  const inicio = d.tipo === 'dia' ? ts(d.dia, '00:00') : ts(d.dia, d.ini), fim = d.tipo === 'dia' ? ts(addDias(d.dia, 1), '00:00') : ts(d.dia, d.fim);
  if (new Date(fim) <= new Date(inicio)) return msg('O horário final precisa ser depois do inicial.'), false;
  const { data, error } = await db.from('atendimentos').select('*, clientes(nome,whatsapp), servicos(nome)').lt('inicio', fim).gt('fim', inicio).neq('status', 'cancelado').order('inicio');
  if (error) return msg(error.message), false;
  impr = { inicio: new Date(inicio).toISOString(), fim: new Date(fim).toISOString(), motivo: d.motivo || null, atend: data };
  const linhas = await Promise.all(data.map(async (a) => { const t = await msgRemarcacao(a);
    return `<div class="row" style="grid-template-columns:72px 1fr auto"><span class="hora">${horaSP(a.inicio)}</span><div><strong>${esc(a.clientes?.nome)}</strong><span class="d">${esc(a.servicos?.nome || '')}</span><span class="d" style="font-style:italic">"${esc(t)}"</span></div>
      ${a.clientes?.whatsapp ? `<a class="mini" target="_blank" rel="noopener" href="${waLink(a.clientes.whatsapp, t)}" onclick="this.outerHTML='<span class=&quot;st ok&quot;>Aberto ✓</span>'">${ic('send')}Enviar no WhatsApp</a>` : '<span class="d">sem WhatsApp</span>'}</div>`; }));
  document.getElementById('impr').innerHTML = `<section style="margin-top:32px"><h2>${data.length ? `${data.length} pessoa${data.length > 1 ? 's estavam marcadas' : ' estava marcada'}` : 'Ninguém estava marcado'} <span>${nomeDia(d.dia)}</span></h2>
    ${data.length ? '<p class="nota" style="margin:0 0 8px">A mensagem de remarcação já está pronta para cada um. Clique para abrir o WhatsApp.</p>' + linhas.join('') : ''}</section>
    ${data.length ? '<label style="display:flex;gap:8px;align-items:center;color:var(--txt)"><input type="checkbox" id="canc" checked style="width:auto;margin:0">Cancelar estes atendimentos (o horário fica livre para remarcar)</label><br>' : ''}
    <button class="btn gold" onclick="confirmarBloqueio()">Confirmar bloqueio</button>`;
  document.getElementById('impr').scrollIntoView({ behavior: 'smooth' }); return false; }
async function confirmarBloqueio() {
  if (impr.atend.length && document.getElementById('canc')?.checked) {
    const { error } = await db.from('atendimentos').update({ status: 'cancelado' }).in('id', impr.atend.map((a) => a.id)); if (error) return aviso(error.message); }
  else if (impr.atend.length) return aviso('Para bloquear, os atendimentos desse horário precisam ser cancelados (marque a caixinha) ou remarcados antes.');
  const { error } = await db.from('bloqueios').insert({ inicio: impr.inicio, fim: impr.fim, motivo: impr.motivo }); if (error) return aviso(error.message);
  ag.data = diaSP(impr.inicio); ag.vista = 'dia'; location.hash = '#/agenda'; }


// ---------- Avisos e confirmações dentro da página (sem janelas do navegador) ----------
function aviso(t) { const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'alert'); el.textContent = t;
  document.body.appendChild(el); setTimeout(() => el.remove(), 5000); }
function confirmar(t, palavra) { return new Promise((ok) => {
  const m = document.createElement('div'); m.className = 'modal-fundo';
  m.innerHTML = `<div class="painel modal" role="dialog" aria-modal="true"><p>${esc(t)}</p>${palavra ? '<input id="conf-txt" autocomplete="off">' : ''}
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px"><button class="btn ghost" data-r="0">Voltar</button><button class="btn gold" data-r="1">Confirmar</button></div></div>`;
  m.onclick = (e) => { const r = e.target.closest('[data-r]'); if (!r && e.target !== m) return;
    const sim = r?.dataset.r === '1' && (!palavra || m.querySelector('#conf-txt').value.trim().toUpperCase() === palavra);
    if (r?.dataset.r === '1' && !sim) return aviso(`Digite ${palavra} para confirmar.`);
    m.remove(); ok(!!sim); };
  document.body.appendChild(m); m.querySelector(palavra ? 'input' : '.gold').focus(); }); }
// Campo de dia: atalhos dos próximos dias + digitação dd/mm/aaaa (funciona em qualquer navegador)
function campoDia(d) { const dias = [...Array(14)].map((_, i) => addDias(hojeSP(), i));
  return `<input name="dia" required value="${dataBR(d)}" placeholder="dd/mm/aaaa" inputmode="numeric" maxlength="10" style="margin-bottom:8px">
  <div class="chips" style="margin-bottom:18px">${dias.map((x, i) => `<button type="button" class="chip mini-chip" onclick="this.closest('div').previousElementSibling.value='${dataBR(x)}'">${i === 0 ? 'Hoje' : i === 1 ? 'Amanhã' : DIAS[dow(x)].slice(0, 3) + ' ' + x.slice(8) + '/' + x.slice(5, 7)}</button>`).join('')}</div>`; }
function normDia(d) { const m = String(d.dia).trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  const iso = m && `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  if (!iso || addDias(iso, 0) !== iso) { msg('Dia inválido. Use dd/mm/aaaa, por exemplo 17/12/2026.'); return false; } d.dia = iso; return true; }
function normHora(d, k) { const m = String(d[k]).trim().replace(/h$/i, ':00').match(/^(\d{1,2})(?::|h)?(\d{2})?$/);
  if (!m || +m[1] > 23 || +(m[2] || 0) > 59) { msg('Hora inválida. Use, por exemplo, 14:00.'); return false; }
  d[k] = `${m[1].padStart(2, '0')}:${m[2] || '00'}`; return true; }


// ---------- Etapa 6: MENSAGENS, ACEITE E PAINEL HOJE ----------
const MODELOS = {
  confirmacao: { nome: 'Confirmação', padrao: 'Olá, {nome}! Seu atendimento de {serviço} está confirmado para {data} às {hora}. Valor: {valor}. Pagamento: {pagamento}. Chave Pix: {pix}\nAntes do atendimento, leia e aceite as regras: {link_regras}' },
  lembrete: { nome: 'Lembrete do dia', padrao: 'Olá, {nome}! Passando para lembrar do seu atendimento de {serviço} hoje às {hora}. Valor: {valor} ({pagamento}). Chave Pix: {pix}. Até logo!' },
  vespera: { nome: 'Lembrete da véspera', padrao: 'Olá, {nome}! Lembrando do seu atendimento de {serviço} amanhã, {data}, às {hora}. Valor: {valor} ({pagamento}). Chave Pix: {pix}. Qualquer imprevisto, me avise. Até amanhã!' },
  remarcacao: { nome: 'Remarcação', padrao: 'Olá, {nome}! Tive um imprevisto e não poderei atender no dia {data} às {hora} ({serviço}). Podemos remarcar? Me diga o melhor dia para você.' },
};
const VAR_DESC = { nome: 'Primeiro nome do cliente', 'serviço': 'Nome do serviço', data: 'Data (dia/mês/ano)', hora: 'Horário', valor: 'Valor em reais', pagamento: 'Forma de pagamento', pix: 'Sua chave Pix', link_regras: 'Link para aceitar as regras' };
const VARS = ['nome', 'serviço', 'data', 'hora', 'valor', 'pagamento', 'pix', 'link_regras'];
let cacheModelos = null, cachePerfil = null;
async function perfil() { if (!cachePerfil) cachePerfil = (await db.from('perfis').select('*').single()).data || {}; return cachePerfil; }
async function modelos() { if (!cacheModelos) { const { data } = await db.from('modelos_mensagem').select('tipo,texto'); cacheModelos = {};
  for (const t in MODELOS) cacheModelos[t] = data?.find((x) => x.tipo === t)?.texto || MODELOS[t].padrao; } return cacheModelos; }
const urlSite = () => location.href.split('#')[0];
async function linkRegras(a) {
  const { data: s } = a.servico ? await db.from('servicos').select('regras').eq('id', a.servico).single() : { data: null };
  const regras = (s?.regras || '').trim(); if (!regras) return '';
  const { data: ex } = await db.from('aceites').select('token').eq('cliente', a.cliente).eq('texto_regras', regras).limit(1);
  let token = ex?.[0]?.token;
  if (!token) { const { data, error } = await db.from('aceites').insert({ cliente: a.cliente, texto_regras: regras }).select('token').single(); if (error) throw error; token = data.token; }
  return `${urlSite()}#/aceite/${token}`;
}
async function montarMsg(tipo, a, texto) {
  const t = texto ?? (await modelos())[tipo]; const p = await perfil();
  const val = { nome: (a.clientes?.nome || '').split(' ')[0], 'serviço': a.servicos?.nome || 'atendimento', data: dataBR(diaSP(a.inicio)), hora: horaSP(a.inicio),
    valor: brl(a.valor), pagamento: a.forma_pagamento || 'Pix', pix: p.chave_pix || '(cadastre sua chave Pix em Configurações)' };
  let corpo = t;
  if (t.includes('{link_regras}')) { val.link_regras = a.id === 'exemplo' ? urlSite() + '#/aceite/exemplo' : await linkRegras(a);
    if (!val.link_regras) corpo = t.split('\n').filter((l) => !l.includes('{link_regras}')).join('\n').replace(/[^.!?\n]*\{link_regras\}[^\n]*/g, '').trim(); }
  return corpo.replace(/\{([^}]+)\}/g, (m, k) => val[k] ?? m);
}
msgRemarcacao = (a) => montarMsg('remarcacao', a);
const SEL_AT = '*, clientes(nome,whatsapp), servicos(nome)';
async function enviarMsg(tipo, id) {
  const { data: a, error } = await db.from('atendimentos').select(SEL_AT).eq('id', id).single(); if (error) return aviso(error.message);
  if (!a.clientes?.whatsapp) return aviso('Este cliente não tem WhatsApp cadastrado.');
  const janela = window.open('about:blank', '_blank'); // abre já, para o navegador não bloquear
  const txt = await montarMsg(tipo, a);
  if (janela) janela.location = waLink(a.clientes.whatsapp, txt); else location.href = waLink(a.clientes.whatsapp, txt);
  if (tipo === 'lembrete' || tipo === 'vespera') { await db.from('atendimentos').update(tipo === 'lembrete' ? { lembrete_enviado: true } : { lembrete_vespera: true }).eq('id', id); if (location.hash.startsWith('#/hoje')) carregarHoje(); }
}

// --- Tela Mensagens ---
let tipoMsg = 'confirmacao';
telas.mensagens = () => casca('mensagens', topo('Textos prontos para o WhatsApp', 'Mensagens') + `
  <div class="tabs" style="margin:32px 0 16px">${Object.entries(MODELOS).map(([k, v]) => `<button class="chip ${k === tipoMsg ? 'on' : ''}" onclick="tipoMsg='${k}';abrir()">${v.nome}</button>`).join('')}</div>
  <div class="aviso" style="margin-bottom:20px"><b>Como funciona:</b> escreva a mensagem do seu jeito. Onde quiser que entre um dado do atendimento, toque no botão dele abaixo do texto. Ele aparece entre chaves, como <b>{nome}</b>, e na hora de enviar o sistema troca sozinho pelo dado real: <b>{nome}</b> vira "Maria", <b>{hora}</b> vira "15:00". Não apague as chaves. Veja como fica em "Como o cliente recebe", logo abaixo.</div>
  <div class="painel"><label>Texto da mensagem</label><textarea id="modelo" rows="6" oninput="previa()"></textarea>
  <p class="nota" style="margin:0 0 8px">Toque para colocar no texto, onde está o cursor:</p><div class="chips">${VARS.map((v) => `<button class="chip mini-chip" onclick="inserirVar('{${v}}')" title="Vira: ${VAR_DESC[v]}">${VAR_DESC[v].split(' (')[0]} <span class="var">{${v}}</span></button>`).join('')}</div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px"><button class="btn gold" onclick="salvarModelo()">Salvar modelo</button><button class="btn ghost" onclick="document.getElementById('modelo').value=MODELOS[tipoMsg].padrao;previa()">Voltar ao texto padrão</button></div></div>
  <section style="margin-top:32px"><h2>Como o cliente recebe <span>exemplo com dados de teste</span></h2><div class="painel" id="previa" style="white-space:pre-line"></div></section>`);
async function carregarMensagens() { document.getElementById('modelo').value = (await modelos())[tipoMsg]; previa(); }
async function previa() { const ex = { id: 'exemplo', inicio: new Date(ts(addDias(hojeSP(), 1), '15:00')).toISOString(), valor: 120, forma_pagamento: 'Pix', clientes: { nome: 'Maria Silva' }, servicos: { nome: 'Leitura de tarô' } };
  document.getElementById('previa').textContent = await montarMsg(tipoMsg, ex, document.getElementById('modelo').value); }
function inserirVar(v) { const t = document.getElementById('modelo'); const i = t.selectionStart ?? t.value.length;
  t.value = t.value.slice(0, i) + v + t.value.slice(t.selectionEnd ?? i); t.focus(); t.selectionStart = t.selectionEnd = i + v.length; previa(); }
async function salvarModelo() { const texto = document.getElementById('modelo').value.trim(); if (!texto) return aviso('O texto não pode ficar vazio.');
  const { error } = await db.from('modelos_mensagem').upsert({ tipo: tipoMsg, texto }, { onConflict: 'dono,tipo' }); if (error) return aviso(error.message);
  cacheModelos = null; aviso('Modelo salvo ✓'); }

// --- Perfil (chave Pix) ---
telas.perfil = () => casca('config', topo('Aparecem nas mensagens', 'Seus <i>dados</i>') + `<form class="painel" style="margin-top:32px" onsubmit="return salvarPerfil(event)"><div id="perfil-campos"><p class="nota">Carregando...</p></div></form>`);
async function carregarPerfil() { cachePerfil = null; const p = await perfil();
  document.getElementById('perfil-campos').innerHTML = `<label>Seu nome profissional</label><input name="nome" value="${esc(p.nome)}"><label>Seu telefone</label><input name="telefone" inputmode="tel" value="${esc(p.telefone)}">
    <label>Chave Pix (CPF, e-mail, telefone ou chave aleatória)</label><input name="chave_pix" value="${esc(p.chave_pix)}">
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn gold">Salvar</button><a class="btn ghost" href="#/config">Voltar</a></div><p id="msg" class="nota" role="alert"></p>`; }
async function salvarPerfil(e) { e.preventDefault(); const d = dados(e);
  const { error } = await db.from('perfis').update({ nome: d.nome.trim() || null, telefone: d.telefone.trim() || null, chave_pix: d.chave_pix.trim() || null }).eq('id', (await perfil()).id);
  if (error) return msg(error.message), false; cachePerfil = null; msg('Salvo ✓'); return false; }

// --- Painel Hoje ---
telas.hoje = () => casca('hoje', `<div class="topo"><div><small>${new Date().toLocaleDateString('pt-BR', { timeZone: TZ, day: 'numeric', month: 'long', year: 'numeric' })}</small><h1>Hoje, <i>${DIAS[dow(hojeSP())].toLowerCase()}${dow(hojeSP()) % 6 ? '-feira' : ''}</i></h1></div>
  <button class="btn gold" onclick="ag.data=hojeSP();ag.vista='dia';location.hash='#/agenda';setTimeout(()=>formAtend(),900)">${ic('plus')}Marcar atendimento</button></div><div id="hoje-corpo"><p class="nota" style="margin-top:32px">Carregando...</p></div>`);
async function carregarHoje() {
  const h = hojeSP(), am = addDias(h, 1);
  const [hj, pend, amanha] = await Promise.all([
    db.from('atendimentos').select(SEL_AT).gte('inicio', ts(h, '00:00')).lt('inicio', ts(am, '00:00')).neq('status', 'cancelado').order('inicio'),
    db.from('atendimentos').select(SEL_AT).eq('pago', false).neq('status', 'cancelado').lt('inicio', ts(am, '00:00')).order('inicio'),
    db.from('atendimentos').select(SEL_AT).gte('inicio', ts(am, '00:00')).lt('inicio', ts(addDias(am, 1), '00:00')).neq('status', 'cancelado').order('inicio')]);
  const erro = [hj, pend, amanha].find((r) => r.error); const box = document.getElementById('hoje-corpo'); if (!box) return;
  if (erro) return box.innerHTML = `<p class="nota">${esc(erro.error.message)}</p>`;
  const at = hj.data, faltaLemb = at.filter((a) => !a.lembrete_enviado && new Date(a.inicio) > new Date()), faltaTotal = pend.data.reduce((t, a) => t + Number(a.valor || 0), 0);
  const prox = at.find((a) => new Date(a.inicio) > new Date());
  const p = await perfil(); const faltaConfig = p.assistente_ok === false ? `<div class="aviso" style="margin-top:24px">Sua configuração inicial ainda não foi feita. <a class="link" href="#/assistente">Fazer agora</a> (leva uns 3 minutos)</div>` : '';
  // Fila de lembretes: hoje (ainda vai acontecer) + véspera de amanhã, só de quem tem WhatsApp
  const temVesp = amanha.data.length && 'lembrete_vespera' in amanha.data[0];
  filaLemb = [...faltaLemb.filter((a) => a.clientes?.whatsapp).map((a) => ['lembrete', a]), ...(temVesp ? amanha.data.filter((a) => !a.lembrete_vespera && a.clientes?.whatsapp).map((a) => ['vespera', a]) : [])];
  const fila = filaLemb.length ? `<div class="painel fila-lemb"><div><strong>${ic('send')} ${filaLemb.length} lembrete${filaLemb.length === 1 ? '' : 's'} para enviar</strong><span class="d">Próximo: ${esc(filaLemb[0][1].clientes.nome)} · ${filaLemb[0][0] === 'vespera' ? 'amanhã' : 'hoje'} às ${horaSP(filaLemb[0][1].inicio)}. A mensagem já vai pronta; é só apertar enviar no WhatsApp e voltar aqui.</span></div><button class="btn gold" onclick="enviarProximo()">Enviar o próximo</button></div>` : '';
  box.innerHTML = faltaConfig + `<div id="pedidos"></div>${fila}<div class="stats"><div class="stat dest"><span class="num">${at.length}</span>atendimento${at.length === 1 ? '' : 's'} hoje${prox ? ' · o próximo às ' + horaSP(prox.inicio) : ''}</div>
    <div class="stat"><span class="num">${faltaLemb.length}</span>lembrete${faltaLemb.length === 1 ? '' : 's'} para enviar</div><div class="stat"><span class="num">${brl(faltaTotal)}</span>falta receber</div></div>
    <section><h2>Atendimentos <span>${at.length} hoje</span></h2>${at.length ? at.map((a) => `<div class="row"><span class="hora">${horaSP(a.inicio)}</span><div><strong>${esc(a.clientes?.nome)}</strong><span class="d">${esc(a.servicos?.nome || '')} · ${brl(a.valor)}</span></div>
      <span class="st ${a.pago ? 'ok' : 'warn'}">${ic(a.pago ? 'check' : 'clock')}${a.pago ? 'Pago' : 'Falta pagar'}</span>
      ${a.lembrete_enviado ? `<button class="mini" disabled>${ic('check')}Lembrete enviado</button>` : `<button class="mini" onclick="enviarMsg('lembrete','${a.id}')">${ic('send')}Enviar lembrete</button>`}</div>`).join('')
      : `<div class="vazio">${lua}<p>Nenhum atendimento hoje. Toque em <b>Marcar atendimento</b> para agendar alguém.</p></div>`}</section>
    <div class="duas"><section><h2>Falta pagar <span>${brl(faltaTotal)}</span></h2>${pend.data.length ? pend.data.map((a) => linha(`<strong>${esc(a.clientes?.nome)}</strong><span class="d">${dataBR(diaSP(a.inicio)).slice(0, 5)} · ${esc(a.servicos?.nome || '')} · ${brl(a.valor)}</span>`, `<button class="mini" onclick="pagoHoje('${a.id}')">${ic('check')}Marcar pago</button>`)).join('') : '<p class="nota">Ninguém devendo. Tudo em dia!</p>'}</section>
    <section><h2>Amanhã <span>${nomeDia(am)}</span></h2>${amanha.data.length ? amanha.data.map((a) => linha(`<strong>${horaSP(a.inicio)} · ${esc(a.clientes?.nome)}</strong><span class="d">${esc(a.servicos?.nome || '')}</span>`, `<div class="tabs"><button class="mini" onclick="enviarMsg('confirmacao','${a.id}')">${ic('send')}Confirmar</button>${temVesp ? (a.lembrete_vespera ? `<button class="mini" disabled>${ic('check')}Lembrado</button>` : `<button class="mini" onclick="enviarMsg('vespera','${a.id}')">${ic('send')}Lembrar</button>`) : ''}</div>`)).join('') : `<div class="vazio">${lua}<p>Nenhum atendimento marcado para amanhã.</p></div>`}</section></div>`;
  carregarPedidos();
}
let filaLemb = [];
function enviarProximo() { const [t, a] = filaLemb[0] || []; if (a) enviarMsg(t, a.id); }
async function pagoHoje(id) { const { error } = await db.from('atendimentos').update({ pago: true }).eq('id', id); if (error) return aviso(error.message); carregarHoje(); }


// ---------- Etapa 7: ASSISTENTE DE CONFIGURAÇÃO (com voz do navegador) ----------
const Reconhecedor = window.SpeechRecognition || window.webkitSpeechRecognition;
const temVoz = !!Reconhecedor;
const NOMES_DIAS = [1, 2, 3, 4, 5, 6, 0];
const SUGESTOES = ['Leitura de tarô', 'Jogo de búzios', 'Baralho cigano', 'Numerologia', 'Mapa astral', 'Cabala', 'Reiki', 'Limpeza espiritual', 'Benzimento', 'Terapia holística'];
let A = null, rec = null;
const novoA = () => ({ hist: [], passo: 'nome', nome: '', servicos: [], pagamentos: [], pix: '', dias: [], igual: true, horaTodos: ['09:00', '17:00'], horas: {} });
const salvarA = () => localStorage.assistente = JSON.stringify(A);
const norm = (t) => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
const capital = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const ORDEM = ['nome', 's_lista', 's_det', 'pag', 'pix', 'dias', 'hora', 'resumo', 'repetir'];
const TITULOS = {
  nome: 'Como você quer ser chamado(a) nas mensagens?', s_lista: 'Quais serviços você oferece?', s_det: 'Valor, duração e regras de cada serviço',
  pag: 'Quais formas de pagamento você aceita?', pix: 'Qual é a sua chave Pix?', dias: 'Em quais dias da semana você atende?',
  hora: 'Em que horário você atende?', resumo: 'Confira se está <i>tudo certo</i>', repetir: 'Repetir estes horários nos próximos meses?' };

// separa uma frase falada ou digitada em vários serviços: "jogo de búzios, tarô e cabala"
function separarServicos(frase) {
  const pal = String(frase).replace(/[,;.]/g, ' , ').split(/\s+/).filter(Boolean), np = pal.map(norm), achados = [], usado = pal.map(() => false);
  for (const s of SUGESTOES) { const ns = norm(s).split(' ');
    for (let i = 0; i + ns.length <= np.length; i++) if (ns.every((w, k) => np[i + k] === w && !usado[i + k])) { achados.push(s); for (let k = 0; k < ns.length; k++) usado[i + k] = true; break; } }
  let atual = []; const fecha = () => { const t = atual.join(' ').trim(); if (t.length > 2) achados.push(capital(t)); atual = []; };
  pal.forEach((w, i) => { if (usado[i] || [',', 'e', 'mais', 'tambem', 'depois'].includes(np[i])) fecha(); else atual.push(w); }); fecha();
  return achados;
}
function addServicos(lista) { for (const nome of lista) if (!A.servicos.some((s) => norm(s.nome) === norm(nome))) A.servicos.push({ nome, valor: '', dur: 60, regras: '' }); salvarA(); }

telas.assistente = () => `<div class="cx" style="max-width:760px"><div class="topo" style="align-items:center"><div class="logo" style="padding:0">Arcana <i>Agenda</i></div><button class="link" onclick="pularAssistente()">Pular e fazer depois</button></div>
  <div id="ass"><p class="nota">Carregando...</p></div></div>`;
async function carregarAssistente() {
  await perfil();
  try { A = JSON.parse(localStorage.assistente || 'null'); } catch { A = null; }
  if (!A || !ORDEM.includes(A.passo) || !('igual' in A)) A = novoA();
  desenharPasso();
}
const micBtn = (fn = 'ouvir()') => temVoz ? `<button type="button" class="chip" id="mic" onclick="${fn}">${ic('mic')} Falar</button>` : '';
function desenharPasso() {
  pararVoz(); const n = ORDEM.indexOf(A.passo) + 1; let corpo = '';
  switch (A.passo) {
    case 'nome': corpo = `<input id="resp" value="${esc(A.nome || cachePerfil?.nome || '')}" placeholder="Ex.: Mãe Rosa, Tarô da Ana" onkeydown="if(event.key==='Enter')avancar()"><div class="chips">${micBtn()}</div>`; break;
    case 's_lista': corpo = `<p class="nota" style="margin-top:0">Toque em todos os que você faz. Pode também digitar ou falar vários de uma vez, como "jogo de búzios, tarô e cabala".</p>
      <div class="chips">${SUGESTOES.map((s) => `<button type="button" class="chip ${A.servicos.some((x) => x.nome === s) ? 'on' : ''}" onclick="alternarSug('${s}')">${s}</button>`).join('')}</div>
      <label style="margin-top:16px">Outros serviços (separe por vírgula)</label><div style="display:flex;gap:8px"><input id="resp" placeholder="Ex.: Banho de ervas, Oráculo" onkeydown="if(event.key==='Enter'){addDigitado();event.preventDefault()}" style="margin:0"><button type="button" class="btn ghost" onclick="addDigitado()">Adicionar</button></div>
      <div class="chips" style="margin-top:12px">${micBtn('ouvirLista()')}</div>
      <h2 style="font-size:24px;margin-top:20px">Seus serviços (${A.servicos.length})</h2><div class="chips">${A.servicos.length ? A.servicos.map((s, i) => `<span class="chip on">${esc(s.nome)} <button type="button" aria-label="Tirar ${esc(s.nome)}" onclick="A.servicos.splice(${i},1);salvarA();desenharPasso()">✕</button></span>`).join('') : '<span class="nota">Nenhum ainda.</span>'}</div>`; break;
    case 's_det': corpo = `<p class="nota" style="margin-top:0">Preencha o valor de cada um. Duração e regras você pode deixar como estão.</p>
      ${A.servicos.map((s, i) => `<div class="det"><strong>${esc(s.nome)}</strong><div><label>Valor (R$)</label><input id="v${i}" value="${s.valor === '' ? '' : String(s.valor).replace('.', ',')}" inputmode="decimal" placeholder="120"></div>
      <div><label>Duração</label><select id="d${i}">${[15, 30, 45, 60, 90, 120, 180].map((m) => `<option value="${m}" ${+s.dur === m ? 'selected' : ''}>${m} min</option>`).join('')}</select></div>
      <div class="regras"><label>Regras (opcional)</label><input id="r${i}" value="${esc(s.regras)}" placeholder="Ex.: pagamento antecipado"></div></div>`).join('')}
      ${A.servicos.length > 1 ? `<button type="button" class="link" onclick="copiarRegra()">Usar a regra do primeiro em todos</button>` : ''}`; break;
    case 'pag': corpo = `<div class="chips">${['Pix', 'Dinheiro', 'Cartão', 'Transferência'].map((o) => `<button type="button" class="chip ${A.pagamentos.includes(o) ? 'on' : ''}" onclick="this.classList.toggle('on')">${o}</button>`).join('')}</div>`; break;
    case 'pix': corpo = `<input id="resp" value="${esc(A.pix || cachePerfil?.chave_pix || '')}" placeholder="CPF, e-mail, telefone ou chave aleatória" onkeydown="if(event.key==='Enter')avancar()">`; break;
    case 'dias': corpo = `<div class="chips">${NOMES_DIAS.map((d) => `<button type="button" class="chip ${A.dias.includes(d) ? 'on' : ''}" data-d="${d}" onclick="this.classList.toggle('on')">${DIAS[d]}</button>`).join('')}</div>
      <p class="nota"><button type="button" class="link" onclick="document.querySelectorAll('[data-d]').forEach(b=>b.classList.toggle('on',+b.dataset.d>=1&&+b.dataset.d<=5))">Segunda a sexta</button> · <button type="button" class="link" onclick="document.querySelectorAll('[data-d]').forEach(b=>b.classList.toggle('on',+b.dataset.d>=1))">Segunda a sábado</button></p>`; break;
    case 'hora': corpo = `<div class="tabs" style="margin-bottom:16px"><button type="button" class="chip ${A.igual ? 'on' : ''}" onclick="lerHoras();A.igual=true;desenharPasso()">Mesmo horário em todos os dias</button><button type="button" class="chip ${A.igual ? '' : 'on'}" onclick="lerHoras();A.igual=false;desenharPasso()">Um horário para cada dia</button></div>
      ${A.igual ? `<p class="nota" style="margin-top:0">Vale para: ${A.dias.map((d) => DIAS[d]).join(', ')}</p>${parHoras('t', A.horaTodos)}<div class="chips">${['08:00 às 17:00', '09:00 às 18:00', '10:00 às 20:00', '14:00 às 22:00'].map((o) => `<button type="button" class="chip mini-chip" onclick="const [a,b]='${o}'.split(' às ');document.getElementById('ta').value=a;document.getElementById('tb').value=b">${o}</button>`).join('')}${micBtn('ouvirHoras(\'t\')')}</div>`
        : A.dias.map((d, i) => `<div class="det" style="grid-template-columns:110px 1fr auto"><strong>${DIAS[d]}</strong>${parHoras('d' + d, A.horas[d] || A.horaTodos)}${i ? `<button type="button" class="link" onclick="copiarAnterior(${d},${A.dias[i - 1]})">igual ao anterior</button>` : '<span></span>'}</div>`).join('')}`; break;
    case 'resumo': corpo = resumoHTML(); break;
    case 'repetir': corpo = `<div class="chips"><button type="button" class="chip" onclick="concluirAssistente(false)">Sim, toda semana</button><button type="button" class="chip" onclick="concluirAssistente(true)">Só este mês</button></div>`; break;
  }
  document.getElementById('ass').innerHTML = `<p class="nota">Passo ${n} de ${ORDEM.length}</p><div class="prog"><div style="width:${Math.round(n / ORDEM.length * 100)}%"></div></div>
    <h2 style="font-size:40px">${TITULOS[A.passo]}</h2><div class="painel">${corpo}<p id="voz" class="nota" role="status"></p></div>
    <p style="margin-top:24px;display:flex;gap:8px;flex-wrap:wrap">${A.hist.length ? '<button class="btn ghost" onclick="voltarPasso()">Voltar</button>' : ''}${A.passo === 'repetir' ? '' : `<button class="btn gold" onclick="avancar()">${A.passo === 'resumo' ? 'Está tudo certo' : 'Continuar'}</button>`}</p><p id="msg" class="nota" role="alert"></p>
    ${!temVoz && A.passo === 'nome' ? '<p class="nota">Seu navegador não tem reconhecimento de voz. Tudo bem: é só digitar ou tocar nas opções.</p>' : ''}`;
  if (A.passo === 'nome' || A.passo === 'pix') document.getElementById('resp')?.focus();
}
const parHoras = (id, [a, b]) => `<div class="duas" style="gap:12px"><div><label>Das</label><input id="${id}a" value="${a}" inputmode="numeric" maxlength="5" style="margin:0"></div><div><label>Às</label><input id="${id}b" value="${b}" inputmode="numeric" maxlength="5" style="margin:0"></div></div>`;
function alternarSug(s) { const i = A.servicos.findIndex((x) => x.nome === s); if (i >= 0) A.servicos.splice(i, 1); else addServicos([s]); salvarA(); desenharPasso(); }
function addDigitado() { const v = document.getElementById('resp').value; if (!v.trim()) return; addServicos(separarServicos(v)); desenharPasso(); }
function lerDet() { A.servicos.forEach((s, i) => { const v = document.getElementById('v' + i); if (!v) return; s.valor = v.value.trim(); s.dur = +document.getElementById('d' + i).value; s.regras = document.getElementById('r' + i).value.trim(); }); salvarA(); }
function copiarRegra() { lerDet(); A.servicos.forEach((s) => s.regras = A.servicos[0].regras); desenharPasso(); }
function lerHoras() { if (A.passo !== 'hora') return; if (A.igual) { const a = document.getElementById('ta'), b = document.getElementById('tb'); if (a) A.horaTodos = [a.value, b.value]; }
  else A.dias.forEach((d) => { const a = document.getElementById(`d${d}a`); if (a) A.horas[d] = [a.value, document.getElementById(`d${d}b`).value]; }); }
function copiarAnterior(d, ant) { document.getElementById(`d${d}a`).value = document.getElementById(`d${ant}a`).value; document.getElementById(`d${d}b`).value = document.getElementById(`d${ant}b`).value; }
function irPara(passo) { A.hist.push(A.passo); A.passo = passo; salvarA(); desenharPasso(); }
function voltarPasso() { if (A.passo === 's_det') lerDet(); lerHoras(); A.passo = A.hist.pop(); salvarA(); desenharPasso(); }
function avancar() {
  const v = document.getElementById('resp')?.value.trim() ?? '';
  const marcadas = [...document.querySelectorAll('#ass .painel .chip.on')].map((x) => x.textContent.trim());
  switch (A.passo) {
    case 'nome': if (!v) return msg('Escreva como quer ser chamado(a).'); A.nome = v; return irPara('s_lista');
    case 's_lista': if (v) addServicos(separarServicos(v)); if (!A.servicos.length) return msg('Escolha ou escreva pelo menos um serviço.'); return irPara('s_det');
    case 's_det': { lerDet(); for (const s of A.servicos) { const n = Number(String(s.valor).replace(/[^\d,.]/g, '').replace(/\.(?=\d{3})/g, '').replace(',', '.'));
        if (s.valor === '' || isNaN(n)) return msg(`Coloque o valor de "${s.nome}".`); s.valor = n; } salvarA(); return irPara('pag'); }
    case 'pag': if (!marcadas.length) return msg('Escolha pelo menos uma forma.'); A.pagamentos = marcadas; return irPara(marcadas.includes('Pix') ? 'pix' : 'dias');
    case 'pix': A.pix = v; return irPara('dias');
    case 'dias': { const ds = [...document.querySelectorAll('[data-d].on')].map((b) => +b.dataset.d); if (!ds.length) return msg('Escolha pelo menos um dia.'); A.dias = NOMES_DIAS.filter((d) => ds.includes(d)); return irPara('hora'); }
    case 'hora': { lerHoras(); const pares = A.igual ? A.dias.map((d) => [d, A.horaTodos]) : A.dias.map((d) => [d, A.horas[d] || A.horaTodos]);
      const fim = {}; for (const [d, [a, b]] of pares) { const h = { a, b }; if (!normHora(h, 'a') || !normHora(h, 'b')) return; if (h.a >= h.b) return msg(`${DIAS[d]}: o horário final precisa ser depois do inicial.`); fim[d] = [h.a, h.b]; }
      A.horasFinais = fim; return irPara('resumo'); }
    case 'resumo': return irPara('repetir');
  }
}
function resumoHTML() {
  return `<section style="margin:0"><h2>Você <span><button class="link" onclick="irPara('nome')">mudar</button></span></h2><p>${esc(A.nome)}</p></section>
  <section><h2>Serviços <span><button class="link" onclick="irPara('s_lista')">mudar</button></span></h2>${A.servicos.map((s) => linha(`<strong>${esc(s.nome)}</strong><span class="d">${s.dur} min · ${brl(s.valor)}${s.regras ? ' · ' + esc(s.regras) : ''}</span>`, '')).join('')}</section>
  <section><h2>Pagamento <span><button class="link" onclick="irPara('pag')">mudar</button></span></h2><p>${esc(A.pagamentos.join(', '))}${A.pix ? ' · Pix: ' + esc(A.pix) : ''}</p></section>
  <section style="margin-bottom:16px"><h2>Horários <span><button class="link" onclick="irPara('dias')">mudar</button></span></h2>${A.dias.map((d) => linha(`<strong>${DIAS[d]}</strong>`, `<span>${A.horasFinais[d][0]} às ${A.horasFinais[d][1]}</span>`)).join('')}</section>`;
}
async function concluirAssistente(soEsteMes) {
  msg('Salvando...');
  const { data: { user } } = await db.auth.getUser();
  const r1 = await db.from('perfis').update({ nome: A.nome, chave_pix: A.pix || cachePerfil?.chave_pix || null, formas_pagamento: A.pagamentos.join(', '), assistente_ok: true }).eq('id', user.id);
  if (r1.error) return msg(/column|permission/.test(r1.error.message) ? 'Falta rodar o arquivo 05-assistente.sql no Supabase.' : r1.error.message);
  const { data: existentes } = await db.from('servicos').select('nome');
  const novos = A.servicos.filter((s) => !existentes?.some((e) => norm(e.nome) === norm(s.nome)));
  if (novos.length) { const r = await db.from('servicos').insert(novos.map((s) => ({ nome: s.nome, valor: s.valor, duracao_min: s.dur, regras: s.regras || null, ativo: true }))); if (r.error) return msg(r.error.message); }
  let r = await db.from('horarios_semanais').delete().eq('dono', user.id); if (r.error) return msg(r.error.message);
  r = await db.from('horarios_semanais').insert(A.dias.map((d) => ({ dia_semana: d, inicio: A.horasFinais[d][0], fim: A.horasFinais[d][1] }))); if (r.error) return msg(r.error.message);
  if (soEsteMes) { const x = new Date(hojeSP().slice(0, 8) + '01T12:00:00Z'); x.setUTCMonth(x.getUTCMonth() + 1); const ini = x.toISOString().slice(0, 10);
    await db.from('bloqueios').insert({ inicio: ts(ini, '00:00'), fim: ts(addDias(ini, 3650), '00:00'), motivo: 'Horários valem só até o fim do mês (assistente). Desbloqueie quando quiser.' }); }
  localStorage.removeItem('assistente'); localStorage.removeItem('pulouAssistente'); cachePerfil = null;
  aviso('Tudo pronto! Sua agenda está configurada.'); location.hash = '#/hoje';
}
function pularAssistente() { pararVoz(); localStorage.pulouAssistente = '1'; location.hash = '#/hoje'; }

// --- Voz ---
function pararVoz() { if (rec) { rec.onend = null; try { rec.stop(); } catch {} rec = null; document.getElementById('mic')?.classList.remove('on'); } }
function iniciarVoz(continuo, aoOuvir) {
  if (rec) { pararVoz(); const v = document.getElementById('voz'); if (v) v.textContent = 'Microfone desligado.'; return; }
  rec = new Reconhecedor(); rec.lang = 'pt-BR'; rec.continuous = continuo; rec.interimResults = false;
  const v = document.getElementById('voz'); v.textContent = continuo ? 'Ouvindo... fale os serviços. Toque em "Falar" de novo para parar.' : 'Ouvindo... pode falar.';
  document.getElementById('mic').classList.add('on');
  rec.onresult = (e) => aoOuvir(e.results[e.results.length - 1][0].transcript);
  rec.onerror = (e) => { v.textContent = e.error === 'not-allowed' ? 'O navegador não deixou usar o microfone. Pode digitar.' : e.error === 'no-speech' ? 'Não ouvi nada. Toque em Falar e tente de novo.' : 'Não consegui ouvir. Tente de novo ou digite.'; };
  rec.onend = () => { rec = null; document.getElementById('mic')?.classList.remove('on'); };
  rec.start();
}
function ouvir() { iniciarVoz(false, (t) => { document.getElementById('resp').value = capital(t.trim()); document.getElementById('voz').textContent = `Entendi: "${t}". Toque em Continuar.`; }); }
function ouvirLista() { iniciarVoz(true, (t) => { const novos = separarServicos(t); addServicos(novos); const st = rec; desenharLista(); document.getElementById('voz').textContent = `Adicionei: ${novos.join(', ')}. Pode continuar falando.`; }); }
function desenharLista() { // redesenha sem desligar o microfone
  const r = rec; rec = null; desenharPasso(); rec = r; if (rec) { document.getElementById('mic').classList.add('on'); rec.onend = () => { rec = null; document.getElementById('mic')?.classList.remove('on'); }; } }
function ouvirHoras(id) { iniciarVoz(false, (t) => { const hs = t.replace(/(\d+)\s*h(oras?)?/gi, '$1:00').match(/\d{1,2}(:\d{2})?/g);
  if (hs?.length >= 2) { let [a, b] = hs.map((x) => x.includes(':') ? x : x + ':00'); if (+b.split(':')[0] < +a.split(':')[0] && +b.split(':')[0] < 12) b = (+b.split(':')[0] + 12) + ':' + b.split(':')[1];
    document.getElementById(id + 'a').value = a; document.getElementById(id + 'b').value = b; document.getElementById('voz').textContent = `Entendi: das ${a} às ${b}.`; }
  else document.getElementById('voz').textContent = `Ouvi "${t}", mas não achei os horários. Diga, por exemplo, "das 9 às 17".`; }); }


// ---------- Etapa 8: FINANCEIRO E PLANOS ----------
let finMes = hojeSP().slice(0, 7);
telas.financeiro = () => casca('financeiro', `<div class="topo"><div><small>Financeiro</small><h1 id="fin-tit"></h1></div><div class="tabs"><button class="chip" onclick="mesFin(-1)" aria-label="Mês anterior">‹</button><button class="chip" onclick="finMes=hojeSP().slice(0,7);carregarFinanceiro()">Este mês</button><button class="chip" onclick="mesFin(1)" aria-label="Próximo mês">›</button></div></div><div id="fin"><p class="nota">Carregando...</p></div>`);
function mesFin(n) { const x = new Date(finMes + '-01T12:00:00Z'); x.setUTCMonth(x.getUTCMonth() + n); finMes = x.toISOString().slice(0, 7); carregarFinanceiro(); }
async function carregarFinanceiro() {
  const [y, m] = finMes.split('-'); document.getElementById('fin-tit').innerHTML = `${capital(MESES[m - 1])} <i>${y}</i>`;
  const box = document.getElementById('fin'); const p = await perfil();
  if (!PLANOS[p.plano || 'A'].financeiro) return box.innerHTML = `<div class="vazio" style="margin-top:32px">${lua}<p>O Financeiro faz parte dos planos <b>${PLANOS.B.nome}</b> e <b>${PLANOS.C.nome}</b>. Você ainda pode marcar quem pagou na tela Hoje e na Agenda. <a class="link" href="#/plano">Ver planos</a></p></div>`;
  const ini = finMes + '-01', fim = addDias(new Date(Date.UTC(+y, +m, 0, 12)).toISOString().slice(0, 10), 1);
  const { data, error } = await db.from('atendimentos').select(SEL_AT).gte('inicio', ts(ini, '00:00')).lt('inicio', ts(fim, '00:00')).neq('status', 'cancelado').order('inicio', { ascending: false });
  if (error) return box.innerHTML = `<p class="nota">${esc(error.message)}</p>`;
  const dsp = await db.from('despesas').select('*').gte('data', ini).lt('data', fim).order('data', { ascending: false });
  const despesas = dsp.error ? [] : dsp.data, totDesp = despesas.reduce((t, d) => t + Number(d.valor), 0);
  const rec = data.filter((a) => a.pago).reduce((t, a) => t + Number(a.valor || 0), 0), pend = data.filter((a) => !a.pago).reduce((t, a) => t + Number(a.valor || 0), 0);
  const porForma = {}; data.filter((a) => a.pago).forEach((a) => porForma[a.forma_pagamento || 'Outro'] = (porForma[a.forma_pagamento || 'Outro'] || 0) + Number(a.valor || 0));
  const lucro = rec - totDesp;
  box.innerHTML = `<div class="stats"><div class="stat dest"><span class="num">${brl(lucro)}</span>lucro do mês (recebido − despesas)</div><div class="stat"><span class="num">${brl(rec)}</span>recebido · ${data.length} atendimento${data.length === 1 ? '' : 's'}</div><div class="stat"><span class="num">${brl(totDesp)}</span>despesas</div></div>
    <p class="nota" style="margin:-24px 0 32px">Ainda a receber: ${brl(pend)}${Object.keys(porForma).length ? ' · Recebido por forma: ' + Object.entries(porForma).map(([k, v]) => `${esc(k)} ${brl(v)}`).join(' · ') : ''}</p>
    <section><h2>Despesas do mês <span>${brl(totDesp)}</span></h2>
    ${dsp.error ? '<div class="aviso">Falta rodar o arquivo 08-despesas.sql no Supabase.</div>' : `<form class="painel desp-form" onsubmit="return salvarDespesa(event)">
      <div><label>O que foi</label><input name="descricao" required maxlength="120" placeholder="Ex.: velas de 7 dias"></div>
      <div><label>Tipo</label><select name="categoria">${CATS_DESP.map((c) => `<option>${c}</option>`).join('')}</select></div>
      <div><label>Valor (R$)</label><input name="valor" required inputmode="decimal" placeholder="45,00"></div>
      <div><label>Dia</label><input name="dia" value="${finMes === hojeSP().slice(0, 7) ? dataBR(hojeSP()) : dataBR(ini)}" inputmode="numeric" maxlength="10"></div>
      <button class="btn gold">${ic('plus')}Anotar</button><p id="msg" class="nota" role="alert" style="grid-column:1/-1;margin:0"></p></form>
      ${despesas.length ? despesas.map((d) => `<div class="row" style="grid-template-columns:1fr auto auto"><div><strong>${esc(d.descricao)}</strong><span class="d">${dataBR(d.data).slice(0, 5)} · ${esc(d.categoria)}</span></div><span>${brl(d.valor)}</span><button class="mini" style="color:var(--muted);border-color:var(--line)" onclick="apagarDespesa('${d.id}')" aria-label="Apagar despesa">Apagar</button></div>`).join('') : '<p class="nota">Nenhuma despesa anotada neste mês.</p>'}
      ${despesas.length ? `<p class="nota">Por tipo: ${Object.entries(despesas.reduce((o, d) => (o[d.categoria] = (o[d.categoria] || 0) + Number(d.valor), o), {})).map(([k, v]) => `${esc(k)} ${brl(v)}`).join(' · ')}</p>` : ''}`}</section>
    <section><h2>Lançamentos <span>${data.length}</span></h2>${data.length ? data.map((a) => `<div class="row" style="grid-template-columns:1fr auto auto"><div><strong>${esc(a.clientes?.nome)}</strong><span class="d">${dataBR(diaSP(a.inicio)).slice(0, 5)} · ${esc(a.servicos?.nome || '')} · ${brl(a.valor)}${a.forma_pagamento ? ' · ' + esc(a.forma_pagamento) : ''}</span></div>
      <span class="st ${a.pago ? 'ok' : 'warn'}">${a.pago ? 'Pago' : 'Pendente'}</span><button class="mini" onclick="alternarPago('${a.id}',${!a.pago})">${a.pago ? 'Marcar pendente' : ic('check') + 'Marcar pago'}</button></div>`).join('')
      : `<div class="vazio">${lua}<p>Nenhum atendimento neste mês.</p></div>`}</section>`;
}
const CATS_DESP = ['Materiais', 'Velas', 'Ervas e banhos', 'Aluguel do espaço', 'Transporte', 'Internet e celular', 'Divulgação', 'Outros'];
async function salvarDespesa(e) { e.preventDefault(); const d = dados(e); if (!normDia(d)) return false;
  const valor = Number(String(d.valor).replace(/[^\d,.]/g, '').replace(/\.(?=\d{3})/g, '').replace(',', '.')); if (!d.valor || isNaN(valor)) return msg('Valor inválido. Ex.: 45,00'), false;
  const { error } = await db.from('despesas').insert({ descricao: d.descricao.trim(), categoria: d.categoria, valor, data: d.dia }); if (error) return msg(error.message), false;
  aviso('Despesa anotada ✓'); carregarFinanceiro(); return false; }
async function apagarDespesa(id) { if (!(await confirmar('Apagar esta despesa?'))) return; const { error } = await db.from('despesas').delete().eq('id', id); if (error) return aviso(error.message); carregarFinanceiro(); }
async function alternarPago(id, pago) { const { error } = await db.from('atendimentos').update({ pago }).eq('id', id); if (error) return aviso(error.message); carregarFinanceiro(); }

// Lista de recursos do plano: "Título|explicação"
const listaPlano = (p) => `${p.frase ? `<p class="plano-frase">${p.frase}</p>` : ''}<ul class="plano-lista">${p.recursos.map((r) => { const [t, d] = r.split('|'); return `<li><b>${t}</b>${d ? `<span>${d}</span>` : ''}</li>`; }).join('')}</ul>`;
// Quadro dos descontos (metas + tempo de casa)
function bannerDescontos(indicado) {
  const ex = PLANOS.C.preco, comTeto = ex * (100 - METAS.teto) / 100;
  return `<div class="descontos"><div class="desc-topo">${ic('spark')}<div><small>Sua mensalidade pode ficar até</small><strong>${METAS.teto}% mais barata</strong></div></div>
    <div class="desc-grade"><div class="desc-item"><span class="desc-num">${indicado ? METAS.descontoMetaIndicado : METAS.descontoMeta}%</span><b>Meta do mês</b><p>Fez ${METAS.atendimentos} atendimentos pagos no mês? O próximo boleto já vem com desconto.${indicado ? '' : ` Quem chega por indicação ganha <b>${METAS.descontoMetaIndicado}%</b>.`}</p></div>
    <div class="desc-item"><span class="desc-num">+${METAS.descontoFidelidade}%</span><b>A cada ${METAS.mesesFidelidade} meses</b><p>Quanto mais tempo com a Arcana, menor fica: até <b>+${METAS.maxFidelidade}%</b> só pelo tempo de casa.</p></div>
    <div class="desc-item"><span class="desc-num">${METAS.teto}%</span><b>Somando tudo</b><p>O Reino de ${brl(ex)} pode sair por <b>${brl(Math.round(comTeto * 100) / 100)}</b> por mês.</p></div></div></div>`;
}
telas.plano = () => { const atual = cachePerfil?.plano || 'A';
  return casca('config', topo('Valores mensais', 'Seu <i>plano</i>') + `<div class="planos">${Object.entries(PLANOS).map(([k, p]) => `<div class="plano ${k === atual ? 'atual' : ''}"><h3>${p.nome}</h3><p class="preco">${brl(p.preco)}<small>/mês</small></p>${listaPlano(p)}${k === atual ? '<span class="st ok">' + ic('check') + 'Seu plano atual</span>' : ''}
    ${db && !cachePerfil?.cortesia && 'asaas_assinatura' in (cachePerfil || {}) && !(k === atual && cachePerfil.assinatura_status === 'ativa') ? `<button class="btn ${k === atual ? 'gold' : 'ghost'} w100" style="margin-top:12px" onclick="assinar('${k}')">${k === atual ? 'Pagar este plano' : 'Assinar ' + p.nome}</button>` : ''}</div>`).join('')}</div>
    ${statusAssinatura()}${bannerDescontos()}<div id="metas-box"></div>
    ${cachePerfil?.cortesia ? `<div class="aviso">${ic('spark')} Sua conta é cortesia: você não paga mensalidade.</div>` : ''}
    ${cachePerfil && 'indicado_por' in cachePerfil && !cachePerfil.indicado_por ? `<form class="painel" style="margin-top:24px;display:flex;gap:12px;flex-wrap:wrap;align-items:end" onsubmit="return informarCodigo(event)"><div style="flex:1;min-width:200px"><label>Alguém te indicou? Digite o código</label><input name="codigo" autocapitalize="characters" style="margin:0" required></div><button class="btn ghost">Confirmar</button><p id="msg" class="nota" role="alert" style="width:100%;margin:0"></p></form>` : ''}
    <p class="nota" ${cachePerfil && 'asaas_assinatura' in cachePerfil ? 'hidden' : ''}>Por enquanto não há cobrança automática. Para mudar de plano, fale com o suporte e a liberação é feita manualmente.</p>`); };


// ---------- Etapa 9: LINK DE AGENDAMENTO (opcional) ----------
const linkAgendar = (slug) => `${urlSite()}#/agendar/${slug}`;
async function carregarCfgLink() {
  const box = document.getElementById('cfg-link'); if (!box) return; const p = await perfil();
  if (!('link_ativo' in p)) return box.innerHTML = linha('<strong>Link de agendamento</strong><span class="d">Falta rodar o arquivo 07-link-agendamento.sql no Supabase.</span>', '');
  if (!PLANOS[p.plano || 'A'].link) return box.innerHTML = linha(`<strong>Link de agendamento</strong><span class="d">Disponível nos planos ${PLANOS.B.nome} e ${PLANOS.C.nome}.</span>`, '<a class="mini" href="#/plano">Ver planos</a>');
  box.innerHTML = linha(`<strong>Link de agendamento</strong><span class="d">${p.link_ativo ? 'Ligado. O cliente escolhe serviço e horário livre, e você aprova cada pedido na tela Hoje.' : 'Desligado. Ligue para clientes pedirem horário sozinhos.'}</span>
    ${p.link_ativo ? `<span class="d" style="word-break:break-all">${esc(linkAgendar(p.link_slug))}</span>` : ''}`,
    `<div class="tabs">${p.link_ativo ? `<button class="mini" onclick="copiarLink()">Copiar link</button><a class="mini" target="_blank" href="${esc(linkAgendar(p.link_slug))}">Ver página</a>` : ''}<button class="mini" onclick="ligarLink(${!p.link_ativo})">${p.link_ativo ? 'Desligar' : 'Ligar'}</button></div>`);
}
async function ligarLink(v) { const p = await perfil(); const { error } = await db.from('perfis').update({ link_ativo: v }).eq('id', p.id); if (error) return aviso(error.message);
  cachePerfil = null; aviso(v ? 'Link ligado ✓' : 'Link desligado'); carregarCfgLink(); }
async function copiarLink() { const p = await perfil(); try { await navigator.clipboard.writeText(linkAgendar(p.link_slug)); aviso('Link copiado ✓ Cole no WhatsApp ou no Instagram.'); } catch { aviso('Não consegui copiar. Selecione o link e copie com Ctrl + C.'); } }

// --- Página pública ---
let pub = null;
telas.agendar = () => `<div class="cx" style="max-width:640px"><div class="logo" style="padding:0 0 24px">Arcana <i>Agenda</i></div><div id="pub"><p class="nota">Carregando...</p></div></div>`;
async function carregarAgendar(slug) {
  const box = document.getElementById('pub');
  const { data, error } = slug ? await db.rpc('link_info', { p_slug: slug }) : { data: null };
  if (error || !data) return box.innerHTML = '<h2>Agendamento indisponível</h2><p class="nota">Este link não está ativo. Fale direto com quem te atende.</p>';
  pub = { slug, ...data, serv: null, dia: null, hora: null }; desenharPub();
}
function slotsPub(d) {
  const s = pub.serv, res = [], oc = pub.ocupado.map((o) => [new Date(o.inicio), new Date(o.fim)]), lim = Date.now() + 3600e3;
  for (const h of pub.horarios.filter((x) => x.dia_semana === dow(d)))
    for (let m = minutos(h.inicio); m + s.duracao_min <= minutos(h.fim); m += 30) {
      const a = new Date(ts(d, deMin(m))), b = new Date(a.getTime() + s.duracao_min * 60000);
      if (a.getTime() >= lim && !oc.some(([x, y]) => a < y && b > x)) res.push(deMin(m)); }
  return res;
}
function desenharPub() {
  const box = document.getElementById('pub'); const passo = !pub.serv ? 1 : !pub.dia ? 2 : !pub.hora ? 3 : 4;
  let c = `<p class="nota">${esc(pub.nome || 'Agendamento')} · passo ${passo} de 4</p>`;
  if (passo === 1) c += `<h2 style="font-size:36px">Qual <i>atendimento</i> você quer?</h2>${pub.servicos.length ? pub.servicos.map((s) => linha(`<strong>${esc(s.nome)}</strong><span class="d">${s.duracao_min} min · ${brl(s.valor)}</span>`, `<button class="mini" onclick="pub.serv=pub.servicos.find(x=>x.id==='${s.id}');desenharPub()">Escolher</button>`)).join('') : '<p class="nota">Nenhum serviço disponível no momento.</p>'}`;
  if (passo === 2) { const dias = [...Array(30)].map((_, i) => addDias(hojeSP(), i)).filter((d) => slotsPub(d).length);
    c += `<h2 style="font-size:36px">Escolha o <i>dia</i></h2><p class="nota">${esc(pub.serv.nome)} · ${pub.serv.duracao_min} min</p>${dias.length ? `<div class="chips">${dias.map((d) => `<button class="chip" onclick="pub.dia='${d}';desenharPub()">${DIAS[dow(d)].slice(0, 3)} ${dataBR(d).slice(0, 5)}</button>`).join('')}</div>` : '<p>Sem horários livres nos próximos 30 dias.</p>'}`; }
  if (passo === 3) c += `<h2 style="font-size:36px">Escolha o <i>horário</i></h2><p class="nota">${esc(pub.serv.nome)} · ${nomeDia(pub.dia)}</p><div class="chips">${slotsPub(pub.dia).map((h) => `<button class="chip" onclick="pub.hora='${h}';desenharPub()">${h}</button>`).join('')}</div>`;
  if (passo === 4) c += `<h2 style="font-size:36px">Seus <i>dados</i></h2><p class="nota">${esc(pub.serv.nome)} · ${nomeDia(pub.dia)} às ${pub.hora} · ${brl(pub.serv.valor)}</p>
    ${pub.serv.regras ? `<div class="aviso">Regras: ${esc(pub.serv.regras)}</div>` : ''}
    <form class="painel" onsubmit="return enviarPedido(event)"><label>Seu nome</label><input name="nome" required minlength="2" maxlength="80"><label>Seu WhatsApp com DDD</label><input name="whatsapp" required inputmode="tel" placeholder="(11) 90000-0000">
    <button class="btn gold w100">Pedir este horário</button><p id="msg" class="nota" role="alert"></p></form>`;
  if (passo > 1) c += `<p style="margin-top:16px"><button class="link" onclick="${passo === 4 ? 'pub.hora=null' : passo === 3 ? 'pub.dia=null' : 'pub.serv=null'};desenharPub()">Voltar</button></p>`;
  box.innerHTML = c;
}
async function enviarPedido(e) { e.preventDefault(); const d = dados(e); msg('Enviando...');
  const { error } = await db.rpc('link_pedir', { p_slug: pub.slug, p_servico: pub.serv.id, p_inicio: new Date(ts(pub.dia, pub.hora)).toISOString(), p_nome: d.nome, p_whatsapp: d.whatsapp });
  if (error) { msg(error.message); if (error.message.includes('ocupado')) { const r = await db.rpc('link_info', { p_slug: pub.slug }); if (r.data) pub.ocupado = r.data.ocupado; } return false; }
  document.getElementById('pub').innerHTML = `<div class="vazio">${lua}<div><h2 style="font-size:32px">Pedido <i>enviado</i></h2><p>${esc(pub.serv.nome)} · ${nomeDia(pub.dia)} às ${pub.hora}. Você vai receber a confirmação pelo WhatsApp.</p></div></div>`; return false; }

// --- Pedidos no painel Hoje ---
async function carregarPedidos() {
  const box = document.getElementById('pedidos'); if (!box) return;
  const { data, error } = await db.from('pedidos_agendamento').select('*, servicos(nome,valor)').eq('status', 'pendente').order('inicio');
  if (error || !data.length) return box.innerHTML = '';
  box.innerHTML = `<section style="margin-top:32px"><h2>Pedidos pelo link <span>${data.length} aguardando</span></h2>${data.map((p) => `<div class="row" style="grid-template-columns:1fr auto"><div><strong>${esc(p.nome)}</strong><span class="d">${esc(p.servicos?.nome || '')} · ${nomeDia(diaSP(p.inicio))} às ${horaSP(p.inicio)} · ${esc(p.whatsapp)}</span></div>
    <div class="tabs"><button class="mini" onclick="aprovarPedido('${p.id}')">${ic('check')}Aprovar</button><button class="mini" style="color:var(--muted);border-color:var(--line)" onclick="recusarPedido('${p.id}')">Recusar</button></div></div>`).join('')}</section>`;
}
async function aprovarPedido(id) {
  const { data: p } = await db.from('pedidos_agendamento').select('*, servicos(nome,valor)').eq('id', id).single();
  let { data: cli } = await db.from('clientes').select('id,whatsapp');
  let c = cli?.find((x) => soDigitos(x.whatsapp).endsWith(p.whatsapp.slice(-9)));
  if (!c) { const r = await db.from('clientes').insert({ nome: p.nome, whatsapp: p.whatsapp }).select().single(); if (r.error) return aviso(erroAmigavel(r.error)); c = r.data; }
  const prf = await perfil();
  const r = await db.from('atendimentos').insert({ cliente: c.id, servico: p.servico, inicio: p.inicio, fim: p.fim, valor: p.servicos?.valor, forma_pagamento: (prf.formas_pagamento || 'Pix').split(', ')[0] }).select('id').single();
  if (r.error) return aviso(erroAgenda(r.error));
  await db.from('pedidos_agendamento').update({ status: 'aprovado' }).eq('id', id);
  aviso('Aprovado ✓ Agora envie a confirmação pelo WhatsApp.'); await carregarHoje(); enviarMsg('confirmacao', r.data.id);
}
async function recusarPedido(id) { if (!(await confirmar('Recusar este pedido? O horário fica livre de novo.'))) return;
  await db.from('pedidos_agendamento').update({ status: 'recusado' }).eq('id', id); carregarPedidos(); }

// Admin real
telas.admin = () => casca('config', topo('Somente o dono do sistema', 'Administrador') + `<div id="admin-res" class="stats"></div><section id="admin"><p class="nota">Carregando...</p></section><p class="nota">Este painel mostra só e-mail, data, plano, quantidade de contatos e indicações. Nunca mostra clientes nem anotações.</p>`);
let admin = { aba: 'usuarios', mes: hojeSP().slice(0, 7), usuarios: [], ind: [], pagos: [] };
async function carregarAdmin() {
  const box = document.getElementById('admin'); if (!box || !db) return;
  const { data, error } = await db.rpc('admin_usuarios');
  if (error) return box.innerHTML = `<div class="aviso">${error.message.includes('negado') ? 'Sua conta ainda não é administradora. Rode o arquivo 06-administrador.sql no Supabase.' : esc(error.message)}</div>`;
  admin.usuarios = data;
  const [i, pg] = await Promise.all([db.from('indicadores').select('*').order('nome'), db.from('comissoes_pagas').select('*')]);
  const ev = await db.from('asaas_eventos').select('*').order('criado_em', { ascending: false }).limit(300);
  admin.semPag = !!ev.error; admin.eventos = ev.data || [];
  admin.semIndicacao = !!i.error; admin.ind = i.data || []; admin.pagos = pg.data || [];
  const cont = { A: 0, B: 0, C: 0 }; let cort = 0; data.forEach((u) => { cont[u.plano]++; if (u.cortesia) cort++; });
  document.getElementById('admin-res').innerHTML = `<div class="stat dest"><span class="num">${data.length}</span>usuários</div>` + Object.entries(PLANOS).map(([k, p]) => `<div class="stat"><span class="num">${cont[k]}</span>${p.nome}</div>`).join('') + `<div class="stat"><span class="num">${cort}</span>cortesia</div>`;
  desenharAdmin();
}
function desenharAdmin() {
  const box = document.getElementById('admin');
  const abas = `<div class="tabs" style="margin:24px 0 8px"><button class="chip ${admin.aba === 'usuarios' ? 'on' : ''}" onclick="admin.aba='usuarios';desenharAdmin()">Usuários</button><button class="chip ${admin.aba === 'ind' ? 'on' : ''}" onclick="admin.aba='ind';desenharAdmin()">Indicações e comissões</button><button class="chip ${admin.aba === 'pag' ? 'on' : ''}" onclick="admin.aba='pag';desenharAdmin()">Pagamentos</button></div>`;
  box.innerHTML = abas + (admin.aba === 'usuarios' ? adminUsuarios() : admin.aba === 'ind' ? adminIndicacoes() : adminPagamentos());
}
const nomeInd = (id) => admin.ind.find((x) => x.id === id);
function adminUsuarios() {
  return admin.usuarios.map((u) => linha(`<strong>${esc(u.email)}</strong><span class="d">desde ${new Date(u.desde).toLocaleDateString('pt-BR')} · ${u.contatos} contatos${u.indicado_por && nomeInd(u.indicado_por) ? ' · indicado por ' + esc(nomeInd(u.indicado_por).nome) : ''}</span>`,
    `<div class="tabs">${Object.entries(PLANOS).map(([k, p]) => `<button class="chip ${u.plano === k ? 'on' : ''}" onclick="mudarPlano('${u.id}','${k}')">${p.nome}</button>`).join('')}
    ${'cortesia' in u ? `<button class="chip ${u.cortesia ? 'on' : ''}" onclick="mudarCortesia('${u.id}',${!u.cortesia})" title="Acesso grátis, não conta para comissão">${u.cortesia ? ic('check') : ''}Cortesia</button>` : ''}</div>`)).join('');
}
// Comissão do mês: soma do valor do plano de cada indicado que paga (não cortesia) × porcentagem
function comissao(ind) {
  const ind2 = admin.usuarios.filter((u) => u.indicado_por === ind.id), pagantes = ind2.filter((u) => !u.cortesia);
  const base = pagantes.reduce((t, u) => t + PLANOS[u.plano].preco, 0);
  return { total: ind2.length, pagantes: pagantes.length, base, valor: Math.round(base * ind.percentual) / 100 };
}
function adminIndicacoes() {
  if (admin.semIndicacao) return '<div class="aviso">Falta rodar o arquivo 09-indicacao.sql no Supabase.</div>';
  const [y, m] = admin.mes.split('-'), tot = admin.ind.filter((i) => !i.wallet_id).reduce((t, i) => t + comissao(i).valor, 0);
  return `<form class="painel ind-form" onsubmit="return salvarIndicador(event)"><div><label>Nome do influenciador</label><input name="nome" required placeholder="Ex.: Thaline do Axé"></div>
    <div><label>Código</label><input name="codigo" required placeholder="Ex.: THALINE" autocapitalize="characters" maxlength="20"></div>
    <div><label>Chave Pix</label><input name="pix" placeholder="Para pagar a comissão"></div><div><label>Comissão (%)</label><input name="percentual" value="20" inputmode="decimal"></div><div><label>Carteira Asaas (walletId)</label><input name="wallet" placeholder="Para a divisão automática"></div>
    <button class="btn gold">${ic('plus')}Adicionar</button><p id="msg" class="nota" role="alert" style="grid-column:1/-1;margin:0"></p></form>
    <div class="topo" style="margin-top:24px"><div><small>Comissões de</small><h2 style="margin:0">${MESES[m - 1][0].toUpperCase() + MESES[m - 1].slice(1)} ${y}</h2></div>
    <div class="tabs"><button class="chip" onclick="mesAdmin(-1)" aria-label="Mês anterior">‹</button><button class="chip" onclick="mesAdmin(1)" aria-label="Próximo mês">›</button></div></div>
    <div class="stats"><div class="stat dest"><span class="num">${brl(tot)}</span>a pagar por Pix (sem carteira Asaas)</div><div class="stat"><span class="num">${admin.ind.length}</span>influenciadores</div></div>
    ${admin.ind.length ? admin.ind.map((i) => { const c = comissao(i), pago = admin.pagos.find((p) => p.indicador === i.id && p.mes === admin.mes);
      return linha(`<strong>${esc(i.nome)} · <span style="letter-spacing:.06em">${esc(i.codigo)}</span>${i.ativo ? '' : ' <span class="st warn">pausado</span>'}</strong>
        <span class="d">${c.total} indicado${c.total === 1 ? '' : 's'} · ${c.pagantes} pagando · ${String(i.percentual).replace('.', ',')}% de ${brl(c.base)} = <b>${brl(c.valor)}</b>${i.pix ? ' · Pix: ' + esc(i.pix) : ''}</span>
        <span class="d">${'wallet_id' in i ? (i.wallet_id ? `Divisão automática ligada ${ic('check', 'style="width:12px;height:12px"')}` : `Sem carteira Asaas: comissão manual. <button class="link" onclick="mudarCarteira('${i.id}')">Colocar carteira</button>`) : ''}</span>
        <span class="d" style="word-break:break-all">${esc(linkIndicacao(i.codigo))}</span>`,
        `<div class="tabs"><button class="mini" onclick="copiarTexto('${esc(linkIndicacao(i.codigo))}')">Copiar link</button>
        ${i.wallet_id ? `<span class="st ok">${ic('check')}Recebe automático pelo Asaas</span>` : pago ? `<button class="mini" onclick="desmarcarPago('${i.id}')" title="Desfazer"><span class="st ok">${ic('check')}Pago ${brl(pago.valor)} em ${new Date(pago.pago_em).toLocaleDateString('pt-BR')}</span></button>` : c.valor ? `<button class="mini" onclick="marcarComissao('${i.id}',${c.valor})">${ic('check')}Marcar como pago</button>` : ''}
        <button class="mini" style="color:var(--muted);border-color:var(--line)" onclick="pausarIndicador('${i.id}',${!i.ativo})">${i.ativo ? 'Pausar' : 'Reativar'}</button></div>`); }).join('')
    : '<p class="nota">Nenhum influenciador ainda. Adicione o primeiro acima, copie o link e mande para ele.</p>'}
    <p class="nota">Como funciona: a pessoa cria a conta pelo link do influenciador (ou digita o código). Todo mês a comissão é a porcentagem do valor do plano de cada indicado que paga. Contas de cortesia não contam. O pagamento é feito por você no Pix; depois clique em "Marcar como pago".</p>`;
}
// Histórico dos avisos do Asaas, para conferir o que entrou no mês
const NOME_EVENTO = { PAYMENT_CREATED: ['', 'Cobrança criada'], PAYMENT_CONFIRMED: ['ok', 'Pago (cartão)'], PAYMENT_RECEIVED: ['ok', 'Pago'], PAYMENT_OVERDUE: ['warn', 'Atrasado'], PAYMENT_REFUNDED: ['warn', 'Estornado'], PAYMENT_PARTIALLY_REFUNDED: ['warn', 'Estorno parcial (plano mantido)'], PAYMENT_CHARGEBACK_REQUESTED: ['warn', 'Contestação no cartão'], PAYMENT_CHARGEBACK_DISPUTE: ['warn', 'Contestação em disputa'], SUBSCRIPTION_DELETED: ['warn', 'Assinatura cancelada'], SUBSCRIPTION_INACTIVATED: ['warn', 'Assinatura desativada'] };
function adminPagamentos() {
  if (admin.semPag) return '<div class="aviso">Falta rodar o arquivo 16-pagamentos.sql no Supabase.</div>';
  const doMes = admin.eventos.filter((e) => e.criado_em && new Date(new Date(e.criado_em).getTime() - 3 * 36e5).toISOString().slice(0, 7) === admin.mes);
  const soma = (f) => doMes.filter((e) => f.includes(e.evento)).reduce((t, e) => t + Number(e.valor || 0), 0);
  const email = (id) => admin.usuarios.find((u) => u.id === id)?.email || 'conta apagada';
  const [y, m] = admin.mes.split('-');
  return `<div class="topo" style="margin-top:16px"><div><small>Pagamentos de</small><h2 style="margin:0">${MESES[m - 1][0].toUpperCase() + MESES[m - 1].slice(1)} ${y}</h2></div>
    <div class="tabs"><button class="chip" onclick="mesAdmin(-1)" aria-label="Mês anterior">‹</button><button class="chip" onclick="mesAdmin(1)" aria-label="Próximo mês">›</button></div></div>
    <div class="stats"><div class="stat dest"><span class="num">${brl(soma(['PAYMENT_CONFIRMED', 'PAYMENT_RECEIVED']))}</span>recebido (antes das taxas do Asaas)</div><div class="stat"><span class="num">${brl(soma(['PAYMENT_REFUNDED', 'PAYMENT_CHARGEBACK_REQUESTED']))}</span>estornado</div><div class="stat"><span class="num">${doMes.filter((e) => e.evento === 'PAYMENT_OVERDUE').length}</span>atrasos</div></div>
    ${doMes.length ? doMes.map((e) => { const [c, n] = NOME_EVENTO[e.evento] || ['', e.evento];
      return linha(`<strong>${esc(email(e.dono))}</strong><span class="d">${new Date(e.criado_em).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}${e.vencimento ? ' · vence ' + new Date(e.vencimento + 'T12:00:00Z').toLocaleDateString('pt-BR') : ''}${e.forma ? ' · ' + esc(e.forma) : ''}</span>`,
        `<span class="st ${c}">${n}${e.valor != null ? ' · ' + brl(Number(e.valor)) : ''}</span>`); }).join('')
    : '<p class="nota">Nenhum aviso do Asaas neste mês.</p>'}
    <p class="nota">Cada aviso do Asaas fica guardado aqui uma vez só. Compare o total recebido com o extrato do Asaas para conferir.</p>`;
}
const linkIndicacao = (codigo) => `${urlSite()}#/criar/${codigo}`;
function copiarTexto(t) { navigator.clipboard?.writeText(t).then(() => aviso('Link copiado ✓'), () => aviso(t)); }
function mesAdmin(n) { const x = new Date(admin.mes + '-01T12:00:00Z'); x.setUTCMonth(x.getUTCMonth() + n); admin.mes = x.toISOString().slice(0, 7); desenharAdmin(); }
async function salvarIndicador(e) { e.preventDefault(); const d = dados(e);
  const codigo = d.codigo.trim().toUpperCase().normalize('NFD').replace(/[^A-Z0-9]/g, ''); if (codigo.length < 3) return msg('O código precisa ter pelo menos 3 letras ou números, sem espaço.'), false;
  const percentual = Number(String(d.percentual).replace(',', '.')); if (isNaN(percentual) || percentual < 0 || percentual > 100) return msg('Comissão inválida. Use um número de 0 a 100.'), false;
  const { error } = await db.from('indicadores').insert({ nome: d.nome.trim(), codigo, pix: d.pix.trim() || null, percentual, ...(d.wallet?.trim() ? { wallet_id: d.wallet.trim() } : {}) });
  if (error) return msg(error.code === '23505' ? 'Esse código já existe. Escolha outro.' : error.message), false;
  aviso(`${d.nome.trim()} adicionado ✓`); carregarAdmin(); return false; }
async function mudarCarteira(id) { const w = await pedirTexto('Cole o walletId da conta Asaas do influenciador:', false); if (!w?.trim()) return;
  const { error } = await db.from('indicadores').update({ wallet_id: w.trim() }).eq('id', id); if (error) return aviso(error.message); aviso('Carteira salva ✓ A divisão vale para as próximas assinaturas.'); carregarAdmin(); }
async function pausarIndicador(id, ativo) { const { error } = await db.from('indicadores').update({ ativo }).eq('id', id); if (error) return aviso(error.message); carregarAdmin(); }
async function marcarComissao(id, valor) { if (!(await confirmar(`Confirmar que você já pagou ${brl(valor)} no Pix?`))) return;
  const { error } = await db.from('comissoes_pagas').insert({ indicador: id, mes: admin.mes, valor }); if (error) return aviso(error.message); aviso('Comissão marcada como paga ✓'); carregarAdmin(); }
async function desmarcarPago(id) { if (!(await confirmar('Desfazer a marcação de pago deste mês?'))) return;
  const { error } = await db.from('comissoes_pagas').delete().eq('indicador', id).eq('mes', admin.mes); if (error) return aviso(error.message); carregarAdmin(); }
async function mudarCortesia(id, v) { const { error } = await db.rpc('admin_cortesia', { p_id: id, p_valor: v }); if (error) return aviso(error.message); aviso(v ? 'Conta marcada como cortesia ✓' : 'Cortesia removida ✓'); cachePerfil = null; carregarAdmin(); }
async function mudarPlano(id, p) { const { error } = await db.rpc('admin_mudar_plano', { p_id: id, p_plano: p }); if (error) return aviso(error.message); aviso(`Plano alterado para ${PLANOS[p].nome} ✓`); cachePerfil = null; carregarAdmin(); }
// ---------- Cobrança automática (Asaas) ----------
function statusAssinatura() { const p = cachePerfil; if (!p || !('asaas_assinatura' in p) || p.cortesia) return '';
  const st = { aguardando: ['warn', 'Aguardando o primeiro pagamento'], ativa: ['ok', 'Assinatura ativa: cobrança todo mês'], atrasada: ['warn', p.atrasado_desde ? `Pagamento atrasado: pague até ${new Date(new Date(p.atrasado_desde + 'T12:00:00Z').getTime() + 7 * 864e5).toLocaleDateString('pt-BR')} para não voltar ao plano Semente` : 'Pagamento atrasado: pague em até 7 dias para manter o plano'], estornada: ['warn', 'Pagamento estornado: o plano voltou para Semente'], cancelada: ['warn', 'Assinatura cancelada'] }[p.assinatura_status];
  return `<div class="painel" style="margin-top:24px">${st ? `<span class="st ${st[0]}">${st[1]}</span>` : '<span class="d">Escolha um plano acima. Você paga por Pix, boleto ou cartão, e a cobrança se repete todo mês.</span>'}
    ${p.asaas_assinatura ? `<p style="margin-top:12px"><button class="mini" style="color:var(--muted);border-color:var(--line)" onclick="cancelarAssinatura()">Cancelar assinatura</button></p>` : ''}</div>`; }
async function assinar(plano) { const p = cachePerfil; let cpf = '';
  if (!p.asaas_cliente) { cpf = await pedirTexto(`Para emitir a cobrança do plano ${PLANOS[plano].nome} (${brl(PLANOS[plano].preco)}/mês), digite seu CPF ou CNPJ:`); if (cpf === null) return; }
  else if (!(await confirmar(`Assinar o plano ${PLANOS[plano].nome} por ${brl(PLANOS[plano].preco)} por mês?`))) return;
  aviso('Gerando a cobrança...'); const { data, error } = await db.functions.invoke('assinatura', { body: { acao: 'assinar', plano, cpf, nome: p.nome } });
  const erro = data?.erro || (error && (await error.context?.json?.().catch(() => null))?.erro) || error?.message; if (erro) return aviso(erro);
  cachePerfil = null; await perfil(); abrir();
  if (data.link) { const a = document.createElement('div'); a.className = 'modal-fundo'; a.innerHTML = `<div class="painel modal"><p>Cobrança criada! Clique para pagar por Pix, boleto ou cartão. Assim que o pagamento for confirmado, seu plano muda sozinho.</p><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px"><button class="btn ghost" onclick="this.closest('.modal-fundo').remove()">Depois</button><a class="btn gold" target="_blank" rel="noopener" href="${esc(data.link)}" onclick="this.closest('.modal-fundo').remove()">Pagar agora</a></div></div>`; document.body.appendChild(a); } }
async function cancelarAssinatura() { if (!(await confirmar('Cancelar a assinatura? Seu plano volta para Semente agora.'))) return;
  const { data, error } = await db.functions.invoke('assinatura', { body: { acao: 'cancelar' } }); if (data?.erro || error) return aviso(data?.erro || error.message);
  aviso('Assinatura cancelada'); cachePerfil = null; await perfil(); abrir(); }
function pedirTexto(t, num = true) { return new Promise((ok) => { const m = document.createElement('div'); m.className = 'modal-fundo';
  m.innerHTML = `<form class="painel modal"><p>${esc(t)}</p><input name="v" required ${num ? 'inputmode="numeric"' : ''} autocomplete="off"><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px"><button type="button" class="btn ghost">Voltar</button><button class="btn gold">Continuar</button></div></form>`;
  m.querySelector('.ghost').onclick = () => { m.remove(); ok(null); }; m.querySelector('form').onsubmit = (e) => { e.preventDefault(); const v = e.target.v.value; m.remove(); ok(v); };
  document.body.appendChild(m); m.querySelector('input').focus(); }); }
// ---------- Metas com desconto (as mesmas regras estão no asaas-webhook.ts) ----------
const METAS = { atendimentos: 20, descontoMeta: 10, descontoMetaIndicado: 15, mesesFidelidade: 6, descontoFidelidade: 5, maxFidelidade: 15, teto: 25 };
async function carregarMetas() {
  const box = document.getElementById('metas-box'), p = cachePerfil; if (!box || !p || !('assinante_desde' in p) || p.cortesia) return;
  const mes = hojeSP().slice(0, 7), [y, m] = mes.split('-').map(Number), prox = new Date(Date.UTC(y, m, 1)).toISOString().slice(0, 10);
  // Mesmas regras contra fraude do servidor: já aconteceu, pago, cliente com WhatsApp, 1 por cliente por dia
  const { data } = await db.from('atendimentos').select('cliente, inicio, clientes(whatsapp)').eq('pago', true).neq('status', 'cancelado').gte('inicio', ts(mes + '-01', '00:00')).lt('inicio', ts(prox, '00:00')).lt('inicio', new Date().toISOString());
  const dm = p.indicado_por ? METAS.descontoMetaIndicado : METAS.descontoMeta;
  const n = new Set((data || []).filter((a) => a.clientes?.whatsapp).map((a) => a.cliente + diaSP(a.inicio))).size, ok = n >= METAS.atendimentos, pct = Math.min(100, n / METAS.atendimentos * 100);
  const meses = p.assinante_desde ? (() => { const [a, b, c] = p.assinante_desde.split('-').map(Number), [d, e, f] = hojeSP().split('-').map(Number); return (d - a) * 12 + (e - b) - (f < c ? 1 : 0); })() : 0;
  const fid = Math.min(METAS.maxFidelidade, Math.floor(meses / METAS.mesesFidelidade) * METAS.descontoFidelidade), faltam = METAS.mesesFidelidade - (meses % METAS.mesesFidelidade);
  const prev = Math.min(METAS.teto, (ok ? dm : 0) + fid);
  box.innerHTML = `<section style="margin-top:24px"><h2>Metas e descontos <span>até ${METAS.teto}% na mensalidade</span></h2>
    <div class="stats"><div class="stat dest"><span class="num">${prev}%</span>desconto previsto na próxima mensalidade</div><div class="stat"><span class="num">${Number(p.desconto_atual || 0)}%</span>desconto da última cobrança</div></div>
    <div class="painel meta"><strong>Meta do mês: ${METAS.atendimentos} atendimentos marcados</strong><span class="d">${ok ? `Meta batida! ${dm}% de desconto no mês que vem ✨` : `Faltam ${METAS.atendimentos - n} para ganhar ${dm}% de desconto no mês que vem.`}${p.indicado_por ? ' <span class="st ok">Bônus de indicação: ' + METAS.descontoMetaIndicado + '% em vez de ' + METAS.descontoMeta + '%</span>' : ''}</span>
      <div class="meta-barra"><i style="width:${pct}%"></i></div><span class="d">${n} de ${METAS.atendimentos} neste mês · contam só atendimentos que já aconteceram, marcados como pagos, de clientes com WhatsApp (1 por cliente por dia)</span></div>
    <div class="painel meta"><strong>Tempo de casa: ${METAS.descontoFidelidade}% a cada ${METAS.mesesFidelidade} meses pagando em dia (até ${METAS.maxFidelidade}%)</strong>
      <span class="d">${p.assinante_desde ? `Assinante há ${meses} ${meses === 1 ? 'mês' : 'meses'} · desconto atual de fidelidade: ${fid}%${fid < METAS.maxFidelidade ? ` · faltam ${faltam} ${faltam === 1 ? 'mês' : 'meses'} para ganhar mais ${METAS.descontoFidelidade}%` : ' · você chegou no máximo!'}` : 'Começa a contar no primeiro pagamento. Se atrasar ou cancelar, a contagem recomeça.'}</span>
      <div class="meta-barra"><i style="width:${Math.min(100, meses / (METAS.mesesFidelidade * METAS.maxFidelidade / METAS.descontoFidelidade) * 100)}%"></i></div></div>
    <p class="nota">O desconto entra sozinho na cobrança do mês seguinte. Meta do mês + tempo de casa somam no máximo ${METAS.teto}%.</p></section>`;
}
// Usuário: aplica o código de indicação guardado (link ou cadastro) uma única vez
async function aplicarIndicacao() {
  const p = cachePerfil; if (!localStorage.ref || !p || !('indicado_por' in p)) return; const cod = localStorage.ref; localStorage.removeItem('ref');
  if (p.indicado_por) return; const { data } = await db.rpc('usar_codigo', { p_codigo: cod }); if (data) { p.indicado_por = true; aviso(`Indicação de ${data} registrada ✓`); } }
async function informarCodigo(e) { e.preventDefault(); const { data, error } = await db.rpc('usar_codigo', { p_codigo: dados(e).codigo }); if (error) return msg(error.message), false;
  if (!data) return msg('Código não encontrado. Confira e tente de novo.'), false; cachePerfil = null; aviso(`Indicação de ${data} registrada ✓`); abrir(); return false; }

// Aceite público real: #/aceite/TOKEN
async function carregarAceite(token) {
  const box = document.getElementById('regras'); if (!box) return; if (!db || !token) return box.innerHTML = '<p>Link inválido. Peça um novo link para quem te atende.</p>';
  const { data } = await db.rpc('ver_regras', { p_token: token });
  box.innerHTML = data ? `<p style="white-space:pre-line">${esc(data)}</p><p style="margin-top:20px"><button class="btn gold w100" onclick="aceitar('${esc(token)}')">Li e aceito</button></p>` : '<p>Link inválido.</p>'; }
async function aceitar(token) { const { data, error } = await db.rpc('aceitar_regras', { p_token: token });
  document.getElementById('regras').innerHTML = error ? `<p>Não foi possível registrar: ${esc(error.message)}</p>` : data ? '<p>Obrigado! Seu aceite foi registrado.</p>' : '<p>Estas regras já tinham sido aceitas. Obrigado!</p>'; }
const aceiteExemplo = telas.aceite;
telas.aceite = () => aceiteExemplo().replace(/<div class="painel">[\s\S]*?<\/div><p class="nota">/, '<div class="painel" id="regras"><p class="nota">Carregando...</p></div><p class="nota">');

async function abrir() {
  const [r, extra] = (location.hash.replace('#/', '') || 'inicio').split('/');
  const rota = telas[r] ? r : 'entrar';
  if ((rota === 'criar' || rota === 'inicio') && extra) localStorage.ref = decodeURIComponent(extra).toUpperCase();
  if (db && !PUBLICAS.includes(rota)) {
    const { data } = await db.auth.getSession();
    if (!data.session) { location.hash = '#/entrar'; return; }
    await perfil(); await aplicarIndicacao();
    if (rota === 'hoje' && !localStorage.pulouAssistente) { const p = await perfil(); if (p.assistente_ok === false) { location.hash = '#/assistente'; return; } }
  }
  document.getElementById('app').innerHTML = telas[rota]();
  window.scrollTo(0, 0); carregarPainelDir();
  if (rota === 'clientes') carregarClientes();
  if (rota === 'servicos') carregarServicos();
  if (rota === 'agenda') carregarAgenda();
  if (rota === 'hoje') carregarHoje();
  if (rota === 'assistente') carregarAssistente();
  if (rota === 'mensagens') carregarMensagens();
  if (rota === 'perfil') carregarPerfil();
  if (rota === 'horarios') carregarHorarios();
  if (rota === 'admin') carregarAdmin();
  if (rota === 'financeiro') carregarFinanceiro();
  if (rota === 'mapa') carregarMapa();
  if (rota === 'diario') carregarDiario();
  if (rota === 'calendario') carregarCalendario();
  if (rota === 'plano') carregarMetas();
  if (rota === 'relatorios') carregarRelatorios();
  if (rota === 'config') carregarCfgLink();
  if (rota === 'agendar') carregarAgendar(extra);
  if (rota === 'aceite') carregarAceite(extra);
}
if (db) db.auth.onAuthStateChange((ev) => { if (ev === 'PASSWORD_RECOVERY') location.hash = '#/novasenha'; });
addEventListener('hashchange', abrir); addEventListener('DOMContentLoaded', abrir);
// ---------- Instalar como aplicativo (PWA) ----------
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
let pedidoInstalar = null;
const estaInstalado = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const ehIphone = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); pedidoInstalar = e; setTimeout(mostrarInstalar, 1500); });
addEventListener('appinstalled', () => { document.getElementById('instalar')?.remove(); localStorage.instalado = '1'; });
addEventListener('hashchange', () => setTimeout(mostrarInstalar, 1500)); addEventListener('DOMContentLoaded', () => setTimeout(mostrarInstalar, 4000));
// Aviso discreto depois do login. "Agora não" esconde por 14 dias. forcar = botão das Configurações.
function mostrarInstalar(forcar) {
  if (estaInstalado() || document.getElementById('instalar') || document.getElementById('tour') || !document.querySelector('.shell')) return;
  if (!forcar && !localStorage.tourVisto) return;
  if (!forcar && (localStorage.instalado || Number(localStorage.instalarDepois || 0) > Date.now())) return;
  const ios = ehIphone();
  let corpo;
  if (pedidoInstalar) corpo = `<p>Abra a Arcana com um toque, direto da tela inicial ou da área de trabalho, sem procurar o site.</p><div class="inst-acoes"><button class="btn gold" onclick="instalarAgora()">${ic('plus')}Instalar agora</button><button class="btn ghost" onclick="fecharInstalar()">Agora não</button></div>`;
  else if (ios) corpo = `<p>Coloque a Arcana na tela inicial do seu iPhone em 3 toques:</p><ol class="inst-passos"><li>Toque no botão <b>Compartilhar</b> <svg viewBox="0 0 24 24" class="inst-ic"><path d="M12 3v12M7 8l5-5 5 5M5 12v8h14v-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> na barra do Safari</li><li>Desça e toque em <b>Adicionar à Tela de Início</b></li><li>Toque em <b>Adicionar</b>, no canto de cima</li></ol><div class="inst-acoes"><button class="btn ghost" onclick="fecharInstalar()">Entendi</button></div>`;
  else if (forcar) corpo = `<p>No Chrome ou no Edge do computador, clique no ícone de <b>instalar</b> na barra de endereço (um monitor com uma seta) ou no menu <b>⋮</b> e escolha <b>Instalar Arcana Agenda</b>. No celular Android, toque no menu <b>⋮</b> e em <b>Adicionar à tela inicial</b>.</p><div class="inst-acoes"><button class="btn ghost" onclick="fecharInstalar()">Entendi</button></div>`;
  else return;
  const d = document.createElement('div'); d.id = 'instalar'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Instalar o Arcana');
  d.innerHTML = `<button class="inst-x" onclick="fecharInstalar()" aria-label="Fechar">×</button><div class="inst-topo"><img src="icone-192.png" alt="" width="52" height="52"><div><small>Acesso rápido</small><strong>Instale o Arcana</strong></div></div>${corpo}`;
  document.body.append(d); requestAnimationFrame(() => d.classList.add('on'));
}
async function instalarAgora() { if (!pedidoInstalar) return; pedidoInstalar.prompt(); const r = await pedidoInstalar.userChoice.catch(() => ({})); pedidoInstalar = null; if (r.outcome === 'accepted') localStorage.instalado = '1'; else localStorage.instalarDepois = Date.now() + 14 * 864e5; document.getElementById('instalar')?.remove(); }
function fecharInstalar() { localStorage.instalarDepois = Date.now() + 14 * 864e5; const d = document.getElementById('instalar'); if (d) { d.classList.remove('on'); setTimeout(() => d.remove(), 400); } }
// Mostra qualquer erro inesperado na tela, para facilitar o suporte
addEventListener('error', (e) => aviso('Erro: ' + e.message));
addEventListener('unhandledrejection', (e) => aviso('Erro: ' + (e.reason?.message || e.reason)));

// Luz que acompanha o mouse (só no modo escuro, leve)
let _luz = 0; addEventListener('pointermove', (e) => { if (_luz) return; _luz = requestAnimationFrame(() => { _luz = 0;
  document.documentElement.style.setProperty('--mx', e.clientX + 'px'); document.documentElement.style.setProperty('--my', e.clientY + 'px'); }); }, { passive: true });
