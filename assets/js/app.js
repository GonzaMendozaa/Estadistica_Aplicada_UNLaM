/* =========================================================================
   ESTADÍSTICA APLICADA · app
   Router por hash, progreso en localStorage, simulacros con cronómetro.
   ========================================================================= */
(function () {
  'use strict';
  const UNITS = window.UNITS;
  const MODELOS = window.MODELOS;
  const S = window.Stats;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------------------------------------------------------- Estado */
  const KEY = 'estadistica-aplicada:v1';
  const DEF = { checks: {}, quiz: {}, fechas: { p1: '', p2: '' }, intentos: [], timer: null, tema: null, vistas: {} };
  let st;
  try { st = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { st = Object.assign({}, DEF); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* modo privado */ } };

  function unitPct(u) {
    const c = st.checks[u.id] || [];
    const done = u.temas.filter((_, i) => c[i]).length;
    return Math.round(done / u.temas.length * 100);
  }
  function unitState(u) { const p = unitPct(u); return p === 100 ? 'dominada' : p > 0 ? 'en-curso' : 'pendiente'; }
  const stateLabel = { 'pendiente': 'Pendiente', 'en-curso': 'En curso', 'dominada': 'Dominada' };
  function parcialPct(n) { const us = UNITS.filter(u => u.parcial === n); return Math.round(us.reduce((a, u) => a + unitPct(u), 0) / us.length); }
  function totalPct() { return Math.round(UNITS.reduce((a, u) => a + unitPct(u), 0) / UNITS.length); }
  function quizScore() {
    let ok = 0, tot = 0;
    UNITS.forEach(u => { tot += u.quiz.length; const q = st.quiz[u.id] || {}; Object.values(q).forEach(v => { if (v) ok++; }); });
    return { ok, tot };
  }
  function daysTo(d) {
    if (!d) return null;
    const t = new Date(d + 'T09:00:00'); const now = new Date();
    return Math.ceil((t - now) / 86400000);
  }
  const fmtMs = (ms, signed) => {
    const neg = ms < 0; ms = Math.abs(ms);
    const h = Math.floor(ms / 3600000), m = Math.floor(ms % 3600000 / 60000), s = Math.floor(ms % 60000 / 1000);
    const p = (n) => String(n).padStart(2, '0');
    return (neg && signed ? '+' : '') + (h ? h + ':' + p(m) : p(m)) + ':' + p(s);
  };
  const fmtMin = (ms) => Math.round(ms / 60000) + ' min';

  /* ---------------------------------------------------------- Tema */
  function applyTheme() {
    const t = st.tema || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = t;
    const b = $('#themeBtn'); if (b) b.setAttribute('aria-label', t === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }
  applyTheme();

  /* ---------------------------------------------------------- Toast */
  let toastT;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200);
  }

  /* ---------------------------------------------------------- KaTeX */
  function math(el) {
    if (window.renderMathInElement) {
      window.renderMathInElement(el, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false });
    } else {
      window.addEventListener('katex-ready', () => math(el), { once: true });
    }
  }

  /* ---------------------------------------------------------- Piezas */
  const chip = (t) => `<span class="chip">#${esc(t)}</span>`;
  const prog = (p, cls = '') => `<div class="prog ${cls}" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;

  const META = window.UNIT_META;
  const parcialName = (n) => n === 1 ? '1er parcial' : '2do parcial';
  function unitCard(u) {
    const p = unitPct(u), s = unitState(u), m = META[u.id];
    return `<a class="ucard" href="#/unidad/${u.id}" data-state="${s}" data-parcial="${u.parcial}" style="--uc:${m.color}">
      <div class="ucard-band"><span class="glyph">${m.glyph}</span><span class="n">${u.n}</span></div>
      <div class="ucard-body">
        <div class="meta muted">Unidad ${u.n} · ${esc(m.corto)}</div>
        <h3>${esc(u.titulo)}</h3>
        <p class="q">${esc(m.pregunta)}</p>
        <div class="keys">${m.claves.map(k => `<span>${esc(k)}</span>`).join('')}</div>
      </div>
      <div class="ucard-foot">${prog(p, 'uc')}<div class="foot-row"><span class="meta muted">${p ? p + '% · ' + stateLabel[s] : 'Sin empezar'}</span><span class="meta muted ptag">${parcialName(u.parcial)}</span></div></div>
    </a>`;
  }
  function unitsIndex(list = UNITS) {
    let out = '';
    [1, 2].forEach(n => {
      const us = list.filter(u => u.parcial === n); if (!us.length) return;
      out += `<div class="group-rule"><span class="meta muted">Entran en el ${parcialName(n)} · unidades ${us[0].n} a ${us[us.length - 1].n}</span></div>${us.map(unitCard).join('')}`;
    });
    return `<div class="units-grid" id="unitsGrid">${out}</div>`;
  }
  function unitSwitcher(cur) {
    return `<nav class="uswitch" aria-label="Todas las unidades">${UNITS.map((u, i) => `${i && UNITS[i - 1].parcial !== u.parcial ? '<span class="usep" aria-hidden="true"></span>' : ''}<a href="#/unidad/${u.id}" style="--uc:${META[u.id].color}" class="${u.id === cur ? 'on' : ''} ${unitState(u)}" title="${u.n} · ${esc(u.titulo)}" ${u.id === cur ? 'aria-current="page"' : ''}>${u.n}</a>`).join('')}</nav>`;
  }
  function megaMenu() {
    return [1, 2].map(n => `<div class="mm-col"><span class="meta muted">${parcialName(n)}</span>${UNITS.filter(u => u.parcial === n).map(u => `<a href="#/unidad/${u.id}" style="--uc:${META[u.id].color}"><span class="mm-g">${META[u.id].glyph}</span><span><b>${u.n}</b> ${esc(u.titulo)}</span></a>`).join('')}</div>`).join('') + `<a class="mm-all" href="#/unidades">Ver todas las unidades →</a>`;
  }

  function modelCard(m) {
    const its = st.intentos.filter(i => i.modelo === m.id);
    const best = its.length ? Math.min(...its.map(i => i.ms)) : null;
    return `<a class="model" href="#/simulacro/${m.id}">
      <div class="code">${esc(m.codigo)}</div>
      <div><div class="meta muted">${esc(m.origen)}</div><h3>${esc(m.titulo)}</h3><p>${esc(m.descripcion)}</p>
        <div class="chips">${m.tags.map(chip).join('')}</div></div>
      <div class="side"><span class="meta">${m.ejercicios.length} ejercicios · ${m.minutos} min</span>
        <span class="meta muted">${its.length ? its.length + ' intento' + (its.length > 1 ? 's' : '') + ' · mejor ' + fmtMs(best) : 'Sin intentos'}</span>
        <span class="btn primary sm">Practicar <span class="arr">→</span></span></div>
    </a>`;
  }

  /* ---------------------------------------------------------- Vistas */
  const V = {};

  V.home = () => {
    const q = quizScore();
    const d1 = daysTo(st.fechas.p1), d2 = daysTo(st.fechas.p2);
    const dom = UNITS.filter(u => unitState(u) === 'dominada').length;
    const counts = { all: UNITS.length, p1: UNITS.filter(u => u.parcial === 1).length, p2: UNITS.filter(u => u.parcial === 2).length,
      pend: UNITS.filter(u => unitState(u) === 'pendiente').length, cur: UNITS.filter(u => unitState(u) === 'en-curso').length, dom };
    const next = UNITS.find(u => unitState(u) !== 'dominada');
    return `
    <section class="hero">
      <div class="wrap">
        <div class="kicker"><span class="pill">UNLaM · DIIT</span><span class="pill">Materia 3656</span><span class="pill">InfoStat</span></div>
        <h1 class="mega">Estadística<br><span class="r">Aplicada.</span></h1>
        <p class="typer meta" aria-live="off"><span class="g">›</span> <span id="typed"></span><span class="caret"></span></p>
        <div class="row">
          <a class="btn primary" href="#/unidades">Ver las 13 unidades <span class="arr">→</span></a>
          <a class="btn" href="#/simulacros">Practicar un parcial con tiempo</a>
          ${next ? `<a class="btn ghost" href="#/unidad/${next.id}">Seguir: ${esc(next.n)} · ${esc(next.titulo)}</a>` : ''}
        </div>
        <div class="intro3">
          <div><span class="meta red">01 · Qué hay</span><p>13 unidades, cada una con la idea, la teoría, las fórmulas con cada símbolo explicado, una receta paso a paso, ejercicios resueltos y autoevaluación.</p></div>
          <div><span class="meta red">02 · Cómo usarla</span><p>Leé la unidad, hacé los ejercicios de la guía y tildá cada tema cuando lo domines. Después medite con un modelo de parcial y el cronómetro.</p></div>
          <div><span class="meta red">03 · Tu progreso</span><p>Se guarda en este navegador. Si cambiás de compu podés exportarlo e importarlo desde el pie de página.</p></div>
        </div>
      </div>
    </section>

    <section class="stats-strip wrap">
      <div><span class="meta muted">Avance total</span><span class="big">${totalPct()}<small>%</small></span>${prog(totalPct(), 'red')}</div>
      <div><span class="meta muted">Unidades dominadas</span><span class="big">${dom}<small>/ ${UNITS.length}</small></span></div>
      <div><span class="meta muted">Autoevaluación</span><span class="big">${q.ok}<small>/ ${q.tot}</small></span></div>
      <div><span class="meta muted">Simulacros hechos</span><span class="big">${st.intentos.length}<small>intentos</small></span></div>
    </section>

    <section class="wrap sec-block">
      <div class="sec-title"><h2 class="h2">Fechas.</h2><p class="muted">Cargá la fecha de cada parcial y te cuento cuántos días quedan y cuánto llevás.</p></div>
      <div class="dates">
        ${[1, 2].map(n => { const d = n === 1 ? d1 : d2; const pp = parcialPct(n); return `
        <div class="date-card">
          <div class="meta muted">Parcial ${n}</div>
          <div class="days ${d != null && d <= 7 && d >= 0 ? 'hot' : ''}">${d == null ? '—' : d < 0 ? 'Pasó' : d === 0 ? 'Hoy' : d}<small>${d != null && d > 0 ? (d === 1 ? ' día' : ' días') : ''}</small></div>
          <label class="meta muted">Fecha <input type="date" data-fecha="p${n}" value="${esc(st.fechas['p' + n] || '')}"></label>
          ${prog(pp, 'red')}<div class="meta muted">${pp}% del temario dominado</div>
        </div>`; }).join('')}
      </div>
    </section>

    <section class="wrap sec-block">
      <div class="sec-title"><h2 class="h2">Herramientas.</h2><p class="muted">Lo que vas a usar mientras resolvés.</p></div>
      <div class="tiles">
        <a class="tile" href="#/simulacros"><div class="tile-vis clock-vis"><span id="miniClock">02:00:00</span></div><div class="meta">Cronómetro de parcial</div><p>Medí cuánto tardás por ejercicio y en total.</p></a>
        <a class="tile" href="#/herramientas"><div class="tile-vis">${miniCurve()}</div><div class="meta">Calculadora de p-valor</div><p>Z, t, χ² y F: críticos, p-valor y gráfico.</p></a>
        <a class="tile" href="#/herramientas#arbol"><div class="tile-vis tree-vis"><span>¿apareadas?</span><span>→ caso 3</span><span>¿σ² conocidas?</span><span>→ caso 1</span></div><div class="meta">¿Qué prueba uso?</div><p>Respondé preguntas y te dice qué unidad aplicar.</p></a>
        <a class="tile" href="#/formulas"><div class="tile-vis formula-vis">\\(\\bar x \\pm z\\,\\tfrac{\\sigma}{\\sqrt n}\\)</div><div class="meta">Hoja de fórmulas</div><p>Formulario estilo cuaderno, para leer o bajar en PDF.</p></a>
      </div>
    </section>

    <section class="wrap sec-block">
      <div class="sec-title"><h2 class="h2">Unidades.</h2><p class="muted">Cada unidad responde una pregunta distinta. Tenés el color y el dibujo para reconocerla rápido.</p></div>
      ${unitsIndex()}
    </section>

    <section class="wrap sec-block">
      <div class="sec-title"><h2 class="h2">Recorrido.</h2><p class="muted">El orden de la cursada. Cada punto se llena cuando dominás la unidad.</p></div>
      <ol class="journey">
        ${UNITS.map((u, i) => `${i === 0 || UNITS[i - 1].parcial !== u.parcial ? `<li class="jsep"><span class="meta muted">${parcialName(u.parcial)}</span></li>` : ''}
          <li class="j ${unitState(u)}" style="--uc:${META[u.id].color}"><a href="#/unidad/${u.id}"><span class="dot"></span><span class="meta muted">${u.n}</span><span class="jt">${esc(u.titulo)}</span><span class="meta muted">${unitPct(u)}%</span></a></li>`).join('')}
      </ol>
    </section>

    <section class="wrap quote">
      <blockquote>“Todos los modelos están mal, pero algunos son útiles.”</blockquote>
      <p class="meta muted">George E. P. Box</p>
    </section>`;
  };

  function miniCurve() {
    let d = 'M0 70'; for (let i = 0; i <= 60; i++) { const x = -3 + i * 0.1; d += ` L${(i * 4).toFixed(1)} ${(70 - 60 * Math.exp(-x * x / 2)).toFixed(1)}`; }
    let r = 'M196 70'; for (let i = 49; i <= 60; i++) { const x = -3 + i * 0.1; r += ` L${(i * 4).toFixed(1)} ${(70 - 60 * Math.exp(-x * x / 2)).toFixed(1)}`; } r += ' L240 70 Z';
    return `<svg viewBox="0 0 240 74" class="mini"><path d="${r}" class="rej"/><path d="${d}" class="pdf"/><line x1="0" x2="240" y1="70" y2="70" class="axis"/></svg>`;
  }

  V.unidades = () => `
    <section class="page-head"><div class="wrap">
      <div class="kicker"><span class="pill">13 unidades</span><span class="pill">${totalPct()}% dominado</span></div>
      <h1 class="h1">Unidades.</h1>
      <p class="lead">Cada unidad es una herramienta distinta y responde una pregunta concreta. Si no sabés cuál usar, probá <a href="#/herramientas#arbol">¿Qué prueba uso?</a></p>
    </div></section>
    <section class="wrap sec-block">${unitsIndex()}</section>`;

  V.unidad = (id) => {
    const i = UNITS.findIndex(u => u.id === id); if (i < 0) return V.notfound();
    const u = UNITS[i], prev = UNITS[i - 1], next = UNITS[i + 1];
    const checks = st.checks[u.id] || [];
    const qs = st.quiz[u.id] || {};
    const secs = [['idea', 'La idea'], ['teoria', 'Teoría'], ['formulas', 'Fórmulas'], ['receta', 'Paso a paso'], ['ejemplos', 'Ejercicios resueltos'], ['errores', 'Errores comunes'], ['quiz', 'Autoevaluación'], ['temas', 'Checklist']];
    return `
    <div class="wrap">${unitSwitcher(u.id)}</div>
    <section class="unit-head" style="--uc:${META[u.id].color}"><div class="wrap">
      <div class="uhero">
        <div class="uhero-l">
          <div class="meta">Unidad ${u.n} · ${esc(META[u.id].corto)}</div>
          <p class="uq">${esc(META[u.id].pregunta)}</p>
          <div class="keys light">${META[u.id].claves.map(k => `<span>${esc(k)}</span>`).join('')}</div>
        </div>
        <div class="uhero-r"><span class="glyph">${META[u.id].glyph}</span><span class="bign">${u.n}</span></div>
      </div>
      <div class="uhead-row">
        <div class="left">
          <h1 class="h1 unit-title">${esc(u.titulo)}</h1>
          <p class="lead">${esc(u.bajada)}</p>
          <p class="meta muted ptag-line">${u.tiempo} de lectura · ${u.temas.length} temas · entra en el ${parcialName(u.parcial)}</p>
        </div>
        <aside class="right">
          <div class="meta muted">Tu avance</div>
          <div class="big-pct" id="uPct">${unitPct(u)}<small>%</small></div>
          ${prog(unitPct(u), 'uc')}
          <div class="meta muted" id="uState">${stateLabel[unitState(u)]}</div>
          <a class="btn ghost sm" href="#/unidad/${u.id}" data-jump="temas">Ir al checklist ↓</a>
        </aside>
      </div>
    </div></section>
    <div class="wrap unit-layout" style="--uc:${META[u.id].color}">
      <nav class="toc" aria-label="Secciones">${secs.map(([k, l], j) => `<a href="#/unidad/${u.id}" data-jump="${k}"><span class="i">${String(j + 1).padStart(2, '0')}</span>${l}</a>`).join('')}</nav>
      <article class="content">
        <section class="sec" id="s-idea"><div class="sec-head"><span class="i">01</span><h2 class="h2">La idea</h2></div><div class="prose">${u.idea}</div></section>
        <section class="sec" id="s-teoria"><div class="sec-head"><span class="i">02</span><h2 class="h2">Teoría</h2></div><div class="prose">${u.teoria}</div></section>
        <section class="sec" id="s-formulas"><div class="sec-head"><span class="i">03</span><h2 class="h2">Fórmulas</h2></div>${u.formulas.map(formulaBlock).join('')}</section>
        <section class="sec" id="s-receta"><div class="sec-head"><span class="i">04</span><h2 class="h2">Paso a paso</h2></div><p class="muted prose">Cómo encararlo en el parcial.</p><ol class="steps">${u.receta.map(r => `<li><div>${r}</div></li>`).join('')}</ol></section>
        <section class="sec" id="s-ejemplos"><div class="sec-head"><span class="i">05</span><h2 class="h2">Ejercicios resueltos</h2></div>${u.ejemplos.map((e, k) => exampleBlock(e, k)).join('')}</section>
        <section class="sec" id="s-errores"><div class="sec-head"><span class="i">06</span><h2 class="h2">Errores comunes</h2></div><ul class="errs">${u.errores.map(e => `<li><span>${esc(e)}</span></li>`).join('')}</ul></section>
        <section class="sec" id="s-quiz"><div class="sec-head"><span class="i">07</span><h2 class="h2">Autoevaluación</h2></div>${u.quiz.map((q, k) => quizBlock(u, q, k, qs[k])).join('')}</section>
        <section class="sec" id="s-temas"><div class="sec-head"><span class="i">08</span><h2 class="h2">Checklist</h2></div><p class="muted prose">Tildá cada tema cuando lo puedas resolver sin mirar.</p>
          <div class="checks">${u.temas.map((t, k) => `<label class="check"><input type="checkbox" data-unit="${u.id}" data-k="${k}" ${checks[k] ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div>
          <div class="row" style="margin-top:14px"><button class="btn ghost sm" data-allcheck="${u.id}">Marcar todo</button><button class="btn ghost sm" data-nocheck="${u.id}">Desmarcar</button></div>
        </section>
      </article>
    </div>
    <nav class="pager wrap">
      ${prev ? `<a href="#/unidad/${prev.id}" style="--uc:${META[prev.id].color}"><span class="meta muted">← Anterior · ${prev.n}</span><span class="t">${esc(prev.titulo)}</span></a>` : `<a href="#/"><span class="meta muted">←</span><span class="t">Inicio</span></a>`}
      ${next ? `<a href="#/unidad/${next.id}" style="--uc:${META[next.id].color}"><span class="meta muted">Siguiente · ${next.n} →</span><span class="t">${esc(next.titulo)}</span></a>` : `<a href="#/simulacros"><span class="meta muted">→</span><span class="t">Simulacros</span></a>`}
    </nav>`;
  };

  function formulaBlock(f) {
    return `<div class="formula"><div class="name meta"><span>${esc(f.nombre)}</span></div><div class="tex">\\[${f.tex}\\]</div>
      <dl>${f.simbolos.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl></div>`;
  }
  function exampleBlock(e, k, opts = {}) {
    return `<div class="ex" id="${opts.id || ''}">
      <div class="ex-head"><span class="t">${esc(e.titulo)}</span><span class="meta">${esc(e.fuente || (e.puntos ? e.puntos + ' pts · ~' + e.minutos + ' min' : ''))}</span></div>
      <div class="ex-body"><div class="enun prose">${e.enunciado}</div></div>
      ${opts.lock || ''}
      <details class="sol" ${opts.open ? 'open' : ''} ${opts.solAttr || ''}><summary><span>Ver resolución paso a paso</span><span class="pm">+</span></summary>
        <div class="sol-body"><ol class="steps">${e.pasos.map(p => `<li><div>${p}</div></li>`).join('')}</ol>
        ${e.grafico ? S.curveSVG(e.grafico) : ''}
        <div class="concl prose">${e.conclusion}</div></div>
      </details>
    </div>`;
  }
  function quizBlock(u, q, k, prev) {
    const L = 'ABCD';
    return `<div class="quiz ${prev != null ? 'answered' : ''}" data-unit="${u.id}" data-k="${k}">
      <div class="q">${esc(q.q)}</div>
      <div class="ops">${q.op.map((o, j) => `<button class="op ${prev != null && j === q.ok ? 'right' : ''}" data-l="${L[j]}" data-j="${j}">${esc(o)}</button>`).join('')}</div>
      <div class="exp">${esc(q.exp)}</div></div>`;
  }

  /* ---------------------------------------------------------- Simulacros */
  V.simulacros = () => {
    const its = st.intentos.slice().reverse();
    return `
    <section class="page-head"><div class="wrap">
      <div class="kicker"><span class="pill">Práctica con tiempo</span><span class="pill">${MODELOS.length} modelos</span></div>
      <h1 class="h1">Simulacros.</h1>
      <p class="lead">Elegí un modelo, largá el cronómetro y resolvé en papel como en el parcial. Marcá cada ejercicio al terminarlo para ver cuánto tardaste en cada uno. Al entregar se habilitan las resoluciones y queda guardado el intento.</p>
    </div></section>
    <section class="wrap sec-block">
      <div class="sec-title"><h2 class="h2">Modelos resueltos.</h2></div>
      <div class="model-list">${MODELOS.map(modelCard).join('')}
        <a class="model" href="#/simulacro/libre"><div class="code">+</div><div><div class="meta muted">Tu propio enunciado</div><h3>Practicar con un parcial que tengas</h3><p>Abrí un PDF o una foto del parcial en la página y usá el mismo cronómetro. Queda registrado en tu historial.</p></div><div class="side"><span class="btn sm">Abrir archivo <span class="arr">→</span></span></div></a>
      </div>
    </section>
    <section class="wrap sec-block">
      <div class="callout"><span class="meta">Sumar un modelo resuelto</span>
        <p>Esta web es estática (vive en GitHub Pages, sin servidor), así que no puede mandarle un archivo a Claude por su cuenta. Para sumar un parcial: mandá el PDF o las fotos en el hilo del proyecto de Estadística en Claude. Te lo devuelvo resuelto paso a paso dentro de <code>assets/js/modelos.js</code>; reemplazás ese archivo en el repositorio y aparece acá con cronómetro y resoluciones.</p></div>
    </section>
    <section class="wrap sec-block">
      <div class="sec-title"><h2 class="h2">Historial.</h2><p class="muted">${its.length ? 'Tus intentos, del más nuevo al más viejo.' : 'Todavía no hiciste ningún simulacro.'}</p></div>
      ${its.length ? `<div class="tbl-wrap"><table class="data hist"><tr><th>Fecha</th><th>Modelo</th><th>Tiempo</th><th>vs. límite</th><th>Por ejercicio</th><th>Ayudas</th><th>Nota</th><th></th></tr>
        ${its.map((t) => { const m = MODELOS.find(x => x.id === t.modelo); const lim = t.lim || 0; const diff = t.ms - lim;
          return `<tr><td>${new Date(t.fecha).toLocaleDateString('es-AR', { day: '2-digit', month: 'short' })}</td><td>${esc(m ? m.codigo : (t.nombre || 'Propio'))}</td><td>${fmtMs(t.ms)}</td><td class="${diff > 0 ? 'hl' : ''}">${lim ? (diff > 0 ? 'Excedido ' : 'Sobró ') + fmtMs(Math.abs(diff)) : '—'}</td><td>${(t.laps || []).map(fmtMs).join(' · ') || '—'}</td><td>${t.ayudas || 0}</td><td>${t.nota != null && t.nota !== '' ? esc(t.nota) : '—'}</td><td><button class="linkbtn" data-delint="${t.fecha}">Borrar</button></td></tr>`; }).join('')}
      </table></div>` : ''}
    </section>`;
  };

  function timerState(id, mins) {
    if (!st.timer || st.timer.id !== id) st.timer = { id, dur: mins * 60000, start: null, acc: 0, laps: [], ayudas: [], entregado: false };
    return st.timer;
  }
  const elapsed = (t) => t.acc + (t.start ? Date.now() - t.start : 0);

  function timerBar(t, exCount) {
    const opts = [60, 90, 100, 120, 150, 180];
    if (!opts.includes(t.dur / 60000)) opts.push(t.dur / 60000);
    return `<div class="timer" id="timer"><div class="wrap">
      <div class="clock ${t.start ? '' : 'paused'}" id="clk">${fmtMs(t.dur - elapsed(t), true)}</div>
      <div class="mid">
        <div class="track"><i id="trk"></i></div>
        <div class="row tl">
          <span class="meta" id="tinfo">${t.entregado ? 'Entregado' : t.start ? 'Corriendo' : elapsed(t) ? 'En pausa' : 'Listo para empezar'}</span>
          <label class="meta">Duración <select id="tdur" ${elapsed(t) ? 'disabled' : ''}>${opts.sort((a, b) => a - b).map(o => `<option value="${o}" ${o * 60000 === t.dur ? 'selected' : ''}>${o} min</option>`).join('')}</select></label>
          <div class="laps" id="laps">${t.laps.map((l, i) => `<span>E${i + 1} ${fmtMs(l - (t.laps[i - 1] || 0))}</span>`).join('')}</div>
        </div>
      </div>
      <div class="row">
        <button class="btn primary" id="tgo" ${t.entregado ? 'disabled' : ''}>${t.start ? 'Pausar' : elapsed(t) ? 'Seguir' : 'Empezar'}</button>
        <button class="btn" id="tlap" ${!t.start || t.laps.length >= exCount ? 'disabled' : ''}>Terminé E${Math.min(t.laps.length + 1, exCount)}</button>
        <button class="btn" id="tend" ${!elapsed(t) || t.entregado ? 'disabled' : ''}>Entregar</button>
        <button class="btn ghost" id="treset" title="Reiniciar">↺</button>
      </div>
    </div></div>`;
  }

  V.simulacro = (id) => {
    if (id === 'libre') return V.libre();
    const m = MODELOS.find(x => x.id === id); if (!m) return V.notfound();
    const t = timerState(m.id, m.minutos); save();
    const open = t.entregado;
    return `
    ${timerBar(t, m.ejercicios.length)}
    <section class="page-head"><div class="wrap">
      <div class="kicker"><a class="pill" href="#/simulacros">← Simulacros</a><span class="pill">Parcial ${m.parcial}</span><span class="pill">${m.minutos} min</span></div>
      <h1 class="h1">${esc(m.codigo)}</h1>
      <p class="lead">${esc(m.descripcion)}</p>
      <div class="chips">${m.tags.map(chip).join('')}</div>
    </div></section>
    <section class="wrap sec-block sim-body">
      ${open ? `<div class="callout ink"><span class="meta">Entregado</span><p>Tiempo total ${fmtMs(elapsed(t))}${t.laps.length ? ' · por ejercicio: ' + t.laps.map((l, i) => fmtMs(l - (t.laps[i - 1] || 0))).join(', ') : ''}. Ya podés ver todas las resoluciones. Corregite y anotá tu nota en el historial.</p>
        <div class="row"><label class="field" style="min-width:200px"><span class="meta muted">Tu nota (opcional)</span><input id="nota" placeholder="ej. 7 / 10" value="${esc((st.intentos.find(i => i.fecha === t.fechaIntento) || {}).nota || '')}"></label></div></div>`
        : `<div class="callout"><span class="meta">Cómo funciona</span><p>Resolvé en papel. Las resoluciones quedan bloqueadas mientras corre el reloj; si abrís una antes de entregar, cuenta como ayuda. Tiempo sugerido por ejercicio en cada encabezado.</p></div>`}
      ${m.ejercicios.map((e, k) => {
        const used = t.ayudas.includes(k);
        const lock = open ? '' : `<div class="lock"><span class="meta ${used ? 'warn' : 'muted'}">${used ? 'Resolución vista (ayuda)' : 'Resolución bloqueada hasta entregar'}</span><button class="btn ghost sm" data-peek="${k}">${used ? 'Mostrar' : 'Ver igual (cuenta como ayuda)'}</button></div>`;
        return exampleBlock(e, k, { id: 'ex' + k, lock, open: false, solAttr: open || used ? '' : 'data-locked' });
      }).join('')}
    </section>`;
  };

  V.libre = () => {
    const t = timerState('libre', 120); save();
    return `
    ${timerBar(t, 6)}
    <section class="page-head"><div class="wrap">
      <div class="kicker"><a class="pill" href="#/simulacros">← Simulacros</a><span class="pill">Tu enunciado</span></div>
      <h1 class="h1">Parcial propio.</h1>
      <p class="lead">Abrí el PDF o la foto del parcial. El archivo no se sube a ningún lado: se muestra sólo en esta pestaña. Usá el cronómetro igual que en los modelos.</p>
    </div></section>
    <section class="wrap sec-block">
      <label class="field" style="max-width:420px;margin-bottom:14px"><span class="meta muted">Nombre para el historial</span><input id="libreName" placeholder="ej. 1er parcial 2C-2024" value="${esc(st.libreName || '')}"></label>
      <label class="dropzone" id="drop"><input type="file" id="file" accept="application/pdf,image/*" hidden>
        <span class="meta">Arrastrá un PDF o una imagen, o hacé clic para elegir</span></label>
      <div id="viewer"></div>
      <div class="callout ink" style="margin-top:22px"><span class="meta">¿Lo querés resuelto?</span><p>Mandá el mismo archivo en el hilo del proyecto en Claude y lo sumo como modelo resuelto en <code>modelos.js</code>.</p></div>
    </section>`;
  };

  /* ---------------------------------------------------------- Herramientas */
  const TREE = {
    start: { q: '¿Qué te da el enunciado?', ops: [
      ['Datos de una variable para describir (boxplot, medidas)', 'u02'],
      ['Una densidad f(x, y) de dos variables', 'u03'],
      ['Estimar p o λ “sin información previa”', 'u04'],
      ['Comparar dos grupos', 'dos'],
      ['Comparar tres o más grupos (medias)', 'u10'],
      ['Dos variables categóricas cruzadas en una tabla', 'u08'],
      ['Una variable y una distribución nombrada (Normal, Poisson…)', 'u09'],
      ['Variables numéricas: relación, ecuación o predicción', 'reg'],
    ] },
    dos: { q: '¿Qué querés comparar?', ops: [['Medias', 'apar'], ['Proporciones (éxito / fracaso)', 'u07'], ['Varianzas (variabilidad)', 'u07']] },
    apar: { q: '¿Son las mismas unidades medidas dos veces (antes / después)?', ops: [['Sí, apareadas', 'c3'], ['No, independientes', 'sig']] },
    sig: { q: '¿El enunciado da las varianzas poblacionales σ²?', ops: [['Sí', 'c1'], ['No', 'norm']] },
    norm: { q: '¿Las poblaciones son normales (o se asume)?', ops: [['Sí', 'ftest'], ['No o no se sabe, y las muestras son grandes', 'c4']] },
    ftest: { q: 'Hacé la prueba F de varianzas. ¿Qué dio?', ops: [['No rechaza: varianzas iguales', 'c2'], ['Rechaza: varianzas distintas (muestras grandes)', 'c4']] },
    reg: { q: '¿Cuántas variables explicativas X hay?', ops: [['Sólo quiero saber si se relacionan (r)', 'u11'], ['Una X', 'u12'], ['Varias X o salidas de varios modelos', 'u13']] },
    c1: { a: 'Caso 1: Z con varianzas conocidas.', u: 'u06' }, c2: { a: 'Caso 2: T con n + m − 2 gl y varianza amalgamada.', u: 'u06' },
    c3: { a: 'Caso 3: T con n − 1 gl sobre las diferencias D.', u: 'u06' }, c4: { a: 'Caso 4: Z por TCL con las varianzas muestrales.', u: 'u06' },
  };

  V.herramientas = () => `
    <section class="page-head"><div class="wrap">
      <div class="kicker"><span class="pill">Z · t · χ² · F</span></div>
      <h1 class="h1">Herramientas.</h1>
      <p class="lead">Para chequear tus cuentas: valores críticos, p-valores y la forma de cada distribución. En el parcial igual tenés que mostrar la tabla y el razonamiento.</p>
    </div></section>
    <section class="wrap sec-block">
      <div class="sec-title"><h2 class="h2">Calculadora de p-valor.</h2></div>
      <div class="tool" id="calc">
        <div class="ctl">
          <div class="field"><label>Distribución</label><div class="seg" data-seg="dist">${['z', 't', 'chi2', 'F'].map((d, i) => `<button data-v="${d}" aria-pressed="${i === 0}">${{ z: 'Z', t: 't', chi2: 'χ²', F: 'F' }[d]}</button>`).join('')}</div></div>
          <div class="field" data-need="df1"><label>Grados de libertad <span id="df1lab">(gl)</span></label><input type="number" min="1" step="1" id="df1" value="10"></div>
          <div class="field" data-need="df2"><label>gl del denominador</label><input type="number" min="1" step="1" id="df2" value="20"></div>
          <div class="field"><label>Cola (según H1)</label><div class="seg" data-seg="tail"><button data-v="two" aria-pressed="true">≠ bilateral</button><button data-v="left" aria-pressed="false">&lt; izquierda</button><button data-v="right" aria-pressed="false">&gt; derecha</button></div></div>
          <div class="field"><label>Nivel de significación (NS)</label><div class="seg" data-seg="alpha"><button data-v="0.1" aria-pressed="false">0,10</button><button data-v="0.05" aria-pressed="true">0,05</button><button data-v="0.01" aria-pressed="false">0,01</button></div></div>
          <div class="field"><label>Estadístico observado</label><input type="text" inputmode="decimal" id="obs" value="1,96"></div>
        </div>
        <div class="out" id="calcOut"></div>
      </div>
    </section>
    <section class="wrap sec-block" id="arbol">
      <div class="sec-title"><h2 class="h2">¿Qué prueba uso?</h2><p class="muted">Respondé y te llevo a la unidad.</p></div>
      <div class="tree" id="tree"></div>
    </section>`;

  function renderTree(path) {
    const el = $('#tree'); if (!el) return;
    const key = path[path.length - 1]; const node = TREE[key];
    let html = '';
    if (path.length > 1) html += `<div class="node crumbs"><button class="linkbtn" data-tree-back>← Volver</button> <span class="meta muted">${path.slice(1).map(k => TREE[k] && TREE[k].q ? '' : '').join('')}Paso ${path.length}</span></div>`;
    if (node && node.q) {
      html += `<div class="node"><span class="meta red">Pregunta</span><div class="qq">${esc(node.q)}</div><div class="tree-ops">${node.ops.map(([l, k]) => `<button class="btn ghost" data-tree="${k}">${esc(l)}</button>`).join('')}</div></div>`;
    } else {
      const uid = node ? node.u : key; const u = UNITS.find(x => x.id === uid);
      html += `<div class="node answer"><span class="meta">Respuesta</span><div class="qq">${node && node.a ? esc(node.a) : esc(u.titulo)}</div>
        <div class="row"><a class="btn primary" href="#/unidad/${u.id}">Ir a la unidad ${u.n} →</a><button class="btn ghost inv" data-tree-reset>Empezar de nuevo</button></div></div>`;
    }
    el.innerHTML = html;
    el.dataset.path = path.join(',');
  }

  function calcRender() {
    const c = $('#calc'); if (!c) return;
    const get = (k) => $(`[data-seg="${k}"] [aria-pressed="true"]`, c).dataset.v;
    const dist = get('dist'), tail = get('tail'), alpha = parseFloat(get('alpha'));
    $$('[data-need]', c).forEach(f => { const n = f.dataset.need; f.classList.toggle('hide', !(dist === 'F' || (n === 'df1' && (dist === 't' || dist === 'chi2')))); });
    $('#df1lab').textContent = dist === 'F' ? '(numerador)' : '(gl)';
    const df1 = Math.max(1, parseInt($('#df1').value) || 1), df2 = Math.max(1, parseInt($('#df2').value) || 1);
    const obs = parseFloat(String($('#obs').value).replace(',', '.'));
    const out = $('#calcOut');
    if (!isFinite(obs)) { out.innerHTML = '<p class="muted">Ingresá un estadístico numérico.</p>'; return; }
    const p = S.pvalue(dist, obs, tail, df1, df2); const cr = S.criticals(dist, alpha, tail, df1, df2);
    const rej = p < alpha;
    const crTxt = [cr.li != null ? S.fmt(cr.li, 3) : null, cr.ls != null ? S.fmt(cr.ls, 3) : null].filter(Boolean).join(' y ');
    out.innerHTML = `<div class="readout"><div><span class="meta muted">p-valor</span><output>${S.fmt(p, 4)}</output></div><div><span class="meta muted">Crítico${cr.li != null && cr.ls != null ? 's' : ''}</span><output>${crTxt}</output></div><div><span class="meta muted">Estadístico</span><output>${S.fmt(obs, 3)}</output></div></div>
      ${S.curveSVG({ dist, df1, df2, tail, alpha, obs })}
      <div class="verdict ${rej ? 'rej' : ''}">${rej ? `p = ${S.fmt(p, 4)} < α = ${S.fmt(alpha, 2)} → hay evidencia suficiente para rechazar H0.` : `p = ${S.fmt(p, 4)} ≥ α = ${S.fmt(alpha, 2)} → no hay evidencia suficiente para rechazar H0.`}</div>`;
  }

  V.formulas = () => `
    <section class="page-head"><div class="wrap">
      <div class="kicker"><span class="pill">Hoja de fórmulas</span><span class="pill">PDF A4 · 7 páginas</span></div>
      <h1 class="h1">Fórmulas.</h1>
      <p class="lead">El formulario de los dos parciales en formato cuaderno, con las anotaciones de cursada. Lo podés leer acá, descargarlo en PDF o imprimirlo.</p>
      <div class="row" style="margin-top:22px">
        <a class="btn primary" href="assets/pdf/Formulario_Estadistica_Aplicada.pdf" download>Descargar PDF <span class="arr">↓</span></a>
        <a class="btn" href="formulario.html" target="_blank" rel="noopener">Abrir para imprimir</a>
      </div>
    </div></section>
    <section class="wrap sec-block"><div class="sheet-wrap"><article class="sheet">${window.Formulario.build()}</article></div></section>`;

  V.notfound = () => `<section class="page-head"><div class="wrap"><h1 class="h1">No existe.</h1><p class="lead"><a href="#/">Volver al inicio</a></p></div></section>`;

  /* ---------------------------------------------------------- Router */
  let tick = null, typer = null;
  function route() {
    clearInterval(tick); tick = null; clearTimeout(typer); closeMenu();
    const h = location.hash.replace(/^#\/?/, '');
    const [a, b] = h.split(/[/#]/);
    const view = $('#view');
    let html, nav = '';
    if (!a) { html = V.home(); nav = 'home'; }
    else if (a === 'unidades' || a === 'parcial') { html = V.unidades(); nav = 'units'; }
    else if (a === 'unidad') { html = V.unidad(b); nav = 'units'; }
    else if (a === 'simulacros') { html = V.simulacros(); nav = 'sim'; }
    else if (a === 'simulacro') { html = V.simulacro(b); nav = 'sim'; }
    else if (a === 'herramientas') { html = V.herramientas(); nav = 'tools'; }
    else if (a === 'formulas') { html = V.formulas(); nav = 'formulas'; }
    else html = V.notfound();
    view.innerHTML = `<div class="view">${html}</div>`;
    $$('.nav [data-nav]').forEach(x => x.removeAttribute('aria-current'));
    $$('.nav [data-nav]').forEach(x => { if (x.dataset.nav === nav) x.setAttribute('aria-current', 'page'); });
    updateTop();
    math(view);
    if (!location.hash.includes('#arbol')) window.scrollTo({ top: 0, behavior: 'instant' });
    // post-render
    if (!a) startTyper();
    if (a === 'herramientas') { calcRender(); renderTree(['start']); if (location.hash.includes('#arbol')) setTimeout(() => $('#arbol').scrollIntoView(), 50); }
    if (a === 'simulacro') startTick();
    if (a === 'unidad') { setupToc(); st.vistas[b] = Date.now(); save(); }
    document.title = (view.querySelector('h1') ? view.querySelector('h1').textContent.replace(/\s+/g, ' ').trim() + ' · ' : '') + 'Estadística Aplicada';
  }

  function updateTop() {
    const p = totalPct();
    const tm = $('#topPct'); if (tm) tm.textContent = p + '%';
    const tb = $('#topBar'); if (tb) tb.style.width = p + '%';
  }

  function startTyper() {
    const el = $('#typed'); if (!el) return;
    const lines = ['¿apareadas o independientes?', 'H0 siempre lleva el igual', 'gl = (r − 1)(c − 1)', 'compartir letra en Tukey = no difieren', 'colapsá clases hasta f esp ≥ 5', 'predecí sólo dentro del rango de X', 'Beta(r + 1, n − r + 1)'];
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = lines[0]; return; }
    let li = 0, ci = 0, del = false;
    const step = () => {
      const s = lines[li];
      if (!del) { ci++; el.textContent = s.slice(0, ci); if (ci === s.length) { del = true; typer = setTimeout(step, 1800); return; } typer = setTimeout(step, 45); }
      else { ci--; el.textContent = s.slice(0, ci); if (ci === 0) { del = false; li = (li + 1) % lines.length; typer = setTimeout(step, 300); return; } typer = setTimeout(step, 18); }
    };
    step();
  }

  function setupToc() {
    const links = $$('.toc a');
    const obs = new IntersectionObserver((es) => {
      es.forEach(e => { if (e.isIntersecting) { links.forEach(l => l.classList.toggle('on', 's-' + l.dataset.jump === e.target.id)); } });
    }, { rootMargin: '-30% 0px -60% 0px' });
    $$('.content .sec').forEach(s => obs.observe(s));
  }

  /* ---------------------------------------------------------- Cronómetro */
  function startTick() {
    const t = st.timer; if (!t) return;
    const paint = () => {
      const e = elapsed(t), left = t.dur - e;
      const clk = $('#clk'); if (!clk) return;
      clk.textContent = fmtMs(left, true);
      clk.classList.toggle('over', left < 0); clk.classList.toggle('paused', !t.start);
      const tr = $('#trk'); tr.style.width = Math.min(100, e / t.dur * 100) + '%'; tr.classList.toggle('warn', left < 10 * 60000);
      const mini = $('#miniClock'); if (mini) mini.textContent = fmtMs(left);
    };
    paint(); tick = setInterval(paint, 250);
  }
  function rerenderSim() { const y = window.scrollY; route(); window.scrollTo(0, y); }

  /* ---------------------------------------------------------- Menú de unidades */
  function closeMenu() { const m = $('#mega'), b = $('#unitsBtn'); if (m) m.classList.remove('open'); if (b) b.setAttribute('aria-expanded', 'false'); }
  function initMenu() { const m = $('#mega'); if (m && !m.innerHTML.trim()) m.innerHTML = megaMenu(); }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  /* ---------------------------------------------------------- Eventos */
  document.addEventListener('click', (ev) => {
    if (!ev.target.closest('#mega, #unitsBtn')) closeMenu();
    const tg = ev.target.closest('button, a, summary, label.dropzone');
    if (!tg) return;
    if (tg.id === 'unitsBtn') { initMenu(); const m = $('#mega'); const open = !m.classList.contains('open'); m.classList.toggle('open', open); tg.setAttribute('aria-expanded', String(open)); return; }

    if (tg.id === 'themeBtn') { st.tema = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; save(); applyTheme(); return; }

    if (tg.dataset.jump) { ev.preventDefault(); const s = $('#s-' + tg.dataset.jump); if (s) s.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return; }

    if (tg.classList.contains('filter')) {
      $$('.filter').forEach(b => b.setAttribute('aria-pressed', b === tg)); const f = tg.dataset.f;
      $$('#unitsGrid .ucard').forEach(c => { const ok = f === 'all' || (f === 'p1' && c.dataset.parcial === '1') || (f === 'p2' && c.dataset.parcial === '2') || c.dataset.state === f; c.classList.toggle('hide', !ok); });
      return;
    }

    if (tg.classList.contains('op')) {
      const box = tg.closest('.quiz'); const u = UNITS.find(x => x.id === box.dataset.unit); const k = +box.dataset.k; const q = u.quiz[k]; const j = +tg.dataset.j;
      const okk = j === q.ok;
      st.quiz[u.id] = st.quiz[u.id] || {}; st.quiz[u.id][k] = okk; save();
      box.classList.add('answered'); $$('.op', box).forEach((b, i) => { if (i === q.ok) b.classList.add('right'); });
      if (!okk) tg.classList.add('wrong');
      return;
    }

    if (tg.dataset.allcheck || tg.dataset.nocheck) {
      const id = tg.dataset.allcheck || tg.dataset.nocheck; const u = UNITS.find(x => x.id === id);
      st.checks[id] = u.temas.map(() => !!tg.dataset.allcheck); save();
      $$(`.check input[data-unit="${id}"]`).forEach(i => { i.checked = !!tg.dataset.allcheck; });
      refreshUnitHead(u); return;
    }

    // Árbol
    if (tg.dataset.tree) { const p = ($('#tree').dataset.path || 'start').split(','); p.push(tg.dataset.tree); renderTree(p); return; }
    if (tg.hasAttribute('data-tree-back')) { const p = $('#tree').dataset.path.split(','); p.pop(); renderTree(p.length ? p : ['start']); return; }
    if (tg.hasAttribute('data-tree-reset')) { renderTree(['start']); return; }

    // Calculadora
    const seg = tg.closest('[data-seg]');
    if (seg && tg.tagName === 'BUTTON') { $$('button', seg).forEach(b => b.setAttribute('aria-pressed', b === tg)); calcRender(); return; }

    // Simulacro
    const t = st.timer;
    if (tg.id === 'tgo' && t) {
      if (t.start) { t.acc += Date.now() - t.start; t.start = null; } else { t.start = Date.now(); }
      save(); rerenderSim(); return;
    }
    if (tg.id === 'tlap' && t) { t.laps.push(elapsed(t)); save(); rerenderSim(); toast('Ejercicio ' + t.laps.length + ' registrado'); return; }
    if (tg.id === 'tend' && t) {
      if (t.start) { t.acc += Date.now() - t.start; t.start = null; }
      t.entregado = true; t.fechaIntento = Date.now();
      const m = MODELOS.find(x => x.id === t.id);
      st.intentos.push({ fecha: t.fechaIntento, modelo: t.id, nombre: t.id === 'libre' ? (st.libreName || 'Parcial propio') : undefined, ms: t.acc, lim: t.dur, laps: t.laps.map((l, i) => l - (t.laps[i - 1] || 0)), ayudas: t.ayudas.length, nota: '' });
      save(); rerenderSim(); toast('Intento guardado'); return;
    }
    if (tg.id === 'treset' && t) {
      if (tg.dataset.confirm !== '1') { tg.dataset.confirm = '1'; tg.textContent = '¿Reiniciar?'; setTimeout(() => { if (tg.isConnected) { tg.dataset.confirm = ''; tg.textContent = '↺'; } }, 2500); return; }
      const id = t.id; st.timer = null; const m = MODELOS.find(x => x.id === id); timerState(id, m ? m.minutos : 120); save(); rerenderSim(); return;
    }
    if (tg.dataset.peek != null && t) {
      const k = +tg.dataset.peek; if (!t.ayudas.includes(k)) t.ayudas.push(k); save();
      const ex = $('#ex' + k); const d = $('details.sol', ex); d.removeAttribute('data-locked'); d.open = true;
      const lk = $('.lock .meta', ex); lk.textContent = 'Resolución vista (ayuda)'; lk.classList.add('warn'); tg.textContent = 'Mostrar';
      math(ex); return;
    }
    if (tg.tagName === 'SUMMARY' && tg.parentElement.hasAttribute('data-locked')) { ev.preventDefault(); toast('Bloqueada hasta entregar'); return; }

    if (tg.dataset.delint) {
      if (tg.dataset.confirm !== '1') { tg.dataset.confirm = '1'; tg.textContent = '¿Seguro?'; return; }
      st.intentos = st.intentos.filter(i => String(i.fecha) !== tg.dataset.delint); save(); route(); return;
    }

    if (tg.id === 'exportBtn') {
      const blob = new Blob([JSON.stringify(st, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'progreso-estadistica.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); return;
    }
    if (tg.id === 'importBtn') { $('#importFile').click(); return; }
  });

  document.addEventListener('change', (ev) => {
    const el = ev.target;
    if (el.matches('.check input')) {
      const id = el.dataset.unit; const u = UNITS.find(x => x.id === id);
      st.checks[id] = st.checks[id] || []; st.checks[id][+el.dataset.k] = el.checked; save(); refreshUnitHead(u);
      if (unitPct(u) === 100 && el.checked) toast('Unidad ' + u.n + ' dominada');
    }
    if (el.dataset.fecha) { st.fechas[el.dataset.fecha] = el.value; save(); route(); }
    if (el.id === 'tdur' && st.timer) { st.timer.dur = +el.value * 60000; save(); rerenderSim(); }
    if (el.id === 'file') showFile(el.files[0]);
    if (el.id === 'importFile') {
      const f = el.files[0]; if (!f) return; const r = new FileReader();
      r.onload = () => { try { const d = JSON.parse(r.result); st = Object.assign({}, DEF, d); save(); route(); toast('Progreso importado'); } catch (e) { toast('Archivo inválido'); } };
      r.readAsText(f);
    }
  });
  document.addEventListener('input', (ev) => {
    const el = ev.target;
    if (el.closest('#calc')) calcRender();
    if (el.id === 'nota' && st.timer) { const it = st.intentos.find(i => i.fecha === st.timer.fechaIntento); if (it) { it.nota = el.value; save(); } }
    if (el.id === 'libreName') { st.libreName = el.value; save(); }
  });
  document.addEventListener('dragover', (e) => { const d = e.target.closest && e.target.closest('#drop'); if (d) { e.preventDefault(); d.classList.add('over'); } });
  document.addEventListener('dragleave', (e) => { const d = e.target.closest && e.target.closest('#drop'); if (d) d.classList.remove('over'); });
  document.addEventListener('drop', (e) => { const d = e.target.closest && e.target.closest('#drop'); if (d) { e.preventDefault(); d.classList.remove('over'); showFile(e.dataTransfer.files[0]); } });

  let lastUrl = null;
  function showFile(f) {
    if (!f) return; if (lastUrl) URL.revokeObjectURL(lastUrl);
    const url = lastUrl = URL.createObjectURL(f); const v = $('#viewer');
    v.innerHTML = `<div class="viewer">${f.type === 'application/pdf' ? `<iframe src="${url}" title="Enunciado"></iframe>` : `<img src="${url}" alt="Enunciado del parcial">`}</div>`;
    if (!$('#libreName').value) { $('#libreName').value = f.name.replace(/\.[^.]+$/, ''); st.libreName = $('#libreName').value; save(); }
  }

  function refreshUnitHead(u) {
    const p = unitPct(u);
    const a = $('#uPct'); if (a) a.innerHTML = p + '<small>%</small>';
    const b = $('.unit-head .prog i'); if (b) b.style.width = p + '%';
    const c = $('#uState'); if (c) c.textContent = stateLabel[unitState(u)];
    updateTop();
  }

  initMenu();
  window.addEventListener('hashchange', route);
  document.addEventListener('DOMContentLoaded', route);
  if (document.readyState !== 'loading') route();
})();
