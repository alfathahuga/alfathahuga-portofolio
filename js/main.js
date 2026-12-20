/* =========================================================
   LINK PRIBADI — isi dengan link kamu sendiri.
   Semua elemen dengan data-link="..." otomatis memakai link ini.
   ========================================================= */
const LINKS = {
  linkedin: "https://www.linkedin.com/in/alfathahuga",
  resume: "/assets/Resume-Alfatha-Huga-Anaku.pdf",
};

document.querySelectorAll("[data-link]").forEach((el) => {
  const url = LINKS[el.dataset.link];
  if (!url || url === "#") return;
  el.href = url;
  if (/^https?:\/\//.test(url) || url.endsWith(".pdf")) {
    el.target = "_blank";
    el.rel = "noopener";
  }
});

/* ---------- Animasi muncul saat di-scroll ---------- */
function startReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
}

/* ---------- Splash screen ----------
   Animasinya diatur CSS. Di sini hanya: menunggu splash selesai,
   lalu menjalankan animasi hero. Klik / tekan tombol apa saja = lewati splash. */
const splash = document.getElementById("splash");

// Efek mengetik: huruf muncul satu per satu
const TYPE_START = 350; // ms setelah splash mulai
const TYPE_SPEED = 130; // ms per huruf
function typeSplashText() {
  const name = splash.querySelector(".splash-name");
  const target = name.querySelector(".splash-typed");
  const text = name.dataset.text || "";
  let i = 0;
  setTimeout(function typeNext() {
    target.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(typeNext, TYPE_SPEED);
  }, TYPE_START);
}
let splashDone = false;
function endSplash() {
  if (splashDone) return;
  splashDone = true;
  document.body.classList.remove("is-splashing");
  if (splash) splash.remove();
  startReveal();
}

if (!splash || getComputedStyle(splash).display === "none") {
  endSplash();
} else {
  splash.addEventListener("animationend", (e) => {
    if (e.animationName === "splash-out") endSplash();
  });
  const skip = () => {
    splash.style.animation = "splash-out .3s ease forwards";
  };
  splash.addEventListener("click", skip);
  window.addEventListener("keydown", skip, { once: true });

  // Mulai animasi setelah font siap (maksimal tunggu 1,5 detik)
  const fontReady = document.fonts
    ? document.fonts.load('500 64px "Bricolage Grotesque"')
    : Promise.resolve();
  const wait = new Promise((r) => setTimeout(r, 1500));
  Promise.race([fontReady, wait]).then(() => {
    splash.classList.add("is-ready");
    typeSplashText();
    setTimeout(endSplash, 4000); // cadangan kalau animasi tidak berjalan
  });
}

/* ---------- Garis hijau penghubung tanggal di Work Experience ---------- */
function layoutTimeline() {
  document.querySelectorAll(".timeline").forEach((list) => {
    // offsetTop dipakai (bukan getBoundingClientRect) agar tidak terpengaruh animasi transform
    const dates = [...list.querySelectorAll(".dates")];
    const top = (d) => d.parentElement.offsetTop + d.offsetTop;
    dates.forEach((d, i) => {
      const next = dates[i + 1];
      if (!next) return;
      const gap = top(next) - (top(d) + d.offsetHeight);
      d.style.setProperty("--row-gap", `${Math.max(gap, 24)}px`);
    });
  });
}
window.addEventListener("load", layoutTimeline);
window.addEventListener("resize", layoutTimeline);
document.fonts && document.fonts.ready.then(layoutTimeline);
