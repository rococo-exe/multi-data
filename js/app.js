document.addEventListener("DOMContentLoaded", () => {
  const folderBody = document.getElementById("folder-body");
  const desktopTabs = document.querySelectorAll(".folder-tab");
  const drawerTabs = document.querySelectorAll(".drawer-tab");
  const tabPanels = document.querySelectorAll(".tab-panel");

  const mobileToggleBtn = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  const THEMES = {
    "inicio": "theme-inicio",
    "anio-1": "theme-anio-1",
    "anio-2": "theme-anio-2",
    "anio-3": "theme-anio-3",
    "anio-4": "theme-anio-4"
  };

  function setFolderTheme(themeKey) {
    Object.values(THEMES).forEach(cls => folderBody.classList.remove(cls));
    folderBody.classList.add(THEMES[themeKey] || "theme-inicio");
  }

  function closeMobileDrawer() {
    mobileDrawer.classList.remove("open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    mobileToggleBtn.classList.remove("is-open");
    mobileToggleBtn.setAttribute("aria-expanded", "false");
  }

  function openMobileDrawer() {
    mobileDrawer.classList.add("open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    mobileToggleBtn.classList.add("is-open");
    mobileToggleBtn.setAttribute("aria-expanded", "true");
  }

  mobileToggleBtn.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.contains("open");
    if (isOpen) closeMobileDrawer();
    else openMobileDrawer();
  });

  mobileDrawer.addEventListener("click", (e) => {
    if (e.target === mobileDrawer) closeMobileDrawer();
  });

  function switchTab(tabKey) {
    desktopTabs.forEach(btn => {
      const isMatch = btn.dataset.tab === tabKey;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", isMatch ? "true" : "false");
    });

    drawerTabs.forEach(btn => {
      const isMatch = btn.dataset.tab === tabKey;
      btn.classList.toggle("active", isMatch);
    });

    tabPanels.forEach(panel => panel.classList.remove("active"));

    if (tabKey === "inicio") {
      document.getElementById("panel-inicio").classList.add("active");
      setFolderTheme("inicio");
    } else if (PLAN_ESTUDIOS[tabKey]) {
      renderYearPanel(tabKey);
      document.getElementById(`panel-${tabKey}`).classList.add("active");
      setFolderTheme(tabKey);
    }

    closeMobileDrawer();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  desktopTabs.forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  drawerTabs.forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll("[data-tab-trigger]").forEach(el => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      switchTab(el.dataset.tabTrigger);
    });
  });

  /* =========================================================
     RENDER DE GRILLA DE MATERIAS POR AÑO
     ========================================================= */
  function renderYearPanel(anioKey) {
    const data = PLAN_ESTUDIOS[anioKey];
    const container = document.getElementById(`panel-${anioKey}`);
    const totalMaterias = String(data.materias.length).padStart(2, "0");

    const hitoHTML = data.hito
      ? `
        <div class="milestone-banner">
          <div class="milestone-left">
            <span class="milestone-badge">!</span>
            <span>${data.hito.texto}</span>
          </div>
          <span class="milestone-tag">${data.hito.etiqueta}</span>
        </div>
      `
      : "";

    const cardsHTML = data.materias
      .map(
        (m) => `
        <article class="subject-card" data-subject-code="${m.codigo}" data-anio-key="${anioKey}">
          <div>
            <div class="subject-card-top">
              <span class="subject-index">${m.num}</span>
              <span class="subject-code">${m.codigo}</span>
            </div>
            <h2 class="subject-name">${m.nombre}</h2>
            <p class="subject-desc">${m.desc}</p>
          </div>
          <div class="subject-card-bottom">
            <span>VER CÁTEDRAS</span>
            <span>→</span>
          </div>
        </article>
      `
      )
      .join("");

    container.innerHTML = `
      <div class="year-header">
        <div>
          <span class="mono-label">${data.kicker}</span>
          <h1 class="year-title">${data.titulo}</h1>
        </div>
        <div class="year-count-box">
          <span class="year-count-num">${totalMaterias}</span>
          <div class="year-count-label">
            MATERIAS EN<br>ESTE AÑO
          </div>
        </div>
      </div>
      ${hitoHTML}
      <div class="subjects-grid">
        ${cardsHTML}
      </div>
    `;

    container.querySelectorAll(".subject-card").forEach(card => {
      card.addEventListener("click", () => {
        openSubjectDetail(card.dataset.subjectCode, card.dataset.anioKey);
      });
    });
  }

  /* =========================================================
     RENDER DE DETALLE DE MATERIA Y CÁTEDRAS
     ========================================================= */
  function openSubjectDetail(codigo, anioKey) {
    const yearInfo = PLAN_ESTUDIOS[anioKey];
    const baseMateria = yearInfo.materias.find(m => m.codigo === codigo);

    const materia = DETALLE_MATERIAS[codigo] || {
      codigo,
      anioKey,
      anioLabel: yearInfo.titulo,
      nombre: baseMateria ? baseMateria.nombre : codigo,
      bajada: baseMateria ? baseMateria.desc : "Archivo colaborativo de experiencias y programas.",
      programaPdf: "#",
      catedras: [
        {
          nombre: "Cátedra en construcción",
          cantidadResenas: 0,
          titularPerfil: "Todavía no hay reseñas cargadas para esta materia.",
          descripcion: "Podés ser la primera persona en compartir tu experiencia de cursada, apuntes o programa usando el botón + SUMAR RESEÑA.",
          cursada: "A confirmar según oferta SIU",
          regimen: "Anual / Cuatrimestral",
          modalidad: "Presencial",
          herramientas: "A completar por la comunidad",
          idealPara: "Estudiantes que quieran aportar información nueva al archivo.",
          resumenResenas: "Aún no recibimos reseñas para esta asignatura. ¡Sumá la tuya desde el botón amarillo de arriba!",
          suma: ["Espacio abierto para sumar experiencias reales de cursada."],
          aTenerEnCuenta: ["Información pendiente de validación estudiantil."],
          materiales: []
        }
      ]
    };

    renderSubjectDetail(materia, 0);

    tabPanels.forEach(p => p.classList.remove("active"));
    document.getElementById("panel-materia-detalle").classList.add("active");
    setFolderTheme(anioKey);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderSubjectDetail(materia, catedraIndex) {
    const container = document.getElementById("panel-materia-detalle");
    const cat = materia.catedras[catedraIndex];
    const countLabel = cat.cantidadResenas
      ? `${cat.cantidadResenas} ${cat.cantidadResenas === 1 ? "RESEÑA RECOPILADA" : "RESEÑAS RECOPILADAS"}`
      : "SIN RESEÑAS AÚN";

    const catedraButtonsHTML = materia.catedras
      .map(
        (c, idx) => `
        <button class="catedra-tab-btn ${idx === catedraIndex ? "active" : ""}" data-cat-idx="${idx}">
          ${c.nombre}
        </button>
      `
      )
      .join("");

    const sumaHTML = cat.suma.map(item => `<li><span>+</span><span>${item}</span></li>`).join("");
    const contrasHTML = cat.aTenerEnCuenta.map(item => `<li><span>–</span><span>${item}</span></li>`).join("");

    const materialesHTML = cat.materiales.length
      ? cat.materiales
          .map(
            mat => `
          <a href="${mat.url}" target="_blank" rel="noopener" class="material-row">
            <div class="material-left">
              <span class="material-type">${mat.tipo}</span>
              <div>
                <div class="material-name">${mat.titulo}</div>
                <div class="material-meta">${mat.meta}</div>
              </div>
            </div>
            <span>↗</span>
          </a>
        `
          )
          .join("")
      : `<p style="padding-top:18px; font-size:0.9rem; opacity:0.8;">Todavía no hay archivos subidos para esta cátedra. ¡Podés compartir los tuyos en + SUMAR RESEÑA!</p>`;

    container.innerHTML = `
      <button class="back-link" id="btn-back-to-year">← VOLVER A ${materia.anioLabel}</button>

      <div class="subject-detail-header">
        <div>
          <span class="mono-label">${materia.anioLabel} · ${materia.codigo}</span>
          <h1 class="detail-title">${materia.nombre}</h1>
          <p class="detail-subtitle">${materia.bajada}</p>
        </div>

        <a href="${materia.programaPdf}" target="_blank" rel="noopener" class="btn-download-pdf">
          <span class="pdf-badge">PDF</span>
          <span>DESCARGAR PROGRAMA</span>
        </a>
      </div>

      <div class="catedras-selector-bar">
        <span class="catedra-bar-label">CÁTEDRAS</span>
        ${catedraButtonsHTML}
      </div>

      <div class="catedra-overview-grid">
        <div>
          <span class="mono-label">PERFIL DE LA CÁTEDRA</span>
          <h2 class="perfil-headline">${cat.titularPerfil}</h2>
          <p class="perfil-desc">${cat.descripcion}</p>

          <div class="ideal-box">
            <span class="ideal-label">IDEAL PARA</span>
            <span class="ideal-text">${cat.idealPara}</span>
          </div>
        </div>

        <div class="catedra-specs-table">
          <div class="spec-row">
            <span class="spec-key">CURSADA</span>
            <span class="spec-val">${cat.cursada}</span>
          </div>
          <div class="spec-row">
            <span class="spec-key">RÉGIMEN</span>
            <span class="spec-val">${cat.regimen}</span>
          </div>
          <div class="spec-row">
            <span class="spec-key">MODALIDAD</span>
            <span class="spec-val">${cat.modalidad}</span>
          </div>
          <div class="spec-row">
            <span class="spec-key">HERRAMIENTAS</span>
            <span class="spec-val">${cat.herramientas}</span>
          </div>
        </div>
      </div>

      <!-- BLOQUE RESUMEN DE RESEÑAS -->
      <div class="reviews-summary-box">
        <div class="reviews-summary-header">
          <span class="mono-label">SÍNTESIS DE EXPERIENCIAS ESTUDIANTILES</span>
          <span class="reviews-count-pill">${countLabel}</span>
        </div>
        <p class="reviews-summary-text">${cat.resumenResenas}</p>
      </div>

      <div class="pros-cons-grid">
        <div class="pc-column">
          <div class="pc-header">LO QUE SUMA</div>
          <ul class="pc-list">${sumaHTML}</ul>
        </div>
        <div class="pc-column">
          <div class="pc-header">A TENER EN CUENTA</div>
          <ul class="pc-list">${contrasHTML}</ul>
        </div>
      </div>

      <div class="materials-drawer">
        <div class="materials-header">
          <div>
            <span class="mono-label">ARCHIVO COMPARTIDO</span>
            <h3 class="materials-title">Materiales y recursos</h3>
          </div>
          <span class="materials-count">${String(cat.materiales.length).padStart(2, "0")} ARCHIVOS DISPONIBLES</span>
        </div>
        <div>
          ${materialesHTML}
        </div>
      </div>
    `;

    document.getElementById("btn-back-to-year").addEventListener("click", () => {
      switchTab(materia.anioKey);
    });

    container.querySelectorAll(".catedra-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        renderSubjectDetail(materia, Number(btn.dataset.catIdx));
      });
    });
  }

  /* =========================================================
     CARRUSEL DE OBRAS DESTACADAS (BOTONES + SWIPE MOBILE)
     ========================================================= */
  let currentSlide = 0;
  const workImg = document.getElementById("work-img");
  const workCode = document.getElementById("work-code");
  const workTitle = document.getElementById("work-title");
  const workAuthors = document.getElementById("work-authors");
  const workCatedra = document.getElementById("work-catedra");
  const workFormato = document.getElementById("work-formato");
  const workAnio = document.getElementById("work-anio");
  const workLink = document.getElementById("work-link");
  const carouselCounter = document.getElementById("carousel-counter");
  const progressSteps = document.querySelectorAll(".progress-step");
  const workCard = document.getElementById("work-card");

  function renderSlide(index) {
    currentSlide = (index + OBRAS_DESTACADAS.length) % OBRAS_DESTACADAS.length;
    const obra = OBRAS_DESTACADAS[currentSlide];

    workImg.src = obra.imagen;
    workImg.alt = obra.titulo;
    workCode.textContent = obra.codigo;
    workTitle.textContent = obra.titulo;
    workAuthors.textContent = obra.autores;
    workCatedra.textContent = obra.catedra;
    workFormato.textContent = obra.formato;
    workAnio.textContent = obra.anio;
    workLink.href = obra.url;

    carouselCounter.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(OBRAS_DESTACADAS.length).padStart(2, "0")}`;

    progressSteps.forEach((step, idx) => {
      step.classList.toggle("active", idx === currentSlide);
    });
  }

  document.getElementById("prev-work").addEventListener("click", () => renderSlide(currentSlide - 1));
  document.getElementById("next-work").addEventListener("click", () => renderSlide(currentSlide + 1));

  progressSteps.forEach(step => {
    step.addEventListener("click", () => renderSlide(Number(step.dataset.slide)));
  });

  if (workCard) {
    let touchStartX = 0;
    let touchStartY = 0;

    workCard.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });

    workCard.addEventListener("touchend", (e) => {
      const diffX = e.changedTouches[0].clientX - touchStartX;
      const diffY = e.changedTouches[0].clientY - touchStartY;

      if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY)) {
        if (diffX < 0) renderSlide(currentSlide + 1);
        else renderSlide(currentSlide - 1);
      }
    }, { passive: true });
  }
});