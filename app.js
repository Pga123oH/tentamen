/* Logika halaman: pilih sesi, tab bagian, mode gelap, pencarian, filter, centang.
   Data tiap sesi ada di folder data/ (sesi1.js, sesi2.js, ...).
   Menambah sesi baru: buat data/sesiN.js dengan bentuk yang sama, lalu tambahkan <script> di index.html. */

const STRENGTH = { jelas: "Jelas", kuat: "Cukup kuat", kira: "Perkiraan", belum: "Belum pasti" };
const STATUS = { terlihat: "Terlihat", sulit: "Sulit", tidak: "Tidak terlihat", belum: "Belum jelas" };
const SESSIONS = (window.SESSIONS || []).slice().sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slideTxt = sl => (sl === "—" ? "Tanpa slide" : `Slide ${esc(sl)}`);
const meta = (sl, w) => `<div class="meta"><span>${slideTxt(sl)}</span><span class="mono">${esc(w)}</span></div>`;
/* Sumber: "l" = hanya lecture (rekaman praktikum + PPT), "t" = hanya tentir, "b" = ada di keduanya.
   Item struktur tanpa catatan tentir dianggap "l". Catatan tentir ada di S.TENTIR: "grup|nama" -> [sumber, catatan]. */
const SRC = { l: "Lecture", t: "Tentir", b: "Lecture + tentir" };
let src = "semua";
const srcOk = x => src === "semua" || { lecture: "l", tentir: "t", keduanya: "b" }[src] === x;
const tentirOf = (g, n) => (S.TENTIR && S.TENTIR[g.id + "|" + n]) || null;
const srcOfItem = (g, item) => (tentirOf(g, item[0]) || ["l"])[0];
const srcTag = x => `<span class="src src-${x}">${SRC[x]}</span>`;
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

let S;                       // current session
let SIGNALS, GROUPS, REMARKS, CLINIC, CHECKS, SKIPPED, ALL;
let done = new Set();
const save = () => { try { localStorage.setItem(S.storageKey, JSON.stringify([...done])); } catch (e) {} };
const store = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
};

/* ---------- render static parts ---------- */
const SHOW_SIGNALS = 5;
const moreBtn = document.createElement("button");
moreBtn.type = "button";
moreBtn.className = "more";
$("#signal-list").after(moreBtn);
moreBtn.addEventListener("click", () => {
  const open = $("#signal-list").classList.toggle("all");
  const hidden = SIGNALS.filter(x => srcOk(x.src || "l")).filter((x, i) => i >= SHOW_SIGNALS && !x.top).length;
  moreBtn.textContent = open ? "Ringkas lagi" : `Tampilkan ${hidden} sinyal lainnya`;
  if (!open) scrollToContent();
});

function renderSignals() {
  const list = SIGNALS.filter(x => srcOk(x.src || "l"));
  $("#signal-list").classList.remove("all");
  $("#signal-list").innerHTML = list.length ? list.map((x, i) => `
  <li class="signal${x.top ? " top" : ""}${i >= SHOW_SIGNALS && !x.top ? " extra" : ""}">
    <span class="rail s-${x.s}"></span>
    <div>
      ${x.top ? '<span class="flag">Paling penting</span>' : ""}
      <h3>${esc(x.t)}</h3>
      <p>${esc(x.d)}</p>
      ${x.tn ? `<p class="tn"><b>Tentir</b>${esc(x.tn)}</p>` : ""}
      <div class="meta"><span class="tag">${STRENGTH[x.s]}</span>${srcTag(x.src || "l")}<span>${slideTxt(x.sl)}</span><span class="mono">${esc(x.w)}</span></div>
    </div>
  </li>`).join("") : `<li class="none-src">Tidak ada sinyal dari sumber ini di sesi ini.</li>`;
  const hidden = list.filter((x, i) => i >= SHOW_SIGNALS && !x.top).length;
  moreBtn.hidden = hidden === 0;
  moreBtn.textContent = `Tampilkan ${hidden} sinyal lainnya`;
}

function renderRemarks() {
  const groups = REMARKS.filter(g => srcOk(g.src || "l"));
  $("#remarks").innerHTML = groups.length ? groups.map(g => `
  <div class="remark-group">
    <h3>${esc(g.t)}${g.src ? srcTag(g.src) : ""}</h3>
    ${g.items.map(([q, d, sl, w]) => `
      <div class="quote${g.soft ? " soft" : ""}">
        <blockquote>${esc(q)}</blockquote>
        <p>${esc(d)}</p>
        ${meta(sl, w)}
      </div>`).join("")}
  </div>`).join("") : `<p class="none-src">Tidak ada catatan asisten dari sumber ini di sesi ini.</p>`;
}

