/* Carousel "More Great Things": tombol panah menggeser satu kartu.
   Tanpa ujung: di kartu terakhir, panah kanan kembali ke awal;
   di kartu pertama, panah kiri lompat ke akhir. */
document.querySelectorAll("[data-carousel]").forEach((root) => {
  const track = root.querySelector(".carousel-track");
  const cards = [...track.querySelectorAll(".project-card")];
  const pad = () => parseFloat(getComputedStyle(track).paddingLeft) || 0;
  const maxScroll = () => track.scrollWidth - track.clientWidth;

  // index kartu paling kiri yang sedang terlihat
  const current = () => {
    const pos = track.scrollLeft;
    let best = 0;
    cards.forEach((c, i) => {
      if (Math.abs(c.offsetLeft - pad() - pos) < Math.abs(cards[best].offsetLeft - pad() - pos)) best = i;
    });
    return best;
  };

  root.querySelectorAll(".carousel-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      const dir = Number(btn.dataset.dir);
      const atEnd = track.scrollLeft >= maxScroll() - 2;
      const atStart = track.scrollLeft <= 2;
      let left;
      if (dir > 0 && atEnd) left = 0; // mentok kanan → balik ke awal
      else if (dir < 0 && atStart) left = maxScroll(); // mentok kiri → ke akhir
      else {
        const i = Math.min(Math.max(current() + dir, 0), cards.length - 1);
        left = Math.min(cards[i].offsetLeft - pad(), maxScroll());
      }
      track.scrollTo({ left, behavior: "smooth" });
    })
  );
});
