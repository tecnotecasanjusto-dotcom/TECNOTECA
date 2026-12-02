/* =====================================================================
   MENÚ SUPERIOR + TRANSICIÓN ENTRE PÁGINAS — Tecnoteca San Justo
   Un solo archivo para todas las páginas (reemplaza a sidenav.js).
   Para agregar o cambiar páginas, editá ÚNICAMENTE la lista PAGINAS de abajo.

   En cada página, dentro de <head> y en este orden (sin "defer"):
       <link rel="stylesheet" href="topnav.css">
       <script src="topnav.js"></script>

   · PÁGINA ACTIVA: se marca automáticamente según el nombre del archivo.
   · TRANSICIÓN: al pulsar un enlace a otra página, un círculo de luz dorada crece desde el
     clic hasta cubrir la pantalla; la página nueva lo retira hacia ese mismo punto.
   ===================================================================== */

/* ---- Ajustes de la transición ---- */
const TT = {
  salida:  620,                          /* ms que tarda el círculo en cubrir la pantalla */
  entrada: 650,                          /* ms que tarda la página nueva en revelarse */
  curvaSalida:  'cubic-bezier(.65, 0, .35, 1)',   /* arranca suave y cierra con decisión */
  curvaEntrada: 'cubic-bezier(.22, 1, .36, 1)',   /* se retira rápido y frena suave: la página aparece enseguida */
  inicio:  0.02,                         /* tamaño inicial del círculo (2% del final) */
  clave:   'tecnoteca-transicion',       /* clave temporal en sessionStorage */
  espera:  6000                          /* si la navegación no ocurre en este tiempo, se retira la luz */
};

