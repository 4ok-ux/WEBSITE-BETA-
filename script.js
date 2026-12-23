/* =====================================================================
   SCRIPT.JS — LOGIKA INTERAKTIF WEBSITE HIMATA UBB
   ---------------------------------------------------------------------
   Isinya:
   1. Render data dari data.js ke HTML
   2. Navigasi mobile & efek scroll navbar
   3. Filter Struktur Kepengurusan & Departemen
   4. Filter Galeri + Lightbox Modal
   5. Modal Baca Berita Lengkap
   6. Form Kotak Aspirasi (validasi + simpan lokal di browser)
   ===================================================================== */

const STORAGE_KEY_ASPIRASI = "himata_ubb_aspirasi_lokal_v1";

/* Helper sederhana agar teks aman saat dimasukkan ke HTML */
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/* --- 1. RENDER DATA DARI data.js --- */
function renderKepengurusanInfo() {
  const subtitle = document.getElementById("cabinetSubtitle");
  if (!subtitle || typeof INFO_KEPENGURUSAN === "undefined") return;
  subtitle.textContent = `${INFO_KEPENGURUSAN.nama} Periode ${INFO_KEPENGURUSAN.periode} — ${INFO_KEPENGURUSAN.deskripsi}`;
}

function renderBPH() {
  const grid = document.getElementById("bphGrid");
  if (!grid || typeof DATA_BPH === "undefined") return;

  grid.innerHTML = DATA_BPH.map((item) => {
    const avatarContent = item.foto
      ? `<img src="${escapeHTML(item.foto)}" alt="${escapeHTML(item.nama)}" data-fallback="${escapeHTML(item.inisial)}" />`
      : escapeHTML(item.inisial);

    return `
      <article class="member-card reveal visible">
        <div class="avatar">${avatarContent}</div>
        <span class="member-role">${escapeHTML(item.jabatan)}</span>
        <h4 class="member-name">${escapeHTML(item.nama)}</h4>
        <p class="member-meta">${escapeHTML(item.angkatan)}</p>
      </article>
    `;
  }).join("");

  // Kalau file foto belum ada di folder assets/, otomatis kembali tampil inisial
  grid.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", () => {
      img.parentElement.textContent = img.dataset.fallback;
    });
  });
}

function countDeptMembers(dept) {
  let total = dept.ketua ? 1 : 0;
  if (Array.isArray(dept.bidang)) {
    dept.bidang.forEach((b) => {
      if (b.kepala) total += 1;
      if (Array.isArray(b.anggota)) total += b.anggota.length;
    });
  }
  return total;
}

function renderDepartemen() {
  const grid = document.getElementById("deptGrid");
  if (!grid || typeof DATA_DEPARTEMEN === "undefined") return;

  grid.innerHTML = DATA_DEPARTEMEN.map((dept, idx) => {
    const total = countDeptMembers(dept);
    const bidangTags = Array.isArray(dept.bidang)
      ? dept.bidang
          .map((b) => `<span class="dept-bidang-tag">${escapeHTML(b.nama)}</span>`)
          .join("")
      : "";

    return `
      <button type="button" class="dept-card reveal visible" data-dept-index="${idx}">
        <div class="dept-card-top">
          <span class="dept-code">${escapeHTML(dept.kode)}</span>
          <span class="dept-count">${total} pengurus</span>
        </div>
        <h4>${escapeHTML(dept.nama)}</h4>
        <p>${escapeHTML(dept.deskripsi)}</p>
        ${bidangTags ? `<div class="dept-bidang-tags">${bidangTags}</div>` : ""}
        <div class="dept-head">
          <span>Kepala: <strong>${escapeHTML(dept.ketua)}</strong></span>
          <span class="dept-more">Lihat bidang & anggota &rarr;</span>
        </div>
      </button>
    `;
  }).join("");

  grid.querySelectorAll(".dept-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number(btn.dataset.deptIndex);
      openDeptModal(DATA_DEPARTEMEN[index]);
    });
  });
}

let ketuaTerbaruDulu = false;

