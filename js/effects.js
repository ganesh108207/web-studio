/* Visual polish only: scroll reveal, header state, hero showcase. The site works without this file. */
(function () {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const { esc, readableOn } = PV;

  /* header shadow, progress bar, active link */
  const nav = $(".nav");
  const links = $$('#menu a:not(.btn)');
  let queued = false;
  function onScroll() {
    queued = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("scrolled", scrollY > 12);
    $("#progress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    let current = "";
    links.forEach(a => { if ($(a.hash).getBoundingClientRect().top < innerHeight * 0.4) current = a.hash; });
    links.forEach(a => a.classList.toggle("active", a.hash === current));
  }
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* reveal on scroll */
  if (!calm && "IntersectionObserver" in window) {
    const seen = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      seen.unobserve(e.target);
    }), { threshold: 0.08 });
    $$(".section .eyebrow, .section h2, .section .muted, .filters, .steps li, .services div, #faq details, .contact > *, .cta-band > div")
      .forEach(el => {
        const index = [...el.parentElement.children].indexOf(el);
        el.style.setProperty("--delay", `${Math.min(index, 4) * 80}ms`);
        el.classList.add("reveal");
        /* drop the helper classes afterwards so hover transitions behave normally */
        el.addEventListener("transitionend", e => {
          if (e.target === el && e.propertyName === "transform") el.classList.remove("reveal", "in");
        });
        seen.observe(el);
      });
  }

  /* hero showcase rotates through the industries */
  const featured = ["restaurant", "salon", "realestate", "jewellery", "it"]
    .map(id => STREAMS.find(s => s.id === id)).filter(Boolean);
  const stage = $("#showcase");
  const pills = $("#pills");
  /* start on the industry the visitor already has in the customizer, when it is featured */
  let index = Math.max(0, featured.findIndex(s => s.id === Studio.getState().stream));
  let picked = false;
  pills.innerHTML = featured.map((s, i) => `<button type="button" data-i="${i}">${esc(s.name.split(" & ")[0])}</button>`).join("");
  pills.addEventListener("click", e => {
    const b = e.target.closest("[data-i]");
    if (!b) return;
    picked = true; /* the visitor is in charge now, stop rotating */
    index = Number(b.dataset.i);
    show();
  });

  function show() {
    const s = featured[index];
    const p = s.palettes[0];
    const vars = `--p:${p.primary};--a:${p.accent};--b:${p.bg};--t:${p.text};--op:${readableOn(p.primary)};--f:${FONTS[s.font].head.replace(/"/g, "")}`;
    const screen = `<div class="mock-screen" style="${esc(vars)}">
      <div class="mock-nav"><b></b><i></i><i></i><i></i></div>
      <div class="mock-hero"><h4>${esc(s.headline)}</h4><span>${esc(s.cta)}</span></div>
      <div class="mock-cards"><i></i><i></i><i></i></div>
    </div>`;
    $("#mockDesktop").innerHTML = screen;
    $("#mockPhone").innerHTML = screen;
    $("#mockLabel").textContent = s.name;
    stage.dataset.stream = s.id;
    [...pills.children].forEach((b, i) => { b.classList.toggle("on", i === index); b.setAttribute("aria-pressed", i === index); });
  }
  show();

  let paused = false;
  stage.addEventListener("pointerenter", () => { paused = true; });
  stage.addEventListener("pointerleave", () => { paused = false; });
  if (!calm) setInterval(() => {
    if (picked || paused || document.hidden || scrollY > innerHeight) return;
    index = (index + 1) % featured.length;
    show();
  }, 3200);
  stage.addEventListener("click", () => Studio.open(stage.dataset.stream));

  /* endless strip of industry names */
  const names = STREAMS.map(s => `<span>${esc(s.name)}</span>`).join("");
  $("#marquee").innerHTML = `<div>${names}</div><div aria-hidden="true">${names}</div>`;
})();
