/* Mode kartu untuk bagian Struktur.
   Kartu dibuat dari struktur yang sama dengan daftar, mengikuti pencarian dan filter yang sedang aktif,
   dan memakai centang "dikuasai" yang sama. Tipe kartu lain ada di CARD_TYPES; baca project.md. */
(function () {
  const section = $("#struktur");
  const listView = $("#view-list");
  const deckView = $("#view-deck");
  const stage = $("#card-stage");
  const cardEl = $("#fcard");
  const actions = $("#deck-actions");
  const countEl = $("#deck-count");
  const bar = $(".deck-bar");
  const prevBtn = $("#deck-prev");
  const nextBtn = $("#deck-next");
  const shuffleBtn = $("#deck-shuffle");
  const emptyEl = $("#deck-empty");

  const ICON_CHECK = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  /* ---------- tipe kartu ----------
     Satu tipe = dua fungsi yang mengembalikan HTML: front(card) untuk sisi pertanyaan dan
     back(card) untuk jawaban. Fungsi mount(root, card, revealed) bersifat opsional dan dipanggil
     setelah kartu digambar, untuk menyambung perilaku (mis. membuka area yang ditutup).
     Isi kartu: { id, type, group, name, status, text, slide, time, extra }.
     "extra" adalah elemen ke-6 pada baris struktur di data/sesiN.js, bila ada. */
  const CARD_TYPES = {
    basic: {
      front: c => `<h3 class="fcard-q">${esc(c.name)}</h3>`,
      back: c => `<p class="fcard-text">${esc(c.text)}</p>`
    }
    // SLOT: oklusi gambar (type: "occlusion") dikerjakan terpisah, belum ada.
    // SLOT: isian kosong (type: "cloze") dikerjakan terpisah, belum ada.
  };

  /* ---------- keadaan ---------- */
  let view = "daftar";
  let pool = [];      // kartu yang sedang dipelajari, urutan asli
  let deck = [];      // pool dalam urutan yang dipakai (acak atau asli)
  let i = 0;          // kartu yang sedang tampil; i === deck.length berarti dek selesai
  let revealed = false;
  let shuffled = false;
  let run = { kuasai: 0, ragu: [] };

  function buildPool() {
    const cards = [];
    GROUPS.forEach(g => g.items.forEach(item => {
      if (!matches(g, item)) return;
      const [name, status, text, slide, time, extra] = item;
      cards.push({
        id: g.id + "|" + name, type: (extra && extra.type) || "basic",
        group: g.t, name, status, text, slide, time, extra: extra || null
      });
    }));
    return cards;
  }

  function shuffle(list) {
    for (let k = list.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [list[k], list[j]] = [list[j], list[k]];
    }
    return list;
  }

  function start(list) {
    pool = list;
    deck = shuffled ? shuffle(list.slice()) : list.slice();
    i = 0;
    revealed = false;
    run = { kuasai: 0, ragu: [] };
    paint({ enter: true });
  }

  /* ---------- menggambar ---------- */
  function cardHTML(c) {
    const T = CARD_TYPES[c.type] || CARD_TYPES.basic;
    return `
      <div class="fcard-top">
        <span class="fcard-group">${esc(c.group)}</span>
        <span class="fcard-flags">
          ${done.has(c.id) ? `<span class="fcard-done">${ICON_CHECK}Dikuasai</span>` : ""}
          <span class="pill ${c.status}">${STATUS[c.status]}</span>
        </span>
      </div>
      <div class="fcard-front">${T.front(c)}</div>
      <div class="fcard-back"${revealed ? "" : " hidden"}>${T.back(c)}${meta(c.slide, c.time)}</div>`;
  }

  function doneHTML() {
    const n = deck.length;
    return `
      <div class="deck-done">
        <h3>Dek selesai</h3>
        <p>Jawabanmu sudah masuk ke centang di daftar</p>
        <div class="figures">
          <div class="figure"><b>${n}</b><span>Kartu</span></div>
          <div class="figure"><b>${run.kuasai}</b><span>Dikuasai</span></div>
          <div class="figure"><b>${run.ragu.length}</b><span>Masih ragu</span></div>
        </div>
      </div>`;
  }

  function actionsHTML(finished) {
    if (finished) {
      return `<button type="button" class="btn primary" data-act="again">Ulangi dari awal</button>` +
        (run.ragu.length ? `<button type="button" class="btn" data-act="again-ragu">Ulangi yang masih ragu</button>` : "");
    }
    return revealed
      ? `<button type="button" class="btn" data-act="ragu">Masih ragu</button><button type="button" class="btn primary" data-act="kuasai">Sudah kuasai</button>`
      : `<button type="button" class="btn primary" data-act="show">Tampilkan jawaban</button>`;
  }

  function paint({ enter = false, reveal = false } = {}) {
    const n = deck.length;
    const finished = n > 0 && i >= n;
    const empty = n === 0;
    emptyEl.hidden = !empty;
    bar.hidden = empty;
    stage.hidden = empty;
    actions.hidden = empty;
    if (empty) return;

    const hadFocus = actions.contains(document.activeElement);
    countEl.textContent = `${Math.min(i + 1, n)}/${n}`;
    prevBtn.disabled = i === 0;
    nextBtn.disabled = finished;
    stage.dataset.left = finished ? 0 : Math.min(2, n - i - 1);
    cardEl.dataset.state = finished ? "done" : revealed ? "back" : "front";

    if (finished) {
      cardEl.dataset.type = "done";
      cardEl.innerHTML = doneHTML();
    } else {
      const c = deck[i];
      cardEl.dataset.type = c.type;
      cardEl.innerHTML = cardHTML(c);
      const T = CARD_TYPES[c.type] || CARD_TYPES.basic;
      if (T.mount) T.mount(cardEl, c, revealed);
      if (reveal) $(".fcard-back", cardEl).classList.add("reveal");
    }
    if (enter) {
      cardEl.classList.remove("enter");
      void cardEl.offsetWidth; // restart the entrance
      cardEl.classList.add("enter");
    }

    actions.innerHTML = actionsHTML(finished);
    actions.dataset.n = actions.children.length;
    if (hadFocus) actions.querySelector("button")?.focus();
  }

  /* ---------- aksi ---------- */
  function reveal() {
    if (revealed || i >= deck.length) return;
    revealed = true;
    paint({ reveal: true });
  }

  function answer(kind) {
    const c = deck[i];
    if (!c) return;
    if (kind === "kuasai") { done.add(c.id); run.kuasai++; }
    else { done.delete(c.id); run.ragu.push(c.id); }
    save();
    updateProgress();
    i++;
    revealed = false;
    paint({ enter: true });
  }

  function go(step) {
    const next = i + step;
    if (next < 0 || next > deck.length) return;
    i = next;
    revealed = false;
    paint({ enter: true });
  }

  actions.addEventListener("click", e => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const a = b.dataset.act;
    if (a === "show") reveal();
    else if (a === "kuasai" || a === "ragu") answer(a);
    else if (a === "again") start(pool);
    else if (a === "again-ragu") start(deck.filter(c => run.ragu.includes(c.id)));
  });

  // Tap the card itself to reveal the answer.
  cardEl.addEventListener("click", () => {
    if (window.getSelection && String(window.getSelection())) return; // user is selecting text
    reveal();
  });

  prevBtn.addEventListener("click", () => go(-1));
  nextBtn.addEventListener("click", () => go(1));
  shuffleBtn.addEventListener("click", () => {
    shuffled = !shuffled;
    shuffleBtn.setAttribute("aria-pressed", shuffled);
    start(pool);
  });

  document.addEventListener("keydown", e => {
    if (view !== "kartu" || section.hidden || deck.length === 0) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest?.("input, textarea, select, button, a, summary, [contenteditable]")) return;
    const finished = i >= deck.length;
    if ((e.key === " " || e.key === "Enter") && !revealed && !finished) { e.preventDefault(); reveal(); }
    else if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
    else if (revealed && e.key === "1") answer("ragu");
    else if (revealed && e.key === "2") answer("kuasai");
  });

  /* ---------- daftar atau kartu ---------- */
  function setView(next) {
    if (next === view) return;
    view = next;
    section.dataset.view = next;
    document.querySelectorAll("#view-switch button").forEach(b => b.setAttribute("aria-pressed", b.dataset.view === next));
    listView.hidden = next !== "daftar";
    deckView.hidden = next !== "kartu";
    if (next === "kartu") start(buildPool());
    else renderGroups(); // the list should show what was answered in the deck
    const top = $("#view-switch").getBoundingClientRect().top;
    if (top < 0) window.scrollTo({ top: top + window.scrollY - 8, behavior: "instant" });
  }

  $("#view-switch").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b) setView(b.dataset.view);
  });

  // Called by renderGroups() whenever the session, search or filter changes.
  window.Flash = { update() { if (view === "kartu") start(buildPool()); } };
})();