function renderKetuaSejarah() {
  const grid = document.getElementById("leadersGrid");
  if (!grid || typeof DATA_KETUA_SEJARAH === "undefined") return;

  const list = ketuaTerbaruDulu
    ? [...DATA_KETUA_SEJARAH].reverse()
    : [...DATA_KETUA_SEJARAH];

  grid.innerHTML = list
    .map((item) => {
      const originalIndex = DATA_KETUA_SEJARAH.indexOf(item);
      const photoHTML = item.foto
        ? `<img src="${escapeHTML(item.foto)}" alt="Ketua Himpunan ${escapeHTML(item.periode)} - ${escapeHTML(item.nama)}" data-fallback="${escapeHTML(item.inisial)}" />`
        : `<div class="leader-photo-note"><span>${escapeHTML(item.inisial)}</span><small>Placeholder Foto</small></div>`;

      const activeBadge = item.aktif
        ? `<span class="leader-active-badge">Aktif</span>`
        : "";

      return `
        <button type="button" class="leader-card ${item.aktif ? "is-active" : ""}" data-leader-index="${originalIndex}">
          <div class="leader-photo">
            ${activeBadge}
            ${photoHTML}
          </div>
          <div class="leader-info">
            <span class="leader-period">${escapeHTML(item.periode)}</span>
            <strong class="leader-name">${escapeHTML(item.nama)}</strong>
            <span class="leader-cabinet">${escapeHTML(item.angkatan || `Kepengurusan ${item.periode}`)}</span>
          </div>
        </button>
      `;
    })
    .join("");

  grid.querySelectorAll(".leader-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number(btn.dataset.leaderIndex);
      openLeaderModal(DATA_KETUA_SEJARAH[index]);
    });
  });

  grid.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", () => {
      const fallback = document.createElement("div");
      fallback.className = "leader-photo-note";
      fallback.innerHTML = `<span>${escapeHTML(img.dataset.fallback)}</span><small>Placeholder Foto</small>`;
      img.replaceWith(fallback);
    });
  });
}

function renderProker() {
  const grid = document.getElementById("prokerGrid");
  if (!grid || typeof DATA_PROKER === "undefined") return;

  grid.innerHTML = DATA_PROKER.map(
    (proker) => `
      <article class="proker-card reveal visible">
        <span class="tag">${escapeHTML(proker.kategori)}</span>
        <h4>${escapeHTML(proker.judul)}</h4>
        <p>${escapeHTML(proker.deskripsi)}</p>
        <span class="proker-schedule">${escapeHTML(proker.jadwal)}</span>
      </article>
    `
  ).join("");
}

function renderGaleri(filter = "semua") {
  const grid = document.getElementById("galleryGrid");
  if (!grid || typeof DATA_GALERI === "undefined") return;

  const items =
    filter === "semua"
      ? DATA_GALERI.map((item, idx) => ({ item, idx }))
      : DATA_GALERI.map((item, idx) => ({ item, idx })).filter(
          ({ item }) => item.kategori === filter
        );

  grid.innerHTML = items
    .map(({ item, idx }) => {
      const mediaHTML = item.foto
        ? `<img src="${escapeHTML(item.foto)}" alt="${escapeHTML(item.judul)}" />`
        : `<span>Placeholder Foto<br/>${escapeHTML(capitalize(item.kategori))}</span>`;

      const toneClass = item.foto ? "" : `tone-${escapeHTML(item.tone || "slate")}`;

      return `
        <button type="button" class="gallery-item" data-galeri-index="${idx}">
          <div class="gallery-thumb ${toneClass}">
            ${mediaHTML}
          </div>
          <div class="gallery-caption">
            <strong>${escapeHTML(item.judul)}</strong>
            <span>${escapeHTML(capitalize(item.kategori))} • ${escapeHTML(item.tanggal)}</span>
          </div>
        </button>
      `;
    })
    .join("");

  // Klik item galeri untuk membuka Lightbox
  grid.querySelectorAll(".gallery-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number(btn.dataset.galeriIndex);
      openLightbox(DATA_GALERI[index]);
    });
  });
}

