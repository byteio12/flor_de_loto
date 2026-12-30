const flor = document.getElementById('flor');
const hoja = document.getElementById('hoja');
const luz = document.getElementById('luz');
let ocupado = false;

function esperar(ms) {
  return new Promise(listo => setTimeout(listo, ms));
}

async function abrirCarta() {
  if (ocupado) return;
  ocupado = true;
  const caja = flor.querySelector('svg').getBoundingClientRect();
  luz.style.setProperty('--x', `${caja.left + caja.width / 2}px`);
  luz.style.setProperty('--y', `${caja.top + caja.height * 0.2}px`);
  flor.classList.add('abre');   // la flor se abre y nos acercamos a su punta
  await esperar(1300);
  luz.classList.add('llena');   // nace la luz blanca
  await esperar(2200);          // se queda en blanco un rato
  flor.style.display = 'none';
  hoja.hidden = false;
  window.scrollTo(0, 0);
  luz.classList.add('fuera');   // se quita el blanco y aparece la carta
  await esperar(1400);
  ocupado = false;
}

function cerrarCarta() {
  if (ocupado) return;
  hoja.hidden = true;
  luz.className = '';
  flor.classList.remove('abre');
  flor.style.display = '';
}

flor.addEventListener('click', abrirCarta);
document.getElementById('cerrar').addEventListener('click', cerrarCarta);