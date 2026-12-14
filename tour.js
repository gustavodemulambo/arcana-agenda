// Arcana Agenda · Tour de boas-vindas: mostra, em poucos passos, para que serve cada área do menu.
// Aparece uma vez na tela Hoje depois da configuração. Dá para rever em Configurações.
const TOUR = [
  ['spark', 'Bem-vinda(o) à Arcana', 'Em 1 minuto você conhece cada parte do app. Use os botões abaixo para avançar.'],
  ['sun', 'Hoje', 'Seu resumo do dia: atendimentos, quem falta pagar, lembretes para enviar e pedidos que chegaram pelo link.'],
  ['cal', 'Agenda', 'Marque, remarque e veja seus horários por dia, semana ou mês. O botão "Imprevisto" fecha um período e ajuda a avisar os clientes.'],
  ['users', 'Clientes', 'Cada consulente com WhatsApp, histórico de atendimentos e anotações. Abra um cliente para mandar mensagem com um toque.'],
  ['spark', 'Serviços', 'Seus atendimentos (tarô, banho, mapa...) com preço e duração. Eles aparecem na hora de marcar.'],
  ['msg', 'Mensagens', 'Os textos prontos de confirmação, véspera e agradecimento. Ajuste do seu jeito: o app preenche nome, dia e hora sozinho.'],
  ['wallet', 'Financeiro', 'Quem pagou, quem falta pagar, suas despesas e o lucro do mês.', 'financeiro'],
  ['chart', 'Relatórios', 'Gráficos dos seus melhores meses, serviços e clientes.', 'relatorios'],
  ['astro', 'Mapa astral', 'Calcule o mapa de qualquer pessoa: signos, casas e aspectos.', 'mapa'],
  ['book', 'Diário de tiragens', 'Registre as tiragens, as cartas que saíram e o que aconteceu depois.', 'diario'],
  ['moon', 'Calendário lunar', 'Fases da lua, eclipses e planetas retrógrados para planejar seus trabalhos.', 'calendario'],
  ['cog', 'Configurações', 'Horários de atendimento, seus dados e chave Pix, plano, link de agendamento e o botão para instalar a Arcana no celular ou computador.'],
];
let passoTour = 0;
const passosTour = () => TOUR.filter((t) => !t[3] || PLANOS[cachePerfil?.plano || 'A'][t[3]]);
function abrirTour() {
  document.getElementById('tour')?.remove(); passoTour = 0;
  const d = document.createElement('div'); d.id = 'tour'; d.className = 'modal-fundo'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Conheça a Arcana');
  document.body.append(d); desenharTour();
}
function desenharTour() {
  const d = document.getElementById('tour'), ps = passosTour(), [i, t, x] = ps[passoTour], ult = passoTour === ps.length - 1;
  d.innerHTML = `<div class="painel modal tour-card"><button class="inst-x" onclick="fecharTour()" aria-label="Fechar">×</button>
    <div class="tour-ic">${ic(i)}</div><small class="tour-num">${passoTour + 1} de ${ps.length}</small><h2>${t}</h2><p>${x}</p>
    <div class="tour-pontos">${ps.map((_, n) => `<i class="${n === passoTour ? 'on' : ''}"></i>`).join('')}</div>
    <div class="inst-acoes">${passoTour ? '<button class="btn ghost" onclick="passoTour--;desenharTour()">Voltar</button>' : '<button class="btn ghost" onclick="fecharTour()">Pular</button>'}
    <button class="btn gold" onclick="${ult ? 'fecharTour()' : 'passoTour++;desenharTour()'}">${ult ? 'Começar a usar' : 'Próximo'}</button></div></div>`;
  d.querySelector('.btn.gold').focus();
}
function fecharTour() { localStorage.tourVisto = '1'; document.getElementById('tour')?.remove(); setTimeout(() => typeof mostrarInstalar === 'function' && mostrarInstalar(), 800); }
addEventListener('keydown', (e) => { if (!document.getElementById('tour')) return; const n = passosTour().length;
  if (e.key === 'Escape') fecharTour(); else if (e.key === 'ArrowRight' && passoTour < n - 1) { passoTour++; desenharTour(); } else if (e.key === 'ArrowLeft' && passoTour) { passoTour--; desenharTour(); } });
// Mostra uma vez, na tela Hoje, depois que a pessoa configurou (ou pulou) o assistente
async function talvezTour() {
  if (localStorage.tourVisto || location.hash.replace('#/', '').split('/')[0] !== 'hoje' || !document.querySelector('.shell') || document.getElementById('tour')) return;
  const p = typeof perfil === 'function' ? await perfil().catch(() => null) : null;
  if (p && p.assistente_ok === false && !localStorage.pulouAssistente) return;
  abrirTour();
}
addEventListener('hashchange', () => setTimeout(talvezTour, 900)); addEventListener('DOMContentLoaded', () => setTimeout(talvezTour, 1500));