function renderBerita() {
  const grid = document.getElementById("newsGrid");
  if (!grid || typeof DATA_BERITA === "undefined") return;

  grid.innerHTML = DATA_BERITA.map(
    (berita, idx) => `
      <article class="news-card reveal visible">
        <div class="news-meta">
          <span class="tag">${escapeHTML(berita.kategori)}</span>
          <span class="news-date">${escapeHTML(berita.tanggal)}</span>
        </div>
        <h4>${escapeHTML(berita.judul)}</h4>
        <p>${escapeHTML(berita.ringkasan)}</p>
        <button type="button" class="read-more-btn" data-news-index="${idx}">
          Baca selengkapnya &rarr;
        </button>
      </article>
    `
  ).join("");

  grid.querySelectorAll(".read-more-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number(btn.dataset.newsIndex);
      openNewsModal(DATA_BERITA[index]);
    });
  });
}

/* --- 2. NAVBAR & MENU MOBILE --- */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 16) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Tutup menu mobile otomatis saat salah satu link diklik
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Tandai menu aktif sesuai section yang sedang dilihat
  const sections = document.querySelectorAll("main section[id]");
  const linkItems = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        linkItems.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

/* --- 3. ANIMASI SCROLL REVEAL --- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach((el) => observer.observe(el));
}

/* --- 4. FILTER STRUKTUR & GALERI --- */
function initFilters() {
  const strukturButtons = document.querySelectorAll("[data-struktur-filter]");
  const blokBph = document.getElementById("blokBph");
  const blokDept = document.getElementById("blokDepartemen");
  const blokKetua = document.getElementById("blokKetuaSejarah");

  strukturButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.dataset.strukturFilter;
      strukturButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      blokBph.style.display = value === "semua" || value === "bph" ? "block" : "none";
      blokDept.style.display = value === "semua" || value === "departemen" ? "block" : "none";
      blokKetua.style.display = value === "semua" || value === "sejarah" ? "block" : "none";
    });
  });

  const orderBtn = document.getElementById("toggleKetuaOrder");
  if (orderBtn) {
    orderBtn.addEventListener("click", () => {
      ketuaTerbaruDulu = !ketuaTerbaruDulu;
      orderBtn.textContent = ketuaTerbaruDulu
        ? "Urutan: Terbaru → Terlama"
        : "Urutan: Terlama → Terbaru";
      orderBtn.setAttribute("aria-pressed", String(ketuaTerbaruDulu));
      renderKetuaSejarah();
    });
  }

  const galeriButtons = document.querySelectorAll("[data-galeri-filter]");
  galeriButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.dataset.galeriFilter;
      galeriButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderGaleri(value);
    });
  });
}