function renderStatic() {
renderSignals();
renderRemarks();

$("#clinic").innerHTML = CLINIC.map(([t, d, sl, w]) => `
  <article class="clin"><h3>${esc(t)}</h3><p>${esc(d)}</p>${meta(sl, w)}</article>`).join("");

$("#checks").innerHTML = CHECKS.map(([t, rek, ppt, adv, w]) => `
  <article class="chk">
    <h3>${esc(t)}</h3>
    <div class="vs">
      <div><b>Di rekaman</b>${esc(rek)}</div>
      <div class="ppt"><b>Di PPT / catatan</b>${esc(ppt)}</div>
    </div>
    <p class="advice">${esc(adv)}</p>
    <div class="meta"><span class="mono">${esc(w)}</span></div>
  </article>`).join("");

$("#skipped").innerHTML = SKIPPED.map(([t, sl]) => `<li><span>${esc(t)}</span><span>slide ${esc(sl)}</span></li>`).join("");
$("#skipped-note").innerHTML = S.skippedNote || "";

const counts = {
  sinyal: SIGNALS.length,
  struktur: ALL.length,
  "kata-asisten": REMARKS.reduce((n, g) => n + g.items.length, 0),
  klinis: CLINIC.length,
  cek: CHECKS.length,
  "tidak-dibahas": SKIPPED.length
};
document.querySelectorAll(".toc [data-count]").forEach(el => { el.textContent = counts[el.dataset.count]; });
}

/* ---------- structures: filter, search, checklist ---------- */
let filter = "semua";
let query = "";
let openGroups = new Set();

function updateToggleAll() {
  const btn = $("#toggle-all");
  btn.disabled = Boolean(query) || filter !== "semua" || src !== "semua"; // search and filters already open everything
  btn.textContent = openGroups.size === GROUPS.length ? "Tutup semua" : "Buka semua";
}

function highlight(text) {
  const safe = esc(text);
  if (!query) return safe;
  const q = esc(query).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return safe.replace(new RegExp(q, "gi"), m => `<mark>${m}</mark>`);
}

// Does a structure pass the current search and filter? The card mode (flashcards.js) shares this.
function matches(g, item) {
  const [n, st, d] = item;
  const id = g.id + "|" + n;
  if (filter === "sisa" && done.has(id)) return false;
  if (!["semua", "sisa"].includes(filter) && st !== filter) return false;
  if (!srcOk(srcOfItem(g, item))) return false;
  const q = norm(query);
  return !q || norm(n + " " + d + " " + ((tentirOf(g, n) || [])[1] || "")).includes(q);
}

function renderGroups() {
  const q = norm(query);
  let shown = 0;
  $("#groups").innerHTML = GROUPS.map(g => {
    const rows = g.items.filter(item => matches(g, item));
    if (!rows.length) return "";
    shown += rows.length;
    const groupDone = g.items.filter(i => done.has(g.id + "|" + i[0])).length;
    const forced = q || filter !== "semua" || src !== "semua";
    const open = forced || openGroups.has(g.id);
    return `
      <div class="group${open ? " open" : ""}" data-g="${g.id}">
        <button type="button" class="group-head" aria-expanded="${open}"${forced ? " disabled" : ""}>
          <span class="gh-text"><span class="gh-title">${esc(g.t)}</span><span class="slides">${esc(g.sl)} &middot; ${rows.length} struktur</span></span>
          <span class="count">${groupDone}/${g.items.length}</span>
          <span class="caret" aria-hidden="true"></span>
        </button>
        <div class="group-body">
        ${rows.map(item => {
          const [n, st, d, sl, w] = item;
          const tn = tentirOf(g, n);
          const id = g.id + "|" + n;
          const on = done.has(id);
          const cid = "c-" + norm(id).replace(/[^a-z0-9]+/g, "-");
          return `
          <div class="item${on ? " done" : ""}">
            <input type="checkbox" id="${cid}" data-id="${esc(id)}"${on ? " checked" : ""} aria-label="Tandai ${esc(n)} sudah dikuasai">
            <div>
              <div class="item-top"><label class="name" for="${cid}">${highlight(n)}</label><span class="pill ${st}">${STATUS[st]}</span></div>
              <p class="desc">${highlight(d)}</p>
              ${tn && tn[1] ? `<p class="tn"><b>Tentir</b>${highlight(tn[1])}</p>` : ""}
              <div class="meta"><span>${slideTxt(sl)}</span><span class="mono">${esc(w)}</span>${srcTag(tn ? tn[0] : "l")}</div>
            </div>
          </div>`;
        }).join("")}
        </div>
      </div>`;
  }).join("");
  $("#empty").hidden = shown > 0;
  updateToggleAll();
  updateProgress();
  window.Flash?.update(); // rebuild the deck when the card mode is open
}

