/* OFFICE SETS. Set berria gehitzeko, gehitu lerro bat zerrendaren hasieran.
   Para añadir un set nuevo, añade una línea al principio de la lista:
   ["id de YouTube", "número", "NOMBRE", "duración"] */
const SETS = [
  ["8kYmnJhgCb4", "094", "BIHOTZA", "1:05:39"],
  ["0liAQQqKAW4", "093", "LANDA", "1:03:06"],
  ["ylx1VTxosSA", "092", "ARSENIKE", "1:02:17"],
  ["u01hgCbgVqc", "091", "AITANA RODRÍGUEZ", "1:01:55"],
  ["POj-Oy1OQnk", "090", "KITOS", "1:00:56"],
  ["tFgABqFCW6g", "089", "PENNY LEIN", "1:01:27"],
  ["KcG9YQ0Ww60", "088", "GAVIRO", "57:31"],
  ["rIh2bTCUPvE", "087", "ANIVAL", "59:47"],
  ["JCWe2GsrLKo", "086", "SENDOA vinyl set", "1:29:52"],
  ["pSgj3Cfrh0E", "085", "ETERANAL", "1:01:56"],
  ["Q2sxOZrZ6MQ", "084", "ANDER ARCE", "1:02:24"],
  ["WEUJeaPZxcQ", "083", "TXALFON", "1:09:05"],
  ["CX7Z09HIytg", "082", "CDJMZ", "1:08:46"],
  ["L8fC2-MUiEI", "081", ".devs", "1:02:15"],
  ["KbbIFb4QJq8", "080", "Anibal Santos", "59:12"],
  ["2pTgU_xxE9w", "079", "WONKA", "59:39"],
  ["qO32QfkF9lY", "078", "NERYN", "1:06:00"],
  ["elYL5xV8Z7I", "077", "KIKA1000", "1:00:59"],
  ["uS6j_0CaThk", "076", "FERONE", "1:03:41"],
  ["12mKYBn8Rcs", "075", "MOYUA", "1:06:00"],
  ["iY-FazVXY0E", "074", "INAK", "1:03:22"],
  ["IAxQwJv_qbo", "073", "PABLO VALDAVIDA", "1:10:21"],
  ["pdYXx2RuRgA", "072", "MARLON RANDOM", "58:16"],
  ["8ThWfqbBfcc", "071", "DISORDEX", "1:02:47"],
  ["5rrhBCbrOvM", "070", "NOETIKA", "54:23"],
  ["CqEbjVx72-g", "069", "POSSE", "1:01:08"],
  ["aJWP66m8Gf0", "068", "MATHINGER Live", "1:00:07"],
  ["87jnxpojVb8", "067", "PANDURO", "1:03:58"],
  ["sfxkQWDIVCw", "066", "ALEX VIGO", "58:09"],
  ["yZkEXP012Cc", "065", "BLAKÜM", "1:03:23"],
  ["7EuMldrvqps", "064", "ASSAULT FREQUENCY", "1:04:08"],
  ["7pEE2FnVNxQ", "063", "EXME", "1:00:56"],
  ["jl7_3VEiw3A", "062", "D-TECH", "56:45"],
  ["u2KiOpBk-hQ", "061", "F.O.L", "1:03:09"],
  ["AAhSqFL1Efk", "060", "BACANO", "56:55"],
  ["LLFwRtJr0lk", "059", "J-3Ø3", "1:02:15"],
  ["YsAHypGXxhA", "058", "R-KLANK", "1:05:50"],
  ["y3uEzEXYx5o", "057", "ELDER", "58:10"],
  ["FxGTlxOq5po", "056", "PABLO VALDAVIDA", "1:11:12"],
  ["2SvxcS1XIB0", "055", "IRU", "1:01:51"],
  ["W2QVWhadtfU", "054", "KINO SANCHEZ", "1:11:35"],
  ["RQINkC57IaE", "053", "IKERCA", "1:14:48"],
  ["RjE0Z4GeFOA", "052", "GOROS", "1:06:48"],
  ["oJgTPvz6MP0", "051", "MONAR", "57:58"],
  ["3xC8Lmhucbs", "050", "OBSCURE BROS", "1:01:30"],
  ["jNubueNxno0", "049", "TABU", "1:04:39"],
  ["5IUAl3O7NAs", "048", "LILAKK", "1:03:19"],
  ["RE6Fguk5GFc", "047", "KUBBASS", "1:13:20"],
  ["oymZad04HMw", "046", "PHRAXIS", "1:05:07"],
  ["zMk1-5axDiY", "045", "DUBWEISER", "1:11:12"],
  ["pCZtKN7Oyxo", "044", "DJAMES", "1:04:51"],
  ["DBjBQCcaSf0", "043", "EIZZEN", "1:06:13"],
  ["R-J3LrMmKi4", "042", "DJ IBAI", "1:05:32"],
  ["A7bewPUbg4w", "041", "JON MALAX", "1:04:28"],
  ["2T6s-tVabt4", "040", "XYKEN", "1:24:10"],
  ["ELbAlSB7ZKQ", "039", "PAUL TODEA", "1:05:14"],
  ["sCwiWNzDgYk", "038", "PABLO DIABLO", "49:07"],
  ["UJgU0A5Qgn8", "037", "SKIAT", "1:06:34"],
  ["N0k55s1OuFY", "036", "SUBTØNE", "47:16"],
  ["Zz7HlGoUH9c", "035", "SENDOA", "1:21:22"],
  ["G9uow8Ri0pE", "034", "CREESE P", "1:02:46"],
  ["cpt6CygYuvM", "033", "ISCØM", "1:07:31"],
  ["HGFaBr4pwMQ", "032", "PEDRO NIARRA", "1:32:33"],
  ["kDLU0IQUr50", "031", "IVAN DICARAN", "1:05:35"],
  ["SPWXw1NDFv0", "030", "DIAZ", "1:08:12"],
  ["1EbId8Lw5sk", "029", "IKER DOMAIKA", "1:25:33"],
  ["rl4g4aJwa8w", "027", "SOTØ", "59:11"],
  ["Rtp4xy49dQ0", "026", "PETTREAN B2B R-KLANK", "1:19:11"],
  ["ehMFWFkKZps", "025", "KARIM.BCSR Hybrid Set", "56:41"],
  ["8MsJQdc4gLM", "024", "DIEGO ZABALA", "59:23"],
  ["2S3kCspAK3s", "023", "ESEM", "1:00:19"],
  ["pXjN5tVrQps", "022", "ANTIK & ZECHNASS", "1:00:35"],
  ["IVpnqGC8JrY", "021", "BABIAK", "1:00:10"],
  ["bFjGyd-jMDc", "020", "VALDOK", "1:00:22"],
  ["KBfjcqz2ihs", "019", "VAROX", "1:10:08"],
  ["S6O5cSh50kg", "018", "EXXE", "56:33"],
  ["eqxATSNPrCM", "017", "DØPESPIDER", "57:02"],
  ["M1qIK_MLPj8", "016", "JOONTXUU", "1:05:29"],
  ["ztOeIIR4crU", "015", "GOROS", "1:06:56"],
  ["pEIR3_iSy6g", "014", "YAKINTZA", "1:06:10"],
  ["ACrfGc4Cfn8", "013", "ALVZ", "1:04:58"],
  ["qmerctjnxNs", "012", "DISORDEX", "1:04:21"],
  ["S-D2t7pAdvo", "011", "APUÑALAO", "1:05:45"],
  ["YSF27ZQy8SM", "010", "BEIGE", "1:03:46"],
  ["mZhmhhCenMM", "009", "FIRBACK", "1:06:56"],
  ["wFbg7NUex9Q", "008", "GMZZ", "1:02:58"],
  ["ThMFIJjoEuo", "007", "ARSØV", "1:02:42"],
  ["7Wa2pc2LmJ4", "006", "LWSS", "1:06:40"],
  ["uB-BSV7o0BU", "005", "e5g0000", "1:03:33"],
  ["-6THEF1_Zy8", "004", "Adrián Sadaba", "1:01:52"],
  ["j_4sY6X6cx0", "003", "FxOxL", "1:03:46"],
  ["1sFqPipFDPo", "002", "R-KLANK", "1:01:09"],
  ["XvS86OV27U8", "001", "BLAKÜM", "1:02:32"]
];

