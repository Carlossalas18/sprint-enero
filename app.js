(() => {
  const STORAGE_KEY = 'sprint_enero_data_v2';

  // Días festivos no laborables (excluidos de días útiles y marcados como DESCANSO)
  const HOLIDAYS = new Set([
    '2026-12-24',
    '2026-12-25',
    '2026-12-31',
    '2027-01-01',
    '2027-01-06'
  ]);

  const DEFAULT_DATA = {
    desoReviewStatus: 'pending', // 'pending' | 'pass' | 'fail'
    subjects: [
      {
        id: 'MP',
        name: 'Metodología de la Programación',
        color: '#A855F7',
        tagText: 'Práctica en junio • Solo Teoría ahora',
        tagStyle: 'critical',
        focus: 'Detectar errores en bloques de código y justificar por qué',
        examDate: '2027-01-12',
        blocks: ['Supervivencia de Examen'],
        topics: [
          { id: 'mp-1', block: 'Supervivencia de Examen', title: 'Fundamentos y sintaxis clave', status: 'pendiente' },
          { id: 'mp-2', block: 'Supervivencia de Examen', title: 'Errores típicos de punteros/memoria', status: 'pendiente' },
          { id: 'mp-3', block: 'Supervivencia de Examen', title: 'Errores de compilación vs ejecución', status: 'pendiente' },
          { id: 'mp-4', block: 'Supervivencia de Examen', title: 'Depuración de bloques de código de examen (1 al 5)', status: 'pendiente' },
          { id: 'mp-5', block: 'Supervivencia de Examen', title: 'Repaso rápido de teoría tipo test', status: 'pendiente' }
        ]
      },
      {
        id: 'DDSI',
        name: 'Diseño y Desarrollo de Sistemas de Información',
        color: '#10B981',
        tagText: 'Sin empezar en el cuatri • Prioridad alta',
        tagStyle: 'critical',
        focus: 'Entrega práctica + modificación examen + Teoría/Diagramas',
        examDate: '2027-01-13',
        blocks: ['Práctica', 'Teoría', 'Problemas'],
        topics: [
          { id: 'ddsi-p1', block: 'Práctica', title: 'Terminar práctica para entregar', status: 'pendiente' },
          { id: 'ddsi-p2', block: 'Práctica', title: 'Preparar posibles modificaciones para examen práctico', status: 'pendiente' },
          { id: 'ddsi-t1', block: 'Teoría', title: 'Tema 1', status: 'pendiente' },
          { id: 'ddsi-t2', block: 'Teoría', title: 'Tema 2 - Bloque 1', status: 'pendiente' },
          { id: 'ddsi-t3', block: 'Teoría', title: 'Tema 2 - Bloque 2', status: 'pendiente' },
          { id: 'ddsi-t4', block: 'Teoría', title: 'Tema 2 - Bloque 3', status: 'pendiente' },
          { id: 'ddsi-t5', block: 'Teoría', title: 'Tema 2 - Bloque 4', status: 'pendiente' },
          { id: 'ddsi-t6', block: 'Teoría', title: 'Tema 2 - Bloque 5', status: 'pendiente' },
          { id: 'ddsi-t7', block: 'Teoría', title: 'Tema 3', status: 'pendiente' },
          { id: 'ddsi-pr1', block: 'Problemas', title: 'Problemas y ejercicios de diagramas', status: 'pendiente' }
        ]
      },
      {
        id: 'EC',
        name: 'Estructura de Computadores',
        color: '#3B82F6',
        tagText: 'Prácticas convalidadas OK',
        tagStyle: 'ok',
        focus: 'Test + Problemas',
        examDate: '2027-01-20',
        blocks: ['Teoría y Problemas', 'Exámenes de años anteriores'],
        topics: [
          { id: 'ec-1', block: 'Teoría y Problemas', title: 'Tema 1: Introducción a la arquitectura Von Neumann', status: 'pendiente' },
          { id: 'ec-2', block: 'Teoría y Problemas', title: 'Tema 2: Representación de la información', status: 'pendiente' },
          { id: 'ec-3', block: 'Teoría y Problemas', title: 'Tema 3: Almacenamiento de la información', status: 'pendiente' },
          { id: 'ec-4', block: 'Teoría y Problemas', title: 'Tema 4: Operaciones con los datos', status: 'pendiente' },
          { id: 'ec-5', block: 'Teoría y Problemas', title: 'Tema 5: Control en el sistema computador', status: 'pendiente' },
          { id: 'ec-6', block: 'Teoría y Problemas', title: 'Tema 6: Comunicación con el exterior', status: 'pendiente' },
          { id: 'ec-ex1', block: 'Exámenes de años anteriores', title: 'Exámenes de años anteriores', status: 'pendiente' }
        ]
      },
      {
        id: 'FE',
        name: 'Fundamentos de Electrónica',
        color: '#F59E0B',
        tagText: 'Prácticas convalidadas OK',
        tagStyle: 'ok',
        focus: 'Test + Problemas desde exámenes anteriores de Moodle',
        examDate: '2027-01-21',
        blocks: ['Temario', 'Exámenes de años anteriores (Moodle)'],
        topics: [
          { id: 'fe-1', block: 'Temario', title: 'Tema 1: Teoría básica de circuitos y sistemas de instrumentación', status: 'pendiente' },
          { id: 'fe-2', block: 'Temario', title: 'Tema 2: Diodos', status: 'pendiente' },
          { id: 'fe-3', block: 'Temario', title: 'Tema 3: Transistores y familias lógicas', status: 'pendiente' },
          { id: 'fe-4', block: 'Temario', title: 'Tema 4: Amplificadores operacionales', status: 'pendiente' },
          { id: 'fe-ex1', block: 'Exámenes de años anteriores (Moodle)', title: 'Examen 2023', status: 'pendiente' },
          { id: 'fe-ex2', block: 'Exámenes de años anteriores (Moodle)', title: 'Examen 2024', status: 'pendiente' },
          { id: 'fe-ex3', block: 'Exámenes de años anteriores (Moodle)', title: 'Examen 2025', status: 'pendiente' },
          { id: 'fe-ex4', block: 'Exámenes de años anteriores (Moodle)', title: 'Simulacro final', status: 'pendiente' }
        ]
      },
      {
        id: 'DESO',
        name: 'Diseño y Estructura de Sistemas Operativos',
        color: '#EF4444',
        tagText: 'Segundo parcial',
        tagStyle: 'warn',
        focus: 'Test de todos los temas + Problemas T4 y T5',
        examDate: '2027-01-22',
        blocks: ['Teoría (Tipo Test con Gemini)', 'Problemas'],
        topics: [
          { id: 'deso-t1', block: 'Teoría (Tipo Test con Gemini)', title: 'T1', status: 'pendiente' },
          { id: 'deso-t2', block: 'Teoría (Tipo Test con Gemini)', title: 'T2', status: 'pendiente' },
          { id: 'deso-t3', block: 'Teoría (Tipo Test con Gemini)', title: 'T3', status: 'pendiente' },
          { id: 'deso-t4', block: 'Teoría (Tipo Test con Gemini)', title: 'T4', status: 'pendiente' },
          { id: 'deso-t5', block: 'Teoría (Tipo Test con Gemini)', title: 'T5', status: 'pendiente' },
          { id: 'deso-p1', block: 'Problemas', title: 'Problema Entrada/Salida (Tema 4)', status: 'pendiente' },
          { id: 'deso-p2', block: 'Problemas', title: 'Problema Sistema de Ficheros (Tema 5)', status: 'pendiente' }
        ]
      }
    ],
    goals: [],
    exams: [
      {
        id: 'ex-deso-1',
        subjectId: 'DESO',
        block: 'Parcial / Global',
        title: 'Parcial 1 DESO (Pendiente revisión lunes 21 dic)',
        score: 4.25,
        minScore: 4.5,
        date: '2026-12-10'
      }
    ]
  };

  let state = loadState();
  let activeSubjectId = null;
  let selectedDateISO = getTodayISO();

  function getTodayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
        return JSON.parse(JSON.stringify(DEFAULT_DATA));
      }
      const parsed = JSON.parse(raw);
      if (!parsed.desoReviewStatus) parsed.desoReviewStatus = 'pending';
      return parsed;
    } catch (_) {
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // --- Navegación ---
  const views = {
    dashboard: document.getElementById('view-dashboard'),
    today: document.getElementById('view-today'),
    exams: document.getElementById('view-exams'),
    subject: document.getElementById('view-subject')
  };

  const navBtns = document.querySelectorAll('.nav-item');

  function switchView(name) {
    Object.values(views).forEach((v) => v.classList.remove('active'));
    views[name].classList.add('active');

    navBtns.forEach((b) => {
      b.classList.toggle('active', b.dataset.view === (name === 'subject' ? 'dashboard' : name));
    });

    if (name === 'dashboard') renderDashboard();
    if (name === 'today') renderToday();
    if (name === 'exams') renderExams();
    if (name === 'subject') renderSubjectDetail();

    window.scrollTo(0, 0);
  }

  navBtns.forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  // --- Cálculo de días útiles descontando festivos ---
  function getWorkingDaysRemaining(targetDateStr) {
    if (!targetDateStr) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(targetDateStr + 'T00:00:00');

    if (target < today) return -1;
    if (target.getTime() === today.getTime()) return 0;

    let count = 0;
    const cursor = new Date(today);
    cursor.setDate(cursor.getDate() + 1);

    while (cursor <= target) {
      const iso = toLocalISO(cursor);
      if (!HOLIDAYS.has(iso)) {
        count++;
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    return count;
  }

  function toLocalISO(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function formatDateHuman(iso) {
    if (!iso) return '';
    const [y, m, d] = iso.split('-');
    const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    return `${Number(d)} ${months[Number(m) - 1]} ${y}`;
  }

  function formatCountdown(dateStr) {
    const days = getWorkingDaysRemaining(dateStr);
    if (days === null) return { label: 'Sin fecha', urgent: false };
    if (days < 0) return { label: 'Finalizado', urgent: false };
    if (days === 0) return { label: '¡HOY!', urgent: true };
    if (days === 1) return { label: '1 día útil', urgent: true };
    return { label: `${days} días útiles`, urgent: days <= 7 };
  }

  function calcTopicScore(topics) {
    if (!topics.length) return { pct: 0, done: 0, total: 0 };
    const done = topics.filter((t) => t.status === 'dominado').length;
    const review = topics.filter((t) => t.status === 'repasando').length;
    const pct = Math.round(((done + review * 0.5) / topics.length) * 100);
    return { pct, done, total: topics.length };
  }

  function getSubject(id) {
    return state.subjects.find((s) => s.id === id);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function populateSubjectSelects() {
    const sorted = [...state.subjects].sort((a, b) => (a.examDate || '9999').localeCompare(b.examDate || '9999'));
    const opts = sorted.map((s) => `<option value="${s.id}">${s.id} — ${s.name}</option>`).join('');
    document.getElementById('inp-goal-subject').innerHTML = opts;
    document.getElementById('inp-exam-subject').innerHTML = opts;
  }

  // --- Estado interactivo DESO (Revisión lunes 21 dic) ---
  const DESO_REVIEW_CYCLE = ['pending', 'pass', 'fail'];
  const DESO_REVIEW_LABELS = {
    pending: 'Parcial 1: 4,25 (Pendiente revisión)',
    pass: 'Parcial 1: 4,25 → Hace media ✓',
    fail: 'Parcial 1: 4,25 → No hace media (Todo en enero)'
  };

  function createDesoReviewButton(onChangeCallback) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `deso-review-btn ${state.desoReviewStatus}`;
    btn.textContent = DESO_REVIEW_LABELS[state.desoReviewStatus];
    btn.title = 'Pulsa para cambiar el resultado de la revisión';
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = DESO_REVIEW_CYCLE.indexOf(state.desoReviewStatus);
      state.desoReviewStatus = DESO_REVIEW_CYCLE[(idx + 1) % DESO_REVIEW_CYCLE.length];
      saveState();
      onChangeCallback();
    });
    return btn;
  }

  // --- 1. Render DASHBOARD (Ordenado cronológicamente) ---
  function renderDashboard() {
    const allTopics = state.subjects.flatMap((s) => s.topics);
    const global = calcTopicScore(allTopics);

    document.getElementById('global-pct-text').textContent = `${global.pct}%`;
    document.getElementById('global-stats-text').textContent = `${global.done} / ${global.total} temas dominados`;
    document.getElementById('global-progress-bar').style.width = `${global.pct}%`;

    const grid = document.getElementById('subjects-grid');
    grid.innerHTML = '';

    const sortedSubjects = [...state.subjects].sort((a, b) =>
      (a.examDate || '9999-99-99').localeCompare(b.examDate || '9999-99-99')
    );

    sortedSubjects.forEach((subj) => {
      const prog = calcTopicScore(subj.topics);
      const cd = formatCountdown(subj.examDate);

      const card = document.createElement('article');
      card.className = 'subject-card';
      card.style.setProperty('--subj-color', subj.color);

      const badgeClass = subj.tagStyle === 'critical' ? 'critical' : subj.tagStyle === 'warn' ? 'warn' : '';

      card.innerHTML = `
        <div class="sc-top">
          <div class="sc-badges">
            <span class="code-badge">${subj.id}</span>
            ${subj.tagText ? `<span class="ok-badge ${badgeClass}">${escapeHTML(subj.tagText)}</span>` : ''}
          </div>
          <div class="countdown-stack">
            <span class="countdown-box ${cd.urgent ? 'urgent' : ''}">${cd.label}</span>
            <span class="countdown-sub">${formatDateHuman(subj.examDate)}</span>
          </div>
        </div>
        <h3 class="sc-name">${escapeHTML(subj.name)}</h3>
        <p class="sc-focus">${escapeHTML(subj.focus || '')}</p>
        <div class="deso-slot"></div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${prog.pct}%; background: ${subj.color};"></div>
        </div>
        <div class="sc-meta">
          <span>${prog.done}/${prog.total} dominados</span>
          <span>${prog.pct}%</span>
        </div>
      `;

      if (subj.id === 'DESO') {
        card.querySelector('.deso-slot').appendChild(createDesoReviewButton(renderDashboard));
      }

      card.addEventListener('click', () => {
        activeSubjectId = subj.id;
        switchView('subject');
      });
      grid.appendChild(card);
    });
  }

  // --- 2. Render DETALLE DE ASIGNATURA ---
  const STATUS_CYCLE = ['pendiente', 'repasando', 'dominado'];
  const STATUS_LABELS = {
    pendiente: 'Pendiente',
    repasando: 'Repasando',
    dominado: 'Dominado'
  };

  function renderSubjectDetail() {
    const subj = getSubject(activeSubjectId);
    if (!subj) return switchView('dashboard');

    const cd = formatCountdown(subj.examDate);
    document.getElementById('detail-code').textContent = subj.id;
    document.getElementById('detail-code').style.color = subj.color;
    document.getElementById('detail-name').textContent = subj.name;
    document.getElementById('detail-focus').textContent = subj.focus || '';

    const tagBadge = document.getElementById('detail-tag-badge');
    if (subj.tagText) {
      tagBadge.textContent = subj.tagText;
      tagBadge.className = `ok-badge ${subj.tagStyle === 'critical' ? 'critical' : subj.tagStyle === 'warn' ? 'warn' : ''}`;
    } else {
      tagBadge.classList.add('hidden');
    }

    const cdEl = document.getElementById('detail-countdown');
    cdEl.textContent = cd.label;
    cdEl.className = `countdown-box ${cd.urgent ? 'urgent' : ''}`;
    document.getElementById('detail-date-human').textContent = formatDateHuman(subj.examDate);

    document.getElementById('inp-subject-date').value = subj.examDate || '';

    const desoWrap = document.getElementById('deso-review-wrap');
    desoWrap.innerHTML = '';
    if (subj.id === 'DESO') {
      desoWrap.classList.remove('hidden');
      desoWrap.appendChild(createDesoReviewButton(renderSubjectDetail));
    } else {
      desoWrap.classList.add('hidden');
    }

    const blocksWrap = document.getElementById('detail-blocks-progress');
    blocksWrap.innerHTML = '';
    subj.blocks.forEach((blk) => {
      const blkTopics = subj.topics.filter((t) => t.block === blk);
      const prog = calcTopicScore(blkTopics);
      const el = document.createElement('div');
      el.className = 'block-prog-card';
      el.innerHTML = `
        <div class="bp-head">
          <span>${escapeHTML(blk)}</span>
          <span>${prog.pct}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${prog.pct}%; background: ${subj.color};"></div>
        </div>
      `;
      blocksWrap.appendChild(el);
    });

    document.getElementById('inp-topic-block').innerHTML = subj.blocks
      .map((b) => `<option value="${escapeHTML(b)}">${escapeHTML(b)}</option>`)
      .join('');

    const topicsWrap = document.getElementById('detail-topics-container');
    topicsWrap.innerHTML = '';
    subj.blocks.forEach((blk) => {
      const grp = document.createElement('div');
      grp.className = 'block-group';
      grp.innerHTML = `<h3>${escapeHTML(blk)}</h3>`;

      const list = subj.topics.filter((t) => t.block === blk);
      if (!list.length) {
        grp.innerHTML += `<div class="empty-msg">Sin temas añadidos en este bloque.</div>`;
      } else {
        list.forEach((t) => {
          const row = document.createElement('div');
          row.className = 'topic-row';
          row.innerHTML = `
            <span class="topic-title">${escapeHTML(t.title)}</span>
            <div class="topic-actions">
              <button type="button" class="status-cycle-btn ${t.status}">${STATUS_LABELS[t.status]}</button>
              <button type="button" class="del-btn" title="Eliminar">✕</button>
            </div>
          `;
          row.querySelector('.status-cycle-btn').addEventListener('click', () => {
            const idx = STATUS_CYCLE.indexOf(t.status);
            t.status = STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length];
            saveState();
            renderSubjectDetail();
          });
          row.querySelector('.del-btn').addEventListener('click', () => {
            subj.topics = subj.topics.filter((item) => item.id !== t.id);
            saveState();
            renderSubjectDetail();
          });
          grp.appendChild(row);
        });
      }
      topicsWrap.appendChild(grp);
    });
  }

  document.getElementById('btn-back-dashboard').addEventListener('click', () => switchView('dashboard'));

  document.getElementById('inp-subject-date').addEventListener('change', (e) => {
    const subj = getSubject(activeSubjectId);
    if (!subj) return;
    subj.examDate = e.target.value;
    saveState();
    renderSubjectDetail();
  });

  document.getElementById('topic-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const subj = getSubject(activeSubjectId);
    const title = document.getElementById('inp-topic-title').value.trim();
    const block = document.getElementById('inp-topic-block').value;
    if (!subj || !title) return;

    subj.topics.push({
      id: `t-${Date.now()}`,
      block,
      title,
      status: 'pendiente'
    });
    saveState();
    e.target.reset();
    renderSubjectDetail();
  });

  // --- 3. Render HOY (Calendario Inteligente + Auto-Plan) ---
  function renderTimeline() {
    const strip = document.getElementById('timeline-strip');
    strip.innerHTML = '';

    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date('2027-01-22T00:00:00');
    const dows = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];

    const examDatesMap = {};
    state.subjects.forEach((s) => {
      if (s.examDate) {
        examDatesMap[s.examDate] = s.id;
      }
    });

    const cursor = new Date(start);
    while (cursor <= end) {
      const iso = toLocalISO(cursor);
      const isHoliday = HOLIDAYS.has(iso);
      const examCode = examDatesMap[iso];

      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = `day-pill ${isHoliday ? 'holiday' : ''} ${examCode ? 'exam-day' : ''} ${iso === selectedDateISO ? 'active' : ''}`;
      pill.innerHTML = `
        <span class="dp-dow">${dows[cursor.getDay()]}</span>
        <span class="dp-num">${cursor.getDate()}</span>
        <span class="dp-tag">${isHoliday ? 'FEST' : examCode ? examCode : ''}</span>
      `;
      pill.addEventListener('click', () => {
        selectedDateISO = iso;
        renderToday();
      });
      strip.appendChild(pill);
      cursor.setDate(cursor.getDate() + 1);
    }
  }

  function renderToday() {
    renderTimeline();

    const isHoliday = HOLIDAYS.has(selectedDateISO);
    const isPhaseOne = selectedDateISO <= '2027-01-13';

    document.getElementById('selected-date-badge').textContent = formatDateHuman(selectedDateISO);
    document.getElementById('today-phase-label').textContent = isHoliday
      ? 'FESTIVO — DESCANSO'
      : isPhaseOne
        ? 'FASE 1 (HASTA 13 ENE) · FOCO MP Y DDSI'
        : 'FASE 2 (14–22 ENE) · FOCO EC, FE Y DESO';

    document.getElementById('holiday-banner').classList.toggle('hidden', !isHoliday);
    document.getElementById('btn-auto-plan').disabled = isHoliday;

    const list = document.getElementById('today-list');
    const dayGoals = state.goals.filter((g) => (g.date || getTodayISO()) === selectedDateISO);
    const doneCount = dayGoals.filter((g) => g.done).length;
    document.getElementById('today-summary').textContent = `${doneCount} / ${dayGoals.length}`;

    if (!dayGoals.length) {
      list.innerHTML = isHoliday
        ? `<div class="empty-msg">Día marcado como FESTIVO — DESCANSO.</div>`
        : `<div class="empty-msg">Sin metas para este día. Pulsa <strong>Auto-generar Plan del Día</strong> o añade una arriba.</div>`;
      return;
    }

    const prioOrder = { alta: 0, media: 1, baja: 2 };
    const sorted = [...dayGoals].sort((a, b) => Number(a.done) - Number(b.done) || prioOrder[a.priority] - prioOrder[b.priority]);

    list.innerHTML = '';
    sorted.forEach((g) => {
      const subj = getSubject(g.subjectId);
      const item = document.createElement('div');
      item.className = `goal-item ${g.done ? 'done' : ''}`;
      item.innerHTML = `
        <button type="button" class="goal-check" aria-label="Completar">${g.done ? '✓' : ''}</button>
        <div class="goal-body">
          <span class="goal-text">${escapeHTML(g.text)}</span>
          <div class="goal-tags">
            <span class="code-badge" style="--subj-color:${subj ? subj.color : '#fff'}">${g.subjectId}</span>
            <span class="prio-tag prio-${g.priority}">${g.priority}</span>
          </div>
        </div>
        <button type="button" class="del-btn" title="Eliminar">✕</button>
      `;
      item.querySelector('.goal-check').addEventListener('click', () => {
        g.done = !g.done;
        saveState();
        renderToday();
      });
      item.querySelector('.del-btn').addEventListener('click', () => {
        state.goals = state.goals.filter((x) => x.id !== g.id);
        saveState();
        renderToday();
      });
      list.appendChild(item);
    });
  }

  // Algoritmo Inteligente: Auto-generar 3 tareas concretas según fase
  document.getElementById('btn-auto-plan').addEventListener('click', () => {
    if (HOLIDAYS.has(selectedDateISO)) return;

    const isPhaseOne = selectedDateISO <= '2027-01-13';
    const primaryIds = isPhaseOne ? ['MP', 'DDSI'] : ['EC', 'FE', 'DESO'];

    const existingTexts = new Set(
      state.goals
        .filter((g) => (g.date || getTodayISO()) === selectedDateISO)
        .map((g) => g.text)
    );

    const candidates = [];
    primaryIds.forEach((sid) => {
      const subj = getSubject(sid);
      if (!subj) return;
      subj.topics
        .filter((t) => t.status !== 'dominado')
        .forEach((t) => {
          candidates.push({
            subjectId: sid,
            priority: t.status === 'pendiente' ? 'alta' : 'media',
            text: `${t.title} (${t.block})`
          });
        });
    });

    // Si en Fase 1 ya no quedaran temas pendientes de MP/DDSI, rellenar con EC/FE/DESO
    if (candidates.length < 3) {
      state.subjects.forEach((subj) => {
        if (primaryIds.includes(subj.id)) return;
        subj.topics
          .filter((t) => t.status !== 'dominado')
          .forEach((t) => {
            candidates.push({
              subjectId: subj.id,
              priority: 'media',
              text: `${t.title} (${t.block})`
            });
          });
      });
    }

    const picked = [];
    const seenSubj = new Set();

    // Primera pasada: intentar variedad de asignaturas prioritarias
    for (const c of candidates) {
      if (picked.length >= 3) break;
      if (!existingTexts.has(c.text) && !seenSubj.has(c.subjectId)) {
        picked.push(c);
        seenSubj.add(c.subjectId);
      }
    }

    // Segunda pasada: completar hasta 3 tareas
    for (const c of candidates) {
      if (picked.length >= 3) break;
      if (!existingTexts.has(c.text) && !picked.includes(c)) {
        picked.push(c);
      }
    }

    picked.forEach((p, idx) => {
      state.goals.unshift({
        id: `auto-${Date.now()}-${idx}`,
        date: selectedDateISO,
        text: p.text,
        subjectId: p.subjectId,
        priority: p.priority,
        done: false
      });
    });

    saveState();
    renderToday();
  });

  document.getElementById('goal-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = document.getElementById('inp-goal-text').value.trim();
    const subjectId = document.getElementById('inp-goal-subject').value;
    const priority = document.getElementById('inp-goal-priority').value;
    if (!text) return;

    state.goals.unshift({
      id: `g-${Date.now()}`,
      date: selectedDateISO,
      text,
      subjectId,
      priority,
      done: false
    });
    saveState();
    document.getElementById('inp-goal-text').value = '';
    renderToday();
  });

  // --- 4. Render SIMULACROS ---
  function renderExams() {
    const list = document.getElementById('exams-list');
    document.getElementById('exams-summary').textContent = `${state.exams.length} registro${state.exams.length === 1 ? '' : 's'}`;

    if (!state.exams.length) {
      list.innerHTML = `<div class="empty-msg">Aún no hay simulacros registrados.</div>`;
      return;
    }

    list.innerHTML = '';
    const sorted = [...state.exams].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    sorted.forEach((ex) => {
      const subj = getSubject(ex.subjectId);
      const passed = Number(ex.score) >= Number(ex.minScore);
      const el = document.createElement('div');
      el.className = 'exam-card';
      el.innerHTML = `
        <div class="exam-info">
          <div class="goal-tags">
            <span class="code-badge" style="--subj-color:${subj ? subj.color : '#fff'}">${ex.subjectId}</span>
            <span class="exam-sub">${escapeHTML(ex.block)} · ${ex.date || ''}</span>
          </div>
          <span class="exam-title">${escapeHTML(ex.title)}</span>
          <span class="exam-sub">Mínimo requerido: ${Number(ex.minScore).toFixed(2)} · ${passed ? 'Llegas al mínimo' : 'Por debajo del mínimo'}</span>
        </div>
        <div class="exam-score-wrap">
          <div class="score-badge ${passed ? 'pass' : 'fail'}">${Number(ex.score).toFixed(2)}</div>
          <button type="button" class="del-btn" title="Eliminar">✕</button>
        </div>
      `;
      el.querySelector('.del-btn').addEventListener('click', () => {
        state.exams = state.exams.filter((x) => x.id !== ex.id);
        saveState();
        renderExams();
      });
      list.appendChild(el);
    });
  }

  document.getElementById('inp-exam-date').value = getTodayISO();

  document.getElementById('exam-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.exams.unshift({
      id: `ex-${Date.now()}`,
      subjectId: document.getElementById('inp-exam-subject').value,
      block: document.getElementById('inp-exam-block').value,
      title: document.getElementById('inp-exam-title').value.trim(),
      score: parseFloat(document.getElementById('inp-exam-score').value) || 0,
      minScore: parseFloat(document.getElementById('inp-exam-min').value) || 5,
      date: document.getElementById('inp-exam-date').value
    });
    saveState();
    document.getElementById('inp-exam-title').value = '';
    document.getElementById('inp-exam-score').value = '';
    renderExams();
  });

  // --- 5. Ajustes y Backup JSON ---
  const settingsDialog = document.getElementById('settings-dialog');
  const feedback = document.getElementById('settings-feedback');

  document.getElementById('btn-open-settings').addEventListener('click', () => {
    feedback.classList.add('hidden');
    settingsDialog.showModal();
  });

  document.getElementById('btn-close-settings').addEventListener('click', () => settingsDialog.close());

  document.getElementById('btn-export-json').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sprint-enero-backup-${getTodayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    feedback.textContent = 'Copia JSON descargada correctamente.';
    feedback.classList.remove('hidden');
  });

  document.getElementById('inp-import-json').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed.subjects || !Array.isArray(parsed.subjects)) throw new Error();
        state = parsed;
        saveState();
        populateSubjectSelects();
        renderDashboard();
        feedback.textContent = 'Datos importados correctamente.';
        feedback.classList.remove('hidden');
      } catch (_) {
        feedback.textContent = 'El archivo JSON no es válido.';
        feedback.classList.remove('hidden');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  document.getElementById('btn-reset-all').addEventListener('click', () => {
    if (confirm('¿Restablecer todo al temario y fechas oficiales?')) {
      state = JSON.parse(JSON.stringify(DEFAULT_DATA));
      saveState();
      populateSubjectSelects();
      switchView('dashboard');
      settingsDialog.close();
    }
  });

  // --- Registro Service Worker ---
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Inicialización
  populateSubjectSelects();
  renderDashboard();
})();