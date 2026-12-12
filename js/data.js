/* =========================================================
   OBRAS DESTACADAS (CARRUSEL INICIO)
   ========================================================= */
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
      { num: "05", codigo: "HSCA1", nombre: "Historia Sociocultural del Arte 1", desc: "Arte, sociedad y procesos históricos culturales." },
      { num: "06", codigo: "HSCA2", nombre: "Historia Sociocultural del Arte 2", desc: "Vanguardias, modernidad y transformaciones artísticas." },
      { num: "07", codigo: "SG", nombre: "Semiología General", desc: "Teoría del signo, lenguaje y producción de sentido." },
      { num: "08", codigo: "SAAV", nombre: "Semiótica de las Artes Audiovisuales", desc: "Análisis del discurso visual, sonoro y audiovisual." }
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
      { num: "06", codigo: "IA1", nombre: "Informática Aplicada", desc: "Problemas contemporáneos de la percepción y la obra." },
      { num: "07", codigo: "HSCA3", nombre: "Historia Sociocultural del Arte 3", desc: "Arte contemporáneo, medios y escena latinoamericana." }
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
      { num: "05", codigo: "IA2", nombre: "Informática Aplicada 2", desc: "Medios, hipermediaciones y cultura digital." }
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
      { num: "01", codigo: "HAAV", nombre: "Historia de las Artes Audiovisuales", desc: "Desarrollo integral de una obra multimedial." },
      { num: "02", codigo: "AM4", nombre: "Artes Multimediales 4", desc: "Prácticas avanzadas y producción situada." },
      { num: "03", codigo: "OP", nombre: "Organización y producción de eventos", desc: "Estrategias de financiamiento y circulación de proyectos." },
      { num: "04", codigo: "FyE", nombre: "Filosofía y Estética", desc: "Debates teóricos, escenas y prácticas actuales." },
      { num: "05", codigo: "MI", nombre: "Metodología de la Investigación", desc: "Herramientas metodológicas para el trabajo final." },
      { num: "06", codigo: "SA", nombre: "Seminario Optativo A", desc: "Profundización temática electiva." },
      { num: "07", codigo: "SB", nombre: "Seminario Optativo B", desc: "Cruce disciplinar y producción." },
      { num: "08", codigo: "TG", nombre: "Tesis de Graduación", desc: "Obra multimedial y memoria escrita de cierre." }
    ]
  }
};

/* =========================================================
   FICHAS DETALLADAS CON RESUMEN DE RESEÑAS REALES
   ========================================================= */
