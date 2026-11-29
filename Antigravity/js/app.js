/* ============================================================================
   APLIKASI ANTARMUKA KATALOG MATA KULIAH — PRODI S1 TEKNIK INFORMATIKA ITN
   ============================================================================ */

(function () {
  "use strict";

  const courses = Array.isArray(window.COURSES_DATA) ? window.COURSES_DATA : [];
  const courseByCode = new Map(courses.map((c) => [c.kode, c]));

  // State aplikasi
  const state = {
    activeTab: "semua", // 'semua' | 'wajib' | 'peminatan' | 'peta'
    searchQuery: "",
    semester: "semua",
    techStack: "semua",
    selectedMapCode: "IF3101",
    activeModalCode: null,
    modalHistory: [],
  };

  // Referensi elemen DOM
  const els = {
    statWajib: document.getElementById("statWajib"),
    statPeminatan: document.getElementById("statPeminatan"),
    statTotalSks: document.getElementById("statTotalSks"),
    statPdf: document.getElementById("statPdf"),
    countSemua: document.getElementById("countSemua"),
    countWajib: document.getElementById("countWajib"),
    countPeminatan: document.getElementById("countPeminatan"),

    tabs: document.querySelectorAll(".tabs .tab"),
    jumpTabBtns: document.querySelectorAll("[data-jump-tab]"),
    catalogFiltersRow: document.getElementById("catalogFiltersRow"),
    stackFilterBar: document.getElementById("stackFilterBar"),
    resultsBar: document.getElementById("resultsBar"),
    resultsSummary: document.getElementById("resultsSummary"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),

    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    semesterFilter: document.getElementById("semesterFilter"),
    stackChips: document.querySelectorAll("#stackChips .chip"),

    catalogContainer: document.getElementById("catalogContainer"),
    emptyState: document.getElementById("emptyState"),
    prereqMapSection: document.getElementById("prereqMapSection"),
    mapInspector: document.getElementById("mapInspector"),
    mapStage: document.getElementById("mapStage"),
    mapColumns: document.getElementById("mapColumns"),
    mapSvg: document.getElementById("mapSvg"),

    modalBackdrop: document.getElementById("courseModalBackdrop"),
    modalBackWrap: document.getElementById("modalBackWrap"),
    modalBackBtn: document.getElementById("modalBackBtn"),
    modalBackLabel: document.getElementById("modalBackLabel"),
    modalBadges: document.getElementById("modalBadges"),
    modalCloseBtn: document.getElementById("modalCloseBtn"),
    modalCourseTitle: document.getElementById("modalCourseTitle"),
    modalCourseSub: document.getElementById("modalCourseSub"),
    modalPdfDownload: document.getElementById("modalPdfDownload"),
    modalPdfLabel: document.getElementById("modalPdfLabel"),
    modalPrintBtn: document.getElementById("modalPrintBtn"),
    modalSectionNav: document.querySelectorAll(".modal-sec-link"),
    modalBody: document.getElementById("modalBody"),

    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mobileNav: document.getElementById("mobileNav"),

    simToast: document.getElementById("simToast"),
    simToastMsg: document.getElementById("simToastMsg"),
    simToastClose: document.getElementById("simToastClose"),
  };

  let toastTimer = null;

  /* --------------------------------------------------------------------------
     UTILITAS
     -------------------------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function matchesTechChip(course, chipValue) {
    if (chipValue === "semua") return true;
    const stackText = course.tech_stack
      .map((t) => `${t.nama} ${t.kategori} ${t.peran}`)
      .join(" ")
      .toLowerCase();

    switch (chipValue) {
      case "Python":
        return stackText.includes("python");
      case "Bahasa R":
        return stackText.includes("bahasa r") || stackText.includes("rstudio") || stackText.includes("bioconductor");
      case "C++":
        return stackText.includes("c++") || stackText.includes("bahasa c") || stackText.includes("c / c++");
      case "PostgreSQL":
        return stackText.includes("postgresql") || stackText.includes("postgis") || stackText.includes("sql");
      case "Java":
        return stackText.includes("java");
      case "CUDA":
        return stackText.includes("cuda") || stackText.includes("openmp") || stackText.includes("openmpi");
      case "MATLAB":
        return stackText.includes("matlab") || stackText.includes("octave");
      case "Linux":
        return stackText.includes("linux") || stackText.includes("risc-v") || stackText.includes("xv6");
      default:
        return stackText.includes(chipValue.toLowerCase());
    }
  }

  function matchesSearch(course, query) {
    if (!query) return true;
    const q = query.trim().toLowerCase();
    if (!q) return true;

    const searchable = [
      course.kode,
      course.nama,
      course.nama_inggris,
      course.rumpun,
      course.koordinator,
      course.deskripsi,
      course.kategori === "wajib" ? "mata kuliah wajib" : "mata kuliah peminatan",
      ...course.capaian_pembelajaran.map((c) => `${c.kode} ${c.deskripsi}`),
      ...course.tech_stack.map((t) => `${t.nama} ${t.kategori} ${t.peran}`),
      ...course.silabus.map((s) => `${s.topik} ${s.submateri}`),
    ]
      .join(" ")
      .toLowerCase();

    return searchable.includes(q);
  }

  function getFilteredCourses() {
    return courses.filter((course) => {
      if (state.activeTab === "wajib" && course.kategori !== "wajib") return false;
      if (state.activeTab === "peminatan" && course.kategori !== "peminatan") return false;
      if (state.semester !== "semua" && String(course.semester) !== state.semester) return false;
      if (!matchesTechChip(course, state.techStack)) return false;
      if (!matchesSearch(course, state.searchQuery)) return false;
      return true;
    });
  }

  function hasActiveFilters() {
    return (
      state.searchQuery.trim() !== "" ||
      state.semester !== "semua" ||
      state.techStack !== "semua"
    );
  }

  /* --------------------------------------------------------------------------
     INISIALISASI STATISTIK KURIKULUM
     -------------------------------------------------------------------------- */
  function hydrateStats() {
    const wajib = courses.filter((c) => c.kategori === "wajib");
    const peminatan = courses.filter((c) => c.kategori === "peminatan");
    const totalSks = courses.reduce((sum, c) => sum + c.sks, 0);

    els.statWajib.textContent = wajib.length;
    els.statPeminatan.textContent = peminatan.length;
    els.statTotalSks.textContent = totalSks;
    els.statPdf.textContent = courses.length;

    els.countSemua.textContent = courses.length;
    els.countWajib.textContent = wajib.length;
    els.countPeminatan.textContent = peminatan.length;
  }

  /* --------------------------------------------------------------------------
     RENDER KATALOG KARTU MATA KULIAH
     -------------------------------------------------------------------------- */
  function buildCourseCardHtml(course) {
    const isPeminatan = course.kategori === "peminatan";
    const catLabel = isPeminatan ? "Peminatan" : "Wajib";
    const catClass = isPeminatan ? "cat-badge--peminatan" : "cat-badge--wajib";

    const prereqHtml =
      course.prasyarat.length > 0
        ? `<div class="prereq-pills">
            ${course.prasyarat
              .map((p) => {
                const ref = courseByCode.get(p.kode);
                const refName = ref ? ref.nama : p.kode;
                return `<button type="button" class="prereq-pill" data-open-course="${escapeHtml(p.kode)}" title="Lihat prasyarat ${escapeHtml(p.kode)} — ${escapeHtml(refName)}">
                  <span class="prereq-pill__code">${escapeHtml(p.kode)}</span>
                  <span>${escapeHtml(refName)}</span>
                </button>`;
              })
              .join("")}
          </div>`
        : `<span class="prereq-none">Tanpa prasyarat prodi (Tingkat Dasar)</span>`;

    const visibleStack = course.tech_stack.slice(0, 3);
    const remainingStack = course.tech_stack.length - visibleStack.length;
    const stackHtml = `
      <div class="stack-pills">
        ${visibleStack.map((t) => `<span class="stack-pill">${escapeHtml(t.nama)}</span>`).join("")}
        ${remainingStack > 0 ? `<span class="stack-pill stack-pill--more">+${remainingStack} lainnya</span>` : ""}
      </div>
    `;

    return `
      <article class="course-card ${isPeminatan ? "course-card--peminatan" : ""}">
        <div class="course-card__top">
          <div class="course-card__badges">
            <span class="code-badge">${escapeHtml(course.kode)}</span>
            <span class="cat-badge ${catClass}">${catLabel}</span>
            ${course.tambahan_prasyarat ? `<span class="cat-badge cat-badge--fondasi" title="Mata kuliah wajib fondasi pendukung prasyarat peminatan">Fondasi Prasyarat</span>` : ""}
          </div>
          <span class="meta-sem">Sem ${course.semester} · ${course.sks} SKS</span>
        </div>

        <div class="course-card__heading">
          <h3 class="course-card__title">
            <button type="button" data-open-course="${escapeHtml(course.kode)}">${escapeHtml(course.nama)}</button>
          </h3>
          <span class="course-card__en">${escapeHtml(course.nama_inggris)}</span>
        </div>

        <p class="course-card__desc">${escapeHtml(course.deskripsi)}</p>

        <div class="course-card__info">
          <div class="info-row">
            <span class="info-row__label">Prasyarat</span>
            ${prereqHtml}
          </div>
          <div class="info-row">
            <span class="info-row__label">Tech Stack Utama</span>
            ${stackHtml}
          </div>
        </div>

        <div class="course-card__actions">
          <button type="button" class="btn btn--primary btn--sm btn--detail" data-open-course="${escapeHtml(course.kode)}">
            Detail &amp; Silabus
          </button>
          <a
            href="${escapeHtml(course.pdf_url)}"
            download="${escapeHtml(course.pdf_filename)}"
            class="btn btn--pdf btn--sm"
            title="Unduh berkas PDF Silabus ${escapeHtml(course.nama)} (${course.pdf_size_kb} KB)"
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
              <path d="M10 3v9m0 0l-3.2-3.2M10 12l3.2-3.2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M4 14.5v1a2 2 0 002 2h8a2 2 0 002-2v-1" stroke-linecap="round"/>
            </svg>
            PDF (${course.pdf_size_kb} KB)
          </a>
        </div>
      </article>
    `;
  }

  function buildCourseGroupHtml(type, list) {
    if (list.length === 0) return "";
    const isWajib = type === "wajib";
    const totalSks = list.reduce((acc, item) => acc + item.sks, 0);

    const calloutHtml = isWajib
      ? `<div class="course-group__callout">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <circle cx="10" cy="10" r="8"/><path d="M10 9v4.5M10 6.2h.01" stroke-linecap="round"/>
          </svg>
          <div>
            <strong>Catatan Struktur Prasyarat:</strong> Selain 8 mata kuliah wajib inti (Matematika Diskrit, Aljabar Linear, Kalkulus Multivariabel, Analisis Algoritma, Sistem Operasi, Arsitektur Komputer, Teori Peluang &amp; Proses Stokastik, dan Statistika), kurikulum ini menyertakan <strong>4 mata kuliah wajib fondasi prasyarat</strong> (<em>Dasar Pemrograman, Algoritma &amp; Struktur Data, Basis Data, dan Pemrograman Berorientasi Objek</em>) agar seluruh mata kuliah peminatan memiliki prasyarat akademis yang utuh.
          </div>
        </div>`
      : "";

    return `
      <div class="course-group" id="${isWajib ? "wajib" : "peminatan"}">
        <div class="course-group__header course-group__header--${type}">
          <div class="course-group__title-wrap">
            <span class="course-group__tag course-group__tag--${type}">
              ${isWajib ? "Bagian I · Kurikulum Inti" : "Bagian II · Jalur Spesialisasi"}
            </span>
            <h3 class="course-group__title">
              ${isWajib ? "Mata Kuliah Wajib" : "Mata Kuliah Peminatan"} (${list.length} Kelas · ${totalSks} SKS)
            </h3>
          </div>
          <p class="course-group__desc">
            ${
              isWajib
                ? "Wajib ditempuh oleh seluruh mahasiswa S1 Teknik Informatika pada Semester 1–4 sebagai landasan teoretis, sistem, dan pemrograman."
                : "Mata kuliah pilihan terarah pada Semester 5–6 untuk mendalami kecerdasan buatan, sistem spasial, komputasi kinerja tinggi, rekayasa perangkat lunak, bioinformatika, dan sistem kendali samar."
            }
          </p>
        </div>
        ${calloutHtml}
        <div class="course-grid">
          ${list.map(buildCourseCardHtml).join("")}
        </div>
      </div>
    `;
  }

  function renderCatalog() {
    const isMap = state.activeTab === "peta";
    els.catalogFiltersRow.hidden = isMap;
    els.stackFilterBar.hidden = isMap;
    els.resultsBar.hidden = isMap;
    els.prereqMapSection.hidden = !isMap;

    if (isMap) {
      els.catalogContainer.hidden = true;
      els.emptyState.hidden = true;
      renderPrereqMap();
      return;
    }

    const filtered = getFilteredCourses();
    const wajibList = filtered.filter((c) => c.kategori === "wajib");
    const peminatanList = filtered.filter((c) => c.kategori === "peminatan");

    els.resetFiltersBtn.hidden = !hasActiveFilters();
    els.clearSearchBtn.hidden = state.searchQuery.trim() === "";

    if (filtered.length === 0) {
      els.catalogContainer.hidden = true;
      els.emptyState.hidden = false;
      els.resultsSummary.textContent = "Menampilkan 0 mata kuliah";
      return;
    }

    els.catalogContainer.hidden = false;
    els.emptyState.hidden = true;

    const parts = [];
    if (wajibList.length > 0) parts.push(`${wajibList.length} Wajib`);
    if (peminatanList.length > 0) parts.push(`${peminatanList.length} Peminatan`);
    els.resultsSummary.textContent = `Menampilkan ${filtered.length} mata kuliah (${parts.join(", ")})`;

    let html = "";
    if (state.activeTab === "semua") {
      html += buildCourseGroupHtml("wajib", wajibList);
      html += buildCourseGroupHtml("peminatan", peminatanList);
    } else if (state.activeTab === "wajib") {
      html += buildCourseGroupHtml("wajib", wajibList);
    } else if (state.activeTab === "peminatan") {
      html += buildCourseGroupHtml("peminatan", peminatanList);
    }

    els.catalogContainer.innerHTML = html;
  }

  /* --------------------------------------------------------------------------
     PETA PRASYARAT INTERAKTIF (SEMESTER 1–6 + KURVA SVG)
     -------------------------------------------------------------------------- */
  function collectAncestors(code, visited = new Set()) {
    const c = courseByCode.get(code);
    if (!c) return visited;
    for (const p of c.prasyarat) {
      if (!visited.has(p.kode)) {
        visited.add(p.kode);
        collectAncestors(p.kode, visited);
      }
    }
    return visited;
  }

  function collectDescendants(code, visited = new Set()) {
    const c = courseByCode.get(code);
    if (!c) return visited;
    for (const childCode of c.membuka_mk || []) {
      if (!visited.has(childCode)) {
        visited.add(childCode);
        collectDescendants(childCode, visited);
      }
    }
    return visited;
  }

  function renderPrereqMap() {
    const selected = courseByCode.get(state.selectedMapCode) || courses[0];
    const ancestors = collectAncestors(selected.kode);
    const descendants = collectDescendants(selected.kode);

    // 1. Render panel inspektor atas
    const directPrereqText =
      selected.prasyarat.length > 0
        ? selected.prasyarat.map((p) => `${p.kode} ${courseByCode.get(p.kode).nama}`).join(", ")
        : "Tidak ada (Tingkat Dasar)";

    const directUnlockText =
      selected.membuka_mk && selected.membuka_mk.length > 0
        ? selected.membuka_mk.map((k) => `${k} ${courseByCode.get(k).nama}`).join(", ")
        : "Mata kuliah tahap akhir peminatan";

    els.mapInspector.innerHTML = `
      <div class="map-inspector__main">
        <div class="map-inspector__title">
          <span class="code-badge">${escapeHtml(selected.kode)}</span>
          <span class="cat-badge ${selected.kategori === "peminatan" ? "cat-badge--peminatan" : "cat-badge--wajib"}">
            ${selected.kategori === "peminatan" ? "Peminatan" : "Wajib"}
          </span>
          <strong>${escapeHtml(selected.nama)}</strong>
          <span class="meta-sem">Sem ${selected.semester} · ${selected.sks} SKS</span>
        </div>
        <div class="map-inspector__relations">
          <span><strong>Prasyarat Langsung:</strong> ${escapeHtml(directPrereqText)}</span>
          <span><strong>Membuka Akses:</strong> ${escapeHtml(directUnlockText)}</span>
        </div>
      </div>
      <div class="map-inspector__actions">
        <button type="button" class="btn btn--primary btn--sm" data-open-course="${escapeHtml(selected.kode)}">
          Buka Detail &amp; Silabus
        </button>
        <a
          href="${escapeHtml(selected.pdf_url)}"
          download="${escapeHtml(selected.pdf_filename)}"
          class="btn btn--secondary btn--sm"
        >
          Unduh PDF (${selected.pdf_size_kb} KB)
        </a>
      </div>
    `;

    // 2. Render 6 kolom semester
    const semesters = [1, 2, 3, 4, 5, 6];
    const semLabels = {
      1: "Fondasi Awal",
      2: "Fondasi Lanjut",
      3: "Sistem & Data",
      4: "Inti Lanjutan",
      5: "Peminatan I",
      6: "Peminatan II",
    };

    els.mapColumns.innerHTML = semesters
      .map((sem) => {
        const semCourses = courses.filter((c) => c.semester === sem);
        return `
          <div class="map-col">
            <div class="map-col__head">
              Semester ${sem}
              <span>${semLabels[sem]}</span>
            </div>
            ${semCourses
              .map((c) => {
                let stateClass = "";
                if (c.kode === selected.kode) {
                  stateClass = "is-selected";
                } else if (ancestors.has(c.kode)) {
                  stateClass = "is-prereq";
                } else if (descendants.has(c.kode)) {
                  stateClass = "is-unlock";
                } else {
                  stateClass = "is-dimmed";
                }

                return `
                  <button
                    type="button"
                    class="map-node ${c.kategori === "peminatan" ? "map-node--peminatan" : ""} ${stateClass}"
                    data-map-node="${escapeHtml(c.kode)}"
                    aria-pressed="${c.kode === selected.kode ? "true" : "false"}"
                  >
                    <span class="map-node__code">
                      <span>${escapeHtml(c.kode)}</span>
                      <span>${c.sks} SKS</span>
                    </span>
                    <span class="map-node__name">${escapeHtml(c.nama)}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        `;
      })
      .join("");

    requestAnimationFrame(drawMapConnectors);
  }

  function drawMapConnectors() {
    if (state.activeTab !== "peta" || els.prereqMapSection.hidden) return;

    const stageRect = els.mapStage.getBoundingClientRect();
    if (stageRect.width === 0 || stageRect.height === 0) return;

    const selected = courseByCode.get(state.selectedMapCode);
    const ancestors = collectAncestors(selected.kode);
    const descendants = collectDescendants(selected.kode);

    const nodeRects = new Map();
    els.mapColumns.querySelectorAll("[data-map-node]").forEach((el) => {
      const r = el.getBoundingClientRect();
      nodeRects.set(el.dataset.mapNode, {
        left: r.left - stageRect.left,
        right: r.right - stageRect.left,
        midY: r.top - stageRect.top + r.height / 2,
      });
    });

    const paths = [];
    for (const course of courses) {
      const to = nodeRects.get(course.kode);
      if (!to) continue;

      for (const prereq of course.prasyarat) {
        const from = nodeRects.get(prereq.kode);
        if (!from) continue;

        const isUpstreamEdge =
          (course.kode === selected.kode || ancestors.has(course.kode)) &&
          ancestors.has(prereq.kode);
        const isDownstreamEdge =
          (prereq.kode === selected.kode || descendants.has(prereq.kode)) &&
          descendants.has(course.kode);

        if (!isUpstreamEdge && !isDownstreamEdge) continue;

        const dx = Math.max(36, (to.left - from.right) * 0.48);
        const d = `M ${from.right} ${from.midY} C ${from.right + dx} ${from.midY}, ${to.left - dx} ${to.midY}, ${to.left - 3} ${to.midY}`;
        const stroke = isUpstreamEdge ? "#2563EB" : "#047857";
        const marker = isUpstreamEdge ? "url(#arrowBlue)" : "url(#arrowEmerald)";

        paths.push(
          `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="2.1" stroke-linecap="round" opacity="0.88" marker-end="${marker}" />`
        );
      }
    }

    els.mapSvg.setAttribute("viewBox", `0 0 ${stageRect.width} ${stageRect.height}`);
    els.mapSvg.innerHTML = `
      <defs>
        <marker id="arrowBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563EB" />
        </marker>
        <marker id="arrowEmerald" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#047857" />
        </marker>
      </defs>
      ${paths.join("")}
    `;
  }

  /* --------------------------------------------------------------------------
     MODAL DETAIL MATA KULIAH
     -------------------------------------------------------------------------- */
  function openCourseModal(code, { pushHistory = true } = {}) {
    const course = courseByCode.get(code);
    if (!course) return;

    if (pushHistory && state.activeModalCode && state.activeModalCode !== code) {
      state.modalHistory.push(state.activeModalCode);
    }
    state.activeModalCode = code;

    // Tombol kembali jika menavigasi dari prasyarat MK lain
    if (state.modalHistory.length > 0) {
      const prevCode = state.modalHistory[state.modalHistory.length - 1];
      const prevCourse = courseByCode.get(prevCode);
      els.modalBackWrap.hidden = false;
      els.modalBackLabel.textContent = prevCourse ? `${prevCourse.kode} ${prevCourse.nama}` : prevCode;
    } else {
      els.modalBackWrap.hidden = true;
    }

    const isPeminatan = course.kategori === "peminatan";
    els.modalBadges.innerHTML = `
      <span class="code-badge">${escapeHtml(course.kode)}</span>
      <span class="cat-badge ${isPeminatan ? "cat-badge--peminatan" : "cat-badge--wajib"}">
        ${isPeminatan ? "Mata Kuliah Peminatan" : "Mata Kuliah Wajib"}
      </span>
      ${course.tambahan_prasyarat ? `<span class="cat-badge cat-badge--fondasi">Fondasi Prasyarat</span>` : ""}
      <span class="meta-sem">Semester ${course.semester} · ${course.sks} SKS</span>
    `;

    els.modalCourseTitle.textContent = course.nama;
    els.modalCourseSub.textContent = `${course.nama_inggris}  •  ${course.rumpun}`;

    els.modalPdfDownload.href = course.pdf_url;
    els.modalPdfDownload.setAttribute("download", course.pdf_filename);
    els.modalPdfLabel.textContent = `Unduh Silabus (PDF · ${course.pdf_size_kb} KB)`;

    // Bangun bagian Prasyarat & MK Lanjutan
    const prereqCardsHtml =
      course.prasyarat.length > 0
        ? `<div class="prereq-list">
            ${course.prasyarat
              .map((p) => {
                const ref = courseByCode.get(p.kode);
                return `
                  <button type="button" class="prereq-link-card" data-modal-jump="${escapeHtml(p.kode)}">
                    <div class="prereq-link-card__main">
                      <strong>${escapeHtml(p.kode)} — ${escapeHtml(ref ? ref.nama : p.kode)}</strong>
                      <span>${escapeHtml(p.status)}${ref ? ` · Sem ${ref.semester} (${ref.sks} SKS)` : ""}</span>
                    </div>
                    <span class="prereq-link-card__arrow">Lihat MK &rarr;</span>
                  </button>
                `;
              })
              .join("")}
          </div>`
        : `<p class="detail-desc" style="margin-bottom:0"><strong>Tidak ada mata kuliah prasyarat di tingkat program studi.</strong></p>`;

    const unlockedList = course.membuka_mk || [];
    const unlockedCardsHtml =
      unlockedList.length > 0
        ? `<div class="prereq-list">
            ${unlockedList
              .map((k) => {
                const target = courseByCode.get(k);
                return `
                  <button type="button" class="prereq-link-card" data-modal-jump="${escapeHtml(k)}">
                    <div class="prereq-link-card__main">
                      <strong>${escapeHtml(k)} — ${escapeHtml(target.nama)}</strong>
                      <span>${target.kategori === "peminatan" ? "Mata Kuliah Peminatan" : "Mata Kuliah Wajib"} · Sem ${target.semester}</span>
                    </div>
                    <span class="prereq-link-card__arrow">Lihat MK &rarr;</span>
                  </button>
                `;
              })
              .join("")}
          </div>`
        : `<p class="detail-desc" style="margin-bottom:0">Merupakan mata kuliah peminatan tahap lanjut yang mendukung langsung riset &amp; Tugas Akhir.</p>`;

    els.modalBody.innerHTML = `
      <!-- 1. Ringkasan & Prasyarat -->
      <section class="detail-section" id="sec-ringkasan">
        <h3 class="detail-section__title">
          <span class="detail-section__num">1</span>
          Ringkasan Mata Kuliah &amp; Prasyarat
        </h3>

        <div class="meta-strip">
          <div class="meta-item">
            <span class="meta-item__label">Kode &amp; Bobot</span>
            <span class="meta-item__val">${escapeHtml(course.kode)} · ${course.sks} SKS</span>
          </div>
          <div class="meta-item">
            <span class="meta-item__label">Semester Ideal</span>
            <span class="meta-item__val">Semester ${course.semester}</span>
          </div>
          <div class="meta-item">
            <span class="meta-item__label">Rumpun Keilmuan</span>
            <span class="meta-item__val">${escapeHtml(course.rumpun)}</span>
          </div>
          <div class="meta-item">
            <span class="meta-item__label">Dosen Koordinator</span>
            <span class="meta-item__val">${escapeHtml(course.koordinator)}</span>
          </div>
        </div>

        <p class="detail-desc">${escapeHtml(course.deskripsi)}</p>

        <div class="prereq-panels">
          <div class="prereq-box">
            <h4>Prasyarat Mata Kuliah</h4>
            ${prereqCardsHtml}
            ${course.catatan_prasyarat ? `<p class="prereq-note">${escapeHtml(course.catatan_prasyarat)}</p>` : ""}
          </div>
          <div class="prereq-box">
            <h4>Membuka Mata Kuliah Lanjutan</h4>
            ${unlockedCardsHtml}
          </div>
        </div>
      </section>

      <!-- 2. Capaian Pembelajaran (CPMK) -->
      <section class="detail-section" id="sec-cpmk">
        <h3 class="detail-section__title">
          <span class="detail-section__num">2</span>
          Capaian Pembelajaran Mata Kuliah (CPMK)
        </h3>
        <div class="cpmk-list">
          ${course.capaian_pembelajaran
            .map(
              (item) => `
              <div class="cpmk-item">
                <div class="cpmk-badges">
                  <span class="cpmk-code">${escapeHtml(item.kode)}</span>
                  <span class="cpl-code">${escapeHtml(item.cpl)}</span>
                </div>
                <p>${escapeHtml(item.deskripsi)}</p>
              </div>
            `
            )
            .join("")}
        </div>
      </section>

      <!-- 3. Tech Stack & Perangkat Pembelajaran -->
      <section class="detail-section" id="sec-techstack">
        <h3 class="detail-section__title">
          <span class="detail-section__num">3</span>
          Tech Stack &amp; Perangkat Pembelajaran
        </h3>
        <div class="tech-grid">
          ${course.tech_stack
            .map(
              (ts) => `
              <div class="tech-card">
                <div class="tech-card__head">
                  <span class="tech-card__name">${escapeHtml(ts.nama)}</span>
                  <span class="tech-card__cat">${escapeHtml(ts.kategori)}</span>
                </div>
                <p class="tech-card__role">${escapeHtml(ts.peran)}</p>
              </div>
            `
            )
            .join("")}
        </div>
      </section>

      <!-- 4. Silabus Lengkap 16 Pertemuan -->
      <section class="detail-section" id="sec-silabus">
        <h3 class="detail-section__title">
          <span class="detail-section__num">4</span>
          Silabus Lengkap (16 Pertemuan / Minggu)
        </h3>
        <div class="syllabus-table-wrap">
          <table class="syllabus-table">
            <thead>
              <tr>
                <th style="width:68px; text-align:center;">Minggu</th>
                <th style="width:28%;">Topik Utama</th>
                <th>Materi yang Dipelajari</th>
                <th style="width:18%;">Metode</th>
              </tr>
            </thead>
            <tbody>
              ${course.silabus
                .map((row) => {
                  const isExam = row.minggu === 8 || row.minggu === 16;
                  return `
                    <tr class="${isExam ? "is-exam" : ""}">
                      <td class="syllabus-week">${row.minggu}</td>
                      <td class="syllabus-topic">${escapeHtml(row.topik)}</td>
                      <td>${escapeHtml(row.submateri)}</td>
                      <td class="syllabus-method">${escapeHtml(row.metode)}</td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </section>

      <!-- 5. Evaluasi & Referensi Utama -->
      <section class="detail-section" id="sec-evaluasi">
        <h3 class="detail-section__title">
          <span class="detail-section__num">5</span>
          Komponen Evaluasi &amp; Referensi Utama
        </h3>
        <div class="eval-ref-grid">
          <div class="eval-card">
            <h4>Bobot Penilaian</h4>
            <ul class="eval-list">
              ${course.evaluasi
                .map(
                  (ev) => `
                  <li>
                    <span>${escapeHtml(ev.komponen)}</span>
                    <strong>${escapeHtml(ev.bobot)}</strong>
                  </li>
                `
                )
                .join("")}
            </ul>
          </div>
          <div class="ref-card">
            <h4>Daftar Referensi Pustaka</h4>
            <ol class="ref-list">
              ${course.referensi.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
            </ol>
          </div>
        </div>
      </section>
    `;

    els.modalBody.scrollTop = 0;
    setActiveModalSectionTab("sec-ringkasan");

    els.modalBackdrop.hidden = false;
    document.body.classList.add("modal-open");
    els.modalCloseBtn.focus();

    if (window.location.hash !== `#mk=${code}`) {
      history.replaceState(null, "", `#mk=${code}`);
    }
  }

  function closeCourseModal() {
    els.modalBackdrop.hidden = true;
    document.body.classList.remove("modal-open");
    state.activeModalCode = null;
    state.modalHistory = [];
    if (window.location.hash.startsWith("#mk=")) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  function setActiveModalSectionTab(targetId) {
    els.modalSectionNav.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.scrollTarget === targetId);
    });
  }

  /* --------------------------------------------------------------------------
     TOAST NOTIFIKASI TAUTAN SIMULASI KAMPUS (BUNTU)
     -------------------------------------------------------------------------- */
  function showSimToast(label) {
    els.simToastMsg.textContent = `Tautan "${label}" bersifat buntu sementara untuk simulasi situs institusi. Fokus halaman ini adalah katalog & silabus mata kuliah.`;
    els.simToast.hidden = false;

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.simToast.hidden = true;
    }, 4500);
  }

  /* --------------------------------------------------------------------------
     SWITCH TAB & RESET FILTER
     -------------------------------------------------------------------------- */
  function setActiveTab(tabName) {
    state.activeTab = tabName;
    els.tabs.forEach((tab) => {
      const active = tab.dataset.tab === tabName;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    renderCatalog();
  }

  function resetFilters() {
    state.searchQuery = "";
    state.semester = "semua";
    state.techStack = "semua";

    els.searchInput.value = "";
    els.semesterFilter.value = "semua";
    els.stackChips.forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.stack === "semua");
    });
    renderCatalog();
  }

  /* --------------------------------------------------------------------------
     EVENT LISTENERS
     -------------------------------------------------------------------------- */
  function bindEvents() {
    // Tab switcher
    els.tabs.forEach((tab) => {
      tab.addEventListener("click", () => setActiveTab(tab.dataset.tab));
    });

    // Hero quick jump buttons
    els.jumpTabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetTab = btn.dataset.jumpTab;
        setActiveTab(targetTab);
        document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
      });
    });

    // Search input
    els.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderCatalog();
    });

    els.clearSearchBtn.addEventListener("click", () => {
      state.searchQuery = "";
      els.searchInput.value = "";
      els.searchInput.focus();
      renderCatalog();
    });

    // Semester filter
    els.semesterFilter.addEventListener("change", (e) => {
      state.semester = e.target.value;
      renderCatalog();
    });

    // Tech stack chips
    els.stackChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        state.techStack = chip.dataset.stack;
        els.stackChips.forEach((c) => c.classList.toggle("is-active", c === chip));
        renderCatalog();
      });
    });

    // Reset filter buttons
    els.resetFiltersBtn.addEventListener("click", resetFilters);
    els.emptyResetBtn.addEventListener("click", () => {
      setActiveTab("semua");
      resetFilters();
    });

    // Delegasi klik pada katalog & peta prasyarat
    document.addEventListener("click", (e) => {
      // Tautan simulasi buntu
      const simLink = e.target.closest("[data-sim-link]");
      if (simLink) {
        e.preventDefault();
        showSimToast(simLink.dataset.simLink);
        return;
      }

      // Buka modal detail MK dari kartu / tombol / inspektor peta
      const openBtn = e.target.closest("[data-open-course]");
      if (openBtn) {
        openCourseModal(openBtn.dataset.openCourse, { pushHistory: false });
        return;
      }

      // Navigasi antar-MK di dalam modal (klik prasyarat atau MK lanjutan)
      const jumpBtn = e.target.closest("[data-modal-jump]");
      if (jumpBtn) {
        openCourseModal(jumpBtn.dataset.modalJump, { pushHistory: true });
        return;
      }

      // Pilih node pada Peta Prasyarat
      const mapNode = e.target.closest("[data-map-node]");
      if (mapNode) {
        state.selectedMapCode = mapNode.dataset.mapNode;
        renderPrereqMap();
        return;
      }
    });

    // Modal controls
    els.modalCloseBtn.addEventListener("click", closeCourseModal);
    els.modalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.modalBackdrop) closeCourseModal();
    });

    els.modalBackBtn.addEventListener("click", () => {
      const prevCode = state.modalHistory.pop();
      if (prevCode) openCourseModal(prevCode, { pushHistory: false });
    });

    els.modalPrintBtn.addEventListener("click", () => window.print());

    // Navigasi seksi internal modal
    els.modalSectionNav.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.scrollTarget;
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          setActiveModalSectionTab(targetId);
        }
      });
    });

    // Highlight tab seksi saat modal di-scroll
    els.modalBody.addEventListener("scroll", () => {
      const sections = els.modalBody.querySelectorAll(".detail-section");
      let current = "sec-ringkasan";
      const scrollTop = els.modalBody.scrollTop;
      sections.forEach((sec) => {
        if (sec.offsetTop - 48 <= scrollTop) {
          current = sec.id;
        }
      });
      setActiveModalSectionTab(current);
    });

    // Escape untuk menutup modal & menu mobile
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.modalBackdrop.hidden) {
        closeCourseModal();
      }
    });

    // Mobile menu toggle
    els.mobileMenuBtn.addEventListener("click", () => {
      const isHidden = els.mobileNav.hidden;
      els.mobileNav.hidden = !isHidden;
      els.mobileMenuBtn.setAttribute("aria-expanded", String(isHidden));
    });

    els.mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        els.mobileNav.hidden = true;
        els.mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Tutup toast
    els.simToastClose.addEventListener("click", () => {
      els.simToast.hidden = true;
    });

    // Redraw kurva SVG peta prasyarat saat resize
    window.addEventListener("resize", () => {
      if (state.activeTab === "peta") {
        requestAnimationFrame(drawMapConnectors);
      }
    });
  }

  /* --------------------------------------------------------------------------
     BOOT
     -------------------------------------------------------------------------- */
  function init() {
    hydrateStats();
    bindEvents();
    renderCatalog();

    // Dukungan deep-link #mk=IF2203
    const hash = window.location.hash;
    if (hash.startsWith("#mk=")) {
      const code = hash.slice(4).toUpperCase();
      if (courseByCode.has(code)) {
        openCourseModal(code, { pushHistory: false });
      }
    }
  }

  init();
})();
