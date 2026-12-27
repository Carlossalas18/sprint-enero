(() => {
  const STORAGE_KEY = 'sprint_enero_data_v2';

  // Días festivos no laborables (excluidos de días útiles)
  const HOLIDAYS = new Set([
    '2026-12-24',
    '2026-12-25',
    '2026-12-31',
    '2027-01-01',
    '2027-01-06'
  ]);

  // Tracker Interactivo de la Práctica DDSI — Pr3_2627 ("Huelva sin Límites")
  const DDSI_DELIVERY_DATE = '2027-01-10';
  const DDSI_EXAM_DATE = '2027-01-13';

  const DDSI_MILESTONE_BLOCKS = [
    {
      id: 'base',
      label: 'Bloque: Base, Login y Navegación',
      color: '#10B981',
      items: [
        {
          id: 'ddsi-m1',
          defaultDone: true,
          title: 'Configuración Maven, Hibernate y MariaDB',
          desc: 'pom.xml, hibernate.cfg.xml y HibernateUtil.java con dependencias de Hibernate, Jakarta Persistence, MariaDB y JTA.'
        },
        {
          id: 'ddsi-m2',
          defaultDone: true,
          title: 'Entidades de Modelo mapeadas',
          desc: 'Aventura.java, Cliente.java, Guia.java, Reserva.java y Turno.java.'
        },
        {
          id: 'ddsi-m3',
          defaultDone: true,
          title: 'Login y conexión dinámica con VPN',
          desc: 'VistaConexion.java, VistaMensajes.java, ControladorConexion.java y Pr3_2627.java operativos.'
        },
        {
          id: 'ddsi-m4',
          defaultDone: true,
          title: 'Ventana principal VistaPrincipal.java',
          desc: 'Sin main(), título "Huelva sin Límites", barra de menú (Inicio, Aventuras, Clientes, Guías, Salir) con los 5 JMenuItem en public y sus actionCommand (IrInicio, IrAventuras, IrClientes, IrGuias, SalirAplicacion).'
        },
        {
          id: 'ddsi-m5',
          defaultDone: true,
          title: '4 paneles JPanel Form',
          desc: 'VistaInicio.java (fondo azul claro, título "Pantalla de Inicio"), VistaGestionAventuras.java, VistaGestionClientes.java y VistaGestionGuias.java.'
        },
        {
          id: 'ddsi-m6',
          defaultDone: true,
          title: 'Navegación CardLayout en ControladorPrincipal.java',
          desc: 'Cambio instantáneo entre las 4 pantallas, cierre limpio de Hibernate desde Salir y desde la X, probado y funcionando contra MariaDB.'
        }
      ]
    },
    {
      id: 'dao',
      label: 'Bloque: Capa DAO y Tablas',
      color: '#3B82F6',
      items: [
        {
          id: 'ddsi-m7',
          defaultDone: false,
          title: 'Paquete DAO base',
          desc: 'Crear las clases DAO con su estructura y documentación Javadoc inicial.'
        },
        {
          id: 'ddsi-m8',
          defaultDone: false,
          title: '3 tipos de consultas Hibernate',
          desc: 'Implementar consulta nombrada (NamedQuery), consulta HQL y consulta SQL nativa.'
        },
        {
          id: 'ddsi-m9',
          defaultDone: false,
          title: 'Diseño de las 3 JTable no editables',
          desc: 'Añadir tablas en VistaGestionAventuras, VistaGestionClientes y VistaGestionGuias.'
        },
        {
          id: 'ddsi-m10',
          defaultDone: false,
          title: 'Carga de datos reales en tablas',
          desc: 'Conectar las 3 JTable con MariaDB a través de los DAOs.'
        }
      ]
    },
    {
      id: 'crud',
      label: 'Bloque: CRUD y Reglas R1–R13',
      color: '#F59E0B',
      items: [
        {
          id: 'ddsi-m11',
          defaultDone: false,
          title: 'Operaciones CRUD con diálogos modales',
          desc: 'Altas, bajas y modificaciones mediante JDialog modales en las entidades.'
        },
        {
          id: 'ddsi-m12',
          defaultDone: false,
          title: 'Gestión de transacciones',
          desc: 'Asegurar integridad con commit y rollback ante errores de base de datos.'
        },
        {
          id: 'ddsi-m13',
          defaultDone: false,
          title: 'Reglas de negocio R1–R13',
          desc: 'Validaciones críticas previas a BD (R1: fecha nacimiento cliente anterior a la actual; R2: categoría según edad; R3: fecha alta guía anterior a la actual; R4–R12: gestión de reservas, estados de aventuras y consultas con parámetros; R13: generación automática de IDs incrementando el mayor valor previo manteniendo el formato).'
        }
      ]
    },
    {
      id: 'utilidades',
      label: 'Bloque: Parte 4 — Utilidades',
      color: '#A855F7',
      items: [
        {
          id: 'ddsi-m14',
          defaultDone: false,
          title: 'Gestión de Reservas',
          desc: 'Añadir menú Utilidades → Reservas (AbrirReservas) con su vista, controlador y lógica.'
        },
        {
          id: 'ddsi-m15',
          defaultDone: false,
          title: 'Estadísticas de Ocupación',
          desc: 'Añadir Utilidades → Estadísticas de Ocupación (AbrirEstadisticas) con consultas parametrizadas.'
        }
      ]
    },
    {
      id: 'entrega',
      label: 'Bloque: Entrega y Validación',
      color: '#EF4444',
      items: [
        {
          id: 'ddsi-m16',
          defaultDone: false,
          title: 'Revisión final y simulacro de examen',
          desc: 'Completar Javadoc/documentación del proyecto y practicar modificaciones rápidas típicas del examen de validación (nueva consulta HQL/SQL/nombrada, columna o filtro en JTable, validación nueva o ajuste de diálogo CRUD).'
        }
      ]
    }
  ];

  const DDSI_MILESTONES_FLAT = DDSI_MILESTONE_BLOCKS.flatMap((b) => b.items);

  function getDefaultDdsiMilestones() {
    const map = {};
    DDSI_MILESTONES_FLAT.forEach((m) => {
      map[m.id] = Boolean(m.defaultDone);
    });
    return map;
  }

  // Plan de Estudio Diario en Modo Examen — Estructura de Computadores (EC)
  const EC_EXAM_PLAN_BLOCKS = [
    {
      id: 'b1',
      title: 'BLOQUE 1: Dominar los 3 Problemas Tipo (8 días)',
      days: [
        { date: '2026-12-27', label: 'Día 1 (Dom 27 dic)', topic: 'Problema 1.1 y 1.2 (T5)', desc: 'Leer modos de direccionamiento y formatos en T5. Hacer apartados 1.1 y 1.2 de Feb 2020 y Sept 2020 (comprobar con solución).' },
        { date: '2026-12-28', label: 'Día 2 (Lun 28 dic)', topic: 'Problema 1.1 y 1.2 (T5)', desc: 'Hacer apartados 1.1 y 1.2 de Ene 2023 y Ene 2025. Dominar saltos $-x, ++, -- y reparto de bits.' },
        { date: '2026-12-29', label: 'Día 3 (Mar 29 dic)', topic: 'Problema 1.3 (T2)', desc: 'Aprender el método matemático exacto de clase para IEEE 754 (logaritmo, zona normalizada/desnormalizada, resolución). Hacer 1.3 de Feb 2020, Ene 2023 y Ene 2025.' },
        { date: '2026-12-30', label: 'Día 4 (Mié 30 dic)', topic: 'Problema 1 completo', desc: 'Repaso exprés de un P1 completo cronometrado sin mirar apuntes + repasar fallos.' },
        { date: '2026-12-31', rest: true, label: 'Descanso (Jue 31 dic)', topic: 'Nochevieja', desc: 'Día no laborable de descanso.' },
        { date: '2027-01-01', rest: true, label: 'Descanso (Vie 1 ene)', topic: 'Año Nuevo', desc: 'Día no laborable de descanso.' },
        { date: '2027-01-02', label: 'Día 5 (Sáb 2 ene)', topic: 'Problema 2 (T3)', desc: 'Estudiar decodificación completa, tamaños básicos y tipos de módulos (EPROM/NOVRAM/RAM). Hacer P2 de Feb 2020 y Sept 2020.' },
        { date: '2027-01-03', label: 'Día 6 (Dom 3 ene)', topic: 'Problema 2 (T3)', desc: 'Hacer P2 de Ene 2023 (mapa no común) y Ene 2025 (esquema completo con líneas entrada/salida y decodificadores).' },
        { date: '2027-01-04', label: 'Día 7 (Lun 4 ene)', topic: 'Problema 3 (T6)', desc: 'Estudiar ciclo de instrucción en buses, DMA (modo continuo vs byte) e interrupción vectorizada. Hacer P3 de Ene 2023 (comparar con plantilla resuelta).' },
        { date: '2027-01-05', rest: true, label: 'Descanso (Mar 5 ene)', topic: 'Reyes', desc: 'Día no laborable de descanso.' },
        { date: '2027-01-06', rest: true, label: 'Descanso (Mié 6 ene)', topic: 'Reyes', desc: 'Día no laborable de descanso.' },
        { date: '2027-01-07', label: 'Día 8 (Jue 7 ene)', topic: 'Problema 3 (T6)', desc: 'Hacer P3 de Ene 2025 (modo continuo) y Feb 2020 (modo byte). Repasar tabla de valores Inicial/Intermedio/Final.' }
      ]
    },
    {
      id: 'b2',
      title: 'BLOQUE 2: Lectura Rápida + Tests por Temas (5 días)',
      days: [
        { date: '2027-01-08', label: 'Día 9 (Vie 8 ene)', topic: 'Test T1 y T2', desc: 'Lectura rápida de esquemas T1 (Von Neumann, rupturas, máquinas de 1-3 dir.) y T2 (C2, Exceso Z, Hamming/CRC, redondeo, normalización). Hacer preguntas test T1 y T2 de Ene 2023 y Ene 2025.' },
        { date: '2027-01-09', label: 'Día 10 (Sáb 9 ene)', topic: 'Test T3', desc: 'Lectura rápida de T3 (SRAM vs DRAM, memoria virtual, caché serie/paralelo, entrelazada orden inferior). Hacer preguntas test T3 de Ene 2023 y Ene 2025.' },
        { date: '2027-01-10', label: 'Día 11 (Dom 10 ene)', topic: 'Test T4 y T5', desc: 'Lectura rápida de T4 (extensión de signo, redondeo, coprocesadores) y T5 (interrupciones hw/sw, CALL/RET/IRET, arranque PC). Hacer preguntas test T4 y T5 de Ene 2023 y Ene 2025.' },
        { date: '2027-01-11', label: 'Día 12 (Lun 11 ene)', topic: 'Test T6', desc: 'Lectura rápida de T6 (operaciones E/S, modos DMAC, CLI, controlador de interrupciones). Hacer preguntas test T6 de Ene 2023 y Ene 2025.' },
        { date: '2027-01-12', label: 'Día 13 (Mar 12 ene)', topic: 'Test Global + Fallos', desc: 'Hacer los tests completos de Ene 2023 y Ene 2025 cronometrados (30 min cada uno). Anotar preguntas repetidas y trampa.' }
      ]
    },
    {
      id: 'b3',
      title: 'BLOQUE 3: Simulacros Reales y Pulido Final (7 días)',
      days: [
        { date: '2027-01-13', label: 'Día 14 (Mié 13 ene)', topic: 'Simulacro 1', desc: 'Examen completo Sept 2020 (P1 + P2 + P3) sin mirar soluciones. Corregir fallos.' },
        { date: '2027-01-14', label: 'Día 15 (Jue 14 ene)', topic: 'Repaso Fallos 1', desc: 'Repetir los ejercicios que fallaron en el Simulacro 1 + 1 extra de IEEE 754 o P2.' },
        { date: '2027-01-15', label: 'Día 16 (Vie 15 ene)', topic: 'Simulacro 2', desc: 'Examen completo Ene 2023 (Test + P1 + P2 + P3) cronometrado. Corregir al detalle.' },
        { date: '2027-01-16', label: 'Día 17 (Sáb 16 ene)', topic: 'Repaso Fallos 2', desc: 'Practicar únicamente cronograma P3 y formatos P1.2 (donde suele haber despistes).' },
        { date: '2027-01-17', label: 'Día 18 (Dom 17 ene)', topic: 'Simulacro 3', desc: 'Examen completo Ene 2025 (Test + P1 + P2 + P3) cronometrado en condiciones reales.' },
        { date: '2027-01-18', label: 'Día 19 (Lun 18 ene)', topic: 'Repaso Estratégico', desc: '1 problema de cada tipo rápido (o revisar plantillas) + leer lista de preguntas trampa del test.' },
        { date: '2027-01-19', label: 'Día 20 (Mar 19 ene)', topic: 'Pre-examen', desc: 'Ojeo ligero a la hoja de fórmulas (IEEE 754, tamaños básicos, direccionamiento) y descanso para el día 20.' }
      ]
    }
  ];

  const EC_PLAN_DAYS_FLAT = EC_EXAM_PLAN_BLOCKS.flatMap((b) => b.days);

  const DEFAULT_DATA = {
    desoReviewStatus: 'pending',
    ecPlanDone: {},
    ddsiMilestones: getDefaultDdsiMilestones(),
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
        tagText: 'Pr3_2627 "Huelva sin Límites" • Java/Hibernate',
        tagStyle: 'warn',
        focus: 'Entrega práctica (<10 ene) + Examen validación/teoría (13 ene)',
        examDate: '2027-01-13',
        blocks: ['Teoría', 'Problemas'],
        topics: [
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
        focus: 'Test + Problemas • Plan Modo Examen 20 días',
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
  let ddsiFilter = 'all'; // 'all' | 'pending' | 'done'

  function getTodayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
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
      if (!parsed.ecPlanDone || typeof parsed.ecPlanDone !== 'object') parsed.ecPlanDone = {};
      if (!parsed.ddsiMilestones || typeof parsed.ddsiMilestones !== 'object') {
        parsed.ddsiMilestones = getDefaultDdsiMilestones();
      } else {
        DDSI_MILESTONES_FLAT.forEach((m) => {
          if (typeof parsed.ddsiMilestones[m.id] !== 'boolean') {
            parsed.ddsiMilestones[m.id] = Boolean(m.defaultDone);
          }
        });
      }
      return parsed;
    } catch (_) {
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function getDdsiProgress() {
    const total = DDSI_MILESTONES_FLAT.length;
    const done = DDSI_MILESTONES_FLAT.filter((m) => state.ddsiMilestones[m.id]).length;
    const pending = total - done;
    const pct = Number(((done / Math.max(1, total)) * 100).toFixed(1));
    const pctText = pct.toLocaleString('es-ES', { minimumFractionDigits: pct % 1 === 0 ? 0 : 1, maximumFractionDigits: 1 });
    const nextPending = DDSI_MILESTONES_FLAT.find((m) => !state.ddsiMilestones[m.id]) || null;
    return { done, pending, total, pct, pctText, nextPending };
  }

  function getEcPlanProgress() {
    const studyDays = EC_PLAN_DAYS_FLAT.filter((d) => !d.rest);
    const done = studyDays.filter((d) => state.ecPlanDone[d.date]).length;
    const total = studyDays.length;
    return { done, total, pct: Math.round((done / Math.max(1, total)) * 100) };
  }

  function getCalendarDaysRemaining(targetDateStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(targetDateStr + 'T00:00:00');
    const diff = Math.round((target - today) / (1000 * 60 * 60 * 24));
    return diff;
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

  navBtns.forEach((btn) => btn.addEventListener('click', () => switchView(btn.dataset.view)));

  // --- Utilidades fechas ---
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
      if (!HOLIDAYS.has(toLocalISO(cursor))) count++;
      cursor.setDate(cursor.getDate() + 1);
    }
    return count;
  }

  function toLocalISO(dateObj) {
    return `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}-${String(dateObj.getDate()).padStart(2, '0')}`;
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
    return { pct: Math.round(((done + review * 0.5) / topics.length) * 100), done, total: topics.length };
  }

  function getSubject(id) { return state.subjects.find((s) => s.id === id); }
  function escapeHTML(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function populateSubjectSelects() {
    const sorted = [...state.subjects].sort((a, b) => (a.examDate || '9999').localeCompare(b.examDate || '9999'));
    const opts = sorted.map((s) => `<option value="${s.id}">${s.id} — ${s.name}</option>`).join('');
    document.getElementById('inp-goal-subject').innerHTML = opts;
    document.getElementById('inp-exam-subject').innerHTML = opts;
  }

  // --- Estado interactivo DESO ---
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
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = DESO_REVIEW_CYCLE.indexOf(state.desoReviewStatus);
      state.desoReviewStatus = DESO_REVIEW_CYCLE[(idx + 1) % DESO_REVIEW_CYCLE.length];
      saveState();
      onChangeCallback();
    });
    return btn;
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

    const sortedSubjects = [...state.subjects].sort((a, b) =>
      (a.examDate || '9999-99-99').localeCompare(b.examDate || '9999-99-99')
    );

    sortedSubjects.forEach((subj) => {
      let prog;
      let progLabel;
      let progText;
      if (subj.id === 'EC') {
        prog = getEcPlanProgress();
        progLabel = `${prog.done}/${prog.total} días Plan EC`;
        progText = `${prog.pct}%`;
      } else if (subj.id === 'DDSI') {
        prog = getDdsiProgress();
        progLabel = `${prog.done}/${prog.total} hitos Pr3_2627`;
        progText = `${prog.pctText}%`;
      } else {
        prog = calcTopicScore(subj.topics);
        progLabel = `${prog.done}/${prog.total} dominados`;
        progText = `${prog.pct}%`;
      }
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
          <span>${progLabel}</span>
          <span>${progText}</span>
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

  // --- Render Tracker Pr3_2627 DDSI ("Huelva sin Límites") ---
  function renderDdsiTrackerSection() {
    const wrap = document.getElementById('ddsi-tracker-section');
    const prog = getDdsiProgress();
    const deliveryDays = getCalendarDaysRemaining(DDSI_DELIVERY_DATE);
    const examDays = getCalendarDaysRemaining(DDSI_EXAM_DATE);

    const deliveryLabel = deliveryDays < 0 ? 'Finalizado' : deliveryDays === 0 ? '¡HOY!' : `${deliveryDays} días`;
    const examLabel = examDays < 0 ? 'Finalizado' : examDays === 0 ? '¡HOY!' : `${examDays} días`;

    wrap.innerHTML = `
      <div class="ddsi-summary-card">
        <div class="ddsi-head">
          <div>
            <span class="kicker">TRACKER INTERACTIVO · PR3_2627 ("HUELVA SIN LÍMITES")</span>
            <h2>Java + Swing + Hibernate + MariaDB (MVC en NetBeans)</h2>
          </div>
          <span class="count-pill">${prog.done}/${prog.total} completados · ${prog.pending} pendientes (${prog.pctText}%)</span>
        </div>

        <div class="ddsi-countdown-grid">
          <div class="ddsi-cd-card">
            <div>
              <strong>Entrega final del proyecto</strong>
              <span>Antes del 10 de enero de 2027</span>
            </div>
            <span class="countdown-box ${deliveryDays <= 7 ? 'urgent' : ''}">${deliveryLabel}</span>
          </div>
          <div class="ddsi-cd-card">
            <div>
              <strong>Examen DDSI (Validación + Teoría)</strong>
              <span>13 de enero de 2027</span>
            </div>
            <span class="countdown-box ${examDays <= 7 ? 'urgent' : ''}">${examLabel}</span>
          </div>
        </div>

        <div class="progress-track lg">
          <div class="progress-fill" style="width: ${prog.pct}%; background: #10B981;"></div>
        </div>

        <div class="ddsi-weight-box">
          <span class="ddsi-disclaimer-tag">Progreso sobre hitos técnicos (no puntos oficiales)</span>
          <p><strong>Evaluación Continua (50% de la nota final):</strong> 20% documentación y funcionalidad del proyecto entregado + 30% examen de validación del proyecto (mínimo requerido: <strong>3,5 / 10</strong> en este examen para aprobar en continua).</p>
          <p><strong>Evaluación Única Final (referencia):</strong> el examen de validación pondera el 40% (mínimo 5 en cada elemento evaluable).</p>
        </div>

        <div class="ddsi-filter-row" role="tablist" aria-label="Filtrar hitos">
          <button type="button" class="ddsi-filter-btn ${ddsiFilter === 'all' ? 'active' : ''}" data-filter="all">Todos (${prog.total})</button>
          <button type="button" class="ddsi-filter-btn ${ddsiFilter === 'pending' ? 'active' : ''}" data-filter="pending">Pendientes (${prog.pending})</button>
          <button type="button" class="ddsi-filter-btn ${ddsiFilter === 'done' ? 'active' : ''}" data-filter="done">Completados (${prog.done})</button>
        </div>
      </div>
    `;

    wrap.querySelectorAll('.ddsi-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        ddsiFilter = btn.dataset.filter;
        renderDdsiTrackerSection();
      });
    });

    DDSI_MILESTONE_BLOCKS.forEach((blk) => {
      const filteredItems = blk.items.filter((item) => {
        const done = Boolean(state.ddsiMilestones[item.id]);
        if (ddsiFilter === 'pending') return !done;
        if (ddsiFilter === 'done') return done;
        return true;
      });

      if (!filteredItems.length) return;

      const blkDone = blk.items.filter((i) => state.ddsiMilestones[i.id]).length;
      const group = document.createElement('div');
      group.className = 'ddsi-group-card';
      group.innerHTML = `
        <div class="ddsi-group-head">
          <span class="ddsi-block-tag" style="background:${blk.color}22;color:${blk.color};border:1px solid ${blk.color}55;">
            ${escapeHTML(blk.label)}
          </span>
          <span class="ec-block-count">${blkDone}/${blk.items.length}</span>
        </div>
        <div class="ddsi-list"></div>
      `;

      const listEl = group.querySelector('.ddsi-list');
      filteredItems.forEach((item) => {
        const isDone = Boolean(state.ddsiMilestones[item.id]);
        const row = document.createElement('div');
        row.className = `ddsi-item-row ${isDone ? 'is-done' : ''}`;
        row.innerHTML = `
          <button type="button" class="ddsi-check-btn" aria-label="Marcar hito">${isDone ? '✓' : ''}</button>
          <div class="ddsi-item-body">
            <span class="ddsi-item-title">${escapeHTML(item.title)}</span>
            <span class="ddsi-item-desc">${escapeHTML(item.desc)}</span>
          </div>
        `;
        row.querySelector('.ddsi-check-btn').addEventListener('click', () => {
          state.ddsiMilestones[item.id] = !state.ddsiMilestones[item.id];
          saveState();
          renderDdsiTrackerSection();
        });
        listEl.appendChild(row);
      });

      wrap.appendChild(group);
    });
  }

  // --- Widget resumen DDSI en HOY ---
  function renderTodayDdsiCard() {
    const card = document.getElementById('today-ddsi-card');
    const prog = getDdsiProgress();
    const deliveryDays = getCalendarDaysRemaining(DDSI_DELIVERY_DATE);
    const daysText = deliveryDays < 0 ? 'Entrega pasada' : deliveryDays === 0 ? '¡Entrega hoy!' : `Faltan ${deliveryDays} días para el 10 ene`;

    card.classList.remove('hidden');
    card.innerHTML = `
      <div class="today-ddsi-top">
        <span class="kicker" style="margin:0;color:#34D399;">PR3_2627 DDSI · "HUELVA SIN LÍMITES"</span>
        <span class="code-badge" style="--subj-color:#10B981;">${prog.pctText}%</span>
      </div>
      <div class="today-ddsi-title">${daysText} · ${prog.done}/${prog.total} hitos completados</div>
      <div class="today-ddsi-desc">
        ${prog.nextPending
          ? `Siguiente pendiente: <strong>${escapeHTML(prog.nextPending.title)}</strong>`
          : '¡Todos los hitos técnicos completados! Listo para entrega y validación.'}
      </div>
      <div class="today-ddsi-meta">
        <div class="progress-track" style="flex:1;min-width:120px;">
          <div class="progress-fill" style="width:${prog.pct}%;background:#10B981;"></div>
        </div>
        <button type="button" class="ddsi-open-link" id="btn-open-ddsi-from-today">Abrir tracker →</button>
      </div>
    `;

    card.querySelector('#btn-open-ddsi-from-today').addEventListener('click', () => {
      activeSubjectId = 'DDSI';
      switchView('subject');
    });
  }

  // --- Render Plan EC — Modo Examen dentro de EC ---
  function renderEcPlanSection() {
    const wrap = document.getElementById('ec-plan-section');
    const prog = getEcPlanProgress();
    const todayISO = getTodayISO();

    wrap.innerHTML = `
      <div class="ec-summary-card">
        <div class="ec-summary-head">
          <div>
            <span class="kicker">PLAN EC — MODO EXAMEN</span>
            <h2>Estructura de Computadores · 20 días efectivos</h2>
            <p class="ec-meta-line">
              Fecha: <strong>20 de enero de 2027</strong> · Días efectivos: 20 días (27 dic – 19 ene) · Descansos: 31 dic, 1 ene, 5 ene, 6 ene
            </p>
          </div>
          <span class="count-pill">${prog.done} / ${prog.total} días (${prog.pct}%)</span>
        </div>

        <div class="progress-track lg">
          <div class="progress-fill" style="width: ${prog.pct}%; background: #3B82F6;"></div>
        </div>

        <div class="ec-rubric-grid">
          <div class="ec-rubric-item">
            <strong>P1 (3,5 pts)</strong>
            <span>1.1 Traza ensamblador (T5) + 1.2 Formatos de instrucción (T5) + 1.3 IEEE 754 Doble Precisión (T2).</span>
          </div>
          <div class="ec-rubric-item">
            <strong>P2 (3,0 pts)</strong>
            <span>Mapa de memoria/E/S, justificación de módulos y esquema con decodificadores (T3).</span>
          </div>
          <div class="ec-rubric-item">
            <strong>P3 (3,5 pts)</strong>
            <span>Cronograma de buses con CPU + DMA + Interrupción y tabla de contenidos (T6/T5).</span>
          </div>
          <div class="ec-rubric-item">
            <strong>Test (3,0 pts)</strong>
            <span>25 preguntas (30 min).</span>
          </div>
        </div>
      </div>
    `;

    EC_EXAM_PLAN_BLOCKS.forEach((blk, idx) => {
      const studyDays = blk.days.filter((d) => !d.rest);
      const doneInBlk = studyDays.filter((d) => state.ecPlanDone[d.date]).length;
      const containsToday = blk.days.some((d) => d.date === todayISO);

      const details = document.createElement('details');
      details.className = 'ec-block-details';
      if (containsToday || (idx === 0 && !EC_PLAN_DAYS_FLAT.some((d) => d.date === todayISO))) {
        details.open = true;
      }

      details.innerHTML = `
        <summary>
          <span>${escapeHTML(blk.title)}</span>
          <span class="ec-block-count">${doneInBlk}/${studyDays.length}</span>
        </summary>
        <div class="ec-days-list"></div>
      `;

      const listEl = details.querySelector('.ec-days-list');
      blk.days.forEach((d) => {
        const isToday = d.date === todayISO;
        const isDone = Boolean(state.ecPlanDone[d.date]);
        const row = document.createElement('div');
        row.className = `ec-day-row ${d.rest ? 'is-rest' : ''} ${isToday ? 'is-today' : ''} ${isDone && !d.rest ? 'is-done' : ''}`;

        row.innerHTML = `
          ${d.rest
            ? `<div class="ec-day-check" style="visibility:hidden;"></div>`
            : `<button type="button" class="ec-day-check" aria-label="Marcar día como completado">${isDone ? '✓' : ''}</button>`
          }
          <div class="ec-day-body">
            <div class="ec-day-title">
              <span>${escapeHTML(d.label)} — ${escapeHTML(d.topic)}</span>
              ${isToday ? '<span class="today-pill">HOY</span>' : ''}
              ${d.rest ? '<span class="rest-pill">DESCANSO</span>' : ''}
            </div>
            <div class="ec-day-desc">${escapeHTML(d.desc)}</div>
          </div>
        `;

        if (!d.rest) {
          row.querySelector('.ec-day-check').addEventListener('click', () => {
            state.ecPlanDone[d.date] = !state.ecPlanDone[d.date];
            saveState();
            renderSubjectDetail();
          });
        }
        listEl.appendChild(row);
      });

      wrap.appendChild(details);
    });
  }

  // --- 2. Render DETALLE DE ASIGNATURA ---
  const STATUS_CYCLE = ['pendiente', 'repasando', 'dominado'];
  const STATUS_LABELS = { pendiente: 'Pendiente', repasando: 'Repasando', dominado: 'Dominado' };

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

    // Tracker Pr3_2627 DDSI
    const ddsiWrap = document.getElementById('ddsi-tracker-section');
    if (subj.id === 'DDSI') {
      ddsiWrap.classList.remove('hidden');
      renderDdsiTrackerSection();
    } else {
      ddsiWrap.classList.add('hidden');
      ddsiWrap.innerHTML = '';
    }

    // Sección Plan EC — Modo Examen
    const ecPlanWrap = document.getElementById('ec-plan-section');
    if (subj.id === 'EC') {
      ecPlanWrap.classList.remove('hidden');
      renderEcPlanSection();
    } else {
      ecPlanWrap.classList.add('hidden');
      ecPlanWrap.innerHTML = '';
    }

    const blocksWrap = document.getElementById('detail-blocks-progress');
    blocksWrap.innerHTML = '';
    subj.blocks.forEach((blk) => {
      const blkTopics = subj.topics.filter((t) => t.block === blk);
      const prog = calcTopicScore(blkTopics);
      const el = document.createElement('div');
      el.className = 'block-prog-card';
      el.innerHTML = `
        <div class="bp-head"><span>${escapeHTML(blk)}</span><span>${prog.pct}%</span></div>
        <div class="progress-track"><div class="progress-fill" style="width: ${prog.pct}%; background: ${subj.color};"></div></div>
      `;
      blocksWrap.appendChild(el);
    });

    document.getElementById('inp-topic-block').innerHTML = subj.blocks
      .map((b) => `<option value="${escapeHTML(b)}">${escapeHTML(b)}</option>`).join('');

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
            t.status = STATUS_CYCLE[(STATUS_CYCLE.indexOf(t.status) + 1) % STATUS_CYCLE.length];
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
    subj.topics.push({ id: `t-${Date.now()}`, block, title, status: 'pendiente' });
    saveState();
    e.target.reset();
    renderSubjectDetail();
  });

  // --- 3. Render HOY (Widgets DDSI y EC + Calendario Inteligente) ---
  function renderTodayEcCard() {
    const card = document.getElementById('today-ec-card');
    const planItem = EC_PLAN_DAYS_FLAT.find((d) => d.date === selectedDateISO);

    if (!planItem) {
      card.classList.add('hidden');
      card.innerHTML = '';
      return;
    }

    card.classList.remove('hidden');
    const prog = getEcPlanProgress();

    if (planItem.rest) {
      card.className = 'today-ec-card is-rest';
      card.innerHTML = `
        <div class="today-ec-top">
          <span class="kicker" style="margin:0;">PLAN EC — MODO EXAMEN (${prog.done}/${prog.total})</span>
          <span class="rest-pill">DESCANSO</span>
        </div>
        <div class="today-ec-title">Hoy toca descanso en EC — ${escapeHTML(planItem.topic)}</div>
        <div class="today-ec-desc">${escapeHTML(planItem.label)}. Recupera energía para retomar el plan.</div>
        <div class="today-ec-actions">
          <button type="button" class="ec-open-link" id="btn-open-ec-from-today">Ver plan completo de EC →</button>
        </div>
      `;
    } else {
      const isDone = Boolean(state.ecPlanDone[planItem.date]);
      card.className = `today-ec-card ${isDone ? 'is-done' : ''}`;
      card.innerHTML = `
        <div class="today-ec-top">
          <span class="kicker" style="margin:0;color:${isDone ? '#34D399' : '#93C5FD'};">PLAN EC — MODO EXAMEN (${prog.done}/${prog.total})</span>
          <span class="code-badge" style="--subj-color:#3B82F6;">EC</span>
        </div>
        <div class="today-ec-title">${escapeHTML(planItem.label)} — ${escapeHTML(planItem.topic)}</div>
        <div class="today-ec-desc">${escapeHTML(planItem.desc)}</div>
        <div class="today-ec-actions">
          <button type="button" class="ec-check-btn ${isDone ? 'done' : ''}" id="btn-toggle-ec-today">
            ${isDone ? '✓ Completado hoy' : 'Marcar día completado'}
          </button>
          <button type="button" class="ec-open-link" id="btn-open-ec-from-today">Ver plan completo →</button>
        </div>
      `;
      card.querySelector('#btn-toggle-ec-today').addEventListener('click', () => {
        state.ecPlanDone[planItem.date] = !state.ecPlanDone[planItem.date];
        saveState();
        renderTodayEcCard();
      });
    }

    card.querySelector('#btn-open-ec-from-today').addEventListener('click', () => {
      activeSubjectId = 'EC';
      switchView('subject');
    });
  }

  function renderTimeline() {
    const strip = document.getElementById('timeline-strip');
    strip.innerHTML = '';
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date('2027-01-22T00:00:00');
    const dows = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
    const examDatesMap = {};
    state.subjects.forEach((s) => { if (s.examDate) examDatesMap[s.examDate] = s.id; });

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
        <span class="dp-tag">${isHoliday ? 'FEST' : examCode || ''}</span>
      `;
      pill.addEventListener('click', () => { selectedDateISO = iso; renderToday(); });
      strip.appendChild(pill);
      cursor.setDate(cursor.getDate() + 1);
    }
  }

  function renderToday() {
    renderTodayDdsiCard();
    renderTodayEcCard();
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
        : `<div class="empty-msg">Sin metas extra para este día. Pulsa <strong>Auto-generar Plan del Día</strong> o añade una arriba.</div>`;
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
      item.querySelector('.goal-check').addEventListener('click', () => { g.done = !g.done; saveState(); renderToday(); });
      item.querySelector('.del-btn').addEventListener('click', () => { state.goals = state.goals.filter((x) => x.id !== g.id); saveState(); renderToday(); });
      list.appendChild(item);
    });
  }

  document.getElementById('btn-auto-plan').addEventListener('click', () => {
    if (HOLIDAYS.has(selectedDateISO)) return;
    const isPhaseOne = selectedDateISO <= '2027-01-13';
    const primaryIds = isPhaseOne ? ['MP', 'DDSI'] : ['EC', 'FE', 'DESO'];
    const existingTexts = new Set(state.goals.filter((g) => (g.date || getTodayISO()) === selectedDateISO).map((g) => g.text));

    const candidates = [];
    primaryIds.forEach((sid) => {
      const subj = getSubject(sid);
      if (!subj) return;
      subj.topics.filter((t) => t.status !== 'dominado').forEach((t) => {
        candidates.push({ subjectId: sid, priority: t.status === 'pendiente' ? 'alta' : 'media', text: `${t.title} (${t.block})` });
      });
    });

    if (candidates.length < 3) {
      state.subjects.forEach((subj) => {
        if (primaryIds.includes(subj.id)) return;
        subj.topics.filter((t) => t.status !== 'dominado').forEach((t) => {
          candidates.push({ subjectId: subj.id, priority: 'media', text: `${t.title} (${t.block})` });
        });
      });
    }

    const picked = [];
    const seenSubj = new Set();
    for (const c of candidates) {
      if (picked.length >= 3) break;
      if (!existingTexts.has(c.text) && !seenSubj.has(c.subjectId)) { picked.push(c); seenSubj.add(c.subjectId); }
    }
    for (const c of candidates) {
      if (picked.length >= 3) break;
      if (!existingTexts.has(c.text) && !picked.includes(c)) picked.push(c);
    }

    picked.forEach((p, idx) => {
      state.goals.unshift({ id: `auto-${Date.now()}-${idx}`, date: selectedDateISO, text: p.text, subjectId: p.subjectId, priority: p.priority, done: false });
    });
    saveState();
    renderToday();
  });

  document.getElementById('goal-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = document.getElementById('inp-goal-text').value.trim();
    if (!text) return;
    state.goals.unshift({
      id: `g-${Date.now()}`, date: selectedDateISO, text,
      subjectId: document.getElementById('inp-goal-subject').value,
      priority: document.getElementById('inp-goal-priority').value, done: false
    });
    saveState();
    document.getElementById('inp-goal-text').value = '';
    renderToday();
  });

  // --- 4. Render SIMULACROS ---
  function renderExams() {
    const list = document.getElementById('exams-list');
    document.getElementById('exams-summary').textContent = `${state.exams.length} registro${state.exams.length === 1 ? '' : 's'}`;
    if (!state.exams.length) { list.innerHTML = `<div class="empty-msg">Aún no hay simulacros registrados.</div>`; return; }
    list.innerHTML = '';
    [...state.exams].sort((a, b) => (b.date || '').localeCompare(a.date || '')).forEach((ex) => {
      const subj = getSubject(ex.subjectId);
      const passed = Number(ex.score) >= Number(ex.minScore);
      const el = document.createElement('div');
      el.className = 'exam-card';
      el.innerHTML = `
        <div class="exam-info">
          <div class="goal-tags"><span class="code-badge" style="--subj-color:${subj ? subj.color : '#fff'}">${ex.subjectId}</span><span class="exam-sub">${escapeHTML(ex.block)} · ${ex.date || ''}</span></div>
          <span class="exam-title">${escapeHTML(ex.title)}</span>
          <span class="exam-sub">Mínimo requerido: ${Number(ex.minScore).toFixed(2)} · ${passed ? 'Llegas al mínimo' : 'Por debajo del mínimo'}</span>
        </div>
        <div class="exam-score-wrap">
          <div class="score-badge ${passed ? 'pass' : 'fail'}">${Number(ex.score).toFixed(2)}</div>
          <button type="button" class="del-btn" title="Eliminar">✕</button>
        </div>
      `;
      el.querySelector('.del-btn').addEventListener('click', () => { state.exams = state.exams.filter((x) => x.id !== ex.id); saveState(); renderExams(); });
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

  document.getElementById('btn-open-settings').addEventListener('click', () => { feedback.classList.add('hidden'); settingsDialog.showModal(); });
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
        if (!parsed.ecPlanDone) parsed.ecPlanDone = {};
        if (!parsed.ddsiMilestones) parsed.ddsiMilestones = getDefaultDdsiMilestones();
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

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  populateSubjectSelects();
  renderDashboard();
})();