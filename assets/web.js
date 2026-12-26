/* Hizkuntza eta goiburua, orri guztietarako. Idioma y cabecera, para todas las páginas.
   Con #es en la dirección la web abre en castellano; con #eu, en euskera. */
const SAIOAK = 93;   /* zenbat Office Set dauden: cuántas sesiones hay. Cámbialo aquí y cambia en toda la web */

(() => {
  document.querySelectorAll('.kop').forEach(k => { k.textContent = SAIOAK; });
  const raiz = document.documentElement;
  const DEF = raiz.dataset.def || 'eu';
  const botones = document.querySelectorAll('[data-pon]');
  const enlaces = [...document.querySelectorAll('a[data-in]')].map(a => {
    const [base, sec = ''] = a.getAttribute('href').split('#');
    return {a, base, sec};
  });
  const leer = () => {
    const h = location.hash.slice(1), m = h.match(/^(es|eu)(?:-(.+))?$/);
    return m ? {l: m[1], s: m[2] || ''} : {l: '', s: h};
  };
  const poner = (l, guardar) => {
    raiz.dataset.lang = raiz.lang = l;
    botones.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.pon === l)));
    enlaces.forEach(({a, base, sec}) => {
      const h = l === DEF ? sec : sec ? l + '-' + sec : l;
      a.setAttribute('href', base + (h ? '#' + h : ''));
    });
    if (guardar) { try { localStorage.setItem('encore-lang', l); } catch (e) {} }
  };
  const ir = () => {
    const {l, s} = leer(), el = l && s && document.getElementById(s);
    if (el) el.scrollIntoView({behavior: 'instant'});
  };
  let l = DEF;
  try { const g = localStorage.getItem('encore-lang'); if (g === 'es' || g === 'eu') l = g; } catch (e) {}
  poner(leer().l || l, false);
  botones.forEach(b => b.addEventListener('click', () => poner(b.dataset.pon, true)));
  addEventListener('hashchange', () => { if (leer().l) poner(leer().l, false); ir(); });
  ir();

  /* la cabecera se esconde al bajar y sale al subir */
  const cab = document.querySelector('.cab');
  if (!cab) return;
  let y0 = Math.max(0, scrollY);
  /* si se entra por un enlace a mitad de página, empieza escondida */
  if (y0 > 60) cab.classList.add('fuera');
  addEventListener('scroll', () => {
    const y = Math.max(0, scrollY), d = y - y0, casa = cab.classList.contains('flota');
    if (y > 8 && Math.abs(d) < 8) return;
    y0 = y;
    cab.classList.toggle('fuera', d > 0 && y > 60);
    cab.classList.toggle('ver', d < 0 && y > (casa ? innerHeight * .6 : 8));
  }, {passive: true});
})();
