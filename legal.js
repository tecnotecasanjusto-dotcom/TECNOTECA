/* =====================================================================
   PIE LEGAL + TÉRMINOS Y CONDICIONES — Tecnoteca San Justo
   Un solo archivo para todas las páginas.

   En cada página, dentro de <head> (después de los demás estilos):
       <link rel="stylesheet" href="legal.css">
       <script src="legal.js" defer></script>

   · Agrega al final de la página un pie con la navegación y los enlaces legales.
   · Los enlaces abren los "Términos y condiciones" en un panel, sin salir de la página.
   · También se abre desde la dirección: #terminos  #privacidad  #imagenes  #terceros
   · Para cambiar textos, datos de contacto o la fecha, editá ÚNICAMENTE la sección CONTENIDO.
   ===================================================================== */
(() => {
  'use strict';

  /* ============================ CONTENIDO ============================ */
  const ACTUALIZADO = '16 de noviembre de 2026';
  const VERSION = '1.0';
  const WHATSAPP = { numero: '5493498522444', visible: '+54 9 3498 52-2444' };
  const INSTAGRAM = { url: 'https://www.instagram.com/tecnotecagcsj', visible: '@tecnotecagcsj' };
  const SEDE = 'Complejo sociocultural “El Ferro”, San Justo, Santa Fe, Argentina';

  const PAGINAS = [
    { nombre: 'Inicio',                 href: 'index.html?vista=principal' },
    { nombre: 'Cursos Maker',           href: 'cursosmaker.html' },
    { nombre: 'Multimedia y Contenido', href: 'multimedia-contenido2.html' },
    { nombre: 'Radio y TV',             href: 'radioytv.html' },
    { nombre: 'Impresión 3D',           href: 'impresion3D.html' }
  ];

  /* Enlaces legales del pie → sección que abren ('terminos' = desde el principio) */
  const ENLACES = [
    { clave: 'terminos',   texto: 'Términos y condiciones' },
    { clave: 'privacidad', texto: 'Política de privacidad' },
    { clave: 'imagenes',   texto: 'Uso de imágenes' },
    { clave: 'terceros',   texto: 'Cookies y servicios de terceros' }
  ];

  const RESUMEN = [
    { t: 'Sitio informativo',     d: 'Acá conocés nuestras propuestas. No se compra ni se paga en el sitio.' },
    { t: 'Consultas por WhatsApp', d: 'Nada es una reserva ni un pedido hasta que el equipo lo confirma con vos.' },
    { t: 'Tus datos, cuidados',    d: 'Solo los usamos para responderte. No los vendemos ni los cedemos.' }
  ];

  const wa = `https://wa.me/${WHATSAPP.numero}`;
  const SECCIONES = [
    { id: 'quienes', t: 'Quiénes somos', html: `
      <p>Este sitio pertenece a <strong>Tecnoteca San Justo</strong>, un espacio de desarrollo e innovación educativa y tecnológica, programa del Área de Educación de la Ciudad de San Justo (Gobierno de la Ciudad de San Justo). Funciona en el ${SEDE}.</p>
      <p>Al navegar y usar el sitio aceptás estos Términos y condiciones. Si no estás de acuerdo con alguna parte, te pedimos que no lo utilices. Si sos menor de edad, usalo con el acompañamiento de una persona adulta responsable.</p>` },
    { id: 'sitio', t: 'Qué ofrece este sitio', html: `
      <p>Es un sitio <strong>informativo</strong>. Presenta las propuestas de Tecnoteca (Cursos Maker, Multimedia y Contenido, Radio y TV, Impresión 3D) y facilita el contacto con el equipo.</p>
      <p><strong>No es una tienda online:</strong> en el sitio no se realizan compras, reservas ni pagos.</p>` },
    { id: 'consultas', t: 'Consultas y contacto', html: `
      <p>Podés consultarnos por WhatsApp (<a href="${wa}" target="_blank" rel="noopener noreferrer">${WHATSAPP.visible}</a>) o desde el formulario del sitio. El formulario arma un mensaje y abre WhatsApp para que lo envíes vos mismo: recién ahí lo recibimos.</p>
      <ul>
        <li>Enviar una consulta no implica un pedido, una reserva ni un compromiso por parte de Tecnoteca.</li>
        <li>La disponibilidad, los plazos y las condiciones se confirman directamente con el equipo.</li>
        <li>Respondemos en el horario en que el equipo está disponible; no podemos garantizar una respuesta inmediata.</li>
      </ul>` },
    { id: 'piezas', t: 'Piezas impresas en 3D y pedidos a medida', html: `
      <p>Las piezas que se muestran en el catálogo son ideas y ejemplos de lo que podemos hacer. Las fotos son de referencia: las medidas, los colores y las terminaciones finales pueden variar.</p>
      <ul>
        <li>Los modelos disponibles, los pedidos a medida, los plazos y la entrega se acuerdan con el equipo antes de producir.</li>
        <li>Si nos acercás una imagen o un diseño, declarás que tenés derecho a usarlo.</li>
        <li>Podemos no aceptar pedidos que infrinjan derechos de terceros o que supongan un riesgo para las personas.</li>
      </ul>` },
    { id: 'actividades', t: 'Cursos, talleres y actividades', html: `
      <p>Las fechas, los horarios, los cupos, los requisitos y la modalidad de cada actividad pueden cambiar o suspenderse. Se confirman por nuestros canales oficiales.</p>
      <p>Cuando la actividad es para menores de edad, puede requerirse la autorización de madre, padre o tutor.</p>` },
    { id: 'imagenes', t: 'Uso de imágenes y registro audiovisual', html: `
      <p>En talleres, charlas y eventos pueden tomarse fotos y videos con fines institucionales y de difusión de las actividades de Tecnoteca (sitio web, redes sociales, radio y TV).</p>
      <p>Para personas menores de edad se solicita la autorización de madre, padre o tutor. Si querés que una imagen tuya, o de tu hijo o hija, no se publique o se retire, escribinos y lo resolvemos.</p>` },
    { id: 'propiedad', t: 'Propiedad intelectual', html: `
      <p>Los textos, imágenes, videos, logotipos, diseños y demás contenidos del sitio pertenecen a Tecnoteca o al Gobierno de la Ciudad de San Justo, o se usan con autorización de sus titulares.</p>
      <p>No pueden copiarse, modificarse ni distribuirse con fines comerciales sin autorización por escrito. Podés compartir enlaces al sitio y citar su contenido mencionando la fuente.</p>` },
    { id: 'privacidad', t: 'Política de privacidad', html: `
      <ul>
        <li><strong>Qué datos tratamos:</strong> tu nombre, la pieza o actividad que te interesa y el texto de tu consulta, solo si completás el formulario o nos escribís.</li>
        <li><strong>Para qué:</strong> responder tu consulta y coordinar actividades o pedidos.</li>
        <li><strong>Cómo:</strong> el formulario del sitio no guarda tus datos: arma un mensaje que se envía por WhatsApp desde tu dispositivo, por lo que también rigen las condiciones de WhatsApp.</li>
        <li><strong>Con quién los compartimos:</strong> no vendemos ni cedemos tus datos a terceros con fines comerciales.</li>
      </ul>
      <p><strong>Tus derechos.</strong> La Ley 25.326 de Protección de los Datos Personales te permite acceder a tus datos, rectificarlos, actualizarlos y pedir que se supriman. Escribinos por WhatsApp para ejercerlos. La Agencia de Acceso a la Información Pública (AAIP) es el órgano de control de esa ley y atiende denuncias y reclamos.</p>` },
    { id: 'terceros', t: 'Cookies y servicios de terceros', html: `
      <p>Este sitio no incorpora herramientas de analítica ni de publicidad. Guarda un dato temporal en tu navegador (almacenamiento de sesión) únicamente para animar el cambio entre páginas, y se borra al cerrar la pestaña.</p>
      <p>Para funcionar carga recursos de terceros, como tipografías (Google Fonts), íconos (Font Awesome) y videos (YouTube). Esos servicios pueden registrar datos técnicos de conexión, como tu dirección IP, según sus propias políticas.</p>
      <p>Los enlaces a WhatsApp, Instagram y YouTube llevan a sitios externos que no controlamos.</p>` },
    { id: 'responsabilidad', t: 'Limitación de responsabilidad', html: `
      <p>Nos esforzamos por mantener la información al día, pero puede contener errores u omisiones o cambiar sin aviso. Nada de lo publicado constituye una oferta vinculante.</p>
      <p>Tecnoteca no responde por interrupciones del sitio ni por el contenido o el funcionamiento de sitios y servicios de terceros.</p>` },
    { id: 'cambios', t: 'Cambios en estos términos', html: `
      <p>Podemos actualizar estos términos cuando sea necesario. La versión vigente es la publicada en el sitio, con su fecha de actualización. Seguir usando el sitio implica aceptar la versión vigente.</p>` },
    { id: 'ley', t: 'Ley aplicable y contacto', html: `
      <p>Estos términos se rigen por las leyes de la República Argentina.</p>
      <p>Para consultas, reclamos o para ejercer tus derechos sobre tus datos:</p>
      <ul>
        <li>WhatsApp: <a href="${wa}" target="_blank" rel="noopener noreferrer">${WHATSAPP.visible}</a></li>
        <li>Instagram: <a href="${INSTAGRAM.url}" target="_blank" rel="noopener noreferrer">${INSTAGRAM.visible}</a></li>
        <li>Sede: ${SEDE}</li>
      </ul>` }
  ];
  /* ========================== FIN DEL CONTENIDO ========================== */

  const IDS = new Set(SECCIONES.map(s => s.id));
  const ATAJOS = { terminos: null, privacidad: 'privacidad', imagenes: 'imagenes', terceros: 'terceros' };
  const reducir = matchMedia('(prefers-reduced-motion: reduce)');
  const raiz = document.documentElement;
  const dos = n => String(n).padStart(2, '0');
  const archivo = u => (u.split('#')[0].split('?')[0].split('/').pop() || 'index.html').toLowerCase();
  const actual = archivo(location.pathname);
  const SVG_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  let sheet, panel, doc, toc, ultimoFoco = null, observador = null;

  /* ---------------------------- PIE ---------------------------- */
  const crearPie = () => {
    const pie = document.createElement('footer');
    pie.className = 'tl-foot';
    pie.setAttribute('aria-label', 'Navegación e información legal');
    const paginas = PAGINAS.map(p => {
      const act = archivo(p.href) === actual;
      return `<li><a href="${p.href}"${act ? ' aria-current="page"' : ''}>${p.nombre}</a></li>`;
    }).join('');
    const legales = ENLACES.map(e => `<li><button type="button" data-tl-abrir="${e.clave}">${e.texto}</button></li>`).join('');
    pie.innerHTML = `
      <div class="tl-in">
        <div class="tl-grid">
          <div class="tl-brand">
            <a class="tl-mark" href="${PAGINAS[0].href}" aria-label="Tecnoteca, ir al inicio">
              <img src="img/logo-tecnoteca.png" alt="" width="42" height="42" decoding="async">
              <span class="tl-word">TECNO<b>TECA</b></span>
            </a>
            <p class="tl-lead">Espacio de Desarrollo e Innovación Educativa. Programa del Área de Educación de la Ciudad de San Justo.</p>
          </div>
          <nav aria-label="Páginas del sitio"><h2 class="tl-h">Explorá</h2><ul class="tl-list">${paginas}</ul></nav>
          <nav aria-label="Información legal"><h2 class="tl-h">Legal</h2><ul class="tl-list">${legales}</ul></nav>
        </div>
      </div>`;
    /* tocar el enlace de la página actual sube al inicio en vez de recargar */
    pie.querySelectorAll('.tl-list a[aria-current="page"], .tl-mark').forEach(a => {
      if (archivo(a.getAttribute('href')) !== actual) return;
      a.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: reducir.matches ? 'auto' : 'smooth' }); });
    });
    return pie;
  };

  /* ---------------------------- PANEL ---------------------------- */
  const crearPanel = () => {
    const s = document.createElement('div');
    s.className = 'tl-sheet'; s.id = 'tlSheet'; s.setAttribute('inert', '');
    const indice = SECCIONES.map((c, i) => `<li><button type="button" data-tl-ir="${c.id}"><span>${dos(i + 1)}</span>${c.t}</button></li>`).join('');
    const cuerpo = SECCIONES.map((c, i) => `
      <section class="tl-sec" id="tl-${c.id}" aria-labelledby="tl-t-${c.id}">
        <h3 id="tl-t-${c.id}"><span class="tl-num" aria-hidden="true"><i>${dos(i + 1)}</i></span>${c.t}</h3>
        ${c.html}
      </section>`).join('');
    const resumen = RESUMEN.map(r => `<li><b>${r.t}</b><span>${r.d}</span></li>`).join('');
    s.innerHTML = `
      <div class="tl-bg" data-tl-cerrar></div>
      <div class="tl-panel" role="dialog" aria-modal="true" aria-labelledby="tlTitulo" tabindex="-1">
        <header class="tl-head">
          <div>
            <p class="tl-eyebrow">Tecnoteca San Justo · Documento legal</p>
            <h2 class="tl-title" id="tlTitulo">Términos y condiciones</h2>
            <p class="tl-upd">Versión ${VERSION} · Última actualización: ${ACTUALIZADO}</p>
          </div>
          <button class="tl-close" type="button" data-tl-cerrar aria-label="Cerrar términos y condiciones">${SVG_X}</button>
        </header>
        <div class="tl-body">
          <nav class="tl-toc" aria-label="Índice del documento"><p class="tl-toc-h">Índice</p><ol>${indice}</ol></nav>
          <div class="tl-doc" tabindex="0">
            <div class="tl-doc-in">
              <ul class="tl-sum" aria-label="En pocas palabras">${resumen}</ul>
              <p class="tl-sum-note">Este resumen es una guía rápida: lo que vale es el texto completo de abajo.</p>
              ${cuerpo}
              <div class="tl-end">
                <button class="tl-btn tl-btn--gold" type="button" data-tl-cerrar>Entendido</button>
                <a class="tl-btn tl-btn--line" href="${wa}" target="_blank" rel="noopener noreferrer">Escribinos por WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </div>`;
    return s;
  };

  const marcar = id => {
    toc.querySelectorAll('button').forEach(b => {
      const on = b.dataset.tlIr === id;
      b.classList.toggle('is-on', on);
      if (on) { b.setAttribute('aria-current', 'true'); if (matchMedia('(max-width:860px)').matches) b.scrollIntoView({ inline: 'center', block: 'nearest' }); }
      else b.removeAttribute('aria-current');
    });
  };
  const irA = (id, suave) => {
    const el = doc.querySelector('#tl-' + id); if (!el) return;
    doc.scrollTo({ top: Math.max(0, el.offsetTop - 8), behavior: suave && !reducir.matches ? 'smooth' : 'auto' });
    marcar(id);
  };

  const abrir = clave => {
    if (sheet.classList.contains('is-open')) { const id = ATAJOS[clave] || (IDS.has(clave) ? clave : null); if (id) irA(id, true); else doc.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    ultimoFoco = document.activeElement;
    sheet.removeAttribute('inert');
    sheet.classList.add('is-open'); raiz.classList.add('tl-lock');
    const id = ATAJOS[clave] || (IDS.has(clave) ? clave : null);
    doc.scrollTop = 0; marcar(id || SECCIONES[0].id);
    if (id) irA(id, false);
    panel.focus({ preventScroll: true });
    try { history.replaceState(null, '', '#' + (clave in ATAJOS ? clave : id || 'terminos')); } catch (_) {}
    /* resalta en el índice la sección que se está leyendo */
    if ('IntersectionObserver' in window) {
      observador && observador.disconnect();
      observador = new IntersectionObserver(es => {
        const v = es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (v) marcar(v.target.id.replace('tl-', ''));
      }, { root: doc, rootMargin: '0px 0px -72% 0px', threshold: 0 });
      doc.querySelectorAll('.tl-sec').forEach(sec => observador.observe(sec));
    }
  };
  const cerrar = () => {
    if (!sheet.classList.contains('is-open')) return;
    sheet.classList.remove('is-open'); raiz.classList.remove('tl-lock'); sheet.setAttribute('inert', '');
    observador && observador.disconnect();
    try { history.replaceState(null, '', location.pathname + location.search); } catch (_) {}
    if (ultimoFoco && document.contains(ultimoFoco)) ultimoFoco.focus({ preventScroll: true });
  };

  const alHash = () => {
    const h = location.hash.slice(1);
    if (h in ATAJOS) abrir(h);
  };

  const iniciar = () => {
    const pie = crearPie(); sheet = crearPanel();
    document.body.append(pie, sheet);
    panel = sheet.querySelector('.tl-panel'); doc = sheet.querySelector('.tl-doc'); toc = sheet.querySelector('.tl-toc');

    document.addEventListener('click', e => {
      const a = e.target.closest('[data-tl-abrir]'); if (a) { e.preventDefault(); abrir(a.dataset.tlAbrir); return; }
      if (e.target.closest('[data-tl-cerrar]')) { cerrar(); return; }
      const t = e.target.closest('[data-tl-ir]'); if (t && sheet.contains(t)) irA(t.dataset.tlIr, true);
    });
    document.addEventListener('keydown', e => {
      if (!sheet.classList.contains('is-open')) return;
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cerrar(); return; }
      if (e.key !== 'Tab') return;
      const f = [...sheet.querySelectorAll('a[href], button, [tabindex="0"]')].filter(n => n.offsetParent !== null);
      if (!f.length) return;
      const p = f[0], u = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === p || document.activeElement === panel)) { e.preventDefault(); u.focus(); }
      else if (!e.shiftKey && document.activeElement === u) { e.preventDefault(); p.focus(); }
    }, true);
    addEventListener('hashchange', alHash);
    addEventListener('pageshow', e => { if (e.persisted) cerrar(); });
    alHash();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