function updateProgress() {
  const n = ALL.filter(id => done.has(id)).length;
  $("#bar-fill").style.transform = `scaleX(${n / ALL.length})`;
  $("#progress-text").textContent = `${n}/${ALL.length} dikuasai`;
}

$("#groups").addEventListener("change", e => {
  const id = e.target.dataset.id;
  if (!id) return;
  e.target.checked ? done.add(id) : done.delete(id);
  save();
  if (filter === "sisa") renderGroups();
  else {
    e.target.closest(".item").classList.toggle("done", e.target.checked);
    if (navigator.vibrate && e.target.checked) { try { navigator.vibrate(8); } catch (_) {} }
    const head = e.target.closest(".group").querySelector(".count");
    const g = GROUPS.find(g => id.startsWith(g.id + "|"));
    head.textContent = `${g.items.filter(i => done.has(g.id + "|" + i[0])).length}/${g.items.length}`;
    updateProgress();
  }
});

// Tap anywhere on a row to tick it; tap a group header to fold it.
$("#groups").addEventListener("click", e => {
  const head = e.target.closest(".group-head");
  if (head) {
    if (head.disabled) return;
    const g = head.closest(".group");
    const open = g.classList.toggle("open");
    head.setAttribute("aria-expanded", open);
    open ? openGroups.add(g.dataset.g) : openGroups.delete(g.dataset.g);
    updateToggleAll();
    if (!open && head.getBoundingClientRect().top < 0) g.scrollIntoView({ block: "start" });
    return;
  }
  const item = e.target.closest(".item");
  if (!item || e.target.closest("input, label")) return;
  if (window.getSelection && String(window.getSelection())) return; // user is selecting text
  item.querySelector("input").click();
});

$("#chips").addEventListener("click", e => {
  const b = e.target.closest(".chip");
  if (!b) return;
  filter = b.dataset.f;
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c === b));
  b.scrollIntoView({ block: "nearest", inline: "center" });
  renderGroups();
});

$("#toggle-all").addEventListener("click", () => {
  openGroups = new Set(openGroups.size === GROUPS.length ? [] : GROUPS.map(g => g.id));
  renderGroups();
});

let t;
$("#q").addEventListener("input", e => {
  clearTimeout(t);
  t = setTimeout(() => { query = e.target.value.trim(); renderGroups(); }, 120);
});

/* ---------- source filter: lecture / tentir / keduanya ---------- */
const SRC_FILTERS = [["semua", "Semua"], ["lecture", "Hanya lecture"], ["tentir", "Hanya tentir"], ["keduanya", "Keduanya"]];
{
  const saved = store.get("tentamen-src");
  if (SRC_FILTERS.some(([k]) => k === saved)) src = saved;
}

function renderSrcFilter() {
  const c = { l: 0, t: 0, b: 0 };
  GROUPS.forEach(g => g.items.forEach(i => { c[srcOfItem(g, i)]++; }));
  const n = { semua: ALL.length, lecture: c.l, tentir: c.t, keduanya: c.b };
  const html = `
    <span class="src-label">Sumber</span>
    <div class="chips">${SRC_FILTERS.map(([k, label]) =>
      `<button type="button" class="chip${k === src ? " on" : ""}" data-src="${k}" aria-pressed="${k === src}">${label}<span class="chip-n">${n[k]}</span></button>`).join("")}</div>
    <p class="src-help">Lecture: rekaman praktikum dan PPT. Tentir: rekaman sesi tentir asisten. Angka = jumlah struktur.</p>`;
  document.querySelectorAll(".src-filter").forEach(el => { el.innerHTML = html; });
}

document.addEventListener("click", e => {
  const b = e.target.closest(".src-filter [data-src]");
  if (!b || b.dataset.src === src) return;
  src = b.dataset.src;
  store.set("tentamen-src", src);
  renderSrcFilter();
  renderSignals();
  renderRemarks();
  renderGroups();
});

