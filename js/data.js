const OBRAS_DESTACADAS = [
  {
    codigo: "MD-001",
    titulo: "Lorem ipsum",
    autores: "Lorem ipsum dolor sit amet",
    catedra: "Artes Multimediales 1",
    formato: "Lorem ipsum",
    anio: "2026",
    imagen: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1200&q=80",
    url: "#"
  },
  {
    codigo: "MD-002",
    titulo: "Dolor sit amet",
    autores: "Consectetur adipiscing elit",
    catedra: "Proyecto Visual 1",
    formato: "Lorem ipsum",
    anio: "2026",
    imagen: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    url: "#"
  },
  {
    codigo: "MD-003",
    titulo: "Consectetur elit",
    autores: "Sed do eiusmod tempor",
    catedra: "Laboratorio de Sonido 1",
    formato: "Lorem ipsum",
    anio: "2026",
    imagen: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    url: "#"
  }
];

/* =========================================================
   PLAN DE ESTUDIOS REAL · LIC. EN ARTES MULTIMEDIALES (UNA)
   ========================================================= */
const PLAN_ESTUDIOS = {
  "anio-1": {
    kicker: "NIVEL INICIAL",
    titulo: "1º AÑO",
    hito: null,
    materias: [
      { num: "01", codigo: "PV1", nombre: "Proyecto Visual 1", desc: "Imagen, composición, fotografía y lenguajes visuales." },
      { num: "02", codigo: "LS1", nombre: "Laboratorio de Sonido 1", desc: "Acústica, escucha, registro y edición sonora." },
      { num: "03", codigo: "IG", nombre: "Informática General", desc: "Lógica de programación y bases de desarrollo web." },
      { num: "04", codigo: "AM1", nombre: "Artes Multimediales 1", desc: "Cruces entre arte, código creativo, medios y tecnología." },
      { num: "05", codigo: "HSA1", nombre: "Historia Sociocultural del Arte 1", desc: "Arte, sociedad y procesos históricos culturales." },
      { num: "06", codigo: "HSA2", nombre: "Historia Sociocultural del Arte 2", desc: "Vanguardias, modernidad y transformaciones artísticas." },
      { num: "07", codigo: "SG", nombre: "Semiología General", desc: "Teoría del signo, lenguaje y producción de sentido." },
      { num: "08", codigo: "SAA", nombre: "Semiótica de las Artes Audiovisuales", desc: "Análisis del discurso visual, sonoro y audiovisual." }
    ]
  },
  "anio-2": {
    kicker: "TÍTULO INTERMEDIO",
    titulo: "2º AÑO",
    hito: {
      texto: "Al completar este ciclo accedés al título de Técnico/a en Artes Multimediales.",
      etiqueta: "HITO ACADÉMICO"
    },
    materias: [
      { num: "01", codigo: "PV2", nombre: "Proyecto Visual 2", desc: "Narrativas visuales, animación y sistemas complejos." },
      { num: "02", codigo: "LS2", nombre: "Laboratorio de Sonido 2", desc: "Diseño sonoro, espacialidad y montaje." },
      { num: "03", codigo: "AM2", nombre: "Artes Multimediales 2", desc: "Sistemas interactivos y prácticas multimediales." },
      { num: "04", codigo: "AV1", nombre: "Audiovisión 1", desc: "Relación imagen-sonido y lenguaje audiovisual." },
      { num: "05", codigo: "TRI", nombre: "Tecnología de Redes Informáticas", desc: "Arquitectura de redes, protocolos y comunicación." },
      { num: "06", codigo: "EA", nombre: "Estética Aplicada", desc: "Problemas contemporáneos de la percepción y la obra." },
      { num: "07", codigo: "HSA3", nombre: "Historia Sociocultural del Arte 3", desc: "Arte contemporáneo, medios y escena latinoamericana." }
    ]
  },
  "anio-3": {
    kicker: "PROFUNDIZACIÓN",
    titulo: "3º AÑO",
    hito: {
      texto: "Para cursar este tramo necesitás tener aprobado el primer año completo.",
      etiqueta: "CORRELATIVIDAD"
    },
    materias: [
      { num: "01", codigo: "PV3", nombre: "Proyecto Visual 3", desc: "Investigación y poéticas contemporáneas de la imagen." },
      { num: "02", codigo: "AM3", nombre: "Artes Multimediales 3", desc: "Instalación, performance, sensores e interfaces." },
      { num: "03", codigo: "AV2", nombre: "Audiovisión 2", desc: "Experimentación y realización audiovisual avanzada." },
      { num: "04", codigo: "LS3", nombre: "Laboratorio de Sonido 3", desc: "Síntesis, programación sonora y tiempo real." },
      { num: "05", codigo: "TC", nombre: "Teoría de la Comunicación", desc: "Medios, hipermediaciones y cultura digital." }
    ]
  },
  "anio-4": {
    kicker: "LICENCIATURA",
    titulo: "4º + TESIS",
    hito: {
      texto: "Para cursar este tramo necesitás tener aprobado el segundo año completo.",
      etiqueta: "CORRELATIVIDAD"
    },
    materias: [
      { num: "01", codigo: "TPM", nombre: "Taller de Proyecto Multimedial", desc: "Desarrollo integral de una obra multimedial." },
      { num: "02", codigo: "AM4", nombre: "Artes Multimediales 4", desc: "Prácticas avanzadas y producción situada." },
      { num: "03", codigo: "GCP", nombre: "Gestión Cultural y Producción", desc: "Estrategias de financiamiento y circulación de proyectos." },
      { num: "04", codigo: "EAC", nombre: "Estética del Arte Contemporáneo", desc: "Debates teóricos, escenas y prácticas actuales." },
      { num: "05", codigo: "MI", nombre: "Metodología de la Investigación", desc: "Herramientas metodológicas para el trabajo final." },
      { num: "06", codigo: "SA", nombre: "Seminario Optativo A", desc: "Profundización temática electiva." },
      { num: "07", codigo: "SB", nombre: "Seminario Optativo B", desc: "Cruce disciplinar y producción." },
      { num: "08", codigo: "TG", nombre: "Tesis de Graduación", desc: "Obra multimedial y memoria escrita de cierre." }
    ]
  }
};

