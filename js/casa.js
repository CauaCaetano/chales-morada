// Quem vem com você: o sauá pula para o chalé certo, a foto dele cresce e a capa muda de cor.
const q = document.querySelector('.q-capa');
if (q) { const m = q.querySelector('.q-mac'); q.querySelectorAll('.q-quem button').forEach(b => b.addEventListener('click', () => { const v = b.dataset.v; q.dataset.v = v; q.querySelectorAll('.q-quem button').forEach(x => x.setAttribute('aria-pressed', x === b)); q.querySelectorAll('.q-falas p').forEach(x => x.classList.toggle('on', x.dataset.de === v)); m.classList.remove('pula'); void m.offsetWidth; m.classList.add('pula'); })); }