(() => {
  const $ = s => document.querySelector(s);
  const esc = t => String(t).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
  const ytUrl = id => 'https://www.youtube.com/watch?v=' + encodeURIComponent(id);
  const embed = (id, title) => `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  const blockedHtml = id => `<div class="blocked"><p><span class="eu" lang="eu">Bideoa ezin da hemen ikusi.</span><span class="es" lang="es">El vídeo no se puede ver aquí.</span> <a href="${ytUrl(id)}">YouTube</a></p></div>`;
  const plain = e => !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button);
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.kop').forEach(k => { k.textContent = SETS.length; });

  /* destacadas: se deslizan con el dedo, con las flechas o con el teclado */
  const rail = $('#rail'), prev = $('.prev'), next = $('.next');
  let active = null, saved = '', ultimo = null;
  const step = () => {
    const s = rail.querySelector('li');
    return s ? s.getBoundingClientRect().width + (parseFloat(getComputedStyle(rail).columnGap) || 0) : rail.clientWidth;
  };
  const go = d => rail.scrollBy({left: d * step(), behavior: calm() ? 'auto' : 'smooth'});
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  rail.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });
  const upd = () => {
    prev.disabled = rail.scrollLeft < 4;
    next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4;
  };
  rail.addEventListener('scroll', upd, {passive: true});
  addEventListener('resize', upd);
  upd();
  rail.addEventListener('click', e => {
    const a = e.target.closest('a[data-id]');
    if (!a || !plain(e)) return;
    e.preventDefault();
    if (active) active.innerHTML = saved;
    active = a.parentElement; saved = active.innerHTML; ultimo = {el: active, id: a.dataset.id};
    active.innerHTML = embed(a.dataset.id, a.dataset.title);
  });

  /* reproductor y lista con todas */
  const names = $('#names'), screen = $('#screen'), poster = $('#poster');
  const nowName = $('#now-name'), nowMeta = $('#now-meta'), nowYt = $('#now-yt');
  const q = $('#bilatu'), hutsik = $('#hutsik');
  const cartel = names.dataset.forma === 'cartel';
  names.innerHTML = SETS.map((s, i) => cartel
    ? `<li data-i="${i}"><a href="${ytUrl(s[0])}" data-i="${i}">${esc(s[2])}<sup>${esc(s[1])}</sup></a><span class="sep" aria-hidden="true">/</span></li>`
    : `<li data-i="${i}"><a href="${ytUrl(s[0])}" data-i="${i}"><svg class="tri" viewBox="0 0 10 11" aria-hidden="true" focusable="false"><path d="M0 0 10 5.5 0 11z"/></svg><span class="nom">${esc(s[2])}</span><span class="n">${esc(s[1])}</span></a></li>`
  ).join(' ');
  const markLast = () => {
    const vis = names.querySelectorAll('li:not([hidden])');
    names.querySelectorAll('li.last').forEach(li => li.classList.remove('last'));
    if (vis.length) vis[vis.length - 1].classList.add('last');
    return vis.length;
  };
  markLast();
  let cur = 0, playing = false;
  const show = i => {
    cur = i;
    const s = SETS[i];
    nowName.textContent = s[2];
    nowMeta.textContent = 'Office Set ' + s[1] + ', ' + s[3];
    nowYt.href = ytUrl(s[0]);
    names.querySelectorAll('a[aria-current]').forEach(a => a.removeAttribute('aria-current'));
    const a = names.querySelector('a[data-i="' + i + '"]');
    if (a) a.setAttribute('aria-current', 'true');
  };
  const cover = i => {   /* deja la portada puesta, sin cargar YouTube */
    show(i);
    const s = SETS[i], img = poster.querySelector('img');
    poster.href = ytUrl(s[0]);
    poster.querySelector('.pname').textContent = s[2];
    if (img && img.dataset.for !== s[0]) {
      img.onerror = () => { img.style.visibility = 'hidden'; };
      img.dataset.for = s[0];
      img.src = img.src.replace(/os\d{3}\.jpg.*$/, 'os' + s[1] + '.jpg');
    }
  };
  const play = i => {
    show(i);
    playing = true;
    const s = SETS[i];
    ultimo = {el: screen, id: s[0]};
    screen.innerHTML = embed(s[0], s[2] + ', Office Set ' + s[1]);
    const r = screen.getBoundingClientRect();
    if (r.top < 0 || r.bottom > innerHeight) screen.scrollIntoView({behavior: calm() ? 'auto' : 'smooth', block: 'center'});
  };
  cover(0);
  poster.addEventListener('click', e => { if (plain(e)) { e.preventDefault(); play(cur); } });
  names.addEventListener('click', e => {
    const a = e.target.closest('a[data-i]');
    if (!a || !plain(e)) return;
    e.preventDefault();
    play(Number(a.dataset.i));
  });
  /* desde el INDEX se llega con #os042: deja esa sesión lista */
  const pedida = () => {
    const m = location.hash.match(/os(\d{3})$/), i = m ? SETS.findIndex(s => s[1] === m[1]) : -1;
    if (i < 0 || playing) return;
    cover(i);
    screen.scrollIntoView({behavior: 'instant', block: 'center'});
  };
  addEventListener('hashchange', pedida);
  pedida();
  const norm = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ø/g, 'o').replace(/[^a-z0-9]/g, '');
  q.addEventListener('input', () => {
    const v = norm(q.value.trim());
    names.querySelectorAll('li').forEach(li => {
      const s = SETS[li.dataset.i];
      li.hidden = !!v && !norm(s[2]).includes(v) && !s[1].includes(v);
    });
    hutsik.hidden = markLast() > 0;
  });
  $('#ausaz').addEventListener('click', () => {
    let pool = [...names.querySelectorAll('li:not([hidden])')];
    if (!pool.length) pool = [...names.querySelectorAll('li')];
    play(Number(pool[Math.floor(Math.random() * pool.length)].dataset.i));
  });
  document.addEventListener('securitypolicyviolation', e => {
    if (ultimo && /frame|child/.test(e.effectiveDirective || e.violatedDirective || '')) ultimo.el.innerHTML = blockedHtml(ultimo.id);
  });
})();