/* --- 5. MODAL LIGHTBOX & BERITA --- */
function openLightbox(item) {
  const modal = document.getElementById("lightboxModal");
  const media = document.getElementById("lightboxMedia");
  const category = document.getElementById("lightboxCategory");
  const title = document.getElementById("lightboxTitle");
  const desc = document.getElementById("lightboxDesc");

  media.className = "lightbox-media";
  media.style.background = "";
  media.style.color = "";
  if (item.foto) {
    media.innerHTML = `<img src="${escapeHTML(item.foto)}" alt="${escapeHTML(item.judul)}" />`;
  } else {
    media.classList.add(`tone-${item.tone || "slate"}`);
    media.style.background =
      item.tone === "navy"
        ? "linear-gradient(135deg, #0f2a4a 0%, #1e4d82 100%)"
        : item.tone === "gold"
        ? "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)"
        : "linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)";
    media.style.color = item.tone === "navy" ? "#ffffff" : "#0f2a4a";
    media.innerHTML = `<span>Placeholder Dokumentasi — Tambahkan foto asli di folder <code>assets/</code> lalu isi field <code>foto</code> di <code>data.js</code>.</span>`;
  }

  category.textContent = `${capitalize(item.kategori)} • ${item.tanggal}`;
  title.textContent = item.judul;
  desc.textContent = item.deskripsi;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function openDeptModal(dept) {
  const modal = document.getElementById("deptModal");
  const code = document.getElementById("deptModalCode");
  const count = document.getElementById("deptModalCount");
  const title = document.getElementById("deptModalTitle");
  const subtitle = document.getElementById("deptModalSubtitle");
  const desc = document.getElementById("deptModalDesc");
  const head = document.getElementById("deptModalHead");
  const bidangList = document.getElementById("deptModalBidangList");

  code.textContent = dept.kode;
  count.textContent = `${countDeptMembers(dept)} pengurus`;
  title.textContent = dept.nama;

  if (dept.subjudul) {
    subtitle.textContent = dept.subjudul;
    subtitle.hidden = false;
  } else {
    subtitle.textContent = "";
    subtitle.hidden = true;
  }

  desc.textContent = dept.deskripsi;

  head.innerHTML = `
    <div>
      <span class="dept-modal-head-label">${escapeHTML(dept.labelKetua || "Kepala Departemen")}</span>
      <strong>${escapeHTML(dept.ketua)}</strong>
    </div>
    ${dept.ketuaNim ? `<span class="dept-modal-head-nim">NIM ${escapeHTML(dept.ketuaNim)}</span>` : ""}
  `;

  if (Array.isArray(dept.bidang) && dept.bidang.length > 0) {
    bidangList.innerHTML = dept.bidang
      .map((b) => {
        const anggotaCount = Array.isArray(b.anggota) ? b.anggota.length : 0;
        const anggotaHTML =
          anggotaCount > 0
            ? `
              <span class="bidang-members-label">Anggota (${anggotaCount})</span>
              <ul class="bidang-member-list">
                ${b.anggota
                  .map(
                    (m) => `
                      <li>
                        <strong>${escapeHTML(m.nama)}</strong>
                        ${m.nim ? `<span class="member-nim">${escapeHTML(m.nim)}</span>` : ""}
                      </li>
                    `
                  )
                  .join("")}
              </ul>
            `
            : "";

        return `
          <div class="bidang-box">
            <div class="bidang-box-header">
              <h4>${escapeHTML(b.judul || `Bidang ${b.nama}`)}</h4>
            </div>
            ${
              b.kepala
                ? `
                  <div class="bidang-box-leader">
                    <div>
                      <span class="bidang-box-leader-label">${escapeHTML(b.labelKepala || "Kepala Bidang")}</span>
                      <strong>${escapeHTML(b.kepala.nama)}</strong>
                    </div>
                    ${b.kepala.nim ? `<span class="member-nim">NIM ${escapeHTML(b.kepala.nim)}</span>` : ""}
                  </div>
                `
                : ""
            }
            ${anggotaHTML}
          </div>
        `;
      })
      .join("");
  } else {
    bidangList.innerHTML = "";
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function openLeaderModal(item) {
  const modal = document.getElementById("leaderModal");
  const media = document.getElementById("leaderModalMedia");
  const period = document.getElementById("leaderModalPeriod");
  const angkatan = document.getElementById("leaderModalAngkatan");
  const name = document.getElementById("leaderModalName");
  const cabinet = document.getElementById("leaderModalCabinet");
  const note = document.getElementById("leaderModalNote");

  if (item.foto) {
    media.innerHTML = `<img src="${escapeHTML(item.foto)}" alt="Ketua Himpunan ${escapeHTML(item.periode)} - ${escapeHTML(item.nama)}" />`;
    const img = media.querySelector("img");
    img.addEventListener("error", () => {
      media.innerHTML = `<div class="leader-photo-note"><span>${escapeHTML(item.inisial)}</span><small>Taruh foto di assets/ lalu isi field foto di data.js</small></div>`;
    });
  } else {
    media.innerHTML = `<div class="leader-photo-note"><span>${escapeHTML(item.inisial)}</span><small>Tambahkan foto di assets/ lalu isi field foto di data.js</small></div>`;
  }

  period.textContent = item.aktif ? `Periode ${item.periode} • Aktif` : `Periode ${item.periode}`;
  angkatan.textContent = item.angkatan || "";
  name.textContent = item.nama;
  cabinet.textContent = `Kepengurusan Periode ${item.periode}`;
  note.textContent =
    item.catatan || "Tambahkan catatan singkat atau capaian periode ini di file data.js.";

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function openNewsModal(berita) {
  const modal = document.getElementById("newsModal");
  document.getElementById("newsModalCategory").textContent = berita.kategori;
  document.getElementById("newsModalDate").textContent = berita.tanggal;
  document.getElementById("newsModalTitle").textContent = berita.judul;
  const sourceLinkHTML = berita.url
    ? `<a href="${escapeHTML(berita.url)}" target="_blank" rel="noopener noreferrer" class="news-source-link">Baca artikel asli di Blogspot &rarr;</a>`
    : "";
  document.getElementById("newsModalContent").innerHTML =
    berita.isi.map((paragraf) => `<p>${escapeHTML(paragraf)}</p>`).join("") +
    sourceLinkHTML;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeAllModals() {
  document.querySelectorAll(".modal.open").forEach((modal) => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  });
  document.body.style.overflow = "";
}

function initModals() {
  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeAllModals);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });
}

/* --- 6. FORM KOTAK ASPIRASI --- */
function loadSavedAspirations() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY_ASPIRASI) || "[]");
  } catch {
    return [];
  }
}

