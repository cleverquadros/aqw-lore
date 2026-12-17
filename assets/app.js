/* Arquivo de Lore de AQW — interações: estante (toque), sumário, progresso e lightbox. */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  // estante: em telas de toque, o 1º toque revela a capa e o 2º abre o livro
  const touch = matchMedia("(hover: none)").matches;
  const tomes = $$(".tome.avail");
  const reveal = t => setTimeout(() => t.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" }), 380);
  tomes.forEach(t => {
    t.addEventListener("click", e => {
      if (!touch || t.classList.contains("is-open")) return;
      e.preventDefault();
      tomes.forEach(o => o.classList.remove("is-open"));
      t.classList.add("is-open"); reveal(t);
    });
    t.addEventListener("focus", () => reveal(t));
    t.addEventListener("mouseenter", () => { const r = t.closest(".shelf-row"); if (r && r.scrollWidth > r.clientWidth + 4) reveal(t); });
  });
  document.addEventListener("click", e => { if (!e.target.closest(".tome")) tomes.forEach(o => o.classList.remove("is-open")); });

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

  // lightbox das ilustrações
  const lb = $(".lightbox"); if (!lb) return;
  const img = $("img", lb), cap = $("figcaption", lb);
  let group = [], idx = 0;
  function show(i) {
    idx = (i + group.length) % group.length; const a = group[idx];
    img.src = a.getAttribute("href"); img.alt = (a.querySelector("img") || {}).alt || "";
    cap.innerHTML = a.dataset.caption || "";
  }
  function open(a) { group = $$("a.zoom"); show(group.indexOf(a)); lb.hidden = false; document.body.style.overflow = "hidden"; $(".lb-close", lb).focus(); }
  function close() { lb.hidden = true; document.body.style.overflow = ""; img.src = ""; }
  document.addEventListener("click", e => { const a = e.target.closest("a.zoom"); if (a) { e.preventDefault(); open(a); } });
  $(".lb-close", lb).addEventListener("click", close);
  $(".lb-prev", lb).addEventListener("click", () => show(idx - 1));
  $(".lb-next", lb).addEventListener("click", () => show(idx + 1));
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  document.addEventListener("keydown", e => { if (lb.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(idx - 1); if (e.key === "ArrowRight") show(idx + 1); });
})();