(() => {
  const PAGINAS = [
    { nombre: 'INICIO',               href: 'index.html?vista=principal' },
    { nombre: 'cursosmaker',          href: 'cursosmaker.html' },
    { nombre: 'multimedia&contenido', href: 'multimedia-contenido2.html' },
    { nombre: 'radioytv',             href: 'radioytv.html' },
    { nombre: 'Impresion3D',          href: 'impresion3D.html' }
  ];

  const archivo = u => (u.split('#')[0].split('?')[0].split('/').pop() || 'index.html').toLowerCase();
  const actual = archivo(location.pathname);
  /* ================= TRANSICIÓN: círculo de luz ================= */
  const reducir = matchMedia('(prefers-reduced-motion: reduce)');
  let veil = null, navegando = false;

  /* Crea el velo con el círculo centrado en (x, y), dimensionado para cubrir todas las esquinas */
  const crearVelo = (x, y) => {
    const w = innerWidth, h = innerHeight;
    const R = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) / 0.8;   /* /0.8: el borde difuso queda fuera de pantalla */
    const v = document.createElement('div'); v.className = 'tt-veil'; v.setAttribute('aria-hidden', 'true');
    const c = document.createElement('div'); c.className = 'tt-circle';
    c.style.cssText = `width:${2 * R}px;height:${2 * R}px;left:${x - R}px;top:${y - R}px`;
    v.append(c); (document.body || document.documentElement).append(v);
    return { v, c };
  };
  const quitarVelo = () => { document.documentElement.classList.remove('tt-leaving'); if (veil) { veil.v.remove(); veil = null; } };

  /* ENTRADA: si venimos de una transición, la página arranca cubierta y la luz se retira hacia el punto del clic */
  let entrada = null;
  try {
    const raw = sessionStorage.getItem(TT.clave);
    if (raw) { sessionStorage.removeItem(TT.clave); const d = JSON.parse(raw); if (Date.now() - d.t < TT.espera) entrada = d; }
  } catch (_) {}
  if (entrada && !reducir.matches) {
    veil = crearVelo(entrada.x, entrada.y);                       /* se agrega ya, antes del primer dibujo: sin parpadeo */
    const revelar = () => {
      if (!veil) return;
      const { v, c } = veil;
      const a = c.animate([{ transform: 'scale(1)' }, { transform: `scale(${TT.inicio})` }], { duration: TT.entrada, easing: TT.curvaEntrada, fill: 'forwards' });
      v.style.pointerEvents = 'none';
      a.onfinish = a.oncancel = quitarVelo;
    };
    let hecho = false;
    const una = () => { if (!hecho) { hecho = true; requestAnimationFrame(() => requestAnimationFrame(revelar)); } };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', una); else una();
    setTimeout(() => { if (!hecho) { hecho = true; revelar(); } }, 2500);   /* seguridad: nunca queda la pantalla tapada */
  }

  /* SALIDA: el círculo crece desde el clic y recién entonces se navega */
  const irA = (href, x, y) => {
    if (navegando) return;
    if (reducir.matches) { location.href = href; return; }       /* movimiento reducido: cambio directo */
    navegando = true;
    document.documentElement.classList.add('tt-leaving');          /* pausa las animaciones de la página mientras sale */
    veil = crearVelo(x, y);
    const a = veil.c.animate([{ transform: `scale(${TT.inicio})` }, { transform: 'scale(1)' }], { duration: TT.salida, easing: TT.curvaSalida, fill: 'forwards' });
    let ido = false;
    const navegar = () => {
      if (ido) return; ido = true;
      try { sessionStorage.setItem(TT.clave, JSON.stringify({ x, y, t: Date.now() })); } catch (_) {}
      location.href = href;
      /* si la página nueva tarda o falla, no dejamos la pantalla tapada */
      setTimeout(() => {
        if (!veil) return;
        try { sessionStorage.removeItem(TT.clave); } catch (_) {}
        const b = veil.c.animate([{ transform: 'scale(1)' }, { transform: `scale(${TT.inicio})` }], { duration: TT.entrada, easing: TT.curvaEntrada, fill: 'forwards' });
        veil.v.style.pointerEvents = 'none'; b.onfinish = () => { quitarVelo(); navegando = false; };
      }, TT.espera);
    };
    a.onfinish = navegar;
    setTimeout(navegar, TT.salida + 400);                          /* por si la pestaña está en segundo plano */
  };
  /* Volver con el botón "atrás" puede restaurar la página desde memoria: se limpia cualquier luz que quedó */
  addEventListener('pageshow', e => { if (e.persisted) { quitarVelo(); navegando = false; } });

  /* ================= MENÚ SUPERIOR ================= */
  const iniciar = () => {
    const wrap = document.createElement('div');
    wrap.className = 'tt-nav'; wrap.id = 'ttNav';
    const items = PAGINAS.map(p => {
      const act = archivo(p.href) === actual;
      return `<li><a href="${p.href}"${act ? ' class="on" aria-current="page"' : ''}>${p.nombre.replace(/&/g, '&amp;')}</a></li>`;
    }).join('');
    wrap.innerHTML = `<div class="tt-in">
      <a class="tt-brand" href="${PAGINAS[0].href}" aria-label="Tecnoteca, ir al inicio">TECNO<b>TECA</b></a>
      <nav aria-label="Navegación entre páginas"><ul class="tt-links">${items}</ul></nav>
    </div>`;
    document.body.prepend(wrap);

    const update = () => wrap.classList.toggle('is-solid', scrollY > 40);
    addEventListener('scroll', update, { passive: true }); update();

    /* Pulsar la página actual sube al inicio en vez de recargar */
    const on = wrap.querySelector('.tt-links a.on');
    on && on.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); });
    wrap.querySelector('.tt-brand').addEventListener('click', e => {
      if (archivo(PAGINAS[0].href) === actual) { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); }
    });

    const esEnlaceDePagina = link => {
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return false;
      const url = new URL(link.href, location.href);
      return url.origin === location.origin && url.pathname !== location.pathname && /\.html$/i.test(url.pathname);
    };
    /* PRECARGA: la página de destino se descarga antes del clic (al pasar el mouse / tocar y en reposo), así entra al instante */
    const precargadas = new Set();
    const precargar = href => {
      try {
        const u = new URL(href, location.href);
        if (u.origin !== location.origin || u.pathname === location.pathname || precargadas.has(u.href)) return;
        if (navigator.connection && navigator.connection.saveData) return;
        precargadas.add(u.href);
        const l = document.createElement('link'); l.rel = 'prefetch'; l.href = u.href; document.head.append(l);
      } catch (_) {}
    };
    const alApuntar = e => { const a = e.target.closest && e.target.closest('a[href]'); if (a && esEnlaceDePagina(a)) precargar(a.href); };
    wrap.addEventListener('pointerover', alApuntar, { passive: true });
    wrap.addEventListener('touchstart', alApuntar, { passive: true });
    wrap.addEventListener('focusin', alApuntar);
    const enReposo = () => PAGINAS.forEach(p => precargar(p.href));
    addEventListener('load', () => (window.requestIdleCallback ? requestIdleCallback(enReposo, { timeout: 4000 }) : setTimeout(enReposo, 2000)), { once: true });

    document.addEventListener('click', e => {
      const link = e.target.closest('a[href]');
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !esEnlaceDePagina(link)) return;
      e.preventDefault();
      const r = link.getBoundingClientRect();
      const conPuntero = e.detail > 0 && (e.clientX || e.clientY);
      irA(link.href, conPuntero ? e.clientX : r.left + r.width / 2, conPuntero ? e.clientY : r.top + r.height / 2);
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
