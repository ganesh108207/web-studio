/* "My saved designs": save, load, delete, export / import a file, and save as PDF. */
(function () {
  const $ = s => document.querySelector(s);
  const KEY = "studio-saved-v1";
  const LIMIT = 20;
  const { esc } = PV;

  function read() {
    try {
      const list = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(list) ? list.filter(x => x && x.id && x.design) : [];
    } catch (e) { return []; }
  }
  function write(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); return true; }
    catch (e) { toast("This browser is blocking storage. Use Download file instead."); return false; }
  }

  function toast(message) {
    const t = $("#toast");
    t.textContent = message;
    t.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove("show"), 2600);
  }
  window.toast = toast;

  const streamName = id => (STREAMS.find(s => s.id === id) || {}).name || id;
  const defaultName = design => `${design.biz.trim() || streamName(design.stream)} design`;

  function render() {
    const list = read();
    $("#savedCount").textContent = list.length ? `${list.length} saved` : "";
    $("#savedList").innerHTML = list.length ? list.map(x => {
      const c = x.design.colors || {};
      return `<li>
        <span class="swatches">${["primary", "accent", "bg"].map(k => `<i style="background:${esc(c[k] || "#ccc")}"></i>`).join("")}</span>
        <span class="saved-info"><b>${esc(x.name)}</b><small>${esc(streamName(x.design.stream))} &middot; ${esc(new Date(x.date).toLocaleDateString())}</small></span>
        <button type="button" data-load="${esc(x.id)}">Open</button>
        <button type="button" data-del="${esc(x.id)}" aria-label="Delete ${esc(x.name)}">&times;</button>
      </li>`;
    }).join("") : `<li class="saved-empty">Nothing saved yet. Save a few versions and compare them.</li>`;
  }

  function save() {
    const design = JSON.parse(JSON.stringify(Studio.getState()));
    const name = ($("#saveName").value.trim() || defaultName(design)).slice(0, 40);
    const list = read();
    const same = list.findIndex(x => x.name.toLowerCase() === name.toLowerCase());
    if (same < 0 && list.length >= LIMIT) return toast(`You can keep ${LIMIT} designs. Delete one first.`);
    const entry = { id: same >= 0 ? list[same].id : String(Date.now()), name, date: Date.now(), design };
    if (same >= 0) list.splice(same, 1);
    list.unshift(entry);
    if (!write(list)) return;
    $("#saveName").value = "";
    render();
    toast(same >= 0 ? `Updated "${name}"` : `Saved "${name}"`);
  }

  $("#saveBtn").addEventListener("click", save);
  $("#quickSave").addEventListener("click", save);
  $("#saveName").addEventListener("keydown", e => { if (e.key === "Enter") save(); });

  $("#savedList").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    const list = read();
    if (b.dataset.load) {
      const item = list.find(x => x.id === b.dataset.load);
      if (item && Studio.apply(item.design)) toast(`Opened "${item.name}"`);
      else toast("This design could not be opened.");
    } else if (b.dataset.del) {
      /* first click arms, second click deletes */
      if (!b.classList.contains("arm")) {
        b.classList.add("arm");
        b.textContent = "Delete?";
        setTimeout(() => { b.classList.remove("arm"); b.innerHTML = "&times;"; }, 2500);
        return;
      }
      write(list.filter(x => x.id !== b.dataset.del));
      render();
      toast("Design deleted");
    }
  });

  $("#exportBtn").addEventListener("click", () => {
    const design = Studio.getState();
    const url = URL.createObjectURL(new Blob([JSON.stringify(design, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${defaultName(design).replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").toLowerCase()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("Design file downloaded");
  });

  $("#importFile").addEventListener("change", e => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 100000) return toast("That is not a design file.");
    file.text().then(text => {
      if (Studio.apply(JSON.parse(text))) toast("Design loaded from file");
      else toast("That is not a design file.");
    }).catch(() => toast("That is not a design file."));
  });

  $("#pdfBtn").addEventListener("click", () => {
    const area = document.createElement("div");
    area.id = "printArea";
    area.innerHTML = $("#preview").innerHTML + `<pre>${esc(Studio.summary())}</pre>`;
    document.body.appendChild(area);
    window.addEventListener("afterprint", () => area.remove(), { once: true });
    window.print();
  });

  render();
})();