/* ---------- session switching ---------- */
function setSession(id, { scroll } = {}) {
  S = SESSIONS.find(s => s.id === id) || SESSIONS[0];
  ({ SIGNALS, GROUPS, REMARKS, CLINIC, CHECKS, SKIPPED } = S);
  ALL = GROUPS.flatMap(g => g.items.map(i => g.id + "|" + i[0]));
  try { done = new Set(JSON.parse(store.get(S.storageKey) || "[]")); } catch (e) { done = new Set(); }
  // Only the first group starts open, so every group title is easy to reach.
  openGroups = new Set([GROUPS[0].id]);
  filter = "semua";
  query = "";
  $("#q").value = "";
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c.dataset.f === "semua"));

  $("#kicker").textContent = S.kicker;
  $("#title").textContent = S.title;
  $("#lede").textContent = S.lede;
  $("#lede-sinyal").textContent = S.ledes.sinyal;
  $("#lede-remarks").textContent = S.ledes.remarks;
  $("#lede-cek").textContent = S.ledes.cek;
  $("#ppt-name").textContent = S.pptName;
  document.title = `${S.tab} · ${S.title} · Anggota Gelap Asisten`;
  document.querySelectorAll("#sessions button").forEach(b => {
    const on = b.dataset.s === S.id;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on);
  });

  renderStatic();
  renderSrcFilter();
  renderGroups();

  const url = new URL(location.href);
  url.searchParams.set("sesi", S.id);
  history.replaceState(null, "", url);
  store.set("tentamen-last-session", S.id);
  if (scroll) window.scrollTo(0, 0);
}

$("#sessions").innerHTML = SESSIONS.map(s => `
  <button type="button" data-s="${esc(s.id)}" aria-pressed="false">
    <b>${esc(s.tab)}</b><span>${esc(s.tabSub)}</span>
  </button>`).join("");
$("#sessions").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (b && b.dataset.s !== S.id) setSession(b.dataset.s, { scroll: true });
});

{
  const fromUrl = new URLSearchParams(location.search).get("sesi");
  const start = [fromUrl, store.get("tentamen-last-session")].find(id => id && SESSIONS.some(s => s.id === id));
  setSession(start || SESSIONS[0].id);
}

/* ---------- section tabs: one section on screen at a time ---------- */
const links = [...document.querySelectorAll(".toc a")];
const sections = [...document.querySelectorAll("main .sec")];

// Bring the top of the section into view. On wide screens never push the reader further down;
// on phones the header fills the screen, so jump straight to the section.
function scrollToContent() {
  const top = $("#shell").getBoundingClientRect().top + window.scrollY;
  const phone = window.matchMedia("(max-width: 899px)").matches;
  if (phone || window.scrollY > top) window.scrollTo({ top, behavior: "instant" });
}

function showSection() {
  const wanted = location.hash.slice(1);
  const id = sections.some(s => s.id === wanted) ? wanted : sections[0].id;
  sections.forEach(s => { s.hidden = s.id !== id; });
  links.forEach(a => {
    if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

$(".toc").addEventListener("click", e => {
  const a = e.target.closest("a");
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  const hash = a.getAttribute("href");
  if (location.hash !== hash) history.pushState(null, "", hash);
  showSection();
  scrollToContent();
});
window.addEventListener("popstate", showSection);
window.addEventListener("hashchange", showSection);
showSection();

/* ---------- dark mode: ikut perangkat sampai tombolnya dipakai ---------- */
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const dark = theme === "dark";
  $("#theme").setAttribute("aria-pressed", dark);
  $(".theme-label").textContent = dark ? "Terang" : "Gelap";
  $("#theme").setAttribute("aria-label", dark ? "Ganti ke mode terang" : "Ganti ke mode gelap");
  $('meta[name="theme-color"]').content = dark ? "#161513" : "#f7f4ee";
}
$("#theme").addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  // Choosing what the device already uses goes back to following the device.
  if ((next === "dark") === systemDark.matches) { try { localStorage.removeItem("tentamen-theme"); } catch (e) {} }
  else store.set("tentamen-theme", next);
  applyTheme(next);
});
systemDark.addEventListener?.("change", e => {
  if (!store.get("tentamen-theme")) applyTheme(e.matches ? "dark" : "light");
});
applyTheme(document.documentElement.getAttribute("data-theme"));

/* ---------- back to top ---------- */
const topBtn = $("#to-top");
let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    topBtn.classList.toggle("show", window.scrollY > 900);
    ticking = false;
  });
}, { passive: true });
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Enter on the search box closes the phone keyboard so results are visible.
$("#q").addEventListener("keydown", e => { if (e.key === "Enter") e.target.blur(); });

/* ---------- mode switcher: matikan tautan ke situs kuliah selama belum online ---------- */
if (location.protocol.startsWith("http")) {
  fetch("../lecture/", { method: "HEAD", cache: "no-store" }).then(r => {
    if (r.ok) return;
    document.querySelectorAll('.modes a[href^="../lecture/"]').forEach(a => {
      a.removeAttribute("href");
      a.setAttribute("aria-disabled", "true");
      a.title = "Segera hadir";
    });
  }).catch(() => {});
}