const DETALLE_MATERIAS = {
  /* -------------------- 1º AÑO -------------------- */
  AM1: {
    codigo: "AM1",
    anioKey: "anio-1",
    anioLabel: "1º AÑO",
    nombre: "Artes Multimediales 1",
    bajada: "Cruces entre arte, medios y tecnología. Síntesis de experiencias reales de cursada recopiladas en la comunidad.",
    programaPdf: "docs/am1/pirotta/programa-am1-pirotta.pdf",
    catedras: [
      {
        nombre: "Lacabanne",
        cantidadResenas: 5,
        titularPerfil: "Libertad creativa, identidad artística y código generativo.",
        descripcion: "Cursada enfocada en programación creativa con p5.js, desarrollo conceptual y defensa oral de obra. Fomenta una mirada crítica propia y la experimentación.",
        resumenResenas: "La mayoría coincide en que es una cursada formativa y transformadora que abre la cabeza, da mucha libertad creativa, fortalece la exposición oral y deja una base sólida de p5.js (con especial reconocimiento al trato de Mauri). Como contrapartida, advierten que en comisiones masivas como turno mañana las correcciones en proyector se vuelven larguísimas, se extienden fuera de hora y las devoluciones pueden ser duras o desordenadas en fechas.",
        cursada: "Turnos Mañana / Noche (según oferta SIU)",
        regimen: "Anual",
        modalidad: "Presencial",
        herramientas: "p5.js · Lecturas teóricas",
        idealPara: "Estudiantes con ganas de experimentar, actitud autodidacta, interés en desarrollar expresión oral y fortalecer su identidad artística.",
        suma: [
          "Mucha libertad creativa, charlas conceptuales enriquecedoras y fuerte bajada de línea artística.",
          "Buen acompañamiento y trato docente (destacan especialmente a Mauri) y sólida base en p5.js.",
          "Ayuda a ganar confianza al hablar y exponer trabajos frente al curso."
        ],
        aTenerEnCuenta: [
          "En comisiones muy numerosas (como turno mañana, ~80-100 estudiantes) las correcciones en proyector se vuelven muy largas y pueden extenderse fuera de horario.",
          "El trato en las devoluciones puede ser directo o duro, y las fechas se ajustan si se atrasan las correcciones.",
          "Si no tenés noción previa de programación, requiere dedicación autodidacta."
        ],
        materiales: [
          { tipo: "LINK", titulo: "Editor Web oficial de p5.js", meta: "IDE Online · Recurso externo", url: "https://editor.p5js.org/" },
          { tipo: "TP", titulo: "Sketch interactivo p5.js #1 (Anónimo)", meta: "Referencia de cursada · Comunidad", url: "https://editor.p5js.org/melianiski/sketches/ksYWGFYrF" },
          { tipo: "TP", titulo: "Sketch interactivo p5.js #2 (Anónimo)", meta: "Referencia de cursada · Comunidad", url: "https://editor.p5js.org/melianiski/sketches/OH6gjli-J" }
        ]
      },
      {
        nombre: "Pirotta",
        cantidadResenas: 1,
        titularPerfil: "Experimentación, consignas claras y seguimiento cercano.",
        descripcion: "Propuesta con acompañamiento docente constante, articulada de manera integral con el resto de las materias de primer año.",
        resumenResenas: "Se destaca por tener consignas muy claras, acompañamiento docente cercano, modalidad híbrida y una mirada integral conectada con las otras materias de 1º año. Requiere tiempo fuera de clase para experimentar con herramientas variadas (Processing, IA generativa, web) y se trabaja principalmente en grupo.",
        cursada: "A confirmar según oferta SIU",
        regimen: "Anual",
        modalidad: "Presencial / Híbrida",
        herramientas: "Processing · IA Generativa · VS Code · GitHub · Canva",
        idealPara: "Quienes quieran probar y experimentar herramientas variadas con una base autodidacta y buen asesoramiento.",
        suma: [
          "Consignas muy claras y gran acompañamiento por parte del equipo docente.",
          "Enfoque integral conectado con las demás asignaturas de 1º año.",
          "Responsabilidad académica y dinámica híbrida."
        ],
        aTenerEnCuenta: [
          "Demanda tiempo fuera de clase para probar herramientas y experimentar.",
          "El trabajo en grupo es central, lo cual puede resultar desafiante en un primer año."
        ],
        materiales: []
      },
      {
        nombre: "Groisman",
        cantidadResenas: 1,
        titularPerfil: "Disparadores conceptuales, esquicios y blog de proceso.",
        descripcion: "Combina ejercicios breves en clase (esquicios), lecturas teóricas para transformar la mirada creativa y un blog de registro de procesos.",
        resumenResenas: "Quienes cursaron destacan los disparadores creativos del primer cuatrimestre (esquicios, proyectos autobiográficos, blog de proceso), el aporte de los textos teóricos y la calidez del prof. Javier. Señalan que casi todos los TPs son grupales, incluye dos parciales orales obligatorios y en el segundo cuatrimestre baja la organización en el campus.",
        cursada: "Turno Mañana (según reseña)",
        regimen: "Anual",
        modalidad: "Presencial",
        herramientas: "Blog de proceso · PDFs de lectura · Referencias audiovisuales",
        idealPara: "Quienes disfrutan la reflexión conceptual, el debate oral en clase y el trabajo en equipo.",
        suma: [
          "Muy buenos disparadores de TPs en el primer cuatrimestre (ej. proyección autobiográfica o juego de mesa) y esquicios entretenidos.",
          "Textos teóricos útiles que ayudan a incorporar conceptos nuevos al crear.",
          "Comprensión ante situaciones personales en entregas y buen acompañamiento del prof. Javier."
        ],
        aTenerEnCuenta: [
          "Casi todos los TPs son grupales (requiere coordinar horarios).",
          "Tiene dos parciales orales obligatorios relacionando textos teóricos y TPs.",
          "En el segundo cuatrimestre la organización y subida de material al EVAed puede volverse más irregular."
        ],
        materiales: []
      }
    ]
  },

  IG: {
    codigo: "IG",
    anioKey: "anio-1",
    anioLabel: "1º AÑO",
    nombre: "Informática General",
    bajada: "Lógica de programación y fundamentos del desarrollo web. Síntesis de reseñas reales de estudiantes.",
    programaPdf: "#",
    catedras: [
      {
        nombre: "Drelichman",
        cantidadResenas: 4,
        titularPerfil: "Organización impecable, práctica constante y desarrollo web.",
        descripcion: "Cursada muy estructurada con presentaciones por clase, repositorios de ejemplo y ejercitación continua en desarrollo web.",
        resumenResenas: "Consenso unánime sobre su altísimo nivel de organización, claridad para explicar desde cero, paciencia docente y material de apoyo (diapositivas y repositorios en GitHub). Es una cátedra exigente y con fuerte carga práctica en el segundo cuatrimestre, cuyo final pide rehacer individualmente un proyecto similar al último TP.",
        cursada: "Turno Mañana / Noche (según oferta SIU)",
        regimen: "Anual",
        modalidad: "Presencial",
        herramientas: "Visual Studio Code · GitHub · HTML · CSS · JavaScript",
        idealPara: "Quienes buscan aprender programación web de cero de forma muy ordenada y tienen tiempo para practicar en casa.",
        suma: [
          "Excelente organización, presentaciones claras de cada clase y repositorios con ejemplos.",
          "Docentes muy pacientes para explicar y responder dudas las veces que haga falta.",
          "Mini evaluaciones y tareas sin nota (especialmente en el 1º cuatrimestre) que ayudan mucho a fijar temas."
        ],
        aTenerEnCuenta: [
          "Exigencia y carga horaria alta, especialmente en el segundo cuatrimestre.",
          "Incluye trabajos en grupo y defensa individual de funcionalidad.",
          "El examen final es exigente y consiste en volver a desarrollar de forma individual un proyecto similar al último TP."
        ],
        materiales: []
      },
      {
        nombre: "Tirigall",
        cantidadResenas: 1,
        titularPerfil: "Programación desde cero, videojuegos y software libre.",
        descripcion: "Introduce la programación desde sus bases en C++ y luego avanza hacia tecnologías web, con referencias a videojuegos y cultura popular.",
        resumenResenas: "Muy valorada por el buen trato docente, la claridad para enseñar programación desde cero (arrancando con C++ en Linux/VirtualBox y pasando luego a web) y las referencias al mundo de los videojuegos. Alterna clases virtuales y presenciales y tiene entregas semanales los domingos.",
        cursada: "Semipresencial (alterna virtual y presencial)",
        regimen: "Anual",
        modalidad: "Semipresencial",
        herramientas: "C++ · VirtualBox (Linux) · Visual Studio · HTML · CSS · JS básico",
        idealPara: "Estudiantes sin conocimientos previos que quieran aprender programación desde la raíz y les interesen los videojuegos.",
        suma: [
          "Enseñan programación desde cero de forma fácil de entender, con trato atento y considerado.",
          "Mucha libertad creativa dentro de los contenidos vistos y sin obligación de usar IA.",
          "Materiales claros (PowerPoints legibles, bibliografía adicional y máquina virtual lista para usar)."
        ],
        aTenerEnCuenta: [
          "Aunque figura como presencial al inscribirse, tiene calendario semipresencial alternando semanas virtuales y presenciales.",
          "Entregas semanales/periódicas los domingos hasta las 23:59."
        ],
        materiales: []
      }
    ]
  },

  PV1: {
    codigo: "PV1",
    anioKey: "anio-1",
    anioLabel: "1º AÑO",
    nombre: "Proyecto Visual 1",
    bajada: "Imagen, fotografía, técnicas mixtas y experimentación audiovisual. Síntesis de reseñas reales.",
    programaPdf: "#",
    catedras: [
      {
        nombre: "Coton",
        cantidadResenas: 3,
        titularPerfil: "Exploración visual, técnicas mixtas y experimentación.",
        descripcion: "Recorrido amplio por fotografía, collage, fotolibro, stop motion, rotoscopia, video experimental y salida al Museo de la Cárcova.",
        resumenResenas: "Genera opiniones divididas: todos coinciden en que el programa de trabajos prácticos es muy rico y variado (stop motion, rotoscopia, fotografía, Super 8, salida a La Cárcova) y deja elegir libremente el software. Mientras dos reseñas destacan el clima ameno y la libertad creativa, otra advierte cambios frecuentes en consignas, devoluciones largas y criterios subjetivos al evaluar.",
        cursada: "Turno Mañana / Noche (según oferta SIU)",
        regimen: "Anual",
        modalidad: "Presencial",
        herramientas: "Técnicas mixtas · Fotografía · Stop Motion · After Effects · Illustrator · CapCut",
        idealPara: "Estudiantes con iniciativa propia, ganas de explorar múltiples lenguajes visuales y constancia para llevar avances a corregir.",
        suma: [
          "Gran variedad de propuestas prácticas (Super 8, stop motion, rotoscopia, fotolibro) y libertad en la elección de software.",
          "Buen material de referencia, fichas teóricas y salida didáctica al Museo de la Cárcova.",
          "En el turno mañana destacan el acompañamiento cercano y el ambiente ameno."
        ],
        aTenerEnCuenta: [
          "Experiencias divididas según comisión: mientras en una destacan la libertad creativa, otra reseña señala cambios frecuentes en consignas y criterios subjetivos en las devoluciones.",
          "Las correcciones individuales pueden extenderse mucho en clase y dejar poco tiempo para los últimos grupos.",
          "Trabajos como stop motion o rotoscopia demandan bastante tiempo de producción fuera de clase."
        ],
        materiales: [
          { tipo: "TP", titulo: "TP 3 Proyecto Visual 1 — Milagros Gonzalez", meta: "Video · Referencia de cursada", url: "https://youtu.be/QtSrxeJXXR8?si=5Zbwzr0Qd2XhXgbn" },
          { tipo: "LINK", titulo: "Carpeta de apuntes y material compartido", meta: "Google Drive · Aporte Milagros Gonzalez", url: "https://drive.google.com/open?id=1KKrysgkQf4UAjRRKazFgsp5A05Tllfyo" }
        ]
      },
      {
        nombre: "Varela",
        cantidadResenas: 1,
        titularPerfil: "Marco teórico sólido y referentes visuales.",
        descripcion: "Enfocada en la comprensión de la imagen y el estudio de precursores históricos y contemporáneos, apoyada con material grabado.",
        resumenResenas: "Aporta un buen marco teórico, referentes variados y videos pregrabados de años anteriores para repasar. Sin embargo, las consignas pueden resultar poco claras y no enseñan a usar los programas de edición desde cero, por lo que conviene llegar con manejo previo de suite Adobe o aprender por cuenta propia.",
        cursada: "A confirmar según oferta SIU",
        regimen: "Anual",
        modalidad: "Presencial",
        herramientas: "Suite Adobe (Photoshop, Illustrator, Premiere, etc.)",
        idealPara: "Quienes ya cuenten con nociones previas de diseño o manejo de software de edición de imagen.",
        suma: [
          "Buen marco teórico y recorrido por precursores muy variados.",
          "Cuenta con videos pregrabados de años anteriores para repasar temas."
        ],
        aTenerEnCuenta: [
          "No enseñan el manejo técnico de los programas desde cero; se da por sentado que ya los conocés.",
          "Las consignas pueden resultar poco claras y los laboratorios prácticos son introductorios."
        ],
        materiales: []
      }
    ]
  },

  LS1: {
    codigo: "LS1",
    anioKey: "anio-1",
    anioLabel: "1º AÑO",
    nombre: "Laboratorio de Sonido 1",
    bajada: "Acústica, escucha, registro y edición sonora. Síntesis de reseñas reales.",
    programaPdf: "#",
    catedras: [
      {
        nombre: "Cura",
        cantidadResenas: 2,
        titularPerfil: "Enfoque teórico y cursada relajada en asistencia.",
        descripcion: "Divida en un bloque teórico y un bloque práctico (a cargo de Pablo), con introducción básica a Reaper hacia el tramo final.",
        resumenResenas: "Las reseñas coinciden en que es una cursada flexible con la asistencia y con buen trato en la parte práctica (a cargo de Pablo), pero muy cargada de teoría poco clara y con una introducción mínima a Reaper recién al final del año. Quienes la cursaron advierten que deja una base justa para Sonido 2 y tiene finales extensos (escrito + oral).",
        cursada: "A confirmar según oferta SIU",
        regimen: "Anual",
        modalidad: "Presencial",
        herramientas: "Reaper (tramo final del año)",
        idealPara: "Quienes ya tengan conocimientos previos de audio/Reaper o busquen una cursada flexible con asistencia.",
        suma: [
          "Flexibilidad con la toma de asistencia.",
          "Buena predisposición en el bloque práctico a cargo de Pablo."
        ],
        aTenerEnCuenta: [
          "La parte teórica puede resultar densa y con poca aplicación práctica directa.",
          "Se ve muy poco Reaper recién al final del año, lo que puede dejar una base justa para Laboratorio de Sonido 2.",
          "Los exámenes finales combinan instancia escrita y oral y pueden durar varias horas."
        ],
        materiales: []
      }
    ]
  },

  SG: {
    codigo: "SG",
    anioKey: "anio-1",
    anioLabel: "1º AÑO",
    nombre: "Semiología General",
    bajada: "Teoría del signo, lenguaje y producción de sentido. Síntesis de reseñas reales.",
    programaPdf: "#",
    catedras: [
      {
        nombre: "Martínez Mendoza",
        cantidadResenas: 1,
        titularPerfil: "Profundidad teórica y rigor académico.",
        descripcion: "Cursada de lectura teórica intensa guiada por un docente referente en el área de la semiología.",
        resumenResenas: "Destacan el altísimo nivel académico y claridad del docente, considerado una eminencia en semiología. Exige lectura constante antes de cada clase y parciales escritos de desarrollo profundo.",
        cursada: "A confirmar según oferta SIU",
        regimen: "Cuatrimestral",
        modalidad: "Presencial",
        herramientas: "Bibliografía teórica",
        idealPara: "Estudiantes aplicados con tiempo semanal para leer antes de cada clase y reflexionar sobre los textos.",
        suma: [
          "Altísimo nivel de conocimiento y claridad conceptual del docente."
        ],
        aTenerEnCuenta: [
          "Es indispensable llegar a clase con los textos leídos.",
          "Parciales exigentes que requieren respuestas desarrolladas y precisión conceptual."
        ],
        materiales: []
      },
      {
        nombre: "Rocha Alonso",
        cantidadResenas: 1,
        titularPerfil: "Explicaciones claras y cursada de lectura.",
        descripcion: "Materia puramente teórica centrada en la lectura de bibliografía semiológica.",
        resumenResenas: "Se valora la claridad al explicar los conceptos teóricos en una cursada tranquila, aunque con ritmo pausado y menor acompañamiento cercano hacia el estudiante.",
        cursada: "A confirmar según oferta SIU",
        regimen: "Cuatrimestral",
        modalidad: "Presencial",
        herramientas: "Bibliografía teórica",
        idealPara: "Quienes prefieren leer por su cuenta y llevar una cursada teórica sin demasiada presión cotidiana.",
        suma: [
          "Claridad en las explicaciones de los temas."
        ],
        aTenerEnCuenta: [
          "Dinámica de clase pausada y con menor acompañamiento personalizado."
        ],
        materiales: []
      }
    ]
  },

  HSA1: {
    codigo: "HSA1",
    anioKey: "anio-1",
    anioLabel: "1º AÑO",
    nombre: "Historia Sociocultural del Arte 1",
    bajada: "Arte, sociedad y procesos históricos culturales. Reseña real de cursada.",
    programaPdf: "#",
    catedras: [
      {
        nombre: "Zabala",
        cantidadResenas: 1,
        titularPerfil: "Cursada tranquila y modalidad accesible.",
        descripcion: "Asignatura teórica con evaluación mediante un trabajo práctico y examen final.",
        resumenResenas: "Cursada teórica muy tranquila que se aprueba con un trabajo práctico y un final accesible (individual o grupal según la mesa). Al principio del cuatrimestre las aulas suelen llenarse bastante.",
        cursada: "A confirmar según oferta SIU",
        regimen: "Cuatrimestral",
        modalidad: "Presencial",
        herramientas: "Bibliografía teórica",
        idealPara: "Estudiantes autodidactas que busquen una cursada teórica tranquila y organizada.",
        suma: [
          "Ambiente tranquilo; se aprueba la cursada con 1 TP.",
          "Examen final accesible (individual o grupal según mesa) donde exponés un tema y respondés preguntas puntuales."
        ],
        aTenerEnCuenta: [
          "Al inicio del cuatrimestre suele haber mucha gente inscripta y las aulas pueden quedar chicas.",
          "La asistencia varía según la cantidad de estudiantes (no confiarse)."
        ],
        materiales: []
      }
    ]
  },

  HSA2: {
    codigo: "HSA2",
    anioKey: "anio-1",
    anioLabel: "1º AÑO",
    nombre: "Historia Sociocultural del Arte 2",
    bajada: "Vanguardias, modernidad y transformaciones artísticas. Reseña real de cursada.",
    programaPdf: "#",
    catedras: [
      {
        nombre: "Mauro",
        cantidadResenas: 1,
        titularPerfil: "Cursada amena con instancias virtuales.",
        descripcion: "Propuesta teórica con parcial y trabajo práctico en modalidad virtual.",
        resumenResenas: "Clases tranquilas y accesibles con parcial y TP en modalidad virtual. El principal punto a prever es que el examen final se rinde de forma grupal.",
        cursada: "A confirmar según oferta SIU",
        regimen: "Cuatrimestral",
        modalidad: "Presencial (evaluaciones virtuales)",
        herramientas: "Bibliografía teórica · Campus virtual",
        idealPara: "Estudiantes autodidactas que busquen una cursada llevadera.",
        suma: [
          "Clases muy tranquilas y accesibles.",
          "Tanto el parcial como el TP de cursada se entregan de manera virtual."
        ],
        aTenerEnCuenta: [
          "Los exámenes finales son grupales, por lo que conviene armar equipo con tiempo."
        ],
        materiales: []
      }
    ]
  },

  SAA: {
    codigo: "SAA",
    anioKey: "anio-1",
    anioLabel: "1º AÑO",
    nombre: "Semiótica de las Artes Audiovisuales",
    bajada: "Análisis del discurso visual, sonoro y audiovisual. Reseña real de cursada.",
    programaPdf: "#",
    catedras: [
      {
        nombre: "Martínez Mendoza",
        cantidadResenas: 1,
        titularPerfil: "Pasión docente y análisis riguroso.",
        descripcion: "Continúa la línea teórica de Semiología aplicada al lenguaje audiovisual, con temas más dinámicos.",
        resumenResenas: "Mantiene la pasión, claridad y exigencia de Semiología General pero con temáticas audiovisuales más llevaderas. Si ya cursaste con él previamente, resulta mucho más fácil adaptarse a la dinámica de lectura diaria y parciales desarrollados.",
        cursada: "A confirmar según oferta SIU",
        regimen: "Cuatrimestral",
        modalidad: "Presencial",
        herramientas: "Bibliografía teórica · Análisis audiovisual",
        idealPara: "Personas con tiempo para llevar la lectura al día y ganas de profundizar en el análisis audiovisual.",
        suma: [
          "Docente con enorme dominio del tema y explicaciones apasionadas.",
          "Si ya cursaste Semiología General con él, la dinámica resulta mucho más familiar y llevadera."
        ],
        aTenerEnCuenta: [
          "Requiere lectura diaria/semanal previa a cada clase y puntualidad.",
          "Mantiene un nivel alto de exigencia en los parciales."
        ],
        materiales: []
      }
    ]
  },

  /* -------------------- 2º AÑO -------------------- */
  LS2: {
    codigo: "LS2",
    anioKey: "anio-2",
    anioLabel: "2º AÑO",
    nombre: "Laboratorio de Sonido 2",
    bajada: "Diseño sonoro, espacialidad y montaje en DAW. Síntesis de reseñas reales.",
    programaPdf: "#",
    catedras: [
      {
        nombre: "Romero Costas",
        cantidadResenas: 3,
        titularPerfil: "Profundización técnica y alta exigencia en Reaper.",
        descripcion: "Continúa los contenidos sonoros de primer año trabajando directamente sobre edición y montaje en Reaper.",
        resumenResenas: "Las tres reseñas coinciden en que es una cátedra muy exigente tanto en asistencias como en nivel técnico: dan por sentado que ya sabés usar Reaper desde el primer día y no hay prácticas introductorias previas a los TPs. Se rescatan los contenidos y la objetividad puntual en algunas devoluciones, pero advierten trato distante y examen final obligatorio.",
        cursada: "A confirmar según oferta SIU",
        regimen: "Anual",
        modalidad: "Presencial",
        herramientas: "Reaper",
        idealPara: "Estudiantes autodidactas que ya manejen Reaper de antemano y trabajen bien en grupo.",
        suma: [
          "Contenidos interesantes que profundizan temas vistos en primer año.",
          "Objetividad en las devoluciones de los trabajos."
        ],
        aTenerEnCuenta: [
          "No hay una introducción gradual a Reaper; se asume manejo previo desde el arranque.",
          "Alta exigencia con el régimen de asistencias y trato docente distante/estricto.",
          "Tiene examen final obligatorio y las correcciones se dividen por comisiones."
        ],
        materiales: []
      }
    ]
  },

  PV2: {
    codigo: "PV2",
    anioKey: "anio-2",
    anioLabel: "2º AÑO",
    nombre: "Proyecto Visual 2",
    bajada: "Narrativas visuales, animación y sistemas complejos. Síntesis de reseñas reales.",
    programaPdf: "#",
    catedras: [
      {
        nombre: "Serrano Gómez",
        cantidadResenas: 1,
        titularPerfil: "Libertad creativa, calidez pedagógica y animación.",
        descripcion: "Combina trabajo manual y animación digital en un clima de clase cercano y estimulante.",
        resumenResenas: "Muy recomendada por su libertad creativa, el clima ameno de cursada y el acompañamiento pedagógico (especialmente de Ayelén, JTP) trabajando técnica manual y After Effects. Puede tener algo de desorganización puntual, pero es una experiencia muy disfrutable.",
        cursada: "A confirmar según oferta SIU",
        regimen: "Anual",
        modalidad: "Presencial",
        herramientas: "Técnicas manuales · After Effects",
        idealPara: "Todo tipo de estudiantes, especialmente autodidactas o con interés en animación y artes visuales.",
        suma: [
          "Mucha libertad creativa y ambiente de cursada muy ameno.",
          "Excelente acompañamiento pedagógico (destacan especialmente a Ayelén, JTP)."
        ],
        aTenerEnCuenta: [
          "Puede haber algo de desorganización puntual en el cronograma, sin afectar el disfrute de la cursada."
        ],
        materiales: []
      },
      {
        nombre: "Saiz",
        cantidadResenas: 1,
        titularPerfil: "Herramientas profesionales de mapping y gráfica.",
        descripcion: "Propuestas de trabajos prácticos exigentes orientadas al diseño gráfico, edición y video mapping.",
        resumenResenas: "Se destaca por el aprendizaje técnico real que deja en herramientas como Resolume (mapping) y la suite Adobe a través de TPs interesantes. Como contrapartida, la exigencia es alta y las devoluciones pueden resultar duras o poco abiertas a ideas propias.",
        cursada: "A confirmar según oferta SIU",
        regimen: "Anual",
        modalidad: "Presencial",
        herramientas: "Resolume · Photoshop · Illustrator · Premiere · After Effects",
        idealPara: "Quienes busquen incorporar herramientas técnicas sólidas para mapping y diseño, y tengan tolerancia a críticas directas.",
        suma: [
          "Propuestas de TPs interesantes; se aprende mucho y se sale con buen dominio técnico (Resolume, suite Adobe)."
        ],
        aTenerEnCuenta: [
          "Exigencia alta y devoluciones que pueden resultar frustrantes o poco flexibles respecto a las ideas propias del estudiante."
        ],
        materiales: []
      }
    ]
  },

  AM2: {
    codigo: "AM2",
    anioKey: "anio-2",
    anioLabel: "2º AÑO",
    nombre: "Artes Multimediales 2",
    bajada: "Sistemas interactivos y prácticas multimediales. Reseña real y trabajos compartidos.",
    programaPdf: "#",
    catedras: [
      {
        nombre: "Rodríguez",
        cantidadResenas: 1,
        titularPerfil: "Producción constante y referentes artísticos.",
        descripcion: "Cursada con varios trabajos prácticos a lo largo del año y libertad para elegir las herramientas técnicas.",
        resumenResenas: "Propone varios TPs durante el año con buenos referentes artísticos y libertad total para elegir herramientas técnicas. Sin embargo, señalan poca flexibilidad conceptual si tu propuesta no coincide con la mirada docente y rigor estricto con la asistencia.",
        cursada: "A confirmar según oferta SIU",
        regimen: "Anual",
        modalidad: "Presencial",
        herramientas: "A elección del estudiante",
        idealPara: "Personas con ritmo constante de producción capaces de resolver varios TPs durante el año.",
        suma: [
          "Interesante selección de artistas y obras de referencia.",
          "Libertad total para elegir las herramientas tecnológicas de cada proyecto."
        ],
        aTenerEnCuenta: [
          "Poca flexibilidad si el concepto de tu proyecto no coincide con la mirada de la cátedra.",
          "Estrictos con la asistencia/permanencia en clase y organización ajustada en las entregas."
        ],
        materiales: [
          { tipo: "TP", titulo: "TP 2 Artes Multimediales 2 — Milagros Gonzalez", meta: "Proyecto Web · La Piscine", url: "https://knnv-ar.github.io/la-piscine/projects/2026-tp2-gonzalez-milagros/" },
          { tipo: "DOC", titulo: "Documento de apuntes y recursos", meta: "Google Docs · Aporte Milagros Gonzalez", url: "https://docs.google.com/document/d/1y6RXeeVMu9bmjFhuYRYiAa9cEw7rz9cLyNIj-h7MgJE/edit?usp=sharing" }
        ]
      }
    ]
  },

  TRI: {
    codigo: "TRI",
    anioKey: "anio-2",
    anioLabel: "2º AÑO",
    nombre: "Tecnología de Redes Informáticas",
    bajada: "Arquitectura de redes, protocolos y lógica. Reseña real de cursada.",
    programaPdf: "#",
    catedras: [
      {
        nombre: "Palacios (Cátedra única)",
        cantidadResenas: 1,
        titularPerfil: "Ejercicios de lógica y fundamentos de redes.",
        descripcion: "Única cátedra de la asignatura; aborda conceptos teóricos y ejercicios prácticos de lógica y redes.",
        resumenResenas: "Es cátedra única y aborda lógica y redes; si bien los ejercicios resultan entretenidos una vez que les agarrás la mano, la reseña advierte desorganización en las explicaciones en clase y recomienda cursarla en el 1º cuatrimestre apuntando a promocionar con 9 o 10 para evitar el final.",
        cursada: "A confirmar según oferta SIU",
        regimen: "Cuatrimestral",
        modalidad: "Presencial",
        herramientas: "Ejercicios de lógica y redes",
        idealPara: "Conviene cursarla en el primer cuatrimestre y apuntar a promocionar con 9 o 10.",
        suma: [
          "Una vez que le agarrás la mano a los ejercicios de lógica resultan entretenidos."
        ],
        aTenerEnCuenta: [
          "Desorganización en las explicaciones; los ejercicios armados en el momento a veces generan confusión.",
          "Conviene estudiar fuerte para los parciales y promocionar para evitar el examen final."
        ],
        materiales: []
      }
    ]
  }
};