/* =========================================================
   FICHAS DETALLADAS DE MATERIAS Y CÁTEDRAS
   ========================================================= */
const DETALLE_MATERIAS = {
  AM1: {
    codigo: "AM1",
    anioKey: "anio-1",
    anioLabel: "1º AÑO",
    nombre: "Artes Multimediales 1",
    bajada: "Cruces entre arte, medios y tecnología. Una guía colectiva para entender enfoques, dinámicas y herramientas antes de elegir.",
    programaPdf: "docs/AM1/Pirotta/Programa/programa-am1-pirotta.pdf",
    catedras: [
      {
        nombre: "Pirotta",
        titularPerfil: "Experimentación, proceso y trabajo en equipo.",
        descripcion: "La propuesta combina clases teóricas breves con laboratorio y seguimiento de proyectos. Se valora la exploración, la documentación del proceso y la construcción de una mirada propia.",
        cursada: "Miércoles · 14 a 18 h",
        regimen: "Anual",
        modalidad: "Presencial / Híbrida",
        herramientas: "Processing · IA Generativa · VS Code · GitHub",
        idealPara: "Quienes disfrutan probar, iterar y aprender haciendo junto a otras personas.",
        suma: [
          "Seguimiento cercano y consignas muy claras.",
          "Libertad para definir técnicas, formatos y experimentar.",
          "Enfoque integral articulado con las demás materias de 1º año."
        ],
        aTenerEnCuenta: [
          "Demanda bastante tiempo fuera de clase para probar.",
          "Algunos materiales y aprendizajes técnicos corren por cuenta propia.",
          "El trabajo en grupo puede ser desafiante en un primer año."
        ],
        materiales: [
          { tipo: "PDF", titulo: "Apuntes introductorios", meta: "Bibliografía · 2.4 MB", url: "#" },
          { tipo: "TP", titulo: "Archivo de trabajos 2024", meta: "Referencia · 12 proyectos", url: "#" },
          { tipo: "LINK", titulo: "Kit de herramientas libres", meta: "Software · Recurso externo", url: "https://processing.org/" }
        ]
      },
      {
        nombre: "Lacabanne",
        titularPerfil: "Libertad creativa, identidad artística y código generativo.",
        descripcion: "Cursada centrada en el desarrollo conceptual y la programación creativa en p5.js. Fomenta la defensa oral de obra y una mirada crítica sobre el arte multimedial.",
        cursada: "Martes · 9 a 13 h / 18 a 22 h",
        regimen: "Anual",
        modalidad: "Presencial",
        herramientas: "p5.js · Lectura teórica",
        idealPara: "Autodidactas con ganas de experimentar, desarrollar expresión oral y fortalecer su identidad artística.",
        suma: [
          "Mucha libertad creativa y charlas conceptuales muy enriquecedoras.",
          "Excelente trato y acompañamiento docente por parte de Mauri.",
          "Buena base de programación creativa en p5.js."
        ],
        aTenerEnCuenta: [
          "En comisiones masivas (especialmente turno mañana) las correcciones en proyector se hacen muy largas.",
          "Las devoluciones pueden ser directas o duras.",
          "Si no tenés noción previa de programación, requiere práctica constante."
        ],
        materiales: [
          { tipo: "LINK", titulo: "Editor Web oficial de p5.js", meta: "IDE Online · Recurso externo", url: "https://editor.p5js.org/" },
          { tipo: "TP", titulo: "Sketch interactivo #1 (Anónimo)", meta: "Referencia p5.js · Comunidad", url: "https://editor.p5js.org/melianiski/sketches/ksYWGFYrF" },
          { tipo: "TP", titulo: "Sketch interactivo #2 (Anónimo)", meta: "Referencia p5.js · Comunidad", url: "https://editor.p5js.org/melianiski/sketches/OH6gjli-J" }
        ]
      },
      {
        nombre: "Groisman",
        titularPerfil: "Disparadores conceptuales, esquicios y registro de proceso.",
        descripcion: "Propone ejercicios breves en clase, lecturas teóricas y la creación de un blog de proceso para documentar la evolución de cada proyecto grupal.",
        cursada: "Jueves · 9 a 13 h / 18 a 22 h",
        regimen: "Anual",
        modalidad: "Presencial",
        herramientas: "Blog de proceso · Multimedia · Lecturas",
        idealPara: "Quienes disfrutan la reflexión conceptual, el debate oral en clase y el trabajo colaborativo.",
        suma: [
          "Buenos disparadores de TPs en el primer cuatrimestre y esquicios entretenidos.",
          "Textos teóricos que ayudan a cambiar la mirada al crear.",
          "Comprensión ante situaciones personales en las entregas."
        ],
        aTenerEnCuenta: [
          "Casi todos los trabajos prácticos son grupales.",
          "Tiene dos parciales orales obligatorios relacionando textos y TPs.",
          "La organización en el segundo cuatrimestre puede volverse más irregular."
        ],
        materiales: [
          { tipo: "PDF", titulo: "Bibliografía y lecturas de cátedra", meta: "Guía de estudio", url: "#" }
        ]
      }
    ]
  }
};