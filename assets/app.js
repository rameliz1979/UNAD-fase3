(() => {
  'use strict';

  const guide = window.CourseGuide;
  const modules = new Map(guide.modules.map(module => [module.id, module]));
  const allTasks = guide.modules.flatMap(module => module.tasks);
  const taskIds = new Set(allTasks.map(task => task.id));
  const storageKey = 'aula-segura-fase3-v1';
  const main = document.getElementById('contenido');
  const icons = {
    shield: '<path d="m12 3 8 3v6c0 5-5 8-8 9-3-1-8-4-8-9V6z"/><path d="m8 12 3 3 5-6"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
    route: '<circle cx="6" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="M8 5h7a4 4 0 0 1 0 8H9a4 4 0 0 0 0 8h4"/>',
    activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    award: '<circle cx="12" cy="8" r="5"/><path d="m8 12-2 9 6-3 6 3-2-9"/>',
    checklist: '<rect x="5" y="4" width="15" height="17" rx="2"/><path d="M9 4V2h7v2m-7 6 1 1 2-2m2 1h3m-8 6 1 1 2-2m2 1h3"/>',
    book: '<path d="M12 5c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1Zm0 0v15"/>',
    leaf: '<path d="M20 3C10 2 3 7 5 15c8 4 16-2 15-12ZM4 21 15 10"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    moon: '<path d="M20.5 13A8.8 8.8 0 0 1 11 3.5 8.8 8.8 0 1 0 20.5 13Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M6 6a8 8 0 0 1 14 6M4 12a8 8 0 0 0 14 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h3m4 0h3m-10 3h3"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.1"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm0 0v6h6M8 13h8m-8 4h6"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    group: '<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 5"/>'
  };

  const e = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  const icon = name => `<span data-icon="${e(name)}">${svg(name)}</span>`;
  function svg(name) { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name] || icons.file}</svg>`; }
  function fillIcons(root = document) { root.querySelectorAll('[data-icon]:empty').forEach(element => { element.innerHTML = svg(element.dataset.icon); }); }

  function defaults() {
    return { schema: 1, completed: [], notes: {}, answers: {}, settings: { theme: 'light', font: 0, interface: 'enp0s3', group: '' } };
  }
  const validInterface = value => /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,31}$/.test(value);
  function cleanState(value) {
    if (!value || typeof value !== 'object' || value.schema !== 1 || !Array.isArray(value.completed)) throw new Error('Formato del avance guardado no reconocido.');
    const clean = defaults();
    clean.completed = [...new Set(value.completed.filter(id => taskIds.has(id)))];
    for (const id of modules.keys()) if (typeof value.notes?.[id] === 'string') clean.notes[id] = value.notes[id].slice(0, 20000);
    for (const question of guide.questions) if (typeof value.answers?.[question.id] === 'string') clean.answers[question.id] = value.answers[question.id].slice(0, 20000);
    if (value.settings?.theme === 'dark') clean.settings.theme = 'dark';
    if ([0, 1, 2].includes(value.settings?.font)) clean.settings.font = value.settings.font;
    if (typeof value.settings?.interface === 'string' && validInterface(value.settings.interface)) clean.settings.interface = value.settings.interface;
    if (typeof value.settings?.group === 'string' && /^\d{0,4}$/.test(value.settings.group)) clean.settings.group = value.settings.group;
    return clean;
  }

  let storageAvailable = true;
  let state = defaults();
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) state = cleanState(JSON.parse(saved));
  } catch (error) {
    if (error.name === 'SecurityError' || error.name === 'QuotaExceededError') storageAvailable = false;
  }
  let saveTimer;
  let toastTimer;
  let currentLabel = 'Vista general';
  let menuWasOpen = false;

  function saveNow() {
    clearTimeout(saveTimer);
    try { localStorage.setItem(storageKey, JSON.stringify(state)); storageAvailable = true; }
    catch { storageAvailable = false; }
    document.querySelectorAll('[data-save-status]').forEach(element => { element.textContent = storageAvailable ? 'Guardado en este navegador' : 'Guardado solo durante esta sesión'; });
  }
  function save() {
    document.querySelectorAll('[data-save-status]').forEach(element => { element.textContent = 'Guardando…'; });
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 300);
  }
  function toast(message) {
    const element = document.getElementById('toast');
    element.textContent = message;
    element.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { element.hidden = true; }, 4200);
  }

  function source(key, page, label) {
    const document = guide.documents[key];
    const short = { guia: 'Guía', rubrica: 'Rúbrica', anexo: 'Anexo 4' }[key];
    return `<a class="source-link" href="./${encodeURIComponent(document.file)}${page ? `#page=${page}` : ''}" target="_blank" rel="noopener" aria-label="${e(document.name)}${page ? `, página ${page}` : ''}, PDF en una nueva pestaña">${icon('file')}${e(label || `${short}${page ? ` · p. ${page}` : ''}`)}</a>`;
  }
  function heading(eyebrow, title, description, tag = '') {
    return `<div class="page-heading"><div><span class="eyebrow">${eyebrow}</span><h1>${title}</h1>${description ? `<p>${description}</p>` : ''}</div>${tag ? `<span class="heading-tag">${icon('group')}${tag}</span>` : ''}</div>`;
  }
  function notice(text, type = '') { return `<div class="notice ${type}">${icon('info')}<p>${text}</p></div>`; }
  function completedFor(ids) { return ids.flatMap(id => modules.get(id).tasks).filter(task => state.completed.includes(task.id)).length; }
  function totalFor(ids) { return ids.reduce((count, id) => count + modules.get(id).tasks.length, 0); }
  function nextModule() { return guide.modules.find(module => module.tasks.some(task => !state.completed.includes(task.id))); }
  function groupFilename() { return `fase 3 - grupo_${state.settings.group || 'xx'}.pdf`; }
  function captureCommand(part) { return `sudo tcpdump -i ${state.settings.interface} -s 0 -w ${part}dump.pcap`; }
  function updateCommands() { document.querySelectorAll('[data-capture]').forEach(element => { element.textContent = captureCommand(element.dataset.capture); }); }

  function updateProgress() {
    const count = state.completed.length;
    const percentage = Math.round(count / allTasks.length * 100);
    document.getElementById('sidebar-percentage').textContent = `${percentage} %`;
    const progress = document.getElementById('sidebar-progress');
    progress.value = percentage;
    progress.textContent = `${percentage} %`;
    document.getElementById('sidebar-completed').textContent = `${count} de ${allTasks.length} tareas completadas`;
    document.querySelectorAll('[data-module-count]').forEach(element => {
      const ids = element.dataset.moduleCount.split(',');
      element.textContent = `${completedFor(ids)} / ${totalFor(ids)}`;
    });
    document.querySelectorAll('[data-continue]').forEach(element => {
      const next = nextModule();
      element.href = `#${next?.route || 'entrega'}`;
      element.innerHTML = `${icon(next ? 'route' : 'check')}${count === 0 ? 'Empezar mi recorrido' : next ? 'Continuar mi recorrido' : 'Revisar mi entrega'}`;
    });
  }

  function notes(moduleId) {
    return `<section class="card notes-card" aria-label="Notas personales"><div class="notes-topline"><label class="field-label" for="notes-${moduleId}">Tu espacio de notas</label><span class="save-status" data-save-status>${storageAvailable ? 'Guardado en este navegador' : 'Guardado solo durante esta sesión'}</span></div><textarea id="notes-${moduleId}" data-note="${moduleId}" maxlength="20000" rows="4" placeholder="Anota fuentes, evidencias que te faltan o acuerdos del grupo…">${e(state.notes[moduleId] || '')}</textarea><p class="field-help">Estas notas son personales y se conservan en este navegador.</p></section>`;
  }

  function tasks(moduleId) {
    const module = modules.get(moduleId);
    return `<ol class="tasks" aria-label="Pasos de ${e(module.short)}">${module.tasks.map((task, index) => `<li class="task-item${state.completed.includes(task.id) ? ' is-complete' : ''}" id="${task.id}"><div class="task-heading"><input type="checkbox" id="check-${task.id}" data-task="${task.id}" ${state.completed.includes(task.id) ? 'checked' : ''}><h3><label for="check-${task.id}"><span class="task-index">PASO ${index + 1} DE ${module.tasks.length}</span>${task.title}</label></h3></div><div class="task-body">${task.body}<div class="evidence-box"><strong>QUÉ DEBES GUARDAR</strong>${task.evidence}</div><div class="task-source">${source(module.document, task.page || module.page)}</div></div></li>`).join('')}</ol>`;
  }

  function moduleHeader(module) {
    return `<div class="module-topline"><span class="pill">${icon(module.icon)}${module.id === 'entrega' ? 'Trabajo grupal' : 'Aporte individual'}</span><span class="muted" style="font-size:.8rem">Tareas: <strong data-module-count="${module.id}"></strong></span>${module.points ? `<span class="muted" style="font-size:.8rem">Hasta ${module.points} puntos</span>` : ''}${source(module.document, module.page)}</div>`;
  }

  function dashboard() {
    const stages = [
      { ids: ['vulnerabilidades'], number: 1, title: 'Analiza las vulnerabilidades', description: '5 hallazgos por integrante · impacto, CVE y probabilidad', route: 'ruta/vulnerabilidades' },
      { ids: ['estrategias'], number: 2, title: 'Fundamenta tus estrategias', description: '5 recomendaciones por integrante · referentes y propósito', route: 'ruta/estrategias' },
      { ids: ['controles'], number: 3, title: 'Propón los controles técnicos', description: '5 controles por integrante · requisitos y adopción', route: 'ruta/controles' },
      { ids: ['http', 'https'], number: 4, title: 'Explora el tráfico con Wireshark', description: '2 capturas en la misma VM · 6 preguntas por responder', route: 'laboratorio/http' },
      { ids: ['entrega'], number: 5, title: 'Consolida y prepara la entrega', description: 'Un PDF grupal · presentación APA 7', route: 'entrega' }
    ];
    return `${heading('TU RUTA DE APRENDIZAJE', 'Un paso más cerca de una infraestructura segura.', 'Organiza la Fase 3 y transforma los hallazgos de TecnoSYS en propuestas de protección.', 'Actividad colaborativa')}
      <section class="hero" aria-label="Comienza tu recorrido"><div><span class="eyebrow">FASE 3 · MITIGACIÓN Y PROTECCIÓN</span><h2>De los riesgos<br>a la <em>protección.</em></h2><p>Tres documentos, un recorrido claro. Descubre qué hacer, qué evidencia guardar y cómo preparar tu entrega, a tu ritmo.</p><a class="button" href="#preparacion" data-continue>${icon('route')}Empezar mi recorrido</a></div><div class="hero-visual" aria-label="Una VM para las dos partes del laboratorio"><div class="vm-mini"><span class="mini-icon">${icon('monitor')}</span><strong>Un entorno, dos capturas</strong><small>CyberOps Workstation</small><div class="protocol-line"><span>HTTP</span><i></i>${icon('shield')}<i></i><span>HTTPS</span></div></div><small>La misma VM durante toda la práctica</small></div></section>
      <div class="stats-grid"><div class="stat-card"><span class="stat-icon">${icon('monitor')}</span><div><strong>1 VM</strong><small>por integrante</small></div></div><div class="stat-card"><span class="stat-icon blue">${icon('clock')}</span><div><strong>12,8 h</strong><small>trabajo individual</small></div></div><div class="stat-card"><span class="stat-icon purple">${icon('award')}</span><div><strong>100 puntos</strong><small>en 5 criterios</small></div></div><div class="stat-card"><span class="stat-icon amber">${icon('calendar')}</span><div><strong>21 dic. 2026</strong><small>fecha de entrega</small></div></div></div>
      <div class="content-columns"><section><div class="section-heading"><h2>Tu camino, en cinco etapas</h2><span>Marca tu avance</span></div><div class="stage-list">${stages.map(stage => `<a class="stage-card" href="#${stage.route}"><span class="stage-number">${stage.number}</span><div class="stage-copy"><h3>${stage.title}</h3><p>${stage.description}</p></div><span class="stage-count" aria-label="Tareas completadas" data-module-count="${stage.ids.join(',')}"></span></a>`).join('')}</div><p class="reading-note">${icon('lock')}Tu avance y tus notas se guardan en este navegador. No se comparten con el grupo.</p></section>
      <aside><div class="card soft-card"><div class="card-header">${icon('leaf')}<h3>Primero, prepara el terreno</h3></div><p>Ten a mano el caso de TecnoSYS y el consolidado de la fase 2. Son la base de tus decisiones.</p><a href="#preparacion" class="button subtle">Revisar lo que necesito</a></div><div class="card"><div class="card-header">${icon('book')}<h3>Tus tres documentos</h3></div><ul class="mini-list"><li>${icon('check')}Guía: qué desarrollar.</li><li>${icon('check')}Anexo 4: cómo hacer la práctica.</li><li>${icon('check')}Rúbrica: qué se evaluará.</li></ul><a href="#documentos" class="button subtle">Consultar los PDF</a></div></aside></div>`;
  }

  function preparation() {
    const module = modules.get('preparacion');
    return `${heading('PREPARA TU ENTORNO', 'Todo empieza con una sola VM.', 'Qué necesitas, dónde vas a trabajar y cómo organizar tus aportes.')}
      <section class="vm-feature"><div class="vm-amount"><strong>1</strong><span>máquina virtual<br><strong>por integrante</strong></span></div><div><h2>CyberOps Workstation</h2><p>Reutiliza la VM instalada en la fase 2. Dentro de ella ejecutarás tcpdump, abrirás el navegador y analizarás las dos capturas con Wireshark.</p><p><strong>HTTP y HTTPS se trabajan en la misma VM, uno después del otro.</strong> Los documentos no solicitan una segunda VM ni un servidor virtual adicional.</p>${source('guia', 4)} &nbsp; ${source('anexo', 2)}</div></section>
      <div class="environment" aria-label="Entorno de la práctica"><div class="environment-node">${icon('monitor')}<h3>Tu equipo físico</h3><p>Ejecuta la máquina virtual</p></div><span class="environment-line" aria-hidden="true"></span><div class="environment-node primary">${icon('shield')}<h3>1 VM CyberOps</h3><p>Linux · tcpdump · Wireshark<br>Navegador · dos archivos PCAP</p></div><span class="environment-line" aria-hidden="true"></span><div class="environment-node">${icon('globe')}<h3>Internet</h3><p>Sitio HTTP del anexo<br>NetAcad para HTTPS</p></div></div>
      <div class="requirements"><div class="card requirement-card"><h3>En tu entorno de trabajo</h3><ul><li>VM CyberOps Workstation de la fase 2.</li><li>Conexión a Internet y cuenta de NetAcad.</li><li>Usuario de la VM: <code>analyst</code>.</li><li>Contraseña de laboratorio: <code>cyberops</code>.</li></ul></div><div class="card requirement-card"><h3>En el trabajo de grupo</h3><ul><li>Cada persona desarrolla su propia práctica.</li><li>Los aportes se integran en un solo PDF.</li><li>Acuerden quién integra, revisa y entrega.</li><li>RAM, CPU y disco mínimos no se especifican en estos tres documentos; consulta el material de instalación de la fase 2.</li></ul></div></div>
      ${notice('<strong>Faltan dos insumos en esta carpeta:</strong> el caso completo de TecnoSYS y los hallazgos de la fase 2. Recupéralos en el curso antes de seleccionar vulnerabilidades. No es necesario crear otra VM para completar esos análisis.', 'amber')}
      <div class="section-heading section-space"><h2>Tu lista de preparación</h2><span data-module-count="preparacion"></span></div>${tasks('preparacion')}${notes('preparacion')}
      <div class="button-row section-space"><a class="button" href="#ruta/vulnerabilidades">${icon('route')}Ir al primer análisis</a><a class="button secondary" href="#laboratorio/http">Ver el laboratorio</a></div>`;
  }

  function analysisRoute(moduleId) {
    const module = modules.get(moduleId);
    const next = { vulnerabilidades: ['ruta/estrategias', 'Continuar con estrategias'], estrategias: ['ruta/controles', 'Continuar con controles'], controles: ['laboratorio/http', 'Continuar con el laboratorio'] }[moduleId];
    return `${heading(`PASO ${module.number} DE LA GUÍA`, module.name, module.intro)}
      <nav class="tabbar" aria-label="Etapas de análisis y diseño">${['vulnerabilidades', 'estrategias', 'controles'].map(id => `<a href="#ruta/${id}" ${moduleId === id ? 'aria-current="page"' : ''}>${modules.get(id).number}. ${modules.get(id).short}</a>`).join('')}</nav>
      ${moduleHeader(module)}${notice(`<strong>Al terminar:</strong> ${module.result}`)}
      ${tasks(moduleId)}
      ${notes(moduleId)}<div class="button-row section-space"><a class="button" href="#${next[0]}">${next[1]}</a><a class="button secondary" href="#rubrica">Revisar la rúbrica</a></div>`;
  }

  function laboratory(part) {
    const questions = part === 'preguntas';
    const module = modules.get(questions ? 'http' : part);
    return `${heading('PASO 4 DE LA GUÍA · ANEXO 4', questions ? 'Lo que observaste también cuenta.' : 'Abre Wireshark. Sigue el tráfico.', questions ? 'Responde con tus resultados y relaciona las reflexiones con el caso de TecnoSYS.' : 'Dos capturas, una sola VM. Completa HTTP y después HTTPS para comparar tus observaciones.')}
      <nav class="tabbar" aria-label="Partes del laboratorio">${[['http', 'Parte 1 · HTTP'], ['https', 'Parte 2 · HTTPS'], ['preguntas', 'Las 6 preguntas']].map(([id, label]) => `<a href="#laboratorio/${id}" ${part === id ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
      ${questions ? questionForm() : `${moduleHeader(module)}<div class="interface-field"><label for="capture-interface">Interfaz de tu VM</label><input class="text-input" id="capture-interface" value="${e(state.settings.interface)}" maxlength="32" spellcheck="false" autocomplete="off" aria-describedby="interface-help"><small id="interface-help">Compruébala con <code>ip address</code>. Los comandos se ajustan al nombre válido que escribas.</small></div>
      ${notice(`<strong>${part === 'http' ? 'Primera captura' : 'Segunda captura'}:</strong> ${module.result} ${part === 'http' ? 'Trabaja en la VM preparada en la fase 2.' : 'Continúa en la misma CyberOps Workstation; no necesitas otra VM.'}`)}${tasks(part)}${notes(part)}
      <div class="button-row section-space"><a class="button" href="#laboratorio/${part === 'http' ? 'https' : 'preguntas'}">${part === 'http' ? 'Continuar con HTTPS' : 'Escribir mis respuestas'}</a><a class="button secondary" href="#preparacion">Revisar el entorno</a></div>`}`;
  }

  function questionForm() {
    return `${notice('<strong>Tu borrador personal.</strong> Escribe aquí tus observaciones y después intégralas con las imágenes al informe. Las respuestas se guardan automáticamente en este navegador.')}
      ${guide.questions.map((question, index) => `<section class="card question-card"><div class="flex-between question-meta"><span class="pill">${question.part} · Pregunta ${index + 1}</span>${source('anexo', question.page)}</div><label for="answer-${question.id}">${question.label}</label><p class="field-help" id="help-${question.id}">${question.hint}</p><textarea id="answer-${question.id}" data-answer="${question.id}" maxlength="20000" rows="5" aria-describedby="help-${question.id}" placeholder="Escribe lo que observaste y cómo lo sustentas…">${e(state.answers[question.id] || '')}</textarea></section>`).join('')}
      <p class="save-status" data-save-status>${storageAvailable ? 'Guardado en este navegador' : 'Guardado solo durante esta sesión'}</p><div class="button-row section-space"><a class="button" href="#entrega">Preparar la entrega grupal</a></div>`;
  }

  function rubric() {
    return `${heading('CONOCE LOS CRITERIOS', 'Que cada aporte tenga fundamento.', 'La actividad vale 100 puntos. Usa estos criterios para revisar el contenido antes de cerrar el documento.')}
      <div class="rubric-layout"><section aria-label="Criterios de evaluación">${guide.rubric.map((criterion, index) => `<details class="rubric-item" ${index === 0 ? 'open' : ''}><summary><span class="points-badge"><strong>${criterion.points}</strong><small>puntos</small></span><span class="rubric-title">${criterion.name}</span>${icon('chevron')}</summary><div class="rubric-detail"><h3>Nivel alto · ${criterion.range} puntos</h3><p>${criterion.high}</p><div class="evidence-box"><strong>ANTES DE DARLO POR TERMINADO</strong>${criterion.review}</div><div class="other-levels"><p class="muted">${criterion.medium}</p><p class="muted">${criterion.low}</p><p class="muted">0 puntos: no presentado o sin participación/evidencia, según el criterio.</p></div><div class="button-row"><a class="button secondary" href="#${criterion.route}">Revisar esta actividad</a>${source('rubrica', criterion.page)}</div></div></details>`).join('')}</section><aside class="card rubric-total"><span class="eyebrow">VALOR DE LA ACTIVIDAD</span><div class="score-total">100</div><p>puntos en cinco criterios</p><div class="score-distribution" aria-hidden="true">${guide.rubric.map(item => `<span style="width:${item.points}%"></span>`).join('')}</div><p>El análisis aporta 25 puntos; las estrategias, controles y laboratorio, 20 cada uno; APA 7 aporta 15.</p></aside></div>
      ${notice('Marcar tareas te ayuda a organizarte. La aplicación no calcula una nota ni reemplaza la evaluación del docente.')}`;
  }

  function delivery() {
    const outline = [
      ['Portada', 'Curso, fase, grupo, tutor, fecha y autores que participaron.'],
      ['Introducción', 'Contexto de TecnoSYS y alcance de esta fase.'],
      ['Objetivos', 'Objetivo general y objetivos específicos.'],
      ['Desarrollo', 'Vulnerabilidades, estrategias, controles y prácticas individuales de Wireshark.'],
      ['Conclusiones', 'Sustentadas en el análisis y en las observaciones del laboratorio.'],
      ['Referencias', 'Fuentes citadas y presentadas según APA 7.'],
      ['Anexos, si se necesitan', 'Evidencias adicionales que conserven la legibilidad.']
    ];
    return `${heading('PASO 5 DE LA GUÍA', 'Un solo documento. El trabajo de todos.', 'Reúne los aportes, revisa la presentación y deja lista la entrega grupal antes del 21 de diciembre de 2026.')}
      ${moduleHeader(modules.get('entrega'))}
      <div class="content-columns"><div><section class="card filename-card"><h2>El nombre de tu entrega</h2><label class="field-label" for="group-number">Número de grupo</label><input class="text-input" id="group-number" inputmode="numeric" maxlength="4" placeholder="Ej. 12" value="${e(state.settings.group)}" autocomplete="off" aria-describedby="group-help"><p class="field-help" id="group-help">Escribe el número que te corresponde en el curso.</p><div class="code-block"><code data-filename>${e(groupFilename())}</code><button class="copy-button" data-copy-filename aria-label="Copiar nombre del archivo de entrega">Copiar</button></div></section>${tasks('entrega')}</div>
      <aside><section class="card"><h2>Estructura del PDF</h2><ol class="report-outline">${outline.map(([title, text]) => `<li><div><strong>${title}</strong><small>${text}</small></div></li>`).join('')}</ol>${source('guia', 5)}</section><section class="card soft-card"><div class="card-header">${icon('calendar')}<h3>Fecha de cierre</h3></div><h2>21 de diciembre de 2026</h2><p>Confirma la hora exacta en el campus. Un integrante realiza el envío y conserva el comprobante.</p></section></aside></div>
      ${notes('entrega')}<div class="button-row section-space"><a class="button" href="#rubrica">${icon('award')}Revisar los cinco criterios</a></div>`;
  }

  function documents() {
    return `${heading('TUS DOCUMENTOS DE CONSULTA', 'El material, siempre a mano.', 'Consulta los documentos originales y organiza tu trabajo con el cronograma sugerido.')}
      <section class="resources-grid" aria-label="Los tres PDF originales">${Object.values(guide.documents).map(document => `<article class="card resource-card"><span class="resource-icon ${document.color === 'green' ? '' : document.color}">${icon(document.icon)}</span><h2>${document.name}</h2><span class="resource-meta">PDF · ${document.pages} páginas · ${document.subtitle}</span><p>${document.description}</p><div class="button-row"><a class="button secondary" href="./${encodeURIComponent(document.file)}" target="_blank" rel="noopener" aria-label="Abrir ${e(document.name)}, PDF en una nueva pestaña">Consultar PDF</a></div></article>`).join('')}</section>
      <div class="content-columns section-space"><section class="card"><h2>Qué consultar en cada documento</h2><ul class="mini-list"><li>${icon('book')}<div><strong>Guía de aprendizaje</strong><p>Comprueba los mínimos individuales, las cinco etapas y los requisitos del informe grupal.</p></div></li><li>${icon('activity')}<div><strong>Anexo 4</strong><p>Sigue ambas capturas en la misma VM y responde las seis preguntas con evidencia propia.</p></div></li><li>${icon('award')}<div><strong>Rúbrica de evaluación</strong><p>Revisa la calidad de los aportes y los cinco criterios que suman 100 puntos.</p></div></li></ul></section>
      <section class="card"><h2>Un ritmo de trabajo sugerido</h2><p>Distribución propuesta de 12,8 horas por estudiante. Puedes adaptarla a los acuerdos del grupo.</p><div class="timeline">${guide.timeline.map(([date, name, hours]) => `<div class="timeline-row"><span>${date}</span><span>${name}</span><span>${hours}</span></div>`).join('')}</div><p class="field-help">Fechas de 2026. La guía fija el periodo del 24 de noviembre al 21 de diciembre; esta distribución es una propuesta del plan.</p></section></div>
      <section class="card progress-settings section-space"><div class="card-header">${icon('lock')}<h2>Tu avance personal</h2></div><p>Las tareas, notas y respuestas se guardan automáticamente en este navegador. Este espacio es personal; los aportes del grupo se consolidan en el informe académico.</p><div class="button-row"><button class="button subtle" id="reset-button">Borrar mi avance</button></div></section>
      <section class="card section-space"><h2>Detalles que conviene revisar</h2><ul class="mini-list"><li>${icon('check')}Los comandos usan guiones normales y la interfaz que indiques en el laboratorio.</li><li>${icon('check')}La fecha de 2020 del anexo es un ejemplo; revisa la fecha actual de tu VM.</li><li>${icon('check')}Los nombres SSL/TLS pueden variar según la versión de Wireshark.</li><li>${icon('check')}La guía conserva un texto de plantilla en la página 7; sus instrucciones explícitas y la rúbrica exigen APA 7.</li></ul></section>`;
  }

  function applyPreferences() {
    document.documentElement.dataset.theme = state.settings.theme;
    document.documentElement.dataset.font = ['normal', 'large', 'extra'][state.settings.font];
    const dark = state.settings.theme === 'dark';
    const theme = document.getElementById('theme-toggle');
    theme.innerHTML = icon(dark ? 'sun' : 'moon');
    theme.setAttribute('aria-label', dark ? 'Activar tema claro' : 'Activar tema oscuro');
    theme.setAttribute('aria-pressed', String(dark));
    const font = document.getElementById('font-toggle');
    font.setAttribute('aria-pressed', String(state.settings.font > 0));
    font.setAttribute('aria-label', ['Texto de 18 píxeles. Ampliar a 20 píxeles', 'Texto de 20 píxeles. Ampliar a 22 píxeles', 'Texto de 22 píxeles. Volver a 18 píxeles'][state.settings.font]);
    document.querySelector('meta[name="theme-color"]').content = dark ? '#15211f' : '#f3f6f5';
  }

  function setMenu(open, restoreFocus = true) {
    const sidebar = document.getElementById('sidebar');
    const button = document.getElementById('menu-toggle');
    sidebar.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    document.getElementById('sidebar-backdrop').hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) sidebar.querySelector('a').focus();
    else if (menuWasOpen && restoreFocus) button.focus();
    menuWasOpen = open;
  }

  function render(moveFocus = true) {
    const path = (location.hash.slice(1) || 'inicio').split('/');
    const section = path[0];
    let html;
    if (section === 'inicio') { html = dashboard(); currentLabel = 'Vista general'; }
    else if (section === 'preparacion') { html = preparation(); currentLabel = 'Antes de empezar'; }
    else if (section === 'ruta' && ['vulnerabilidades', 'estrategias', 'controles'].includes(path[1] || 'vulnerabilidades')) { html = analysisRoute(path[1] || 'vulnerabilidades'); currentLabel = 'Paso a paso'; }
    else if (section === 'laboratorio' && ['http', 'https', 'preguntas'].includes(path[1] || 'http')) { html = laboratory(path[1] || 'http'); currentLabel = 'Laboratorio Wireshark'; }
    else if (section === 'rubrica') { html = rubric(); currentLabel = 'Rúbrica de evaluación'; }
    else if (section === 'entrega') { html = delivery(); currentLabel = 'Preparar la entrega'; }
    else if (section === 'documentos') { html = documents(); currentLabel = 'Documentos y recursos'; }
    else { html = `${heading('SIGUE TU RECORRIDO', 'Esta sección no está en la guía.', 'Puedes volver al inicio y elegir la actividad que necesitas.')}<a href="#inicio" class="button">Volver al inicio</a>`; currentLabel = 'Sección no encontrada'; }
    main.innerHTML = html;
    document.getElementById('current-section').textContent = currentLabel;
    document.title = `${currentLabel} · Aula Segura`;
    document.querySelectorAll('[data-nav]').forEach(link => {
      if (link.dataset.nav === section) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    fillIcons(main);
    updateCommands();
    updateProgress();
    setMenu(false, false);
    closeSearch();
    if (moveFocus) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
  }

  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const searchItems = guide.modules.flatMap(module => module.tasks.map(task => ({ title: task.title, text: task.body.replace(/<[^>]*>/g, ' '), section: module.name, route: module.route })));
  searchItems.push(
    { title: '¿Cuántas máquinas virtuales necesito?', text: 'Una sola VM CyberOps Workstation por integrante, reutilizada para HTTP y HTTPS. Recursos RAM CPU disco.', section: 'Antes de empezar', route: 'preparacion' },
    { title: 'Las seis preguntas del laboratorio', text: 'Preguntas respuestas reflexión URL datos cifrados ventajas HTTPS confianza sitios web', section: 'Laboratorio', route: 'laboratorio/preguntas' },
    { title: 'Rúbrica y distribución de los 100 puntos', text: 'Criterios evaluación niveles alto medio bajo APA 7', section: 'Evaluación', route: 'rubrica' },
    { title: 'Documentos y cronograma', text: 'PDF fuentes plan cronograma notas avance personal', section: 'Recursos', route: 'documentos' }
  );
  function closeSearch() {
    document.getElementById('search-results').hidden = true;
    document.getElementById('global-search').setAttribute('aria-expanded', 'false');
  }
  function search(query) {
    const results = document.getElementById('search-results');
    const tokens = normalize(query.trim()).split(/\s+/).filter(Boolean);
    if (!tokens.length) { closeSearch(); return; }
    const matches = searchItems.filter(item => tokens.every(token => normalize(`${item.title} ${item.text}`).includes(token))).slice(0, 7);
    results.innerHTML = matches.length ? matches.map(item => `<a href="#${item.route}"><strong>${e(item.title)}</strong><small>${e(item.section)}</small></a>`).join('') : '<p>No encontramos ese término. Prueba con “VM”, “CVE”, “POST” o “APA”.</p>';
    results.hidden = false;
    document.getElementById('global-search').setAttribute('aria-expanded', 'true');
  }

  async function copyText(text) {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Usar copia local');
      await navigator.clipboard.writeText(text);
    } catch {
      const temporary = document.createElement('textarea');
      temporary.value = text;
      temporary.setAttribute('aria-label', 'Texto para copiar');
      temporary.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
      document.body.appendChild(temporary);
      temporary.select();
      const copied = document.execCommand('copy');
      temporary.remove();
      if (!copied) { toast('Selecciona el texto del bloque y cópialo con Ctrl+C.'); return; }
    }
    toast('Texto copiado.');
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button?.matches('[data-copy], [data-copy-capture], [data-copy-filename]')) {
      const text = button.hasAttribute('data-copy-filename') ? groupFilename() : button.dataset.copyCapture ? captureCommand(button.dataset.copyCapture) : button.dataset.copy;
      copyText(text);
    }
    if (button?.id === 'theme-toggle') { state.settings.theme = state.settings.theme === 'light' ? 'dark' : 'light'; applyPreferences(); save(); }
    if (button?.id === 'font-toggle') { state.settings.font = (state.settings.font + 1) % 3; applyPreferences(); save(); toast(['Tamaño de texto: 18 píxeles.', 'Tamaño de texto: 20 píxeles.', 'Tamaño de texto: 22 píxeles.'][state.settings.font]); }
    if (button?.id === 'menu-toggle') setMenu(!document.getElementById('sidebar').classList.contains('is-open'));
    if (button?.id === 'sidebar-backdrop' || button?.id === 'close-menu') setMenu(false);
    if (button?.id === 'reset-button') document.getElementById('reset-dialog').showModal();
    if (button?.id === 'cancel-reset') document.getElementById('reset-dialog').close();
    if (button?.id === 'confirm-reset') {
      const settings = { ...state.settings };
      state = defaults();
      state.settings = settings;
      saveNow();
      document.getElementById('reset-dialog').close();
      render(false);
      toast('Tu avance se ha borrado. Las preferencias de lectura se conservaron.');
      document.getElementById('reset-button')?.focus();
    }
    if (!event.target.closest('.search-wrap')) closeSearch();
    if (event.target.closest('#search-results a')) { closeSearch(); document.getElementById('global-search').value = ''; }
    if (event.target.closest('#sidebar a') && matchMedia('(max-width: 760px)').matches) setMenu(false, false);
  });

  document.addEventListener('input', event => {
    const input = event.target;
    if (input.dataset.note) { state.notes[input.dataset.note] = input.value.slice(0, 20000); save(); }
    if (input.dataset.answer) { state.answers[input.dataset.answer] = input.value.slice(0, 20000); save(); }
    if (input.id === 'global-search') search(input.value);
    if (input.id === 'capture-interface') {
      const valid = validInterface(input.value);
      input.setAttribute('aria-invalid', String(!valid));
      input.setCustomValidity(valid ? '' : 'Escribe el nombre de una interfaz, sin espacios, como enp0s3 o eth0.');
      if (valid) { state.settings.interface = input.value; updateCommands(); save(); }
    }
    if (input.id === 'group-number') {
      input.value = input.value.replace(/\D/g, '').slice(0, 4);
      state.settings.group = input.value;
      document.querySelectorAll('[data-filename]').forEach(element => { element.textContent = groupFilename(); });
      save();
    }
  });

  document.addEventListener('change', event => {
    const input = event.target;
    if (input.dataset.task) {
      const selected = new Set(state.completed);
      if (input.checked) selected.add(input.dataset.task); else selected.delete(input.dataset.task);
      state.completed = [...selected];
      input.closest('.task-item').classList.toggle('is-complete', input.checked);
      updateProgress();
      save();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') { closeSearch(); if (menuWasOpen) setMenu(false); }
    if (event.key === 'ArrowDown' && event.target.id === 'global-search') { const first = document.querySelector('#search-results:not([hidden]) a'); if (first) { event.preventDefault(); first.focus(); } }
    if (event.key === 'Tab' && menuWasOpen) {
      const links = [...document.querySelectorAll('#sidebar a, #sidebar button')].filter(element => element.getClientRects().length);
      const first = links[0];
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('hashchange', () => render());
  window.addEventListener('pagehide', saveNow);
  window.addEventListener('resize', () => { if (menuWasOpen && !matchMedia('(max-width: 760px)').matches) setMenu(false, false); });
  fillIcons();
  applyPreferences();
  render(false);
  if (!storageAvailable) toast('El navegador no permite guardar el avance. Tus cambios se conservarán solo durante esta sesión.');
})();
