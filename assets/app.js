/* Arquivo de Lore de AQW — interações: menu, sumário, progresso, filtros e lightbox. */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  // menu do topo (celular)
  const mb = $(".menu-btn"), nav = $(".mainnav");
  if (mb) mb.addEventListener("click", () => { const o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });

  // sumário do volume: botão flutuante no celular + capítulo ativo + barra de progresso
  const toc = $("#toc"), tb = $(".toc-btn");
  if (toc && tb) {
    tb.addEventListener("click", () => { const o = toc.classList.toggle("open"); tb.setAttribute("aria-expanded", o); });
    $$("a", toc).forEach(a => a.addEventListener("click", () => { toc.classList.remove("open"); tb.setAttribute("aria-expanded", false); }));
    const links = new Map($$("a[href^='#']", toc).map(a => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) { links.forEach(a => a.classList.remove("on")); const a = links.get(e.target.id); if (a) { a.classList.add("on"); a.scrollIntoView({ block: "nearest" }); } } });
    }, { rootMargin: "-20% 0px -70% 0px" });
    $$("section.chapter").forEach(s => io.observe(s));
    const bar = $(".progress span"), book = $(".book");
    const upd = () => { const r = book.getBoundingClientRect(); const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); bar.style.width = (p * 100) + "%"; };
    addEventListener("scroll", upd, { passive: true }); upd();
  }

  // filtros (curiosidades e galeria)
  const state = { vol: "", theme: "", q: "" };
  const items = $$(".note-card, .g-item");
  const count = $("#count");
  function apply() {
    let n = 0;
    const q = state.q.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    items.forEach(el => {
      const ok = (!state.vol || el.dataset.vol === state.vol) && (!state.theme || el.dataset.theme === state.theme) &&
        (!q || el.textContent.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes(q));
      el.hidden = !ok; if (ok) n++;
    });
    if (count) count.textContent = n + (n === 1 ? " curiosidade" : " curiosidades");
  }
  $$(".filters button").forEach(b => b.addEventListener("click", () => {
    const f = b.dataset.f; state[f] = b.dataset.v;
    $$('.filters button[data-f="' + f + '"]').forEach(x => x.classList.toggle("on", x === b)); apply();
  }));
  const q = $("#q"); if (q) q.addEventListener("input", () => { state.q = q.value; apply(); });
  if (items.length) apply();

  // curiosidade ao acaso (início)
  const td = $("#teaser-data");
  if (td) {
    const list = JSON.parse(td.textContent); const t = list[Math.floor(Math.random() * list.length)];
    if (t) { $("#teaser h3").textContent = t.t + " · " + t.v; $("#teaser .tb").innerHTML = t.h; const a = $("#teaser .note-link"); a.href = t.u; a.textContent = "Ler no livro →"; }
  }

  // lightbox
  const lb = $(".lightbox"); if (!lb) return;
  const img = $("img", lb), cap = $("figcaption", lb);
  let group = [], idx = 0;
  function show(i) {
    idx = (i + group.length) % group.length; const a = group[idx];
    img.src = a.getAttribute("href"); img.alt = (a.querySelector("img") || {}).alt || "";
    cap.innerHTML = a.dataset.caption || "";
    if (a.dataset.link) { const l = document.createElement("a"); l.href = a.dataset.link; l.textContent = "Ver no livro →"; cap.appendChild(l); }
  }
  function open(a) { group = $$("a.zoom").filter(x => !x.closest("[hidden]")); show(group.indexOf(a)); lb.hidden = false; document.body.style.overflow = "hidden"; $(".lb-close", lb).focus(); }
  function close() { lb.hidden = true; document.body.style.overflow = ""; img.src = ""; }
  document.addEventListener("click", e => { const a = e.target.closest("a.zoom"); if (a) { e.preventDefault(); open(a); } });
  $(".lb-close", lb).addEventListener("click", close);
  $(".lb-prev", lb).addEventListener("click", () => show(idx - 1));
  $(".lb-next", lb).addEventListener("click", () => show(idx + 1));
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  document.addEventListener("keydown", e => { if (lb.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(idx - 1); if (e.key === "ArrowRight") show(idx + 1); });
})();
