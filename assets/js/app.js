// Semua halaman
const pages = document.querySelectorAll(".page");

// tombol di dalam konten yang juga bisa pindah halaman
const internalNavButtons = document.querySelectorAll(
  ".primary-btn[data-target], .secondary-btn[data-target]"
);

// bottom nav
const bottomLinks = document.querySelectorAll(".bottom-link");

// kartu yang bisa diklik
const clickableCards = document.querySelectorAll(".clickable-card");

// RADIUS NOTIF BUTTON
const radiusToggleBtn = document.getElementById("radiusToggleBtn");

// fungsi untuk ganti halaman
function showPage(targetId) {
  pages.forEach((page) => {
    if (page.id === targetId) {
      page.classList.add("active");
    } else {
      page.classList.remove("active");
    }
  });

  // update bottom nav active state
  bottomLinks.forEach((btn) => {
    const btnTarget = btn.getAttribute("data-target");
    if (btnTarget === targetId) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

// klik tombol di dalam konten (quick actions, dsb)
internalNavButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-target");
    if (target) showPage(target);
  });
});

// klik kartu yang menuju halaman lain
clickableCards.forEach((card) => {
  card.addEventListener("click", () => {
    const target = card.getAttribute("data-target");
    if (target) showPage(target);
  });
});

// klik bottom nav
bottomLinks.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-target");
    if (target) showPage(target);
  });
});

// RADIUS NOTIFICATION BUTTON (UI SAJA, MOCKUP)
let radiusActive = false;

if (radiusToggleBtn) {
  radiusToggleBtn.addEventListener("click", () => {
    radiusActive = !radiusActive;
    if (radiusActive) {
      radiusToggleBtn.textContent = "Aktif ✓";
      alert(
        "Notifikasi radius diaktifkan.\nPada versi penuh, aplikasi akan mengirimkan pemberitahuan jika ada laporan hewan hilang/ditemukan di dekat lokasimu."
      );
    } else {
      radiusToggleBtn.textContent = "Aktifkan";
      alert("Notifikasi radius dinonaktifkan.");
    }
  });
}
