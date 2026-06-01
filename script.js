/* ====================================================
   CONFIGURAÇÕES DO EVENTO — EDITE AQUI
==================================================== */

const NOME_ANIVERSARIANTE = 'Eloany';
const DATA_EVENTO         = 'Domingo, 14 de Junho de 2026';
const HORARIO_EVENTO      = 'A partir das 20h';
const LOCAL_EVENTO        = 'Alameda Tiradentes - Caicara, Castanhal \n Comemore Buffet';

// ▼ ALTERAR CAMINHO DA LISTA DE PRESENTES AQUI
const URL_LISTA_PRESENTES = 'lista-presentes.html';

/* ====================================================
   PREENCHIMENTO AUTOMÁTICO DOS CAMPOS
==================================================== */
document.getElementById('nomeAniversariante').textContent = NOME_ANIVERSARIANTE;
document.getElementById('dataEvento').textContent         = DATA_EVENTO;
document.getElementById('horarioEvento').textContent      = HORARIO_EVENTO;

const localEl = document.getElementById('localEvento');
LOCAL_EVENTO.split('\n').forEach((linha, i) => {
  if (i > 0) localEl.appendChild(document.createElement('br'));
  localEl.appendChild(document.createTextNode(linha));
});

/* ====================================================
   LÓGICA DE ABERTURA DO ENVELOPE
==================================================== */
let envelopeAberto = false;

function abrirEnvelope() {
  
  
  
  if (envelopeAberto) return;
  envelopeAberto = true;

  const wrapper = document.getElementById('envelopeWrapper');
  wrapper.classList.add('aberto');

  wrapper.setAttribute('aria-label', 'Convite aberto');
  wrapper.removeAttribute('role');
  wrapper.removeAttribute('tabindex');
  wrapper.style.cursor = 'default';

  const hint = document.getElementById('hintClique');
  if (hint) hint.style.display = 'none';

  const labelTopo = document.getElementById('labelTopo');
  if (labelTopo) {
    labelTopo.style.opacity = '0';
    labelTopo.style.transition = 'opacity 0.3s';
    setTimeout(() => {
      labelTopo.textContent = 'Uma noite inesquecível aguarda você';
      labelTopo.style.letterSpacing = '4px';
      labelTopo.style.opacity = '1';
    }, 320);
  }
}

/* ====================================================
   HINT — ATIVA PULSAR APÓS APARECER
==================================================== */
const hintEl = document.getElementById('hintClique');
if (hintEl) {
  // surgir dura 0.8s com delay 1.1s — total 1.9s
  setTimeout(() => {
    hintEl.classList.add('visivel');
  }, 1950);
}
function abrirListaPresentes(e) {
  e.stopPropagation();
  window.open(URL_LISTA_PRESENTES, '_blank');
}