function renderSavedAspirations() {
  const wrap = document.getElementById("savedAspirationsWrap");
  const list = document.getElementById("savedAspirationsList");
  const items = loadSavedAspirations();

  if (items.length === 0) {
    wrap.hidden = true;
    list.innerHTML = "";
    return;
  }

  wrap.hidden = false;
  list.innerHTML = items
    .map(
      (item) => `
        <li>
          <strong>${escapeHTML(item.kategori)}</strong> — ${escapeHTML(item.pengirim)}
          <div style="color:#526074; margin-top:2px;">${escapeHTML(item.pesan)}</div>
        </li>
      `
    )
    .join("");
}

function initAspirationForm() {
  const form = document.getElementById("aspirationForm");
  const anonimToggle = document.getElementById("anonimToggle");
  const identityFields = document.getElementById("identityFields");
  const feedback = document.getElementById("formFeedback");
  const clearBtn = document.getElementById("clearAspirationsBtn");

  anonimToggle.addEventListener("change", () => {
    identityFields.style.display = anonimToggle.checked ? "none" : "grid";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    feedback.className = "form-feedback";

    const isAnonim = anonimToggle.checked;
    const nama = form.nama.value.trim();
    const nim = form.nim.value.trim();
    const kategori = form.kategori.value;
    const pesan = form.pesan.value.trim();

    if (!isAnonim && !nama) {
      feedback.textContent = "Mohon isi nama lengkap, atau centang 'Kirim sebagai anonim'.";
      feedback.classList.add("error");
      return;
    }

    if (!kategori) {
      feedback.textContent = "Mohon pilih kategori aspirasi terlebih dahulu.";
      feedback.classList.add("error");
      return;
    }

    if (pesan.length < 10) {
      feedback.textContent = "Pesan aspirasi minimal 10 karakter agar jelas.";
      feedback.classList.add("error");
      return;
    }

    const pengirim = isAnonim ? "Anonim" : nim ? `${nama} (${nim})` : nama;
    const existing = loadSavedAspirations();
    existing.unshift({
      pengirim,
      kategori,
      pesan,
      waktu: new Date().toLocaleString("id-ID"),
    });
    localStorage.setItem(STORAGE_KEY_ASPIRASI, JSON.stringify(existing.slice(0, 5)));

    renderSavedAspirations();
    form.reset();
    identityFields.style.display = "grid";
    feedback.textContent =
      "Terima kasih! Aspirasi tersimpan di browser ini (mode kerangka/demo).";
    feedback.classList.add("success");
  });

  clearBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY_ASPIRASI);
    renderSavedAspirations();
  });

  renderSavedAspirations();
}

/* --- INISIALISASI SAAT HALAMAN SELESAI DIMUAT --- */
document.addEventListener("DOMContentLoaded", () => {
  renderKepengurusanInfo();
  renderBPH();
  renderDepartemen();
  renderKetuaSejarah();
  renderProker();
  renderGaleri();
  renderBerita();
  initNavbar();
  initFilters();
  initModals();
  initAspirationForm();
  initReveal();

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
