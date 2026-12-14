// Arcana Agenda - Página pública de divulgação (#/inicio ou #/inicio/CODIGO)
const RECURSOS_LP = [
  ['cal', 'Agenda sem conflito', 'Dia, semana e mês. O sistema não deixa marcar duas pessoas no mesmo horário.'],
  ['send', 'WhatsApp em um clique', 'Confirmação, lembrete e remarcação com a mensagem pronta, do seu próprio número.'],
  ['spark', 'Link de agendamento', 'Seu cliente escolhe o serviço e o horário livre sozinho. Você só aprova.'],
  ['wallet', 'Financeiro e despesas', 'Quem pagou, quem deve, quanto entrou e quanto sobrou de lucro no mês.'],
  ['astro', 'Mapa astral', 'Calcule o mapa completo com roda, casas e aspectos, e envie para o cliente.'],
  ['book', 'Diário de tiragens', 'Guarde cada leitura: pergunta, cartas e orientação, ligadas à ficha do cliente.'],
  ['moon', 'Calendário lunar', 'Fases da Lua, signos, retrógrados e eclipses do mês, no horário de Brasília.'],
  ['users', 'Ficha espiritual', 'Signo, número cabalístico, histórico de atendimentos e tiragens de cada pessoa.'],
  ['chart', 'Relatórios', 'Serviços mais procurados, clientes que mais voltam e os melhores dias e horários.'],
  ['shield', 'Privacidade de verdade', 'Seus clientes e anotações são só seus. Dados protegidos e de acordo com a LGPD.'],
];
const FAQ_LP = [
  ['Preciso instalar alguma coisa?', 'Não. O Arcana funciona no navegador do celular e do computador.'],
  ['Funciona para tarô, búzios, terapias e outros atendimentos?', 'Sim. Você cadastra os seus próprios serviços, valores, duração e regras.'],
  ['Como funciona o pagamento?', 'Mensal, por Pix, boleto ou cartão. Você pode cancelar quando quiser.'],
  ['Ganho desconto?', 'Sim: batendo a meta do mês e a cada 6 meses de casa, a mensalidade fica até 25% mais barata.'],
];
telas.inicio = () => {
  const cod = localStorage.ref, cta = `<a class="btn gold" href="#/criar${cod ? '/' + encodeURIComponent(cod) : ''}">Criar minha conta</a>`;
  return `<div class="lp">
  <header class="lp-topo"><div class="logo"><svg class="estrela" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>Arcana <i>Agenda</i></div><nav><a href="#lp-recursos" onclick="return rolarLP('lp-recursos')">Recursos</a><a href="#lp-planos" onclick="return rolarLP('lp-planos')">Planos</a><a class="btn ghost" href="#/entrar">Entrar</a></nav></header>
  ${cod ? `<div class="lp-indic">${ic('spark')} Você chegou por indicação (<b>${esc(cod)}</b>): sua meta mensal vale <b>${METAS.descontoMetaIndicado}% de desconto</b> em vez de ${METAS.descontoMeta}%.</div>` : ''}
  <section class="lp-hero"><small>A secretária de quem trabalha com a espiritualidade</small><h1>Você atende.<br><i>A Arcana organiza.</i></h1>
    <p>Agenda, clientes, mensagens no WhatsApp, financeiro, mapa astral e calendário lunar em um só lugar, com a beleza e o cuidado que o seu trabalho merece.</p>
    <div class="lp-acoes">${cta}<a class="btn ghost" href="#lp-planos" onclick="return rolarLP('lp-planos')">Ver planos</a></div>
    <p class="nota">A partir de ${brl(PLANOS.A.preco)}/mês · cancele quando quiser</p></section>
  <section id="lp-recursos" class="lp-sec"><h2>Tudo o que o seu atendimento precisa</h2><div class="lp-grade">${RECURSOS_LP.map(([i, t, d]) => `<div class="lp-card">${ic(i)}<h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>
  <section class="lp-sec"><h2>Comece em 3 passos</h2><div class="lp-passos">${[['Crie sua conta', 'Leva um minuto, só com e-mail e senha.'], ['Conte como você trabalha', 'Um assistente pergunta seus serviços, valores e horários. Pode falar em voz alta.'], ['Atenda em paz', 'A Arcana cuida da agenda, dos lembretes e das contas.']].map(([t, d], n) => `<div class="lp-passo"><span>${n + 1}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>
  <section id="lp-planos" class="lp-sec"><h2>Planos</h2><div class="planos">${Object.entries(PLANOS).map(([k, p]) => `<div class="plano ${k === 'B' ? 'atual' : ''}">${k === 'B' ? '<span class="st ok">Mais escolhido</span>' : ''}<h3>${p.nome}</h3><p class="preco">${brl(p.preco)}<small>/mês</small></p><ul>${p.recursos.map((r) => `<li>${r}</li>`).join('')}</ul><a class="btn ${k === 'B' ? 'gold' : 'ghost'} w100" style="margin-top:12px" href="#/criar${cod ? '/' + encodeURIComponent(cod) : ''}">Começar no ${p.nome}</a></div>`).join('')}</div>
    <p class="nota" style="text-align:center">Metas batidas e tempo de casa dão até ${METAS.teto}% de desconto na mensalidade.</p></section>
  <section class="lp-sec"><h2>Perguntas frequentes</h2>${FAQ_LP.map(([q, r]) => `<details class="lp-faq"><summary>${q}</summary><p>${r}</p></details>`).join('')}</section>
  <section class="lp-final"><h2>Seu dom merece organização.</h2>${cta}</section>
  <footer class="lp-rodape"><span>© ${hojeSP().slice(0, 4)} Arcana Agenda</span><a href="#/termos">Termos</a><a href="#/privacidade">Privacidade</a><a href="#/entrar">Entrar</a></footer></div>`;
};
function rolarLP(id) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); return false; }
