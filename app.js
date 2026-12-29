(() => {
  const STORAGE_KEY = 'sprint_enero_master_data';
  const DATA_VERSION = 'sprint_master_v4';

  const SUBJECT_COLORS = {
    DDSI: '#10B981',
    EC: '#3B82F6',
    FE: '#F59E0B',
    DESO: '#EF4444',
    GENERAL: '#71717A'
  };

  const INITIAL_DATA = {
    examenes: [
      { asignatura: 'DDSI', fecha: '2027-01-13', nota: 'Entrega práctica antes del 10 ene / Validación + Teoría' },
      { asignatura: 'EC', fecha: '2027-01-20', nota: 'Test + Problemas' },
      { asignatura: 'FE', fecha: '2027-01-21', nota: 'Test + Problemas' },
      { asignatura: 'DESO', fecha: '2027-01-22', nota: '2º Parcial: Test + Problemas T4 y T5' }
    ],
    planDiario: [
      {
        fecha: '2026-12-29',
        diaTexto: 'Mar 29 Dic',
        fase: 'Fase 1',
        esLibre: false,
        manana: null,
        tarde: {
          asignatura: 'DDSI',
          titulo: 'Práctica DDSI — Bloque 3 (~1h)',
          descripcion: 'Paquete DAO, 3 consultas Hibernate (NamedQuery, HQL, SQL nativa) y las 3 JTable conectadas con VPN.',
          completado: false
        }
      },
      {
        fecha: '2026-12-30',
        diaTexto: 'Mié 30 Dic',
        fase: 'Fase 1',
        esLibre: false,
        manana: {
          asignatura: 'DDSI',
          titulo: 'Práctica DDSI — Bloque 4 (Parte A)',
          descripcion: 'Diálogos modales (JDialog) CRUD + gestión de transacciones (commit/rollback) y primeras reglas (R1–R3, R13).',
          completado: false
        },
        tarde: {
          asignatura: 'DDSI',
          titulo: 'Práctica DDSI — Bloque 4 (Parte B)',
          descripcion: 'Reglas de negocio R4–R12 (reservas, estados, consultas parametrizadas) y pruebas.',
          completado: false
        }
      },
      {
        fecha: '2026-12-31',
        diaTexto: 'Jue 31 Dic',
        fase: 'Fase 1',
        esLibre: true,
        manana: null,
        tarde: null
      },
      {
        fecha: '2027-01-01',
        diaTexto: 'Vie 1 Ene',
        fase: 'Fase 1',
        esLibre: true,
        manana: null,
        tarde: null
      },
      {
        fecha: '2027-01-02',
        diaTexto: 'Sáb 2 Ene',
        fase: 'Fase 1',
        esLibre: false,
        manana: {
          asignatura: 'DDSI',
          titulo: 'Práctica DDSI — Parte 4',
          descripcion: 'Reincorporar menú Utilidades → Reservas (AbrirReservas) y Estadísticas de Ocupación (AbrirEstadisticas).',
          completado: false
        },
        tarde: {
          asignatura: 'DDSI',
          titulo: 'DDSI Teoría — Tema 1 y Tema 2 (Inicio)',
          descripcion: 'Tema 1 (rápido, 1/5) + Tema 2 (Bloques D1–D57: E-R y extensiones).',
          completado: false
        }
      },
      {
        fecha: '2027-01-03',
        diaTexto: 'Dom 3 Ene',
        fase: 'Fase 1',
        esLibre: false,
        manana: {
          asignatura: 'DDSI',
          titulo: 'Práctica DDSI — Cierre (Meta máxima)',
          descripcion: 'Javadoc/documentación final y pruebas integrales con VPN. ¡Práctica lista para entregar!',
          completado: false
        },
        tarde: {
          asignatura: 'DDSI',
          titulo: 'DDSI Teoría — Tema 2 (Relacional)',
          descripcion: 'Tema 2 (Bloques D58–D119: paso al modelo relacional).',
          completado: false
        }
      },
      {
        fecha: '2027-01-04',
        diaTexto: 'Lun 4 Ene',
        fase: 'Fase 1',
        esLibre: false,
        manana: {
          asignatura: 'DDSI',
          titulo: 'DDSI Teoría — Tema 2 (Final)',
          descripcion: 'Tema 2 (Bloque D120–D165: restricciones/disparadores) + ejercicios E-R → Relacional.',
          completado: false
        },
        tarde: {
          asignatura: 'DDSI',
          titulo: 'DDSI Teoría — Tema 3',
          descripcion: 'MongoDB: sintaxis y operadores CRUD.',
          completado: false
        }
      },
      {
        fecha: '2027-01-05',
        diaTexto: 'Mar 5 Ene',
        fase: 'Fase 1',
        esLibre: true,
        manana: null,
        tarde: null
      },
      {
        fecha: '2027-01-06',
        diaTexto: 'Mié 6 Ene',
        fase: 'Fase 1',
        esLibre: true,
        manana: null,
        tarde: null
      },
      {
        fecha: '2027-01-07',
        diaTexto: 'Jue 7 Ene',
        fase: 'Fase 1',
        esLibre: false,
        manana: {
          asignatura: 'EC',
          titulo: 'Temas 1, 2 y 3',
          descripcion: 'Tema 1 (test) + Tema 2 (IEEE P754) + Tema 3 (Diseño mapa de memoria y decodificación).',
          completado: false
        },
        tarde: {
          asignatura: 'DDSI',
          titulo: 'Práctica intensa E-R y MongoDB',
          descripcion: 'Ejercicios largos de transformación E-R → Relacional + práctica CRUD en MongoDB.',
          completado: false
        }
      },
      {
        fecha: '2027-01-08',
        diaTexto: 'Vie 8 Ene',
        fase: 'Fase 1',
        esLibre: false,
        manana: {
          asignatura: 'FE',
          titulo: 'FE/TC — Tema 1',
          descripcion: 'Tema 1 (Thévenin/Norton, max potencia) + 1 ejercicio de examen.',
          completado: false
        },
        tarde: {
          asignatura: 'DDSI',
          titulo: 'Simulacro cambios rápidos práctica',
          descripcion: 'Añadir nueva consulta HQL/SQL o columna/filtro en JTable en NetBeans.',
          completado: false
        }
      },
      {
        fecha: '2027-01-09',
        diaTexto: 'Sáb 9 Ene',
        fase: 'Fase 1',
        esLibre: false,
        manana: {
          asignatura: 'EC',
          titulo: 'Temas 4 y 5',
          descripcion: 'Tema 4 (Aritmética/ZOC) + Tema 5 (Ensamblador e interrupciones).',
          completado: false
        },
        tarde: {
          asignatura: 'DDSI',
          titulo: 'Entrega final + Test y fallos E-R',
          descripcion: 'Entrega final del proyecto (antes del 10) + test y repaso de fallos E-R → Relacional.',
          completado: false
        }
      },
      {
        fecha: '2027-01-10',
        diaTexto: 'Dom 10 Ene',
        fase: 'Fase 1',
        esLibre: false,
        manana: {
          asignatura: 'DDSI',
          titulo: 'Simulacro de validación práctica',
          descripcion: 'Simulacro completo de validación práctica en NetBeans + dudas de teoría.',
          completado: false
        },
        tarde: {
          asignatura: 'FE',
          titulo: 'FE/TC — Tema 2',
          descripcion: 'Tema 2 (Diodos/Zener) + ejercicios iterativos ON/OFF.',
          completado: false
        }
      },
      {
        fecha: '2027-01-11',
        diaTexto: 'Lun 11 Ene',
        fase: 'Fase 1',
        esLibre: false,
        manana: {
          asignatura: 'DDSI',
          titulo: 'Repaso final teoría',
          descripcion: 'Tema 1–3, MongoDB y ejercicios largos E-R → Relacional.',
          completado: false
        },
        tarde: {
          asignatura: 'DDSI',
          titulo: 'Repaso arquitectura práctica',
          descripcion: 'Repaso de clases DAO/Controlador para la validación del día 13.',
          completado: false
        }
      },
      {
        fecha: '2027-01-12',
        diaTexto: 'Mar 12 Ene',
        fase: 'Fase 1',
        esLibre: false,
        manana: {
          asignatura: 'DDSI',
          titulo: 'Simulacro final DDSI',
          descripcion: 'Simulacro final de examen (Teoría + E-R + MongoDB).',
          completado: false
        },
        tarde: {
          asignatura: 'DDSI',
          titulo: 'Descanso activo',
          descripcion: 'Descanso activo / Preparar entorno y material para mañana.',
          completado: false
        }
      },
      {
        fecha: '2027-01-13',
        diaTexto: 'Mié 13 Ene',
        fase: 'Fase 1',
        esLibre: false,
        manana: {
          asignatura: 'DDSI',
          titulo: 'EXAMEN DDSI',
          descripcion: 'EXAMEN DDSI (Teoría + Validación práctica)',
          completado: false
        },
        tarde: null
      },
      {
        fecha: '2027-01-14',
        diaTexto: 'Jue 14 Ene',
        fase: 'Fase 2',
        esLibre: false,
        manana: {
          asignatura: 'EC',
          titulo: 'Tema 6',
          descripcion: 'Cronogramas de buses con DMA e interrupciones.',
          completado: false
        },
        tarde: {
          asignatura: 'DESO',
          titulo: 'Temas 1 y 2',
          descripcion: 'Tema 1 (rápido) + Tema 2 (Planificación y cambios de contexto).',
          completado: false
        }
      },
      {
        fecha: '2027-01-15',
        diaTexto: 'Vie 15 Ene',
        fase: 'Fase 2',
        esLibre: false,
        manana: {
          asignatura: 'FE',
          titulo: 'FE/TC — Tema 3',
          descripcion: 'Tema 3 (BJT y puertas lógicas DTL/TTL).',
          completado: false
        },
        tarde: {
          asignatura: 'DESO',
          titulo: 'Tema 3',
          descripcion: 'Memoria, paginación y segmentación paginada.',
          completado: false
        }
      },
      {
        fecha: '2027-01-16',
        diaTexto: 'Sáb 16 Ene',
        fase: 'Fase 2',
        esLibre: false,
        manana: {
          asignatura: 'EC',
          titulo: 'Simulacro EC',
          descripcion: 'Simulacro (EC-EXConv I 2024-25 Resuelto + 2 exámenes 2019–2023).',
          completado: false
        },
        tarde: {
          asignatura: 'FE',
          titulo: 'FE/TC — Tema 4 + Examen',
          descripcion: 'Tema 4 (OPAMP: sumador + comparadores) + Examen TC I 2025.',
          completado: false
        }
      },
      {
        fecha: '2027-01-17',
        diaTexto: 'Dom 17 Ene',
        fase: 'Fase 2',
        esLibre: false,
        manana: {
          asignatura: 'DESO',
          titulo: 'Tema 4 — Boletín T4',
          descripcion: 'Geometría y planificación de disco — Boletín T4.',
          completado: false
        },
        tarde: {
          asignatura: 'EC',
          titulo: 'Repaso problemas clave',
          descripcion: 'Mapas de memoria, ensamblador y cronogramas DMA.',
          completado: false
        }
      },
      {
        fecha: '2027-01-18',
        diaTexto: 'Lun 18 Ene',
        fase: 'Fase 2',
        esLibre: false,
        manana: {
          asignatura: 'DESO',
          titulo: 'Tema 5 — Boletín T5',
          descripcion: 'Boletín T5: FAT16/32, i-nodos UNIX, NTFS.',
          completado: false
        },
        tarde: {
          asignatura: 'EC',
          titulo: 'Simulacro final EC',
          descripcion: 'Test de 30 preguntas + exámenes 2016–2020.',
          completado: false
        }
      },
      {
        fecha: '2027-01-19',
        diaTexto: 'Mar 19 Ene',
        fase: 'Fase 2',
        esLibre: false,
        manana: {
          asignatura: 'EC',
          titulo: 'Repaso ligero final EC',
          descripcion: 'Test, formatos de instrucción e IEEE P754.',
          completado: false
        },
        tarde: {
          asignatura: 'DESO',
          titulo: 'Repaso dudas Boletín T4 y T5',
          descripcion: 'Accesos a disco, i-nodos y enlaces.',
          completado: false
        }
      },
      {
        fecha: '2027-01-20',
        diaTexto: 'Mié 20 Ene',
        fase: 'Fase 2',
        esLibre: false,
        manana: {
          asignatura: 'EC',
          titulo: 'EXAMEN EC',
          descripcion: 'EXAMEN EC',
          completado: false
        },
        tarde: {
          asignatura: 'FE',
          titulo: 'Simulacro final FE/TC',
          descripcion: 'Simulacro final (TC I 2026, TC II 2026 o TC_2026_III).',
          completado: false
        }
      },
      {
        fecha: '2027-01-21',
        diaTexto: 'Jue 21 Ene',
        fase: 'Fase 2',
        esLibre: false,
        manana: {
          asignatura: 'FE',
          titulo: 'EXAMEN FE / TC',
          descripcion: 'EXAMEN FE / TC',
          completado: false
        },
        tarde: {
          asignatura: 'DESO',
          titulo: 'Repaso final Boletín T4 y T5',
          descripcion: 'Cálculos FAT, i-nodos UNIX y NTFS.',
          completado: false
        }
      },
      {
        fecha: '2027-01-22',
        diaTexto: 'Vie 22 Ene',
        fase: 'Fase 2',
        esLibre: false,
        manana: {
          asignatura: 'DESO',
          titulo: 'EXAMEN DESO',
          descripcion: 'EXAMEN DESO',
          completado: false
        },
        tarde: null
      }
    ]
  };

  function buildFreshState() {
    const cloned = JSON.parse(JSON.stringify(INITIAL_DATA));
    return {
      dataVersion: DATA_VERSION,
      examenes: cloned.examenes,
      planDiario: cloned.planDiario.map((d) => ({ ...d, extras: [] })),
      pendientes: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = buildFreshState();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
        return fresh;
      }
      const parsed = JSON.parse(raw);
      if (parsed.dataVersion !== DATA_VERSION || !Array.isArray(parsed.planDiario) || !Array.isArray(parsed.examenes)) {
        const fresh = buildFreshState();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
        return fresh;
      }
      parsed.planDiario.forEach((d) => {
        if (!Array.isArray(d.extras)) d.extras = [];
      });
      if (!Array.isArray(parsed.pendientes)) parsed.pendientes = [];
      return parsed;
    } catch (_) {
      return buildFreshState();
    }
  }

  let state = loadState();
  let selectedDateISO = getInitialSelectedDate();
  let reschedulePendId = null;
  let toastTimer = null;

  function getTodayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getInitialSelectedDate() {
    const today = getTodayISO();
    const exists = state.planDiario.some((d) => d.fecha === today);
    if (exists) return today;
    return state.planDiario[0].fecha;
  }

  function saveState() {
    state.dataVersion = DATA_VERSION;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updatePendingBadge();
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function daysUntil(dateStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(dateStr + 'T00:00:00');
    return Math.round((target - today) / (1000 * 60 * 60 * 24));
  }

  function formatDaysLabel(diff) {
    if (diff < 0) return 'Realizado';
    if (diff === 0) return '¡HOY!';
    if (diff === 1) return 'Falta 1 día';
    return `Faltan ${diff} días`;
  }

  function formatShortDate(iso) {
    const [, m, d] = iso.split('-');
    const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    return `${Number(d)} ${months[Number(m) - 1]}`;
  }

  function escapeHTML(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function isExamBlock(block) {
    return block && /EXAMEN/i.test(block.titulo || '');
  }

  function getGlobalStats() {
    let total = 0;
    let done = 0;
    state.planDiario.forEach((d) => {
      if (d.manana) { total++; if (d.manana.completado) done++; }
      if (d.tarde) { total++; if (d.tarde.completado) done++; }
    });
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function updatePendingBadge() {
    const activePend = state.pendientes.filter((p) => !p.completado).length;
    const badge = document.getElementById('nav-pend-badge');
    badge.textContent = String(activePend);
    badge.classList.toggle('hidden', activePend === 0);
  }

  // --- Navegación ---
  const views = {
    hoy: document.getElementById('view-hoy'),
    calendario: document.getElementById('view-calendario'),
    asignaturas: document.getElementById('view-asignaturas'),
    pendientes: document.getElementById('view-pendientes')
  };
  const navBtns = document.querySelectorAll('.nav-item');

  function switchView(name) {
    Object.values(views).forEach((v) => v.classList.remove('active'));
    views[name].classList.add('active');
    navBtns.forEach((b) => b.classList.toggle('active', b.dataset.view === name));
    if (name === 'hoy') renderHoy();
    if (name === 'calendario') renderCalendario();
    if (name === 'asignaturas') renderAsignaturas();
    if (name === 'pendientes') renderPendientes();
    window.scrollTo(0, 0);
  }

  navBtns.forEach((btn) => btn.addEventListener('click', () => switchView(btn.dataset.view)));

  // --- Acciones sobre bloques ---
  function sendBlockToPendientes(dayObj, slotKey) {
    const blk = dayObj[slotKey];
    if (!blk) return;
    blk.pospuesta = true;
    const exists = state.pendientes.some((p) => p.originDate === dayObj.fecha && p.originSlot === slotKey && !p.completado);
    if (!exists) {
      state.pendientes.unshift({
        id: `p-${Date.now()}`,
        asignatura: blk.asignatura,
        titulo: blk.titulo,
        descripcion: blk.descripcion,
        completado: false,
        originDate: dayObj.fecha,
        originSlot: slotKey
      });
    }
    saveState();
    showToast('Enviada a Pendientes');
  }

  function moveBlockToTomorrow(dayIndex, slotKey) {
    const dayObj = state.planDiario[dayIndex];
    const blk = dayObj[slotKey];
    if (!blk) return;
    const nextDay = state.planDiario[dayIndex + 1];
    if (!nextDay) {
      showToast('No hay día siguiente en el plan');
      return;
    }
    blk.pospuesta = true;
    nextDay.extras.push({
      id: `ex-${Date.now()}`,
      asignatura: blk.asignatura,
      titulo: blk.titulo,
      descripcion: blk.descripcion,
      completado: false,
      fromDate: dayObj.diaTexto
    });
    saveState();
    showToast(`Movida a ${nextDay.diaTexto}`);
  }

  // --- 1. VISTA: HOY ---
  function renderCountdownBanner() {
    const banner = document.getElementById('countdown-banner');
    const upcoming = state.examenes
      .map((ex) => ({ ...ex, diff: daysUntil(ex.fecha) }))
      .filter((ex) => ex.diff >= 0)
      .sort((a, b) => a.diff - b.diff)[0];

    if (!upcoming) {
      banner.innerHTML = `<div class="cb-main"><h1>¡Todos los exámenes finalizados!</h1><p class="cb-sub">Sprint Enero completado.</p></div>`;
      return;
    }
    const color = SUBJECT_COLORS[upcoming.asignatura] || '#10B981';
    banner.style.borderColor = `${color}66`;
    banner.innerHTML = `
      <div class="cb-main">
        <span class="kicker" style="color:${color};">PRÓXIMO EXAMEN</span>
        <h1>${formatDaysLabel(upcoming.diff)} para ${escapeHTML(upcoming.asignatura)} — ${formatShortDate(upcoming.fecha)}</h1>
        <p class="cb-sub">${escapeHTML(upcoming.nota)}</p>
      </div>
      <div class="cb-pill" style="color:${color};">${upcoming.diff === 0 ? 'HOY' : `${upcoming.diff}d`}</div>
    `;
  }

  function renderHoyBlockCard(dayObj, dayIndex, slotKey, slotLabel) {
    const blk = dayObj[slotKey];
    if (!blk) return null;
    const color = SUBJECT_COLORS[blk.asignatura] || '#FFFFFF';
    const exam = isExamBlock(blk);
    const card = document.createElement('article');
    card.className = `block-card ${blk.completado ? 'is-done' : ''} ${blk.pospuesta ? 'is-postponed' : ''} ${exam ? 'is-exam' : ''}`;
    card.style.setProperty('--blk-color', color);

    card.innerHTML = `
      <div class="blk-top">
        <span class="blk-slot-label">${slotLabel}</span>
        <div class="blk-badges">
          <span class="code-badge" style="--subj-color:${color}">${escapeHTML(blk.asignatura)}</span>
          ${exam ? '<span class="status-pill exam">EXAMEN</span>' : ''}
          ${blk.completado ? '<span class="status-pill done">Hecho</span>' : ''}
          ${blk.pospuesta && !blk.completado ? '<span class="status-pill postponed">Pospuesta</span>' : ''}
        </div>
      </div>
      <h3 class="blk-title">${escapeHTML(blk.titulo)}</h3>
      <p class="blk-desc">${escapeHTML(blk.descripcion)}</p>
      <div class="blk-actions">
        <button type="button" class="act-btn done-btn ${blk.completado ? 'active' : ''}">${blk.completado ? '✓ Hecho' : 'Hecho ✓'}</button>
        <button type="button" class="act-btn pend-btn ${blk.pospuesta ? 'active' : ''}">A Pendientes</button>
        <button type="button" class="act-btn move-btn">Pasar a Mañana →</button>
      </div>
    `;

    card.querySelector('.done-btn').addEventListener('click', () => {
      blk.completado = !blk.completado;
      if (blk.completado) blk.pospuesta = false;
      saveState();
      renderHoy();
    });
    card.querySelector('.pend-btn').addEventListener('click', () => {
      sendBlockToPendientes(dayObj, slotKey);
      renderHoy();
    });
    card.querySelector('.move-btn').addEventListener('click', () => {
      moveBlockToTomorrow(dayIndex, slotKey);
      renderHoy();
    });
    return card;
  }

  function renderHoy() {
    renderCountdownBanner();
    const dayIndex = state.planDiario.findIndex((d) => d.fecha === selectedDateISO);
    const safeIdx = dayIndex >= 0 ? dayIndex : 0;
    const dayObj = state.planDiario[safeIdx];
    selectedDateISO = dayObj.fecha;

    const todayISO = getTodayISO();
    document.getElementById('hoy-fase-badge').textContent = dayObj.fase + (dayObj.fecha === todayISO ? ' · HOY' : '');
    document.getElementById('hoy-dia-texto').textContent = dayObj.diaTexto;
    document.getElementById('hoy-fecha-sub').textContent = dayObj.fecha;
    document.getElementById('btn-prev-day').disabled = safeIdx === 0;
    document.getElementById('btn-next-day').disabled = safeIdx === state.planDiario.length - 1;

    const dayBlocks = [dayObj.manana, dayObj.tarde].filter(Boolean);
    const dayDone = dayBlocks.filter((b) => b.completado).length;
    document.getElementById('hoy-day-progress').textContent = `${dayDone} / ${dayBlocks.length}`;

    const container = document.getElementById('hoy-blocks-container');
    container.innerHTML = '';

    if (dayObj.esLibre) {
      const freeCard = document.createElement('div');
      freeCard.className = 'free-day-card';
      freeCard.innerHTML = `<h3>DÍA LIBRE — DESCANSO</h3><p>Recarga energías. No hay bloques de estudio programados para ${escapeHTML(dayObj.diaTexto)}.</p>`;
      container.appendChild(freeCard);
    } else {
      const mCard = renderHoyBlockCard(dayObj, safeIdx, 'manana', 'Mañana · Alta energía');
      if (mCard) container.appendChild(mCard);
      const tCard = renderHoyBlockCard(dayObj, safeIdx, 'tarde', 'Tarde · Práctica / Consolidación');
      if (tCard) container.appendChild(tCard);
    }

    if (dayObj.extras && dayObj.extras.length) {
      const label = document.createElement('div');
      label.className = 'extras-section-label';
      label.textContent = `Tareas extra movidas a este día (${dayObj.extras.length})`;
      container.appendChild(label);

      dayObj.extras.forEach((ex) => {
        const color = SUBJECT_COLORS[ex.asignatura] || '#3B82F6';
        const card = document.createElement('article');
        card.className = `block-card ${ex.completado ? 'is-done' : ''}`;
        card.style.setProperty('--blk-color', color);
        card.innerHTML = `
          <div class="blk-top">
            <span class="blk-slot-label">Extra${ex.fromDate ? ` · desde ${escapeHTML(ex.fromDate)}` : ''}</span>
            <div class="blk-badges">
              <span class="code-badge" style="--subj-color:${color}">${escapeHTML(ex.asignatura)}</span>
              <span class="status-pill extra">Extra</span>
            </div>
          </div>
          <h3 class="blk-title">${escapeHTML(ex.titulo)}</h3>
          ${ex.descripcion ? `<p class="blk-desc">${escapeHTML(ex.descripcion)}</p>` : ''}
          <div class="blk-actions">
            <button type="button" class="act-btn done-btn ${ex.completado ? 'active' : ''}">${ex.completado ? '✓ Hecho' : 'Hecho ✓'}</button>
            <button type="button" class="act-btn pend-btn">Quitar</button>
          </div>
        `;
        card.querySelector('.done-btn').addEventListener('click', () => {
          ex.completado = !ex.completado;
          saveState();
          renderHoy();
        });
        card.querySelector('.pend-btn').addEventListener('click', () => {
          dayObj.extras = dayObj.extras.filter((i) => i.id !== ex.id);
          saveState();
          renderHoy();
        });
        container.appendChild(card);
      });
    }
  }

  document.getElementById('btn-prev-day').addEventListener('click', () => {
    const idx = state.planDiario.findIndex((d) => d.fecha === selectedDateISO);
    if (idx > 0) { selectedDateISO = state.planDiario[idx - 1].fecha; renderHoy(); }
  });
  document.getElementById('btn-next-day').addEventListener('click', () => {
    const idx = state.planDiario.findIndex((d) => d.fecha === selectedDateISO);
    if (idx < state.planDiario.length - 1) { selectedDateISO = state.planDiario[idx + 1].fecha; renderHoy(); }
  });
  document.getElementById('btn-go-today').addEventListener('click', () => {
    selectedDateISO = getInitialSelectedDate();
    renderHoy();
  });

  // --- 2. VISTA: CALENDARIO ---
  function renderCalendario() {
    const stats = getGlobalStats();
    document.getElementById('cal-global-pill').textContent = `${stats.done}/${stats.total} · ${stats.pct}%`;

    const container = document.getElementById('calendar-phases-container');
    container.innerHTML = '';
    const todayISO = getTodayISO();

    ['Fase 1', 'Fase 2'].forEach((fase) => {
      const grp = document.createElement('section');
      const title = fase === 'Fase 1' ? 'Fase 1 · DDSI + arranque EC/FE (29 Dic — 13 Ene)' : 'Fase 2 · EC + FE + DESO (14 — 22 Ene)';
      grp.innerHTML = `<h3 class="phase-group-title">${title}</h3>`;

      state.planDiario.forEach((dayObj, idx) => {
        if (dayObj.fase !== fase) return;
        const hasExam = isExamBlock(dayObj.manana) || isExamBlock(dayObj.tarde);
        const card = document.createElement('div');
        card.className = `cal-day-card ${dayObj.esLibre ? 'is-free' : ''} ${dayObj.fecha === todayISO ? 'is-today' : ''} ${hasExam ? 'is-exam-day' : ''}`;

        card.innerHTML = `
          <div class="cal-day-head">
            <strong>${escapeHTML(dayObj.diaTexto)}</strong>
            <div class="blk-badges">
              ${dayObj.fecha === todayISO ? '<span class="status-pill extra">HOY</span>' : ''}
              ${dayObj.esLibre ? '<span class="status-pill">LIBRE</span>' : ''}
              ${hasExam ? '<span class="status-pill exam">EXAMEN</span>' : ''}
            </div>
          </div>
        `;

        if (dayObj.esLibre) {
          card.innerHTML += `<div class="cal-mini-sub">Día libre de descanso</div>`;
        } else {
          ['manana', 'tarde'].forEach((slotKey) => {
            const blk = dayObj[slotKey];
            if (!blk) return;
            const color = SUBJECT_COLORS[blk.asignatura] || '#fff';
            const row = document.createElement('div');
            row.className = `cal-mini-row ${blk.completado ? 'is-done' : ''}`;
            row.innerHTML = `
              <div class="cal-mini-info">
                <span class="cal-mini-title"><span style="color:${color};font-family:var(--mono);font-size:0.74rem;margin-right:6px;">${blk.asignatura}</span>${escapeHTML(blk.titulo)}</span>
                <span class="cal-mini-sub">${slotKey === 'manana' ? 'Mañana' : 'Tarde'}${blk.pospuesta && !blk.completado ? ' · Pospuesta' : ''}</span>
              </div>
              <div class="cal-mini-actions">
                <button type="button" class="mini-icon-btn done ${blk.completado ? 'active' : ''}" title="Hecho">✓</button>
                <button type="button" class="mini-icon-btn move" title="Pasar a mañana">→</button>
              </div>
            `;
            row.querySelector('.done').addEventListener('click', () => {
              blk.completado = !blk.completado;
              if (blk.completado) blk.pospuesta = false;
              saveState();
              renderCalendario();
            });
            row.querySelector('.move').addEventListener('click', () => {
              moveBlockToTomorrow(idx, slotKey);
              renderCalendario();
            });
            card.appendChild(row);
          });
        }
        grp.appendChild(card);
      });
      container.appendChild(grp);
    });
  }

  // --- 3. VISTA: ASIGNATURAS ---
  function renderAsignaturas() {
    const stats = getGlobalStats();
    document.getElementById('asig-global-pill').textContent = `${stats.done} / ${stats.total} bloques`;

    const container = document.getElementById('subjects-cards-container');
    container.innerHTML = '';

    state.examenes.forEach((ex) => {
      const color = SUBJECT_COLORS[ex.asignatura] || '#FFFFFF';
      const diff = daysUntil(ex.fecha);
      const assigned = [];
      state.planDiario.forEach((d) => {
        ['manana', 'tarde'].forEach((s) => {
          if (d[s] && d[s].asignatura === ex.asignatura) {
            assigned.push({ dia: d.diaTexto, slot: s === 'manana' ? 'M' : 'T', ...d[s] });
          }
        });
      });
      const doneCount = assigned.filter((a) => a.completado).length;
      const pct = assigned.length ? Math.round((doneCount / assigned.length) * 100) : 0;

      const card = document.createElement('article');
      card.className = 'subj-card';
      card.style.setProperty('--subj-color', color);
      card.innerHTML = `
        <div class="subj-card-top">
          <div>
            <span class="code-badge" style="--subj-color:${color}">${escapeHTML(ex.asignatura)}</span>
            <p class="subj-note" style="margin-top:6px;">${escapeHTML(ex.nota)}</p>
          </div>
          <span class="subj-cd">${formatDaysLabel(diff)}</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:${color};"></div></div>
        <div class="subj-meta"><span>${doneCount}/${assigned.length} bloques</span><span>${pct}% · ${formatShortDate(ex.fecha)}</span></div>
        <details class="subj-details">
          <summary>Ver desglose de bloques (${assigned.length})</summary>
          <div class="subj-blk-list">
            ${assigned.map((a) => `<div class="subj-blk-item ${a.completado ? 'done' : ''}"><span>${escapeHTML(a.dia)} (${a.slot}): ${escapeHTML(a.titulo)}</span><span>${a.completado ? '✓' : '○'}</span></div>`).join('')}
          </div>
        </details>
      `;
      container.appendChild(card);
    });
  }

  // --- 4. VISTA: PENDIENTES ---
  function renderPendientes() {
    const activeCount = state.pendientes.filter((p) => !p.completado).length;
    document.getElementById('pend-count-pill').textContent = `${activeCount} pendiente${activeCount === 1 ? '' : 's'}`;

    const list = document.getElementById('pendientes-list');
    if (!state.pendientes.length) {
      list.innerHTML = `<div class="empty-msg">Bandeja limpia. No tienes tareas aplazadas.</div>`;
      return;
    }

    list.innerHTML = '';
    state.pendientes.forEach((p) => {
      const color = SUBJECT_COLORS[p.asignatura] || '#71717A';
      const card = document.createElement('div');
      card.className = `pend-card ${p.completado ? 'is-done' : ''}`;
      card.innerHTML = `
        <div class="pend-top">
          <span class="code-badge" style="--subj-color:${color}">${escapeHTML(p.asignatura)}</span>
          ${p.originDate ? `<span class="hoy-fecha-sub">desde ${formatShortDate(p.originDate)}</span>` : ''}
        </div>
        <span class="pend-title">${escapeHTML(p.titulo)}</span>
        ${p.descripcion ? `<span class="pend-desc">${escapeHTML(p.descripcion)}</span>` : ''}
        <div class="pend-actions">
          <button type="button" class="act-btn done-btn ${p.completado ? 'active' : ''}">${p.completado ? '✓ Hecho' : 'Hecho ✓'}</button>
          <button type="button" class="act-btn resch-btn">Reprogramar</button>
          <button type="button" class="act-btn del-btn">Eliminar</button>
        </div>
      `;
      card.querySelector('.done-btn').addEventListener('click', () => {
        p.completado = !p.completado;
        saveState();
        renderPendientes();
      });
      card.querySelector('.resch-btn').addEventListener('click', () => openRescheduleModal(p));
      card.querySelector('.del-btn').addEventListener('click', () => {
        state.pendientes = state.pendientes.filter((x) => x.id !== p.id);
        saveState();
        renderPendientes();
      });
      list.appendChild(card);
    });
  }

  document.getElementById('pendiente-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const titulo = document.getElementById('inp-pend-titulo').value.trim();
    const descripcion = document.getElementById('inp-pend-desc').value.trim();
    const asignatura = document.getElementById('inp-pend-asig').value;
    if (!titulo) return;
    state.pendientes.unshift({ id: `p-${Date.now()}`, asignatura, titulo, descripcion, completado: false });
    saveState();
    e.target.reset();
    renderPendientes();
  });

  // --- Modal Reprogramar ---
  const reschDialog = document.getElementById('reschedule-dialog');
  const selReschDate = document.getElementById('sel-reschedule-date');

  function openRescheduleModal(pendItem) {
    reschedulePendId = pendItem.id;
    document.getElementById('reschedule-task-title').textContent = `${pendItem.asignatura}: ${pendItem.titulo}`;
    selReschDate.innerHTML = state.planDiario
      .map((d) => `<option value="${d.fecha}">${d.diaTexto}${d.esLibre ? ' (Libre)' : ''}</option>`)
      .join('');
    reschDialog.showModal();
  }

  document.getElementById('btn-close-reschedule').addEventListener('click', () => reschDialog.close());
  document.getElementById('btn-confirm-reschedule').addEventListener('click', () => {
    const p = state.pendientes.find((x) => x.id === reschedulePendId);
    const targetDay = state.planDiario.find((d) => d.fecha === selReschDate.value);
    if (!p || !targetDay) return;
    targetDay.extras.push({
      id: `ex-${Date.now()}`,
      asignatura: p.asignatura,
      titulo: p.titulo,
      descripcion: p.descripcion,
      completado: false,
      fromDate: 'Pendientes'
    });
    state.pendientes = state.pendientes.filter((x) => x.id !== p.id);
    saveState();
    reschDialog.close();
    renderPendientes();
    showToast(`Reprogramada a ${targetDay.diaTexto}`);
  });

  // --- Modal Ajustes / JSON ---
  const settingsDialog = document.getElementById('settings-dialog');
  const feedback = document.getElementById('settings-feedback');
  document.getElementById('settings-data-version').textContent = DATA_VERSION;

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
    a.download = `sprint-enero-master-${getTodayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    feedback.textContent = 'Copia JSON descargada.';
    feedback.classList.remove('hidden');
  });

  document.getElementById('inp-import-json').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!Array.isArray(parsed.planDiario) || !Array.isArray(parsed.examenes)) throw new Error();
        parsed.dataVersion = DATA_VERSION;
        if (!Array.isArray(parsed.pendientes)) parsed.pendientes = [];
        parsed.planDiario.forEach((d) => { if (!Array.isArray(d.extras)) d.extras = []; });
        state = parsed;
        saveState();
        switchView('hoy');
        feedback.textContent = 'Datos importados correctamente.';
        feedback.classList.remove('hidden');
      } catch (_) {
        feedback.textContent = 'Archivo JSON inválido.';
        feedback.classList.remove('hidden');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  document.getElementById('btn-reset-all').addEventListener('click', () => {
    if (confirm('¿Restablecer todo el Plan Diario Maestro?')) {
      state = buildFreshState();
      saveState();
      selectedDateISO = getInitialSelectedDate();
      switchView('hoy');
      settingsDialog.close();
    }
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  updatePendingBadge();
  renderHoy();
})();