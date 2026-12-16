(function () {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const { esc, contrast, readableOn, parseSection } = PV;
  const KEY = "studio-design-v1";

  const OPTIONS = {
    font: Object.entries(FONTS).map(([k, v]) => [k, v.name]),
    hero: [["split", "Split"], ["centered", "Centered"], ["full", "Full banner"], ["editorial", "Big headline"]],
    cards: [["flat", "Flat"], ["shadow", "Shadow"], ["outline", "Outline"]],
    radius: [["sharp", "Sharp"], ["soft", "Soft"], ["round", "Round"]],
    buttons: [["solid", "Solid"], ["outline", "Outline"]]
  };
  const CORE_PAGES = 5; // first pages of every stream are preselected

  const findStream = id => STREAMS.find(s => s.id === id);

  function defaults(id, biz = "") {
    const s = findStream(id);
    const p = s.palettes[0];
    return {
      stream: id, biz,
      palette: p.name,
      colors: { primary: p.primary, accent: p.accent, bg: p.bg, text: p.text },
      pages: s.pages.slice(0, CORE_PAGES),
      custom: [],
      sections: s.sections.map(x => ({ name: parseSection(x).name, on: true })),
      font: s.font, hero: s.hero, cards: "flat", radius: "soft", buttons: "solid",
      features: s.features.slice(0, 2)
    };
  }

  /* Accept saved or shared data only if it still matches the known options. */
  function sanitize(raw) {
    if (!raw || !findStream(raw.stream)) return null;
    const s = findStream(raw.stream);
    const d = defaults(raw.stream, String(raw.biz || "").slice(0, 40));
    const hex = v => /^#[0-9a-f]{6}$/i.test(v);
    Object.keys(d.colors).forEach(k => { if (hex(raw.colors?.[k])) d.colors[k] = raw.colors[k]; });
    d.palette = String(raw.palette || "");
    if (Array.isArray(raw.custom)) d.custom = raw.custom.map(p => String(p).slice(0, 30)).slice(0, 10);
    if (Array.isArray(raw.pages)) {
      const known = [...s.pages, ...d.custom];
      d.pages = known.filter(p => p === "Home" || raw.pages.includes(p));
    }
    if (Array.isArray(raw.sections)) {
      const names = d.sections.map(x => x.name);
      const kept = raw.sections.filter(x => x && names.includes(x.name)).map(x => ({ name: x.name, on: !!x.on }));
      d.sections = kept.concat(d.sections.filter(x => !kept.some(k => k.name === x.name)));
    }
    if (Array.isArray(raw.features)) d.features = s.features.filter(f => raw.features.includes(f));
    Object.keys(OPTIONS).forEach(k => { if (OPTIONS[k].some(o => o[0] === raw[k])) d[k] = raw[k]; });
    return d;
  }

  const encode = obj => btoa(unescape(encodeURIComponent(JSON.stringify(obj))));
  const decode = str => JSON.parse(decodeURIComponent(escape(atob(str))));

  function load() {
    try {
      if (location.hash.startsWith("#design=")) {
        const shared = sanitize(decode(location.hash.slice(8)));
        if (shared) return shared;
      }
    } catch (e) { /* broken link: fall through */ }
    try {
      const saved = sanitize(JSON.parse(localStorage.getItem(KEY)));
      if (saved) return saved;
    } catch (e) { /* storage blocked or corrupt */ }
    return defaults(STREAMS[0].id);
  }

  let state = load();
  let page = "Home";
  let category = "All";

  /* ---------- industry grid ---------- */
  function renderGrid() {
    const q = $("#search").value.trim().toLowerCase();
    const list = STREAMS.filter(s =>
      (category === "All" || s.category === category) &&
      (!q || `${s.name} ${s.category} ${s.blurb}`.toLowerCase().includes(q)));

    $("#streamGrid").innerHTML = list.map((s, i) => {
      const p = s.palettes[0];
      const f = FONTS[s.font];
      return `<article class="card ${s.id === state.stream ? "selected" : ""}" data-id="${s.id}" style="--delay:${Math.min(i, 11) * 45}ms">
        <div class="thumb" style="background:${p.bg};color:${p.text}">
          <div class="thumb-nav"><b style="background:${p.primary}"></b><i></i><i></i><i></i></div>
          <p style="font-family:${f.head},serif">${esc(s.headline)}</p>
          <span style="background:${p.primary};color:${readableOn(p.primary)}">${esc(s.cta)}</span>
        </div>
        <div class="card-body">
          <h3>${esc(s.name)}</h3>
          <small>${esc(s.blurb)}</small>
          <div class="card-actions">
            <button type="button" class="btn btn-sm" data-customize="${s.id}">Customize</button>
            ${s.demo ? `<a class="btn btn-sm btn-ghost" href="${esc(s.demo)}" target="_blank" rel="noopener">Live demo</a>` : ""}
          </div>
        </div>
      </article>`;
    }).join("");
    $("#noResults").hidden = list.length > 0;
  }

  function renderCategoryChips() {
    $("#categoryChips").innerHTML = ["All", ...CATEGORIES].map(c =>
      `<button type="button" class="chip ${c === category ? "on" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  }

  /* ---------- customizer ---------- */
  const chip = (attr, value, label, on, disabled) =>
    `<button type="button" class="chip ${on ? "on" : ""}" ${attr}="${esc(value)}" aria-pressed="${on}" ${disabled ? "disabled" : ""}>${esc(label)}</button>`;

  function renderControls() {
    const s = findStream(state.stream);
    $("#streamSelect").value = s.id;
    if (document.activeElement !== $("#bizName")) $("#bizName").value = state.biz;

    $("#palettes").innerHTML = s.palettes.map(p =>
      `<button type="button" class="palette ${state.palette === p.name ? "on" : ""}" data-palette="${esc(p.name)}">
        <span class="swatches">${[p.primary, p.accent, p.bg, p.text].map(c => `<i style="background:${c}"></i>`).join("")}</span>${esc(p.name)}
      </button>`).join("");
    $$("[data-color]").forEach(i => { i.value = state.colors[i.dataset.color]; });

    $("#pageChips").innerHTML = [...s.pages, ...state.custom].map(p =>
      chip("data-pagechip", p, p, state.pages.includes(p), p === "Home")).join("");
    $("#pageCount").textContent = `${state.pages.length} selected`;

    $("#sectionList").innerHTML = state.sections.map((x, i) =>
      `<li><label><input type="checkbox" data-sec="${i}" ${x.on ? "checked" : ""}>${esc(x.name)}</label>
        <button type="button" data-move="${i}" data-dir="-1" aria-label="Move ${esc(x.name)} up" ${i === 0 ? "disabled" : ""}>&uarr;</button>
        <button type="button" data-move="${i}" data-dir="1" aria-label="Move ${esc(x.name)} down" ${i === state.sections.length - 1 ? "disabled" : ""}>&darr;</button></li>`).join("");
    $("#sectionCount").textContent = `${state.sections.filter(x => x.on).length} selected`;

    $$(".opt").forEach(box => {
      const key = box.dataset.opt;
      box.querySelector(".chips").innerHTML = OPTIONS[key].map(([v, label]) => chip("data-val", v, label, state[key] === v)).join("");
    });

    $("#featureChips").innerHTML = s.features.map(f => chip("data-feature", f, f, state.features.includes(f))).join("");
    $("#featureCount").textContent = `${state.features.length} selected`;

    $("#demoSlot").innerHTML = s.demo
      ? `<a href="${esc(s.demo)}" target="_blank" rel="noopener">Open live demo</a>` : "";
  }

  function summaryText() {
    const s = findStream(state.stream);
    const c = state.colors;
    const label = k => OPTIONS[k].find(o => o[0] === state[k])[1];
    return [
      `Business: ${state.biz.trim() || "-"}`,
      `Industry: ${s.name}`,
      `Colours: primary ${c.primary}, accent ${c.accent}, background ${c.bg}, text ${c.text}${state.palette ? ` (${state.palette})` : " (custom)"}`,
      `Pages: ${state.pages.join(", ")}`,
      `Sections: ${state.sections.filter(x => x.on).map(x => x.name).join(", ") || "-"}`,
      `Style: ${label("font")} fonts, ${label("hero")} banner, ${label("cards")} cards, ${label("radius")} corners, ${label("buttons")} buttons`,
      `Features: ${state.features.join(", ") || "-"}`
    ].join("\n");
  }

  function renderView(resetScroll) {
    if (!state.pages.includes(page)) page = "Home";
    const box = $("#preview");
    const top = box.scrollTop;
    renderPreview(box, findStream(state.stream), state, page);
    box.scrollTop = resetScroll ? 0 : top;
    const slug = (state.biz.trim() || "yourbusiness").toLowerCase().replace(/[^a-z0-9]+/g, "") || "yourbusiness";
    $("#fakeUrl").textContent = `www.${slug}.com${page === "Home" ? "" : "/" + page.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    $("#contrastWarn").hidden = contrast(state.colors.bg, state.colors.text) >= 4.5;
    $("#summary").textContent = summaryText();
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ }
  }

  function update(resetScroll) { renderControls(); renderView(resetScroll); }

  /* fade the preview in when the page or industry changes */
  function animatePreview() {
    const box = $("#preview");
    box.classList.remove("enter");
    void box.offsetWidth;
    box.classList.add("enter");
    clearTimeout(animatePreview.timer);
    animatePreview.timer = setTimeout(() => box.classList.remove("enter"), 800);
  }

  /* mark the chosen card without rebuilding the grid */
  const markSelected = () => $$("#streamGrid .card").forEach(c => c.classList.toggle("selected", c.dataset.id === state.stream));

  function chooseStream(id) {
    state = defaults(id, state.biz);
    page = "Home";
    update(true);
    markSelected();
    animatePreview();
  }

  function openStream(id) {
    if (id !== state.stream) chooseStream(id);
    $("#customize").scrollIntoView();
  }

  window.Studio = {
    getState: () => state,
    summary: () => summaryText(),
    open: openStream,
    apply(raw) {
      const next = sanitize(raw);
      if (!next) return false;
      state = next;
      page = "Home";
      $("#bizName").value = state.biz;
      update(true);
      markSelected();
      animatePreview();
      return true;
    }
  };

  /* ---------- events ---------- */
  $("#streamSelect").innerHTML = CATEGORIES.map(c =>
    `<optgroup label="${esc(c)}">${STREAMS.filter(s => s.category === c).map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</optgroup>`).join("");
  $("#streamSelect").addEventListener("change", e => chooseStream(e.target.value));
  $("#search").addEventListener("input", renderGrid);
  $("#categoryChips").addEventListener("click", e => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    category = b.dataset.cat;
    renderCategoryChips();
    renderGrid();
  });
  $("#streamGrid").addEventListener("click", e => {
    const b = e.target.closest("[data-customize]");
    if (!b) return;
    openStream(b.dataset.customize);
  });

  $("#bizName").addEventListener("input", e => { state.biz = e.target.value; renderView(); });
  $$("[data-color]").forEach(i => i.addEventListener("input", () => {
    state.colors[i.dataset.color] = i.value;
    state.palette = "";
    $$(".palette").forEach(p => p.classList.remove("on"));
    renderView();
  }));

  $("#controls").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    const toggle = (arr, v) => arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v];

    if (d.palette) {
      const p = findStream(state.stream).palettes.find(x => x.name === d.palette);
      state.palette = p.name;
      state.colors = { primary: p.primary, accent: p.accent, bg: p.bg, text: p.text };
    } else if (d.pagechip) {
      const order = [...findStream(state.stream).pages, ...state.custom];
      const next = toggle(state.pages, d.pagechip);
      state.pages = order.filter(p => next.includes(p));
      page = state.pages.includes(d.pagechip) ? d.pagechip : "Home";
      return update(true);
    } else if (d.move !== undefined) {
      const i = Number(d.move), j = i + Number(d.dir);
      [state.sections[i], state.sections[j]] = [state.sections[j], state.sections[i]];
      page = "Home";
    } else if (d.val) {
      state[b.closest(".opt").dataset.opt] = d.val;
    } else if (d.feature) {
      state.features = toggle(state.features, d.feature);
    } else return;
    update();
  });

  $("#sectionList").addEventListener("change", e => {
    if (e.target.dataset.sec === undefined) return;
    state.sections[e.target.dataset.sec].on = e.target.checked;
    page = "Home";
    update();
  });

  function addPage() {
    const name = $("#newPage").value.trim();
    const exists = [...findStream(state.stream).pages, ...state.custom].some(p => p.toLowerCase() === name.toLowerCase());
    if (!name || exists || state.custom.length >= 10) return;
    state.custom.push(name);
    state.pages.push(name);
    $("#newPage").value = "";
    page = name;
    update(true);
  }
  $("#addPage").addEventListener("click", addPage);
  $("#newPage").addEventListener("keydown", e => { if (e.key === "Enter") addPage(); });

  $("#preview").addEventListener("click", e => {
    if (e.target.closest(".pv-burger")) return $("#preview .pv-nav").classList.toggle("open");
    const b = e.target.closest("[data-page]");
    if (!b) return;
    page = b.dataset.page;
    renderView(true);
    animatePreview();
  });

  $("#deviceToggle").addEventListener("click", e => {
    const b = e.target.closest("[data-device]");
    if (!b) return;
    $$("#deviceToggle button").forEach(x => x.classList.toggle("on", x === b));
    $("#frame").classList.toggle("mobile", b.dataset.device === "mobile");
  });

  $("#resetBtn").addEventListener("click", () => chooseStream(state.stream));

  const copy = text => navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject();
  const designLink = () => `${location.href.split("#")[0]}#design=${encode(state)}`;

  $("#shareBtn").addEventListener("click", e => {
    const btn = e.currentTarget;
    copy(designLink()).then(
      () => { btn.textContent = "Link copied"; setTimeout(() => { btn.textContent = "Copy design link"; }, 1800); },
      () => prompt("Copy this link:", designLink()));
  });

  $("#quoteForm").addEventListener("submit", e => {
    e.preventDefault();
    const via = e.submitter?.dataset.via || "whatsapp";
    const f = new FormData(e.target);
    const online = location.protocol.startsWith("http");
    const text = [
      "Website enquiry",
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      f.get("message") ? `Message: ${f.get("message")}` : "",
      "",
      summaryText(),
      online ? `Design link: ${designLink()}` : ""
    ].filter((l, i) => l || i === 4).join("\n");
    const status = $("#formStatus");

    if (via === "whatsapp" && SITE.whatsapp) {
      window.open(`https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      status.textContent = "WhatsApp opened. Press send there to reach us.";
    } else if (via === "email" && SITE.email) {
      location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Website enquiry - " + findStream(state.stream).name)}&body=${encodeURIComponent(text)}`;
      status.textContent = "Your email app should open. Press send there to reach us.";
    } else {
      copy(text).then(
        () => { status.textContent = via === "copy" ? "Details copied." : "This contact option is not set up yet, so the details were copied instead."; },
        () => { status.textContent = "Could not copy. Please select the summary on the left and copy it."; });
    }
  });

  $("#burger").addEventListener("click", e => {
    const open = $("#menu").classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });
  $("#menu").addEventListener("click", e => { if (e.target.tagName === "A") $("#menu").classList.remove("open"); });

  /* ---------- start ---------- */
  const offer = [SITE.startingPrice && `Websites start from ${SITE.startingPrice}`, SITE.delivery && `Typical delivery: ${SITE.delivery}`].filter(Boolean).join(". ");
  if (offer) {
    $("#estimate").textContent = `${offer}. Final quote depends on your pages and features.`;
    $("#estimate").hidden = false;
    $("#priceAnswer").textContent = `${offer}. The final quote depends on pages and features.`;
  }
  $$("[data-brand]").forEach(el => { el.textContent = SITE.brand; });
  document.title = `${SITE.brand} | Website Design & Development`;
  $("#year").textContent = new Date().getFullYear();
  $("#streamCount").textContent = STREAMS.length;
  $("#footContact").textContent = [SITE.phone, SITE.email, SITE.city].filter(Boolean).join("  |  ");

  renderCategoryChips();
  renderGrid();
  update(true);
  if (location.hash.startsWith("#design=")) $("#customize").scrollIntoView();
})();
