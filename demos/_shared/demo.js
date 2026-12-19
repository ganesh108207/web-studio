/* One engine for every demo site. Each demo's content and art direction live in data-*.js */
(function () {
  "use strict";
  const id = document.documentElement.dataset.demo;
  const D = window.DEMOS[id];
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const img = i => `img/${i}.jpg`;
  const rs = n => "₹" + Math.round(n).toLocaleString("en-IN");
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const studio = window.SITE || {};

  /* ---------- theme ---------- */
  const lum = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
    .map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)
    .reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
  const onColor = h => 1.05 / (lum(h) + .05) >= (lum(h) + .05) / .056 ? "#fff" : "#111";
  const [bg, surface, ink, muted, primary, accent] = D.c;
  const root = document.documentElement.style;
  Object.entries({
    "--bg": bg, "--surface": surface, "--ink": ink, "--muted": muted, "--primary": primary, "--accent": accent,
    "--on-primary": onColor(primary), "--on-accent": onColor(accent),
    "--fh": `'${D.fonts[0]}'`, "--fb": `'${D.fonts[1]}'`,
    "--r": D.r[0] + "px", "--br": D.r[1] + "px"
  }).forEach(([k, v]) => root.setProperty(k, v));
  document.body.className = [`head-${D.head}`, D.look || "", lum(bg) < .2 ? "dark" : ""].join(" ");

  /* ---------- small builders ---------- */
  const pageHref = name => name === D.pages[0][0] ? "#/" : "#/" + slug(name);
  const btn = (label, target, cls = "") => `<a class="btn ${cls}" href="${pageHref(target)}">${esc(label)}</a>`;
  const head = b => `<header class="sec-head">${b.k ? `<p class="kicker">${esc(b.k)}</p>` : ""}${b.h ? `<h2>${esc(b.h)}</h2>` : ""}${b.p ? `<p class="lede">${esc(b.p)}</p>` : ""}</header>`;
  const initials = n => n.replace(/^(Dr|Adv|Mr|Ms)\.?\s+/i, "").split(" ").map(w => w[0]).slice(0, 2).join("");
  const field = f => {
    const [label, type = "text", opts] = f.split(":");
    const name = esc(slug(label));
    if (type === "select") return `<label>${esc(label)}<select name="${name}">${opts.split("/").map(o => `<option>${esc(o)}</option>`).join("")}</select></label>`;
    if (type === "area") return `<label class="wide">${esc(label)}<textarea name="${name}" rows="3"></textarea></label>`;
    return `<label>${esc(label)}<input name="${name}" type="${type}" ${type === "date" ? `min="${today()}"` : ""} ${type === "tel" ? 'pattern="[0-9+ ]{8,15}" autocomplete="tel"' : ""} required></label>`;
  };
  const today = (plus = 0) => { const d = new Date(Date.now() + plus * 864e5); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };

  /* ---------- blocks ---------- */
  const B = {
    intro: b => `<div class="split ${b.flip ? "flip" : ""}">
      <figure class="frame"><img src="${img(b.img)}" alt="" loading="lazy"></figure>
      <div>${head(b)}${(b.text || []).map(t => `<p>${esc(t)}</p>`).join("")}
      ${b.points ? `<ul class="ticks">${b.points.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
      ${b.cta ? btn(b.cta[0], b.cta[1], "line") : ""}</div></div>`,

    /* items: [title, text, price or meta, image, tag] */
    cards: b => {
      const tags = b.filter ? [...new Set(b.items.map(i => i[4]))] : [];
      return head(b) +
        (tags.length ? `<div class="filters" role="group" aria-label="Filter">${["All", ...tags].map((t, i) => `<button type="button" data-filter="${esc(t)}" class="${i ? "" : "on"}">${esc(t)}</button>`).join("")}</div>` : "") +
        `<div class="cards ${b.v || ""}" data-n="${b.items.length}">${b.items.map(([t, text, meta, pic, tag]) => `<article class="card" data-tag="${esc(tag || "")}">
          ${pic === undefined || pic === null ? "" : `<div class="pic"><img src="${img(pic)}" alt="${esc(t)}" loading="lazy">${tag ? `<span class="badge">${esc(tag)}</span>` : ""}</div>`}
          <div class="body"><h3>${esc(t)}</h3><p>${esc(text)}</p>
            <div class="foot-row">${typeof meta === "number" ? `<strong>${rs(meta)}</strong>` : meta ? `<span class="meta">${esc(meta)}</span>` : ""}
            ${b.cart ? `<button type="button" class="btn sm" data-add="${esc(t)}" data-price="${typeof meta === "number" ? meta : 0}">${esc(b.cart)}</button>`
              : b.cta ? `<a class="more" href="${pageHref(b.cta[1])}">${esc(b.cta[0])} &rarr;</a>` : ""}</div>
          </div></article>`).join("")}</div>`;
    },

    /* groups: {Tab: [[name, note, price]]} */
    menu: b => {
      const tabs = Object.keys(b.groups);
      return head(b) + `<div class="tabs" role="tablist">${tabs.map((t, i) => `<button type="button" role="tab" aria-selected="${!i}" data-tab="${i}" class="${i ? "" : "on"}">${esc(t)}</button>`).join("")}</div>` +
        tabs.map((t, i) => `<ul class="menu" data-panel="${i}" ${i ? "hidden" : ""}>${b.groups[t].map(([n, note, price]) => `<li><div><h3>${esc(n)}</h3><p>${esc(note)}</p></div><i></i><strong>${typeof price === "number" ? rs(price) : esc(price)}</strong></li>`).join("")}</ul>`).join("");
    },

    gallery: b => head(b) + `<div class="gallery">${b.imgs.map(([i, caption]) => `<button type="button" data-zoom="${img(i)}" data-caption="${esc(caption)}"><img src="${img(i)}" alt="${esc(caption)}" loading="lazy"><span>${esc(caption)}</span></button>`).join("")}</div>`,

    features: b => head(b) + `<div class="features">${b.items.map(([t, text], i) => `<div><em>${String(i + 1).padStart(2, "0")}</em><h3>${esc(t)}</h3><p>${esc(text)}</p></div>`).join("")}</div>`,

    stats: b => (b.h ? head(b) : "") + `<div class="stats">${b.items.map(([n, label]) => `<div><strong data-count="${esc(n)}">${esc(n)}</strong><span>${esc(label)}</span></div>`).join("")}</div>`,

    quotes: b => head(b) + `<div class="quotes">${b.items.map(([q, who, role]) => `<figure><div class="stars" aria-label="5 out of 5">&#9733;&#9733;&#9733;&#9733;&#9733;</div><blockquote>${esc(q)}</blockquote><figcaption><i>${esc(initials(who))}</i><span><b>${esc(who)}</b>${esc(role)}</span></figcaption></figure>`).join("")}</div>`,

    faq: b => head(b) + `<div class="faq">${b.items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>`,

    team: b => head(b) + `<div class="team">${b.items.map(([n, role, note]) => `<div><i>${esc(initials(n))}</i><h3>${esc(n)}</h3><b>${esc(role)}</b><p>${esc(note)}</p></div>`).join("")}</div>`,

    /* items: [name, monthly price, [points], highlight] */
    plans: b => head(b) +
      (b.yearly ? `<div class="tabs" role="group"><button type="button" class="on" data-bill="1">Monthly</button><button type="button" data-bill="10">Yearly (2 months free)</button></div>` : "") +
      `<div class="plans">${b.items.map(([n, price, points, hot]) => `<div class="${hot ? "hot" : ""}">${hot ? `<span class="badge">Most chosen</span>` : ""}<h3>${esc(n)}</h3>
        <p class="price"><strong data-price="${typeof price === "number" ? price : ""}">${typeof price === "number" ? rs(price) : esc(price)}</strong><span>${esc(b.per || "")}</span></p>
        <ul class="ticks">${points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>${btn(b.cta[0], b.cta[1], hot ? "" : "line")}</div>`).join("")}</div>`,

    table: b => head(b) + `<div class="table-wrap"><table><thead><tr>${b.cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map((c, i) => `<td data-label="${esc(b.cols[i])}">${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${b.note ? `<p class="note">${esc(b.note)}</p>` : ""}`,

    banner: b => `<div class="banner" style="--pic:url('../${id}/${img(b.img)}')"><div><h2>${esc(b.h)}</h2><p>${esc(b.p)}</p>${btn(b.cta[0], b.cta[1])}</div></div>`,

    form: b => `<div class="form-grid"><div>${head(b)}${b.points ? `<ul class="ticks">${b.points.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}</div>
      <form class="panel" data-form="${esc(b.done)}">${["Your name", "Phone:tel", ...b.fields].map(field).join("")}<button class="btn wide" type="submit">${esc(b.submit)}</button><p class="status wide" role="status"></p></form></div>`,

    contact: b => `<div class="form-grid"><div>${head(b)}<dl class="info"><dt>Address</dt><dd>${esc(D.address)}</dd><dt>Phone</dt><dd>+91 00000 00000</dd><dt>Email</dt><dd>hello@${slug(D.name).replace(/-/g, "")}.example</dd><dt>Hours</dt><dd>${esc(D.hours)}</dd></dl></div>
      <div class="map" role="img" aria-label="Map placeholder"><span>${esc(D.name)}</span></div></div>`,

    /* loan EMI */
    emi: b => `<div class="form-grid"><div>${head(b)}<p class="note">Indicative only. Actual rates depend on the lender.</p></div>
      <div class="panel calc" data-calc="emi">
        ${range("amount", "Loan amount", b.amount[0], b.amount[1], b.amount[2], b.amount[3])}
        ${range("rate", "Interest rate (% a year)", 7, 16, 9, .1)}
        ${range("years", "Tenure (years)", 1, b.years, Math.min(b.years, 5), 1)}
        <p class="result wide">Monthly EMI <strong></strong></p></div></div>`,

    /* area x rate estimator. options: [[label, rate]] */
    estimate: b => `<div class="form-grid"><div>${head(b)}<p class="note">${esc(b.note)}</p></div>
      <div class="panel calc" data-calc="estimate">
        ${range("qty", b.qtyLabel, b.qty[0], b.qty[1], b.qty[2], b.qty[3])}
        <label class="wide">${esc(b.optLabel)}<select name="rate">${b.options.map(([l, r]) => `<option value="${r}">${esc(l)}</option>`).join("")}</select></label>
        <p class="result wide">${esc(b.resultLabel)} <strong></strong></p></div></div>`,

    bmi: b => `<div class="form-grid"><div>${head(b)}<p class="note">BMI is a rough screening number, not a health diagnosis.</p></div>
      <div class="panel calc" data-calc="bmi">${range("height", "Height (cm)", 130, 210, 170, 1)}${range("weight", "Weight (kg)", 35, 150, 70, 1)}<p class="result wide">Your BMI <strong></strong></p></div></div>`,

    /* hotel: pick a room and dates. rooms: [[name, nightly]] */
    stay: b => `<div class="panel stay calc" data-calc="stay">
      <label>Check-in<input type="date" name="in" min="${today()}" value="${today(7)}"></label>
      <label>Check-out<input type="date" name="out" min="${today(1)}" value="${today(9)}"></label>
      <label>Room<select name="rate">${b.rooms.map(([n, r]) => `<option value="${r}">${esc(n)}</option>`).join("")}</select></label>
      <p class="result">Total <strong></strong></p>${btn("Reserve", b.to)}</div>`,

    /* pick several services. items: [[name, minutes, price]] */
    picker: b => head(b) + `<div class="form-grid"><ul class="picker">${b.items.map(([n, min, price]) => `<li><label><input type="checkbox" data-min="${min}" data-price="${price}" value="${esc(n)}"><span><b>${esc(n)}</b>${min} min</span><strong>${rs(price)}</strong></label></li>`).join("")}</ul>
      <div class="panel total"><h3>Your visit</h3><p class="chosen">Select one or more services.</p><p class="result">Total <strong>${rs(0)}</strong></p>${btn(b.cta[0], b.cta[1], "wide")}</div></div>`,

    donate: b => head(b) + `<form class="panel donate" data-form="Thank you. In the live site this opens a secure payment page.">
      <div class="amounts wide">${b.items.map(([a, what], i) => `<label><input type="radio" name="amount" value="${a}" data-what="${esc(what)}" ${i === 1 ? "checked" : ""}><span>${rs(a)}</span></label>`).join("")}</div>
      <p class="impact wide">${esc(b.items[1][1])}</p>${["Your name", "Phone:tel"].map(field).join("")}<button class="btn wide" type="submit">Donate</button><p class="status wide" role="status"></p></form>`,

    ticker: b => `<div class="ticker">${b.items.map(([k, v]) => `<span><b>${esc(k)}</b>${esc(v)}</span>`).join("")}</div>`
  };

  function range(name, label, min, max, value, step) {
    return `<label class="wide range"><span>${esc(label)}<output></output></span><input type="range" name="${name}" min="${min}" max="${max}" value="${value}" step="${step}"></label>`;
  }

  /* ---------- hero ---------- */
  function hero(h) {
    const actions = `<div class="actions">${btn(h.cta[0], h.cta[1])}${h.cta2 ? btn(h.cta2[0], h.cta2[1], "line") : ""}</div>`;
    const copy = `<div class="hero-copy"><p class="kicker">${esc(h.kicker)}</p><h1>${esc(h.title)}</h1><p class="lede">${esc(h.sub)}</p>${actions}
      ${h.facts ? `<ul class="facts">${h.facts.map(([n, l]) => `<li><b>${esc(n)}</b>${esc(l)}</li>`).join("")}</ul>` : ""}</div>`;
    const pic = `<figure class="hero-pic"><img src="${img(h.img)}" alt="" fetchpriority="high">${h.tag ? `<figcaption>${esc(h.tag)}</figcaption>` : ""}</figure>`;
    const full = ["cover", "center", "bold"].includes(h.type);
    return `<section class="hero hero-${h.type}">${full ? pic + `<div class="wrap">${copy}</div>` : `<div class="wrap">${copy}${pic}</div>`}</section>`;
  }

  /* ---------- page shell ---------- */
  const links = D.pages.map(p => `<a href="${pageHref(p[0])}" data-page="${esc(p[0])}">${esc(p[0])}</a>`).join("");
  const wa = studio.whatsapp ? `https://wa.me/${studio.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi, I like the ${D.name} demo (${id}). I want a website like this.`)}` : "../../index.html#contact";
  const hasCart = Object.values(D.b).some(b => b.cart);
  document.body.innerHTML = `
    <a class="skip" href="#main">Skip to content</a>
    <div class="demo-bar"><span>Demo website &middot; sample content</span><a href="../../index.html#streams">All demos</a><a href="${wa}" target="_blank" rel="noopener">I want this website</a></div>
    <header class="site-head"><div class="wrap">
      <a class="logo" href="#/"><b>${esc(D.name)}</b><small>${esc(D.tagline)}</small></a>
      <nav id="nav" aria-label="Main">${links}</nav>
      <div class="head-actions">
        ${hasCart ? `<button type="button" class="cart-btn" id="cartBtn">${esc(D.cartName || "Cart")} <span id="cartCount">0</span></button>` : ""}
        ${btn(D.action[0], D.action[1], "sm head-cta")}
        <button type="button" class="burger" id="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>
      </div>
    </div></header>
    <main id="main" tabindex="-1"></main>
    <footer><div class="wrap">
      <div><b class="f-logo">${esc(D.name)}</b><p>${esc(D.foot)}</p></div>
      <div><h4>Explore</h4>${links}</div>
      <div><h4>Visit</h4><p>${esc(D.address)}<br>+91 00000 00000<br>${esc(D.hours)}</p></div>
      <p class="legal">&copy; ${new Date().getFullYear()} ${esc(D.name)}. A sample website by ${esc(studio.brand || "our studio")}; the business, people, prices and reviews are fictional.</p>
    </div></footer>
    <div class="dock"><a href="tel:+910000000000">Call</a>${btn(D.action[0], D.action[1])}</div>
    <dialog id="lightbox"><button type="button" aria-label="Close">&times;</button><img alt=""><p></p></dialog>
    <aside id="drawer" aria-label="${esc(D.cartName || "Cart")}" hidden><div class="drawer-box"><header><h3>${esc(D.cartName || "Your cart")}</h3><button type="button" id="closeCart" aria-label="Close">&times;</button></header><ul id="lines"></ul><p id="cartTotal"></p><button type="button" class="btn wide" id="checkout">${esc(D.checkout || "Checkout")}</button><p class="status" id="cartStatus" role="status"></p></div></aside>`;

  /* ---------- router ---------- */
  const revealer = !calm && "IntersectionObserver" in window && new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    revealer.unobserve(e.target);
    $$("[data-count]", e.target).forEach(countUp);
  }), { threshold: .08 });

  function countUp(el) {
    const m = el.dataset.count.match(/^([^\d]*)(\d[\d,]*)(.*)$/);
    if (!m) return;
    const end = Number(m[2].replace(/,/g, ""));
    const t0 = performance.now();
    (function step(t) {
      const k = Math.min(1, (t - t0) / 1100);
      el.textContent = m[1] + Math.round(end * (1 - (1 - k) ** 3)).toLocaleString("en-IN") + m[3];
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  function route() {
    const want = location.hash.replace(/^#\/?/, "");
    if (location.hash && !location.hash.startsWith("#/")) return; /* in-page anchor such as the skip link */
    const page = D.pages.find(p => slug(p[0]) === want) || D.pages[0];
    const isHome = page === D.pages[0];
    const main = $("#main");
    main.innerHTML = (isHome ? hero(D.hero) : `<section class="page-title" style="--pic:url('../${id}/${img(D.hero.img)}')"><div class="wrap"><p class="kicker">${esc(D.name)}</p><h1>${esc(page[0])}</h1></div></section>`) +
      page[1].map((key, i) => {
        const b = D.b[key];
        return `<section class="sec sec-${b.t} ${i % 2 ? "alt" : ""}"><div class="wrap">${B[b.t](b)}</div></section>`;
      }).join("");
    document.body.classList.toggle("home", isHome);
    document.title = isHome ? `${D.name} | ${D.tagline}` : `${page[0]} | ${D.name}`;
    $$("[data-page]").forEach(a => a.toggleAttribute("aria-current", a.dataset.page === page[0]));
    closeMenu();
    scrollTo(0, 0);
    $$(".calc", main).forEach(calculate);
    if (revealer) $$(".sec > .wrap", main).forEach(el => { el.classList.add("reveal"); revealer.observe(el); });
  }

  /* ---------- calculators ---------- */
  function calculate(box) {
    const v = n => $(`[name="${n}"]`, box);
    $$(".range", box).forEach(l => {
      const i = $("input", l);
      $("output", l).textContent = i.name === "amount" ? rs(i.value) : Number(i.value).toLocaleString("en-IN");
    });
    const out = $(".result strong", box);
    const kind = box.dataset.calc;
    if (kind === "emi") {
      const r = v("rate").value / 1200, n = v("years").value * 12;
      out.textContent = rs(v("amount").value * r / (1 - (1 + r) ** -n));
    } else if (kind === "estimate") {
      out.textContent = rs(v("qty").value * v("rate").value);
    } else if (kind === "bmi") {
      const x = v("weight").value / (v("height").value / 100) ** 2;
      out.textContent = `${x.toFixed(1)} (${x < 18.5 ? "Under" : x < 25 ? "Healthy range" : x < 30 ? "Over" : "Well over"})`;
    } else if (kind === "stay") {
      const nights = Math.round((new Date(v("out").value) - new Date(v("in").value)) / 864e5);
      out.textContent = nights > 0 ? `${rs(nights * v("rate").value)} for ${nights} night${nights > 1 ? "s" : ""}` : "Choose a later check-out";
    }
  }

  /* ---------- cart / quote list ---------- */
  const cart = new Map();
  function drawCart() {
    const lines = [...cart.entries()];
    const count = lines.reduce((s, [, l]) => s + l.qty, 0);
    const total = lines.reduce((s, [, l]) => s + l.qty * l.price, 0);
    if ($("#cartCount")) $("#cartCount").textContent = count;
    $("#lines").innerHTML = lines.length ? lines.map(([n, l]) => `<li><span><b>${esc(n)}</b>${l.price ? rs(l.price) : ""}</span><div><button type="button" data-qty="-1" data-name="${esc(n)}" aria-label="Less">&minus;</button><em>${l.qty}</em><button type="button" data-qty="1" data-name="${esc(n)}" aria-label="More">+</button></div></li>`).join("") : `<li class="none">Nothing added yet.</li>`;
    $("#cartTotal").textContent = total ? `Total ${rs(total)}` : "";
    $("#checkout").disabled = !lines.length;
  }
  function change(name, price, by) {
    const line = cart.get(name) || { qty: 0, price };
    line.qty += by;
    line.qty > 0 ? cart.set(name, line) : cart.delete(name);
    $("#cartStatus").textContent = "";
    drawCart();
  }
  const openCart = open => { $("#drawer").hidden = !open; document.body.classList.toggle("locked", open); if (open) $("#closeCart").focus(); };

  /* ---------- events ---------- */
  function closeMenu() {
    document.body.classList.remove("menu-open");
    $("#burger").setAttribute("aria-expanded", "false");
  }

  document.addEventListener("click", e => {
    const t = e.target.closest("button, a");
    if (e.target.id === "drawer") return openCart(false);
    if (e.target.id === "lightbox") return $("#lightbox").close();
    if (!t) return;
    const d = t.dataset;
    if (t.id === "burger") {
      const open = document.body.classList.toggle("menu-open");
      t.setAttribute("aria-expanded", open);
    } else if (t.matches("#nav a")) closeMenu();
    else if (d.tab !== undefined) {
      const sec = t.closest(".sec");
      $$("[data-tab]", sec).forEach(b => { b.classList.toggle("on", b === t); b.setAttribute("aria-selected", b === t); });
      $$("[data-panel]", sec).forEach(p => { p.hidden = p.dataset.panel !== d.tab; });
    } else if (d.filter !== undefined) {
      const sec = t.closest(".sec");
      $$("[data-filter]", sec).forEach(b => b.classList.toggle("on", b === t));
      $$(".card", sec).forEach(c => { c.hidden = d.filter !== "All" && c.dataset.tag !== d.filter; });
    } else if (d.bill) {
      const sec = t.closest(".sec");
      $$("[data-bill]", sec).forEach(b => b.classList.toggle("on", b === t));
      $$("strong[data-price]", sec).forEach(s => {
        if (!s.dataset.price) return;
        s.textContent = rs(s.dataset.price * d.bill);
        s.nextElementSibling.textContent = d.bill === "1" ? "/ month" : "/ year";
      });
    } else if (d.zoom) {
      $("#lightbox img").src = d.zoom;
      $("#lightbox img").alt = d.caption;
      $("#lightbox p").textContent = d.caption;
      $("#lightbox").showModal();
    } else if (t.closest("#lightbox")) $("#lightbox").close();
    else if (d.add) {
      change(d.add, Number(d.price), 1);
      const label = t.textContent;
      if (label !== "Added") { t.textContent = "Added"; setTimeout(() => { t.textContent = label; }, 900); }
    } else if (d.qty) change(d.name, 0, Number(d.qty));
    else if (t.id === "cartBtn") openCart(true);
    else if (t.id === "closeCart") openCart(false);
    else if (t.id === "checkout") {
      cart.clear();
      drawCart();
      $("#cartStatus").textContent = "Demo only: in your real website this goes to payment or WhatsApp.";
    }
  });

  document.addEventListener("input", e => {
    const calc = e.target.closest(".calc");
    if (calc) calculate(calc);
    if (e.target.matches(".picker input")) {
      const sec = e.target.closest(".sec");
      const on = $$(".picker input:checked", sec);
      $(".chosen", sec).textContent = on.length ? `${on.map(i => i.value).join(", ")} · ${on.reduce((s, i) => s + Number(i.dataset.min), 0)} min` : "Select one or more services.";
      $(".total .result strong", sec).textContent = rs(on.reduce((s, i) => s + Number(i.dataset.price), 0));
    }
    if (e.target.matches(".amounts input")) $(".impact", e.target.form).textContent = e.target.dataset.what;
  });

  document.addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target;
    $(".status", f).textContent = f.dataset.form;
    f.reset();
  });

  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    closeMenu();
    if (!$("#drawer").hidden) openCart(false);
  });

  addEventListener("scroll", () => document.body.classList.toggle("scrolled", scrollY > 30), { passive: true });
  addEventListener("hashchange", route);
  drawCart();
  route();
})();
