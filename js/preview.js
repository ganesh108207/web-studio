/* Builds the sample website HTML from the client's selections. */
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function luminance(hex) {
    const [r, g, b] = [1, 3, 5].map(i => {
      const v = parseInt(hex.slice(i, i + 2), 16) / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  const contrast = (a, b) => {
    const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
    return (x + 0.05) / (y + 0.05);
  };
  const readableOn = hex => contrast(hex, "#ffffff") >= contrast(hex, "#111111") ? "#ffffff" : "#111111";

  const parseSection = s => {
    const [name, type, items] = s.split("|");
    return { name, type, items: items ? items.split(",") : [] };
  };

  const art = (cls = "") => `<div class="pv-art ${cls}"></div>`;
  const SAMPLE_NAMES = ["Ananya Rao", "Vikram Reddy", "Sara Thomas"];
  const grid = (items, fn) => `<div class="pv-grid">${items.map(fn).join("")}</div>`;

  const renderers = {
    cards: s => grid(s.items, i => `<div class="pv-card">${art()}<div class="body"><h3>${esc(i)}</h3><p>Short description of this item goes here.</p></div></div>`),
    list: s => `<ul class="pv-list">${s.items.map(i => `<li><span>${esc(i)}</span><span>&rarr;</span></li>`).join("")}</ul>`,
    gallery: (s, ctx) => `<div class="pv-gallery">${[0, 1, 2, 3, 4].map(n => `<div class="pv-art pv-shot"><span>${esc(ctx.shots[n % ctx.shots.length])}</span></div>`).join("")}</div>`,
    steps: s => grid(s.items, (i, n) => `<div class="pv-center"><span class="pv-num">${n + 1}</span><h3>${esc(i)}</h3></div>`),
    team: (s, ctx) => grid(s.items, (i, n) => { const name = SAMPLE_NAMES[n % SAMPLE_NAMES.length]; return `<div class="pv-center"><div class="pv-art pv-avatar initials">${name.split(" ").map(w => w[0]).join("")}</div><h3>${ctx.doctors ? "Dr. " : ""}${name}</h3><p>${esc(i)}</p></div>`; }),
    pricing: s => grid(s.items, i => `<div class="pv-card pv-center"><div class="body"><h3>${esc(i)}</h3><div class="pv-price">&#8377; ---</div><span class="pv-btn">Choose</span></div></div>`),
    stats: s => grid(s.items, i => `<div class="pv-center"><div class="pv-stat">00+</div><p>${esc(i)}</p></div>`),
    reviews: () => grid([1, 2, 3], () => `<div class="pv-card"><div class="body"><div class="pv-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>Your customer's review appears here.</p><h3>Customer name</h3></div></div>`),
    faq: () => `<div class="pv-faq">${["What are your timings?", "How do I book?", "Which payments do you accept?"].map(q => `<div><span>${q}</span><span>+</span></div>`).join("")}</div>`,
    form: (s, ctx) => `<div class="pv-form">${["Name", "Phone", ...s.items].map(f => `<div class="pv-input">${esc(f)}</div>`).join("")}<span class="pv-btn pv-center">${esc(ctx.cta)}</span></div>`,
    contact: (s, ctx) => `<div class="pv-about"><div><p>Road No. 1, Jubilee Hills, Hyderabad<br>Phone: +91 00000 00000<br>Open: Mon &ndash; Sun</p><span class="pv-btn">Get directions</span></div>${art()}</div>`
  };

  function section(s, ctx) {
    if (s.type === "about")
      return `<section class="pv-sec pv-about"><div><h2>${esc(s.name)}</h2><p>A few honest lines about ${esc(ctx.biz)}: how it started, what you do best and why customers come back.</p><span class="pv-btn line">Read more</span></div>${art()}</section>`;
    if (s.type === "cta")
      return `<section class="pv-sec pv-cta"><h2>${esc(s.name)}</h2><span class="pv-btn">${esc(ctx.cta)}</span></section>`;
    return `<section class="pv-sec"><h2>${esc(s.name)}</h2>${renderers[s.type](s, ctx)}</section>`;
  }

  /* Which section types suit an inner page, judged by its name. */
  const PAGE_RULES = [
    [/contact/i, ["contact"]],
    [/gallery|portfolio|lookbook|case|showcase/i, ["gallery"]],
    [/about|team|doctor|trainer|faculty|attorney|our farm/i, ["about", "team"]],
    [/pric|member|plan|package|donate/i, ["pricing"]],
    [/book|appoint|reserv|admission|drive|volunteer|visit|estimat|order|login|account|portal/i, ["form"]],
    [/faq|info/i, ["faq"]],
    [/result|impact/i, ["stats", "reviews"]],
    [/blog|insight|docs|news|report/i, ["cards"]]
  ];

  function pageSections(page, all, stream) {
    const rule = PAGE_RULES.find(r => r[0].test(page));
    const types = rule ? rule[1] : ["cards", "list"];
    const found = all.filter(s => types.includes(s.type));
    if (found.length) return found;
    return [{ name: page, type: types[0], items: types[0] === "form" ? [] : [page + " 1", page + " 2", page + " 3"] }];
  }

  window.renderPreview = function (el, stream, state, page) {
    const font = FONTS[state.font];
    const biz = state.biz.trim() || "Your Business";
    const all = stream.sections.map(parseSection);
    const shots = (all.find(s => s.type === "cards") || { items: [stream.name] }).items;
    const ctx = { biz, cta: stream.cta, shots, doctors: stream.id === "clinic" || stream.id === "dental" };
    const chosen = state.sections.filter(s => s.on).map(s => all.find(a => a.name === s.name)).filter(Boolean);

    let body;
    if (page === "Home") {
      const acts = `<div class="acts"><span class="pv-btn">${esc(stream.cta)}</span><span class="pv-btn line">Know more</span></div>`;
      const copy = `<div><h1>${esc(stream.headline)}</h1><p>${esc(stream.sub)}</p>${acts}</div>`;
      const extra = state.hero === "split" || state.hero === "editorial" ? art() : "";
      body = `<div class="pv-hero hero-${state.hero}">${copy}${extra}</div>` + chosen.map(s => section(s, ctx)).join("");
    } else {
      body = `<div class="pv-banner"><h1>${esc(page)}</h1></div>` + pageSections(page, all, stream).map(s => section(s, ctx)).join("");
    }

    const radius = { sharp: ["0px", "0px"], soft: ["12px", "8px"], round: ["24px", "99px"] }[state.radius];
    el.innerHTML = `
      <div class="pv" data-cards="${state.cards}" data-buttons="${state.buttons}">
        <div class="pv-nav">
          <span class="pv-logo">${esc(biz)}</span>
          <div class="pv-links">${state.pages.map(p => `<button type="button" data-page="${esc(p)}" class="${p === page ? "on" : ""}">${esc(p)}</button>`).join("")}</div>
          <button type="button" class="pv-burger" aria-label="Menu">&#9776;</button>
        </div>
        ${body}
        <div class="pv-foot">
          <span>&copy; ${esc(biz)}</span>
          <span class="pv-chips">${state.features.map(f => `<span>${esc(f)}</span>`).join("")}</span>
        </div>
      </div>`;

    const root = el.firstElementChild;
    const c = state.colors;
    const vars = {
      "--primary": c.primary, "--accent": c.accent, "--bg": c.bg, "--text": c.text,
      "--on-primary": readableOn(c.primary), "--on-accent": readableOn(c.accent),
      "--fh": font.head, "--fb": font.body, "--r": radius[0], "--br": radius[1]
    };
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
  };

  window.PV = { esc, contrast, readableOn, parseSection };
})();
