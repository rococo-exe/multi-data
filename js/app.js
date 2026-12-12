document.addEventListener("DOMContentLoaded", () => {
  const desktopTabs = document.querySelectorAll(".folder-tab");
  const drawerTabs = document.querySelectorAll(".drawer-tab");
  const folderBody = document.getElementById("folder-body");
  const panels = document.querySelectorAll(".tab-panel");
  const detailPanel = document.getElementById("panel-materia-detalle");

  // Elementos Menú Mobile
  const mobileMenuBtn = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  // =========================================================
  // 1. RENDERIZAR GRILLAS DE MATERIAS DE CADA AÑO
  // =========================================================
  Object.entries(PLAN_ESTUDIOS).forEach(([key, data]) => {
    const panel = document.getElementById(`panel-${key}`);
    if (!panel) return;

    const totalStr = String(data.materias.length).padStart(2, "0");

    const hitoHTML = data.hito
      ? `
      <div class="milestone-banner">
        <div class="milestone-left">
          <span class="milestone-badge">!</span>
          <span>${data.hito.texto}</span>
        </div>
        <span class="milestone-tag">${data.hito.etiqueta}</span>
      </div>`
      : "";

    const cardsHTML = data.materias
      .map(
        (m) => `
        <article class="subject-card" data-open-subject="${m.codigo}" data-year-key="${key}">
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

    panel.innerHTML = `
      <div class="year-header">
        <div>
          <span class="mono-label">${data.kicker}</span>
          <h1 class="year-title">${data.titulo}</h1>
        </div>
        <div class="year-count-box">
          <span class="year-count-num">${totalStr}</span>
          <div class="year-count-label">
            <span>MATERIAS</span><br>
            <span>EN ARCHIVO</span>
          </div>
        </div>
      </div>
      ${hitoHTML}
      <div class="subjects-grid">
        ${cardsHTML}
      </div>
    `;
  });

  // =========================================================
  // 2. RENDERIZAR VISTA DETALLE DE MATERIA Y SUS CÁTEDRAS
  // =========================================================
  function openSubjectDetail(subjectCode, yearKey) {
    const yearData = PLAN_ESTUDIOS[yearKey];
    const baseMateria = yearData?.materias.find((m) => m.codigo === subjectCode);

    const data = DETALLE_MATERIAS[subjectCode] || {
      codigo: subjectCode,
      anioKey: yearKey,
      anioLabel: yearData?.titulo || "AÑO",
      nombre: baseMateria?.nombre || subjectCode,
      bajada: `${baseMateria?.desc || ""} Una guía colectiva para entender enfoques, dinámicas y herramientas antes de elegir.`,
      programaPdf: "#",
      catedras: [
        {
          nombre: "Próximamente",
          titularPerfil: "Estamos recopilando reseñas de esta materia.",
          descripcion: "Todavía no cargamos las experiencias de las cátedras de esta asignatura. Si ya la cursaste, podés sumar tu reseña anónima desde el botón superior.",
          cursada: "A confirmar según SIU",
          regimen: "Anual / Cuatrimestral",
          modalidad: "Presencial",
          herramientas: "Por definir",
          idealPara: "Quienes quieran aportar la primera reseña de esta materia.",
          suma: ["Podés enviar tu experiencia en 2 minutos desde + Sumar Reseña."],
          aTenerEnCuenta: ["Sección en construcción colaborativa."],
          materiales: []
        }
      ]
    };

    function renderCatedraContent(catIndex) {
      const cat = data.catedras[catIndex];
      const sumaHTML = cat.suma.map((item) => `<li><span>→</span><span>${item}</span></li>`).join("");
      const contrasHTML = cat.aTenerEnCuenta.map((item) => `<li><span>→</span><span>${item}</span></li>`).join("");

      const matCount = String(cat.materiales.length).padStart(2, "0");
      const materialesHTML =
        cat.materiales.length > 0
          ? cat.materiales
              .map(
                (mat) => `
              <a href="${mat.url}" target="_blank" rel="noopener" class="material-row">
                <div class="material-left">
                  <span class="material-type">${mat.tipo}</span>
                  <div>
                    <div class="material-name">${mat.titulo}</div>
                    <div class="material-meta">${mat.meta}</div>
                  </div>
                </div>
                <span>→</span>
              </a>
            `
              )
              .join("")
          : `<p style="padding: 20px 0; font-size: 0.9rem; opacity: 0.8;">Aún no hay archivos adjuntos para esta cátedra.</p>`;

      return `
        <div class="catedra-overview-grid">
          <div>
            <span class="mono-label">PERFIL / ${cat.nombre.toUpperCase()}</span>
            <h2 class="perfil-headline">${cat.titularPerfil}</h2>
            <p class="perfil-desc">${cat.descripcion}</p>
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

        <div class="ideal-box">
          <span class="ideal-label">IDEAL PARA</span>
          <span class="ideal-text">${cat.idealPara}</span>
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
              <span class="mono-label">CAJÓN 03</span>
              <h3 class="materials-title">Materiales interesantes</h3>
            </div>
            <span class="materials-count">${matCount} ARCHIVOS</span>
          </div>
          <div class="materials-list">
            ${materialesHTML}
          </div>
        </div>
      `;
    }

    const catedraTabsHTML = data.catedras
      .map(
        (c, idx) => `
        <button class="catedra-tab-btn ${idx === 0 ? "active" : ""}" data-cat-idx="${idx}">
          ${c.nombre}
        </button>
      `
      )
      .join("");

    detailPanel.innerHTML = `
      <button class="back-link" id="btn-back-year">← VOLVER A ${data.anioLabel}</button>

      <div class="subject-detail-header">
        <div>
          <span class="mono-label">${data.codigo} · ${data.anioLabel}</span>
          <h1 class="detail-title">${data.nombre}</h1>
          <p class="detail-subtitle">${data.bajada}</p>
        </div>

        <a href="${data.programaPdf}" target="_blank" rel="noopener" class="btn-download-pdf">
          <span class="pdf-badge">PDF</span>
          <span>DESCARGAR PROGRAMA OFICIAL</span>
        </a>
      </div>

      <div class="catedras-selector-bar">
        <span class="catedra-bar-label">ELEGÍ CÁTEDRA</span>
        ${catedraTabsHTML}
      </div>

      <div id="catedra-dynamic-body">
        ${renderCatedraContent(0)}
      </div>
    `;

    panels.forEach((p) => p.classList.remove("active"));
    detailPanel.classList.add("active");
    folderBody.className = `folder-body theme-${data.anioKey}`;
    window.scrollTo({ top: 0, behavior: "smooth" });

    document.getElementById("btn-back-year").addEventListener("click", () => {
      activateTab(data.anioKey);
    });

    const catBtns = detailPanel.querySelectorAll(".catedra-tab-btn");
    const dynamicBody = document.getElementById("catedra-dynamic-body");

    catBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        catBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        dynamicBody.innerHTML = renderCatedraContent(Number(btn.dataset.catIdx));
      });
    });
  }

  document.addEventListener("click", (e) => {
    const card = e.target.closest("[data-open-subject]");
    if (card) {
      openSubjectDetail(card.dataset.openSubject, card.dataset.yearKey);
    }
  });

  // =========================================================
  // 3. CAMBIO DE SOLAPAS (DESKTOP + MOBILE DRAWER)
  // =========================================================
  function closeMobileDrawer() {
    mobileDrawer.classList.remove("open");
    mobileMenuBtn.classList.remove("is-open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    mobileDrawer.setAttribute("aria-hidden", "true");
  }

  function activateTab(tabName) {
    desktopTabs.forEach((tab) => {
      const isTarget = tab.dataset.tab === tabName;
      tab.classList.toggle("active", isTarget);
      tab.setAttribute("aria-selected", isTarget);
    });

    drawerTabs.forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.tab === tabName);
    });

    panels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === `panel-${tabName}`);
    });

    folderBody.className = `folder-body theme-${tabName}`;
    closeMobileDrawer();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  desktopTabs.forEach((tab) => {
    tab.addEventListener("click", () => activateTab(tab.dataset.tab));
  });

  drawerTabs.forEach((tab) => {
    tab.addEventListener("click", () => activateTab(tab.dataset.tab));
  });

  document.querySelectorAll("[data-tab-trigger]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      activateTab(trigger.dataset.tabTrigger);
    });
  });

  mobileMenuBtn?.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("open");
    mobileMenuBtn.classList.toggle("is-open", isOpen);
    mobileMenuBtn.setAttribute("aria-expanded", isOpen);
    mobileDrawer.setAttribute("aria-hidden", !isOpen);
  });

  // =========================================================
  // 4. CARRUSEL DE OBRAS DESTACADAS (FLECHAS + SWIPE TÁCTIL)
  // =========================================================
  let currentSlide = 0;
  const counterEl = document.getElementById("carousel-counter");
  const imgEl = document.getElementById("work-img");
  const codeEl = document.getElementById("work-code");
  const titleEl = document.getElementById("work-title");
  const authorsEl = document.getElementById("work-authors");
  const catedraEl = document.getElementById("work-catedra");
  const formatoEl = document.getElementById("work-formato");
  const anioEl = document.getElementById("work-anio");
  const linkEl = document.getElementById("work-link");
  const progressSteps = document.querySelectorAll(".progress-step");

  function renderSlide(index) {
    const total = OBRAS_DESTACADAS.length;
    currentSlide = (index + total) % total;
    const obra = OBRAS_DESTACADAS[currentSlide];

    counterEl.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    imgEl.src = obra.imagen;
    imgEl.alt = obra.titulo;
    codeEl.textContent = obra.codigo;
    titleEl.textContent = obra.titulo;
    authorsEl.textContent = obra.autores;
    catedraEl.textContent = obra.catedra;
    formatoEl.textContent = obra.formato;
    anioEl.textContent = obra.anio;
    linkEl.href = obra.url;

    progressSteps.forEach((step, idx) => {
      step.classList.toggle("active", idx === currentSlide);
    });
  }

  document.getElementById("prev-work")?.addEventListener("click", () => renderSlide(currentSlide - 1));
  document.getElementById("next-work")?.addEventListener("click", () => renderSlide(currentSlide + 1));

  // Swipe táctil en mobile
  const workCardEl = document.getElementById("work-card");
  let touchStartX = 0;

  workCardEl?.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );

  workCardEl?.addEventListener(
    "touchend",
    (e) => {
      const touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 45) {
        if (diff > 0) {
          renderSlide(currentSlide + 1);
        } else {
          renderSlide(currentSlide - 1);
        }
      }
    },
    { passive: true }
  );

  progressSteps.forEach((step) => {
    step.addEventListener("click", () => renderSlide(Number(step.dataset.slide)));
  });
});