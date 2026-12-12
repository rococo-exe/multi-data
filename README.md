# 📁 MULTIDATA — Archivo Colaborativo (ATAM · UNA)

> **Guía de supervivencia, reseñas anónimas de cátedras y repositorio de material de estudio para la Licenciatura en Artes Multimediales (Universidad Nacional de las Artes).**

---

## 🎯 ¿Qué es MultiData?

Elegir cátedra en Multimediales muchas veces se siente como tirar una moneda al aire: enfoques muy distintos para una misma materia, programas que varían según el docente y poca información centralizada antes de inscribirse en el SIU Guaraní.

**MultiData** nace como un archivo web abierto, hecho por y para estudiantes, con estética de carpeta archivadora digital para reunir en un solo lugar:

* **Fichas de cátedras:** Pros, contras, herramientas/software que se utilizan, días y horarios de referencia.
* **Reseñas 100% anónimas:** Experiencias reales de cursada aportadas por la comunidad.
* **Materiales interesantes:** Programas oficiales en PDF, apuntes, bibliografía clave y trabajos prácticos de referencia.
* **Mapa de cursada:** Organización por años (1º a 5º año) y correlatividades claras.

---

## 🗂️ Estructura del Proyecto

```text
multidata/
├── index.html          # Carátula del archivador, manifiesto y créditos
├── css/
│   └── styles.css      # Sistema visual de solapas, bordes retro y paleta por año
├── js/
│   ├── data.js         # Base de datos de materias, horarios y reseñas
│   ├── folder.js       # Interacciones de pestañas y navegación
│   └── subjects.js     # Renderizado dinámico de grillas y fichas
├── docs/               # Programas de cátedra y PDFs descargables
├── primer-ano/         # Solapa 1º Año (Menta)
├── segundo-ano/        # Solapa 2º Año (Lavanda) — Título intermedio Técnico/a
├── tercer-ano/         # Solapa 3º Año (Magenta)
└── cuarto-ano/         # Solapa 4º Año y Tesis (Ciruela) — Licenciado/a
```

---

## 🤝 ¿Cómo colaborar?

Si cursaste alguna materia de la carrera y querés sumar tu experiencia o compartir programas, consignas o trabajos prácticos:

1. Completá el **[Formulario Colaborativo de MultiData](https://forms.gle/8SmJ1ZbaERJg4ohTA)** 
2. Las opiniones sobre docentes y cátedras se publican siempre de forma **anónima**.
3. Si adjuntás trabajos prácticos propios, podés elegir si querés figurar con tu nombre/redes o mantener el anonimato.

---

## 🛠️ Tecnologías

* **HTML5** semántico
* **CSS3** (Custom Properties, Grid, Flexbox y sistema de solapas)
* **JavaScript (Vanilla)** modularizado para el renderizado dinámico de datos

---

*Proyecto comunitario independiente · Sin afiliación institucional oficial con la UNA.*
