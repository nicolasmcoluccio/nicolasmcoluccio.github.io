(() => {
  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    return n;
  };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Métricas (GoatCounter, sin cookies) ---------- */
  const gc = DATA.analytics?.goatcounter;
  const isLocal = ["localhost", "127.0.0.1", ""].includes(location.hostname);
  const sent = new Set();
  // track("proyecto/ricorda", "Abrió Ricorda") → aparece en GoatCounter como evento
  const track = (path, title = path, once = false) => {
    if (once) { if (sent.has(path)) return; sent.add(path); }
    if (!gc || isLocal) { console.debug("[métricas]", path, "·", title); return; }
    const send = () => window.goatcounter?.count({ path, title, event: true });
    window.goatcounter?.count ? send() : addEventListener("load", send, { once: true });
  };
  if (gc && !isLocal) {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.dataset.goatcounter = `https://${gc}.goatcounter.com/count`;
    document.head.append(s);
    if (DATA.analytics.showCounter) {
      fetch(`https://${gc}.goatcounter.com/counter/TOTAL.json`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => { if (d?.count) { $("#playersCount").textContent = d.count; $("#players").hidden = false; } })
        .catch(() => {});
    }
  }
  const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-");

  /* ---------- Render desde DATA ---------- */
  document.title = `${DATA.name} — Portfolio`;
  $("#logo").firstChild.textContent = DATA.initials;
  $("#heroRole").textContent = DATA.role;
  $("#heroBio").textContent = DATA.bio;
  $("#cvLink").href = DATA.cv;
  $("#avatar").textContent = DATA.initials;
  $("#footerName").textContent = DATA.name;
  $("#year").textContent = new Date().getFullYear();

  DATA.sheet.forEach(([k, v]) => {
    $("#sheetRows").append(el("dt", "", k), el("dd", k === "ESTADO" ? "ok" : "", v));
  });

  // Typewriter del nombre
  const nameEl = $("#heroName");
  if (reduced) nameEl.textContent = DATA.name;
  else {
    let i = 0;
    const type = () => {
      nameEl.innerHTML = DATA.name.slice(0, i) + '<span class="cursor">_</span>';
      if (i++ < DATA.name.length) setTimeout(type, 90);
    };
    setTimeout(type, 300);
  }

  // Skills (barras segmentadas)
  DATA.skills.forEach((s) => {
    const c = el("div", "card skill reveal");
    const segs = 20, on = Math.round((s.level / 100) * segs);
    c.innerHTML = `<div class="skill__head"><span>${s.name}</span><b>${s.level}/100</b></div>
      <div class="skill__bar">${Array.from({ length: segs }, (_, i) => `<i${i < on ? ` class="on" style="--i:${i}"` : ""}></i>`).join("")}</div>`;
    $("#skills").append(c);
  });

  // Frases rotativas
  const rot = $("#rotating");
  if (DATA.rotating?.length) {
    let w = 0, ch = 0, del = false;
    const tick = () => {
      const word = DATA.rotating[w];
      if (reduced) { rot.textContent = word; w = (w + 1) % DATA.rotating.length; return setTimeout(tick, 2000); }
      ch += del ? -1 : 1;
      rot.textContent = word.slice(0, ch);
      let wait = del ? 40 : 80;
      if (!del && ch === word.length) { del = true; wait = 1600; }
      else if (del && ch === 0) { del = false; w = (w + 1) % DATA.rotating.length; wait = 300; }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 1500);
  }

  // Inventario
  (DATA.inventory || []).forEach((g) => {
    const c = el("div", "inv reveal");
    c.innerHTML = `<h4>${g.group}</h4><div class="tags">${g.items.map((t) => `<span>${t}</span>`).join("")}</div>`;
    $("#inventory").append(c);
  });

  // Proyectos + filtros
  const rarityLabel = { comun: "COMÚN", raro: "RARO", epico: "ÉPICO", legendario: "LEGENDARIO" };
  const mail = DATA.contact.find((c) => c.href.startsWith("mailto:"))?.href;
  const linksHtml = (p) => `
    ${p.emulator ? (p.emulator.embed
      ? `<button class="play" data-emu="${DATA.projects.indexOf(p)}">▶ Probar en vivo</button>`
      : `<a class="play" href="${p.emulator.link}" target="_blank" rel="noopener" data-track="emulador/${slug(p.title)}" data-title="Probó ${p.title} en vivo">▶ Probar en vivo ↗</a>`) : ""}
    ${p.demo ? `<a class="play" href="${p.demo}" target="_blank" rel="noopener"${p.demoHint ? ` title="${p.demoHint}"` : ""} data-track="demo/${slug(p.title)}" data-title="Demo de ${p.title}">▶ ${p.demoLabel || "Probar demo"} ↗</a>` : ""}
    ${p.code ? `<a href="${p.code}" target="_blank" rel="noopener" data-track="codigo/${slug(p.title)}" data-title="Código de ${p.title}">Código ↗</a>` : ""}
    ${p.note ? (mail
      ? `<a class="note" data-track="pedido-codigo/${slug(p.title)}" data-title="Pidió el código de ${p.title}" href="${mail}?subject=${encodeURIComponent(`Acceso al código de ${p.title}`)}">🔒 ${p.note}</a>`
      : `<span class="note">🔒 ${p.note}</span>`) : ""}`;
  const openProject = (p) => {
    $("#modalBody").innerHTML = `
      <div class="modal__head r-${p.rarity}">
        <span class="modal__icon">${p.icon || "◆"}</span>
        <div><span class="project__rarity">${rarityLabel[p.rarity] || ""} · ${p.platform || ""}</span>
        <h3>${p.title}</h3></div>
      </div>
      <p class="muted">${p.desc}</p>
      <div class="metrics">${(p.metrics || []).map((m) => `<span>${m}</span>`).join("")}</div>
      ${p.images?.length ? `<div class="gallery gallery--${p.device || "desktop"}">${p.images.map((im, i) => `
        <figure class="shot--${im.device || p.device || "desktop"}"><a href="${im.src}" target="_blank" rel="noopener"><img src="${im.src}" alt="${p.title}: ${im.caption}" loading="lazy"></a>
        <figcaption>${String(i + 1).padStart(2, "0")} · ${im.caption}</figcaption></figure>`).join("")}</div>` : ""}
      <h4 class="pixel">Logros de la misión</h4>
      <ul class="modal__list">${(p.highlights || []).map((h) => `<li>${h}</li>`).join("")}</ul>
      <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      <div class="project__links">${linksHtml(p)}</div>`;
    $("#modalBody").querySelectorAll(".gallery a").forEach((a, i) => {
      a.addEventListener("click", (e) => { e.preventDefault(); openLightbox(p, i); });
    });
    $("#projModal").showModal();
    track(`proyecto/${slug(p.title)}`, `Abrió ${p.title}`);
  };

  /* ---------- Visor de capturas ---------- */
  const lb = $("#lightbox");
  let lbImages = [], lbIndex = 0, lbTitle = "";
  const showLb = () => {
    const im = lbImages[lbIndex];
    const img = $("#lbImg");
    img.classList.remove("in");
    img.src = im.src;
    img.alt = `${lbTitle}: ${im.caption}`;
    $("#lbCaption").textContent = im.caption;
    $("#lbCount").textContent = `${lbIndex + 1}/${lbImages.length}`;
    const single = lbImages.length < 2;
    $("#lbPrev").hidden = $("#lbNext").hidden = single;
    // precargar la siguiente
    if (!single) new Image().src = lbImages[(lbIndex + 1) % lbImages.length].src;
  };
  $("#lbImg").addEventListener("load", (e) => e.target.classList.add("in"));
  const moveLb = (d) => { lbIndex = (lbIndex + d + lbImages.length) % lbImages.length; showLb(); };
  const openLightbox = (p, i) => {
    lbImages = p.images; lbIndex = i; lbTitle = p.title;
    showLb();
    lb.showModal();
    track(`capturas/${slug(p.title)}`, `Miró capturas de ${p.title}`, true);
  };
  $("#lbPrev").onclick = () => moveLb(-1);
  $("#lbNext").onclick = () => moveLb(1);
  $("#lbClose").onclick = () => lb.close();
  // clic fuera de la imagen cierra el visor (no la ventana del proyecto)
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb__figure")) lb.close(); });
  // Escape cierra solo el visor y deja abierta la ventana del proyecto
  let lbClosedAt = 0;
  lb.addEventListener("close", () => { lbClosedAt = Date.now(); });
  lb.addEventListener("cancel", (e) => { e.preventDefault(); lb.close(); });
  $("#projModal").addEventListener("cancel", (e) => {
    if (lb.open || emu.open || Date.now() - lbClosedAt < 400) e.preventDefault();
  });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); lb.close(); return; }
    if (e.key === "ArrowLeft") { e.preventDefault(); e.stopPropagation(); moveLb(-1); }
    if (e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); moveLb(1); }
  });
  // deslizar en celular
  let touchX = null;
  lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) moveLb(dx < 0 ? 1 : -1);
    touchX = null;
  });
  $("#modalClose").onclick = () => $("#projModal").close();
  $("#projModal").addEventListener("click", (e) => { if (e.target.id === "projModal") e.target.close(); });

  DATA.projects.forEach((p) => {
    const c = el("article", `card project reveal r-${p.rarity}`);
    c.dataset.tags = p.tags.join("|");
    const cover = p.images?.length
      ? `<button class="cover cover--${p.device || "desktop"}" aria-label="Ver capturas de ${p.title}">${p.images
          .slice(0, p.device === "phone" ? 3 : 1)
          .map((im) => `<img src="${im.src}" alt="" loading="lazy">`).join("")}<span class="cover__count">📷 ${p.images.length}</span></button>`
      : "";
    c.innerHTML = `${cover}<div class="project__top"><span class="project__icon">${p.icon || "◆"}</span>
        <span class="project__rarity">${rarityLabel[p.rarity] || ""} · ${p.platform || ""}</span></div>
      <h3>${p.title}</h3><p>${p.desc}</p>
      <div class="metrics">${(p.metrics || []).map((m) => `<span>${m}</span>`).join("")}</div>
      <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      <div class="project__links"><button class="details">Ver misión ▸</button>${linksHtml(p)}</div>`;
    c.querySelector(".details").onclick = () => openProject(p);
    c.querySelector(".cover")?.addEventListener("click", () => openProject(p));
    $("#projects").append(c);
  });
  const allTags = ["Todos", ...new Set(DATA.projects.flatMap((p) => p.tags))];
  allTags.forEach((t, i) => {
    const b = el("button", "chip" + (i === 0 ? " active" : ""), t);
    b.onclick = () => {
      document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      b.classList.add("active");
      document.querySelectorAll(".project").forEach((p) => {
        p.classList.toggle("hidden", t !== "Todos" && !p.dataset.tags.split("|").includes(t));
      });
      if (t !== "Todos") track(`filtro/${slug(t)}`, `Filtró por ${t}`, true);
    };
    $("#filters").append(b);
  });

  // Experiencia
  DATA.experience.forEach((x) => {
    const li = el("li", "card reveal");
    li.innerHTML = `<span class="lvl">${x.level}</span><h3>${x.role} · ${x.company}</h3>
      <p class="meta">${x.dates}</p>${x.context ? `<p class="context">${x.context}</p>` : ""}<ul>${x.points.map((p) => `<li>${p}</li>`).join("")}</ul>
      ${x.tags ? `<div class="tags">${x.tags.map((t) => `<span>${t}</span>`).join("")}</div>` : ""}`;
    $("#timeline").append(li);
  });

  // Logros
  DATA.achievements.forEach((a, i) => {
    const c = el("div", "card ach locked reveal");
    c.dataset.i = i;
    c.innerHTML = `<span class="ach__icon">${a.icon}</span><h3>${a.title}</h3><p>${a.text}</p>`;
    $("#achievements").append(c);
  });
  let unlocked = 0;
  const updateCount = () => ($("#achCount").textContent = `[${unlocked}/${DATA.achievements.length}]`);
  updateCount();

  // Contacto
  DATA.contact.forEach((c) => {
    const a = el("a", "", c.label);
    a.href = c.href;
    if (c.href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
    a.dataset.track = `contacto/${slug(c.label.replace(/^\W+/, ""))}`;
    a.dataset.title = `Contacto: ${c.label}`;
    $("#contactLinks").append(a);
  });

  /* ---------- Toasts ---------- */
  const toast = (icon, title, text) => {
    const t = el("div", "toast", `<span class="ic">${icon}</span><div><b>${title}</b>${text}</div>`);
    $("#toasts").append(t);
    setTimeout(() => t.remove(), 3700);
  };

  /* ---------- Scroll: reveal, skills, logros ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const t = e.target;
      t.classList.add("in");
      const bar = t.querySelector(".skill__bar");
      if (bar) bar.classList.add("go");
      if (t.classList.contains("ach") && t.classList.contains("locked")) {
        setTimeout(() => {
          t.classList.replace("locked", "unlocked");
          unlocked++; updateCount();
          const a = DATA.achievements[t.dataset.i];
          toast(a.icon, "LOGRO DESBLOQUEADO", a.title);
          if (unlocked === DATA.achievements.length) track("logros/todos", "Desbloqueó todos los logros", true);
        }, 400 + t.dataset.i * 500);
      }
      io.unobserve(t);
    });
  }, { threshold: 0.3 });
  document.querySelectorAll(".reveal").forEach((n) => io.observe(n));

  // Barra de XP + link activo del nav
  const sections = [...document.querySelectorAll("section[id]")];
  const navLinks = [...document.querySelectorAll(".nav__links a")];
  // Medidas cacheadas: leerlas en cada evento de scroll forzaba a recalcular el layout
  let tops = [], max = 0, ticking = false, lastXp = -1, lastSec = null, navScrolled = null;
  const measure = () => {
    tops = sections.map((s) => s.offsetTop);
    max = document.documentElement.scrollHeight - innerHeight;
  };
  const update = () => {
    ticking = false;
    const p = max > 0 ? Math.min(scrollY / max, 1) : 0;
    $("#xpFill").style.transform = `scaleX(${p})`;
    const xp = Math.round(p * 1000);
    if (xp !== lastXp) { lastXp = xp; $("#xpLabel").textContent = `XP ${xp} / 1000`; }
    const scrolled = scrollY > 10;
    if (scrolled !== navScrolled) { navScrolled = scrolled; $(".nav").classList.toggle("scrolled", scrolled); }
    let current = "";
    tops.forEach((t, i) => { if (scrollY >= t - 200) current = sections[i].id; });
    // al final de la página la última sección (Contacto) no llega arriba: marcarla igual
    if (max > 0 && scrollY >= max - 4) current = sections[sections.length - 1].id;
    if (current !== lastSec) { lastSec = current; navLinks.forEach((a) => a.classList.toggle("active", a.hash === "#" + current)); }
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => { measure(); onScroll(); });
  addEventListener("load", () => { measure(); onScroll(); });
  new ResizeObserver(() => { measure(); onScroll(); }).observe(document.body);
  measure(); update();

  // Clics en links marcados (demo, código, contacto) y descarga del CV
  $("#cvLink").dataset.track = "cv/descarga";
  $("#cvLink").dataset.title = "Descargó el CV";
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-track]");
    if (a) track(a.dataset.track, a.dataset.title);
  });
  // Hasta dónde llega la gente: una vez por sección
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { track(`seccion/${e.target.id}`, `Llegó a ${e.target.id}`, true); seen.unobserve(e.target); } });
  }, { threshold: 0.3 });
  sections.forEach((s) => seen.observe(s));

  /* ---------- Demo en vivo (emulador Appetize, con tiempo límite) ---------- */
  const emu = $("#emu"), frame = $("#emuFrame");
  let emuTimer = null, emuLeft = 0, emuProject = null;
  const fmt = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
  const stopEmu = () => {
    clearInterval(emuTimer); emuTimer = null;
    frame.src = "about:blank"; // corta la sesión del emulador
  };
  const closeEmu = () => { if (emu.open) emu.close(); };
  const openEmu = (p) => {
    emuProject = p;
    const max = p.emulator.seconds || 120;
    emuLeft = max;
    $("#emuTitle").textContent = `▶ ${p.title.toUpperCase()} EN VIVO`;
    $("#emuMax").textContent = Math.round(max / 60);
    $("#emuTime").textContent = fmt(emuLeft);
    $("#emuTime").classList.remove("low");
    $("#emuOver").hidden = true;
    frame.hidden = false;
    frame.src = p.emulator.url;
    emu.showModal();
    track(`emulador/${slug(p.title)}`, `Probó ${p.title} en vivo`);
    emuTimer = setInterval(() => {
      emuLeft--;
      $("#emuTime").textContent = fmt(Math.max(emuLeft, 0));
      $("#emuTime").classList.toggle("low", emuLeft <= 15);
      if (emuLeft <= 0) {
        stopEmu();
        frame.hidden = true;
        $("#emuOver").hidden = false;
        track(`emulador/${slug(p.title)}/completo`, `Usó los ${Math.round(max / 60)} min de ${p.title}`);
        setTimeout(closeEmu, 3000);
      }
    }, 1000);
  };
  emu.addEventListener("close", () => { stopEmu(); lbClosedAt = Date.now(); });
  emu.addEventListener("cancel", (e) => { e.preventDefault(); closeEmu(); });
  $("#emuClose").onclick = closeEmu;
  emu.addEventListener("click", (e) => { if (e.target === emu) closeEmu(); });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-emu]");
    if (b) openEmu(DATA.projects[+b.dataset.emu]);
  });

  // Menú mobile
  $("#navToggle").onclick = () => $("#navLinks").classList.toggle("open");
  navLinks.forEach((a) => (a.onclick = () => $("#navLinks").classList.remove("open")));

  // CONTINUE? countdown
  let n = 9;
  setInterval(() => { n = n <= 0 ? 9 : n - 1; $("#countdown").textContent = n; }, 1000);

  // Código Konami
  const code = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
  let pos = 0;
  addEventListener("keydown", (e) => {
    pos = e.key.toLowerCase() === code[pos].toLowerCase() || e.key === code[pos] ? pos + 1 : 0;
    if (pos === code.length) {
      pos = 0;
      document.body.classList.toggle("god");
      toast("👾", "MODO DIOS", document.body.classList.contains("god") ? "activado" : "desactivado");
      track("easter-egg/konami", "Encontró el código Konami", true);
    }
  });
})();
