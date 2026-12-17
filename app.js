(() => {
  const STORAGE_KEY = 'sprint_enero_data_v1';

  const DEFAULT_DATA = {
    subjects: [
      {
        id: 'EC',
        name: 'Estructura de Computadores',
        color: '#3B82F6',
        practicasOk: true,
        examDate: '2027-01-18',
        blocks: ['Teoría (Test)', 'Problemas'],
        topics: [
          { id: 'ec-1', block: 'Teoría (Test)', title: 'Tema 1 — Representación de datos', status: 'pendiente' },
          { id: 'ec-2', block: 'Problemas', title: 'Relación de problemas 1', status: 'pendiente' }
        ]
      },
      {
        id: 'FE',
        name: 'Fundamentos de Electrónica',
        color: '#F59E0B',
        practicasOk: true,
        examDate: '2027-01-20',
        blocks: ['Teoría (Test)', 'Problemas'],
        topics: [
          { id: 'fe-1', block: 'Teoría (Test)', title: 'Tema 1 — Circuitos básicos y leyes', status: 'pendiente' },
          { id: 'fe-2', block: 'Problemas', title: 'Boletín de análisis nodal', status: 'pendiente' }
        ]
      },
      {
        id: 'DESO',
        name: 'Diseño y Estructura de Sistemas Operativos',
        color: '#EF4444',
        practicasOk: false,
        examDate: '2027-01-22',
        blocks: ['Teoría (Test)', 'Problemas'],
        topics: [
          { id: 'deso-1', block: 'Teoría (Test)', title: 'Tema 1 — Gestión de procesos y memoria', status: 'repasando' },
          { id: 'deso-2', block: 'Problemas', title: 'Planificación CPU y paginación', status: 'pendiente' }
        ]
      },
      {
        id: 'DDSI',
        name: 'Diseño y Desarrollo de Sistemas de Información',
        color: '#10B981',
        practicasOk: false,
        examDate: '2027-01-25',
        blocks: ['Teoría (Test)', 'Problemas', 'Práctico'],
        topics: [
          { id: 'ddsi-1', block: 'Teoría (Test)', title: 'Modelo Entidad-Relación y Normalización', status: 'pendiente' },
          { id: 'ddsi-2', block: 'Problemas', title: 'Ejercicios de paso a relacional', status: 'pendiente' },
          { id: 'ddsi-3', block: 'Práctico', title: 'Consultas SQL y práctica tipo examen', status: 'pendiente' }
        ]
      },
      {
        id: 'MP',
        name: 'Metodología de la Programación',
        color: '#A855F7',
        practicasOk: false,
        examDate: '2027-01-27',
        blocks: ['Teoría (Test)', 'Problemas'],
        topics: [
          { id: 'mp-1', block: 'Teoría (Test)', title: 'Tema 1 — Especificación y eficiencia', status: 'pendiente' },
          { id: 'mp-2', block: 'Problemas', title: 'Problemas de recursividad y backtracking', status: 'pendiente' }
        ]
      }
    ],
    goals: [
      { id: 'g-1', text: 'Hacer 20 preguntas tipo test de EC', subjectId: 'EC', priority: 'alta', done: false },
      { id: 'g-2', text: '2 problemas de planificación en DESO', subjectId: 'DESO', priority: 'alta', done: false }
    ],
    exams: [
      {
        id: 'ex-deso-1',
        subjectId: 'DESO',
        block: 'Parcial / Global',
        title: 'Parcial reciente DESO (Referencia)',
        score: 4.25,
        minScore: 4.5,
        date: '2026-12-10'
      }
    ]
  };

  let state = loadState();
  let activeSubjectId = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
        return JSON.parse(JSON.stringify(DEFAULT_DATA));
      }
      return JSON.parse(raw);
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

  // --- Utilidades ---
  function getDaysRemaining(dateStr) {
    if (!dateStr) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(dateStr + 'T00:00:00');
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  }

  function formatCountdown(dateStr) {
    const days = getDaysRemaining(dateStr);
    if (days === null) return { label: 'Sin fecha', urgent: false };
    if (days < 0) return { label: 'Finalizado', urgent: false };
    if (days === 0) return { label: '¡HOY!', urgent: true };
    if (days === 1) return { label: '1 día', urgent: true };
    return { label: `${days} días`, urgent: days <= 7 };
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
    const opts = state.subjects
      .map((s) => `<option value="${s.id}">${s.id} — ${s.name}</option>`)
      .join('');
    document.getElementById('inp-goal-subject').innerHTML = opts;
    document.getElementById('inp-exam-subject').innerHTML = opts;
  }

  // --- 1. Render DASHBOARD ---
  function renderDashboard() {
    const allTopics = state.subjects.flatMap((s) => s.topics);
    const global = calcTopicScore(allTopics);

    document.getElementById('global-pct-text').textContent = `${global.pct}%`;
    document.getElementById('global-stats-text').textContent = `${global.done} / ${global.total} temas dominados`;
    document.getElementById('global-progress-bar').style.width = `${global.pct}%`;

    const grid = document.getElementById('subjects-grid');
    grid.innerHTML = '';

    state.subjects.forEach((subj) => {
      const prog = calcTopicScore(subj.topics);
      const cd = formatCountdown(subj.examDate);

      const card = document.createElement('article');
      card.className = 'subject-card';
      card.style.setProperty('--subj-color', subj.color);
      card.innerHTML = `
        <div class="sc-top">
          <div class="sc-badges">
            <span class="code-badge">${subj.id}</span>
            ${subj.practicasOk ? '<span class="ok-badge">Prácticas OK</span>' : ''}
          </div>
          <span class="countdown-box ${cd.urgent ? 'urgent' : ''}">${cd.label}</span>
        </div>
        <h3 class="sc-name">${escapeHTML(subj.name)}</h3>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${prog.pct}%; background: ${subj.color};"></div>
        </div>
        <div class="sc-meta">
          <span>${prog.done}/${prog.total} dominados</span>
          <span>${prog.pct}%</span>
        </div>
      `;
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
    document.getElementById('detail-practicas-ok').classList.toggle('hidden', !subj.practicasOk);

    const cdEl = document.getElementById('detail-countdown');
    cdEl.textContent = cd.label;
    cdEl.className = `countdown-box ${cd.urgent ? 'urgent' : ''}`;

    document.getElementById('inp-subject-date').value = subj.examDate || '';

    // Barras de progreso por bloque
    const blocksWrap = document.getElementById('detail-blocks-progress');
    blocksWrap.innerHTML = '';
    subj.blocks.forEach((blk) => {
      const blkTopics = subj.topics.filter((t) => t.block === blk);
      const prog = calcTopicScore(blkTopics);
      const el = document.createElement('div');
      el.className = 'block-prog-card';
      el.innerHTML = `
        <div class="bp-head">
          <span>${blk}</span>
          <span>${prog.pct}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${prog.pct}%; background: ${subj.color};"></div>
        </div>
      `;
      blocksWrap.appendChild(el);
    });

    // Selector de bloque al añadir tema
    document.getElementById('inp-topic-block').innerHTML = subj.blocks
      .map((b) => `<option value="${b}">${b}</option>`)
      .join('');

    // Lista de temas agrupados por bloque
    const topicsWrap = document.getElementById('detail-topics-container');
    topicsWrap.innerHTML = '';
    subj.blocks.forEach((blk) => {
      const grp = document.createElement('div');
      grp.className = 'block-group';
      grp.innerHTML = `<h3>${blk}</h3>`;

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

  // --- 3. Render HOY (Plan Diario) ---
  function renderToday() {
    const list = document.getElementById('today-list');
    const doneCount = state.goals.filter((g) => g.done).length;
    document.getElementById('today-summary').textContent = `${doneCount} / ${state.goals.length}`;

    if (!state.goals.length) {
      list.innerHTML = `<div class="empty-msg">Añade tu primera meta de estudio para hoy.</div>`;
      return;
    }

    const prioOrder = { alta: 0, media: 1, baja: 2 };
    const sorted = [...state.goals].sort((a, b) => Number(a.done) - Number(b.done) || prioOrder[a.priority] - prioOrder[b.priority]);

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

  document.getElementById('goal-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = document.getElementById('inp-goal-text').value.trim();
    const subjectId = document.getElementById('inp-goal-subject').value;
    const priority = document.getElementById('inp-goal-priority').value;
    if (!text) return;

    state.goals.unshift({
      id: `g-${Date.now()}`,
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

  document.getElementById('inp-exam-date').value = new Date().toISOString().slice(0, 10);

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
    a.download = `sprint-enero-backup-${new Date().toISOString().slice(0, 10)}.json`;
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
    if (confirm('¿Restablecer todos los datos a los valores iniciales?')) {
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