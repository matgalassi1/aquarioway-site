/* ==========================================================
   Aquário Way: interações do site
   ========================================================== */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  /* ---------------- Ilustrações de peixe (SVG) ---------------- */
  let uid = 0;
  const FORMAS = {
    slim: { rx: 60, ry: 21 },
    tall: { rx: 50, ry: 33 },
    round: { rx: 48, ry: 37 },
    long: { rx: 72, ry: 17 },
    disc: { rx: 34, ry: 34 },
    betta: { rx: 46, ry: 19 },
  };

  function fishSVG(p, cls = "fish-svg") {
    if (p.forma === "shrimp") return shrimpSVG(p, cls);
    if (p.forma === "snail") return snailSVG(p, cls);
    if (p.forma === "coral") return coralSVG(p, cls);
    if (p.forma === "anemone") return anemoneSVG(p, cls);

    const id = "c" + ++uid;
    const { rx, ry } = FORMAS[p.forma] || FORMAS.slim;
    const cx = 95, cy = 60;
    const tx = cx + rx - 8; // base da cauda
    const fin = p.fin, acc = p.acc || "#222";
    const stroke = p.borda ? `stroke="${p.borda}" stroke-width="2"` : "";

    // Cauda
    let tail;
    if (p.cauda === "leque" || p.forma === "betta") {
      const h = p.forma === "betta" ? 46 : 34;
      tail = `<path d="M${tx} ${cy} C${tx + 30} ${cy - h - 10} ${tx + 58} ${cy - h} ${tx + 52} ${cy} C${tx + 58} ${cy + h} ${tx + 30} ${cy + h + 10} ${tx} ${cy}z" fill="${fin}" opacity=".92"/>`;
    } else if (p.cauda === "espada") {
      tail = `<path d="M${tx} ${cy} L${tx + 34} ${cy - 22} L${tx + 28} ${cy} L${tx + 70} ${cy + 18} L${tx + 30} ${cy + 14}z" fill="${fin}"/>`;
    } else {
      const h = Math.max(ry * 0.95, 16);
      tail = `<path d="M${tx} ${cy} L${tx + 34} ${cy - h} Q${tx + 24} ${cy} ${tx + 34} ${cy + h}z" fill="${fin}" ${stroke}/>`;
    }

    // Nadadeiras dorsal e anal
    let dorsal, anal;
    if (p.forma === "disc") {
      dorsal = `<path d="M${cx - 14} ${cy - ry + 4} Q${cx + 10} ${cy - ry - 40} ${cx + 32} ${cy - ry - 34} Q${cx + 22} ${cy - 20} ${cx + 26} ${cy - 6}z" fill="${fin}"/>`;
      anal = `<path d="M${cx - 14} ${cy + ry - 4} Q${cx + 10} ${cy + ry + 40} ${cx + 32} ${cy + ry + 34} Q${cx + 22} ${cy + 20} ${cx + 26} ${cy + 6}z" fill="${fin}"/>`;
    } else if (p.forma === "betta") {
      dorsal = `<path d="M${cx - 6} ${cy - ry + 3} Q${cx + 20} ${cy - ry - 34} ${cx + 48} ${cy - ry - 12} L${cx + 40} ${cy - 6}z" fill="${fin}" opacity=".9"/>`;
      anal = `<path d="M${cx - 22} ${cy + ry - 4} Q${cx + 10} ${cy + ry + 44} ${cx + 52} ${cy + ry + 22} L${cx + 40} ${cy + 6}z" fill="${p.acc || fin}" opacity=".9"/>`;
    } else {
      dorsal = `<path d="M${cx - 12} ${cy - ry + 4} Q${cx + 6} ${cy - ry - 16} ${cx + 28} ${cy - ry - 8} L${cx + 26} ${cy - ry + 10}z" fill="${fin}" ${stroke}/>`;
      anal = `<path d="M${cx + 6} ${cy + ry - 4} Q${cx + 20} ${cy + ry + 10} ${cx + 32} ${cy + ry + 2} L${cx + 26} ${cy + ry - 10}z" fill="${fin}" ${stroke}/>`;
    }

    // Padrões
    let pat = "";
    const L = cx - rx, R = cx + rx;
    switch (p.padrao) {
      case "bars": {
        const n = p.forma === "long" ? 5 : 3;
        for (let i = 0; i < n; i++) {
          const x = L + rx * 0.45 + i * ((rx * 1.4) / n);
          pat += `<rect x="${x}" y="0" width="${p.borda ? 12 : 8}" height="120" fill="${acc}" ${p.borda ? `stroke="${p.borda}" stroke-width="2"` : ""}/>`;
        }
        break;
      }
      case "neon":
        pat = `<rect x="${L + 18}" y="${cy - 8}" width="${rx * 1.5}" height="6" rx="3" fill="${acc}"/>`;
        if (p.acc2) pat += `<rect x="${cx + 4}" y="${cy}" width="${rx}" height="${ry}" fill="${p.acc2}"/>`;
        break;
      case "stripe":
        pat = `<rect x="${L}" y="${cy - 3}" width="${rx * 2}" height="5" fill="${acc}"/><rect x="${L}" y="${cy - ry * 0.55}" width="${rx * 2}" height="3" fill="${acc}" opacity=".6"/>`;
        break;
      case "spots": {
        const pts = [[-.4, -.3, 9], [.05, .2, 11], [.35, -.35, 7], [-.1, -.55, 6], [.5, .25, 8], [-.5, .35, 6]];
        pat = pts.map(([dx, dy, r]) => `<circle cx="${cx + dx * rx}" cy="${cy + dy * ry}" r="${r}" fill="${acc}"/>`).join("");
        break;
      }
      case "half":
        pat = `<path d="M${cx - 4} ${cy - ry} L${R} ${cy - ry} L${R} ${cy + ry} L${cx + 14} ${cy + ry}z" fill="${acc}" opacity=".9"/>`;
        break;
    }
    if (p.cabeca) pat += `<rect x="${L}" y="0" width="${rx * 0.55}" height="120" fill="${p.cabeca}"/>`;

    return `<svg class="${cls}" viewBox="0 0 200 120" aria-hidden="true">
      <defs><clipPath id="${id}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>
      <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient></defs>
      ${tail}${dorsal}${anal}
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${p.cor}" ${stroke}/>
      <g clip-path="url(#${id})">${pat}<rect x="0" y="0" width="200" height="120" fill="url(#${id}g)"/>
        <ellipse cx="${cx - rx * 0.2}" cy="${cy - ry * 0.55}" rx="${rx * 0.5}" ry="${ry * 0.2}" fill="#fff" opacity=".18"/></g>
      <path d="M${cx - 2} ${cy + 4} q10 10 20 2" stroke="${fin}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>
      <circle cx="${L + rx * 0.32}" cy="${cy - ry * 0.18}" r="${Math.max(4, ry * 0.2)}" fill="#fff"/>
      <circle cx="${L + rx * 0.3}" cy="${cy - ry * 0.18}" r="${Math.max(2.4, ry * 0.12)}" fill="#0b1820"/>
    </svg>`;
  }

  function shrimpSVG(p, cls) {
    const segs = [0, 1, 2, 3, 4].map((i) => `<ellipse cx="${70 + i * 17}" cy="${58 + Math.sin(i * .7) * 6}" rx="13" ry="${16 - i * 1.6}" fill="${i % 2 ? p.fin : p.cor}"/>`).join("");
    return `<svg class="${cls}" viewBox="0 0 200 120" aria-hidden="true">
      <path d="M58 50 Q20 20 10 30 M58 54 Q25 40 12 48" stroke="${p.cor}" stroke-width="2.5" fill="none"/>
      ${[0, 1, 2, 3, 4].map((i) => `<path d="M${72 + i * 14} 70 l-4 18" stroke="${p.fin}" stroke-width="3" stroke-linecap="round"/>`).join("")}
      ${segs}
      <path d="M148 66 l28 -12 l-6 16 l6 14z" fill="${p.cor}"/>
      <circle cx="62" cy="50" r="4" fill="#0b1820"/>
    </svg>`;
  }

  function snailSVG(p, cls) {
    return `<svg class="${cls}" viewBox="0 0 200 120" aria-hidden="true">
      <path d="M40 92 Q100 80 165 92 Q150 100 40 100z" fill="#cdb99a"/>
      <path d="M58 86 l-14 -16 M66 84 l-6 -20" stroke="#cdb99a" stroke-width="4" stroke-linecap="round"/>
      <circle cx="110" cy="62" r="34" fill="${p.cor}"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${84 + i * 10} 34 q8 28 -2 58" stroke="${p.acc}" stroke-width="4" fill="none"/>`).join("")}
      <circle cx="110" cy="62" r="34" fill="none" stroke="${p.fin}" stroke-width="3"/>
    </svg>`;
  }

  function coralSVG(p, cls) {
    const rock = `<path d="M30 112 Q40 84 70 86 Q100 74 130 86 Q164 82 172 112z" fill="#6b5a4a"/><path d="M50 100 q30 -10 60 -4" stroke="#8a7766" stroke-width="4" fill="none"/>`;
    let body = "";
    if (p.estilo === "galhos") {
      const br = (x, a, l, w) => `<path d="M${x} 90 q${a * .4} ${-l * .5} ${a} ${-l}" stroke="${p.cor}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
      body = br(78, -26, 56, 9) + br(92, -6, 70, 10) + br(104, 18, 62, 9) + br(118, 34, 48, 8) + br(96, -40, 40, 7) + br(110, 2, 44, 7);
      body += [[52, 34], [86, 20], [122, 28], [152, 42], [56, 50], [112, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${p.fin}"/>`).join("");
    } else if (p.estilo === "tentaculos") {
      body = `<path d="M70 92 q-4 -20 10 -26 h40 q14 6 10 26z" fill="${p.acc}"/>`;
      for (let i = 0; i < 9; i++) {
        const x = 74 + i * 7, a = (i - 4) * 7;
        body += `<path d="M${x} 70 q${a * .5} -22 ${a} -40" stroke="${p.cor}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="${x + a}" cy="30" r="4.5" fill="${p.fin}"/>`;
      }
    } else {
      const pts = [[62, 82], [80, 74], [98, 70], [116, 72], [134, 78], [72, 62], [92, 54], [112, 56], [128, 62], [102, 40]];
      body = pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="${p.fin}"/><circle cx="${x}" cy="${y}" r="7" fill="${p.cor}"/><circle cx="${x}" cy="${y}" r="3" fill="${p.acc}"/>`).join("");
    }
    return `<svg class="${cls}" viewBox="0 0 200 120" aria-hidden="true">${body}${rock}</svg>`;
  }

  function anemoneSVG(p, cls) {
    let t = "";
    for (let i = 0; i < 15; i++) {
      const a = -Math.PI + (i / 14) * Math.PI, x = 100 + Math.cos(a) * 26, y = 74 + Math.sin(a) * 18;
      const ex = 100 + Math.cos(a) * 62, ey = 70 + Math.sin(a) * 54;
      t += `<path d="M${x} ${y} Q${(x + ex) / 2 + 6} ${(y + ey) / 2} ${ex} ${ey}" stroke="${p.cor}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="${ex}" cy="${ey}" r="6.5" fill="${p.acc}"/>`;
    }
    return `<svg class="${cls}" viewBox="0 0 200 120" aria-hidden="true">
      <path d="M40 116 Q60 92 100 96 Q140 92 160 116z" fill="#6b5a4a"/>
      <rect x="82" y="74" width="36" height="28" rx="10" fill="${p.fin}"/>${t}
      <ellipse cx="100" cy="76" rx="14" ry="6" fill="${p.fin}"/>
    </svg>`;
  }

  /* ---------------- Ilustrações de planta ---------------- */
  function plantSVG(p, cls = "plant-svg") {
    const c = p.cor, acc = p.acc || "#fff";
    const pot = `<path d="M70 104h60l-6 14H76z" fill="#c8b285"/>`;
    const leaf = (x, y, rot, l, w, col = c) => `<ellipse cx="${x}" cy="${y - l / 2}" rx="${w}" ry="${l / 2}" fill="${col}" transform="rotate(${rot} ${x} ${y})"/>`;
    let g = "";
    switch (p.forma) {
      case "roseta":
        g = [-60, -35, -12, 12, 35, 60].map((r, i) => leaf(100, 104, r, 50 + (i % 2) * 14, 11)).join("") + pot;
        break;
      case "haste":
        for (let s = 0; s < 3; s++) {
          const x = 78 + s * 22;
          g += `<path d="M${x} 106 V${24 + s * 8}" stroke="#2f6a3a" stroke-width="3"/>`;
          for (let y = 96; y > 28 + s * 8; y -= 12) g += leaf(x, y, -55, 18, 5) + leaf(x, y, 55, 18, 5);
        }
        g += pot;
        break;
      case "musgo":
        g = `<path d="M50 104 Q60 76 80 80 Q92 58 112 70 Q134 60 144 82 Q158 88 152 104z" fill="${c}"/>` +
          Array.from({ length: 26 }, (_, i) => `<circle cx="${58 + (i * 37) % 92}" cy="${74 + (i * 13) % 28}" r="${3 + (i % 3)}" fill="#5fb85a"/>`).join("") + `<path d="M40 104h120v10H40z" fill="#7a5a3a"/>`;
        break;
      case "tapete":
        g = `<path d="M20 104h160v14H20z" fill="#d9c79f"/>` + Array.from({ length: 40 }, (_, i) => `<circle cx="${26 + i * 3.8}" cy="${98 - (i % 3) * 3}" r="5" fill="${i % 2 ? c : "#4aa848"}"/>`).join("");
        break;
      case "flutuante":
        g = `<rect x="10" y="30" width="180" height="4" fill="#9fd8e8"/>` + [30, 62, 96, 130, 162].map((x) => `<ellipse cx="${x - 8}" cy="30" rx="12" ry="6" fill="${c}"/><ellipse cx="${x + 8}" cy="30" rx="12" ry="6" fill="#4f9a3a"/><path d="M${x} 34v${30 + (x % 20)}" stroke="#7a5a3a" stroke-width="2"/>`).join("");
        break;
      case "fita":
        for (let k = 0; k < 13; k++) {
          const x = 52 + k * 8, h = 50 + ((k * 23) % 40), cur = (k % 2 ? 1 : -1) * (8 + (k % 3) * 4);
          g += `<path d="M${x} 108 Q${x + cur} ${108 - h / 2} ${x + cur / 2} ${108 - h}" stroke="${k % 3 ? c : "#3f8a3a"}" stroke-width="${p.id === "eleocharis" ? 2.5 : 5}" fill="none" stroke-linecap="round"/>`;
        }
        g += `<path d="M30 106h140v12H30z" fill="#d9c79f"/>`;
        break;
      case "bola":
        g = `<path d="M30 106h140v12H30z" fill="#d9c79f"/><circle cx="100" cy="80" r="28" fill="${c}"/><circle cx="92" cy="72" r="20" fill="#3f9a4a" opacity=".6"/>` +
          Array.from({ length: 18 }, (_, k) => `<circle cx="${100 + Math.cos(k) * 22}" cy="${80 + Math.sin(k * 1.7) * 22}" r="2" fill="#5fb85a"/>`).join("") + `<circle cx="140" cy="96" r="12" fill="${c}"/>`;
        break;
    }
    return `<svg class="${cls}" viewBox="0 0 200 120" aria-hidden="true">${g}</svg>`;
  }

  /* ---------------- Ícones de produto ---------------- */
  const IC = {
    tanque: `<rect x="10" y="22" width="76" height="52" rx="4" fill="#bdf2f5" stroke="#0b6e7f" stroke-width="4"/><path d="M14 40h68" stroke="#2bc4c9" stroke-width="3"/><path d="M14 66c10-6 22 4 34-2s22 2 34-2v8H14z" fill="#d9c79f"/><path d="M28 64c0-12 6-16 2-26M70 64c-2-10 4-14 0-22" stroke="#1d8a6a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M22 78h52l-4 8H26z" fill="#0b6e7f"/>`,
    filtro: `<rect x="26" y="14" width="44" height="64" rx="8" fill="#0b6e7f"/><rect x="32" y="24" width="32" height="10" rx="3" fill="#2bc4c9"/><rect x="32" y="40" width="32" height="30" rx="3" fill="#bdf2f5"/><path d="M48 14V6h22" stroke="#062a36" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M38 48h20M38 56h20M38 64h20" stroke="#0b6e7f" stroke-width="2"/>`,
    luz: `<rect x="8" y="24" width="80" height="14" rx="5" fill="#062a36"/><path d="M14 38h68" stroke="#ffd27a" stroke-width="4"/><path d="M20 44l-8 34M36 44l-4 34M60 44l4 34M76 44l8 34M48 44v34" stroke="#ffd27a" stroke-width="3" opacity=".6" stroke-linecap="round"/>`,
    termo: `<rect x="40" y="8" width="16" height="70" rx="8" fill="#bdf2f5" stroke="#0b6e7f" stroke-width="4"/><rect x="45" y="36" width="6" height="40" rx="3" fill="#ff7a59"/><circle cx="48" cy="80" r="10" fill="#ff7a59"/><path d="M56 24h10M56 36h10M56 48h10" stroke="#0b6e7f" stroke-width="3"/>`,
    racao: `<rect x="24" y="22" width="48" height="62" rx="6" fill="#ff7a59"/><rect x="22" y="12" width="52" height="14" rx="4" fill="#062a36"/><rect x="30" y="40" width="36" height="26" rx="4" fill="#fff"/><path d="M36 53c5-6 13-6 18-1l6-4v10l-6-4c-5 5-13 5-18-1z" fill="#0b6e7f"/>`,
    frasco: `<path d="M38 8h20v14l12 14v44a6 6 0 0 1-6 6H32a6 6 0 0 1-6-6V36l12-14z" fill="#2bc4c9"/><rect x="36" y="4" width="24" height="10" rx="3" fill="#062a36"/><rect x="32" y="46" width="32" height="24" rx="3" fill="#fff"/><path d="M38 58h20" stroke="#0b6e7f" stroke-width="4"/>`,
    teste: `<rect x="18" y="14" width="14" height="66" rx="7" fill="#bdf2f5" stroke="#0b6e7f" stroke-width="3"/><rect x="21" y="48" width="8" height="28" rx="4" fill="#ffd27a"/><rect x="41" y="14" width="14" height="66" rx="7" fill="#bdf2f5" stroke="#0b6e7f" stroke-width="3"/><rect x="44" y="40" width="8" height="36" rx="4" fill="#2bc4c9"/><rect x="64" y="14" width="14" height="66" rx="7" fill="#bdf2f5" stroke="#0b6e7f" stroke-width="3"/><rect x="67" y="56" width="8" height="20" rx="4" fill="#ff7a59"/>`,
    planta: `<path d="M48 86V40" stroke="#1d8a6a" stroke-width="4"/><path d="M48 50c-18-2-26-16-24-30 16 2 24 14 24 30zM48 60c18-4 24-18 22-32-16 4-22 16-22 32zM48 40c-6-10-4-24 4-32 6 10 4 22-4 32z" fill="#2fae7f"/><path d="M28 86h40l-4 6H32z" fill="#c8b285"/>`,
    rocha: `<path d="M10 80l14-30 18-10 14 6 16-12 14 20 4 26z" fill="#8a9aa0"/><path d="M24 50l18-10 14 6-8 20-20 4z" fill="#a8b6bb"/><path d="M10 80h80v6H10z" fill="#c8b285"/>`,
    rede: `<circle cx="40" cy="34" r="24" fill="none" stroke="#0b6e7f" stroke-width="5"/><path d="M22 24l36 20M20 36l36 16M30 14l24 40M42 10l8 46" stroke="#2bc4c9" stroke-width="2"/><path d="M57 50l28 34" stroke="#062a36" stroke-width="7" stroke-linecap="round"/>`,
    bomba: `<rect x="20" y="30" width="56" height="40" rx="10" fill="#062a36"/><circle cx="48" cy="50" r="12" fill="#2bc4c9"/><path d="M48 38v-24h24" stroke="#0b6e7f" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="74" cy="22" r="3" fill="#bdf2f5"/><circle cx="82" cy="14" r="2" fill="#bdf2f5"/>`,
    sal: `<path d="M22 26h52l-4 58H26z" fill="#fff" stroke="#0b6e7f" stroke-width="4"/><rect x="18" y="16" width="60" height="12" rx="4" fill="#1f5fe0"/><path d="M30 56c8-8 18 8 26 0s12 4 12 4" stroke="#2bc4c9" stroke-width="4" fill="none"/>`,
  };
  const iconSVG = (k) => `<svg viewBox="0 0 96 96" aria-hidden="true">${IC[k] || IC.tanque}</svg>`;

  /* ---------------- Estado ---------------- */
  const state = { tipo: "todos", cat: "todas", planta: { exig: "", pos: "", co2: "" }, busca: "" };
  const ITENS = Object.fromEntries([
    ...PEIXES.map((p) => [p.id, { ...p, kind: "peixe" }]),
    ...PRODUTOS.map((p) => [p.id, { ...p, kind: "produto" }]),
    ...PLANTAS.map((p) => [p.id, { ...p, kind: "planta" }]),
  ]);
  let cart = JSON.parse(localStorage.getItem("aqw-cart") || "{}");
  Object.keys(cart).forEach((k) => { if (!ITENS[k]) delete cart[k]; });

  /* ---------------- Render: categorias ---------------- */
  $("#gradeCategorias").innerHTML =
    `<a class="cat" href="#peixes"><svg class="cat__ico" viewBox="0 0 96 96"><circle cx="48" cy="48" r="44" fill="#0b6e7f"/><path d="M18 50c8-14 24-20 38-14l14-10-4 18 4 18-14-10c-14 6-30 0-38-14z" fill="#ffd27a"/><circle cx="30" cy="48" r="3" fill="#062a36"/></svg><strong>Peixes</strong><small>Água doce, marinhos e corais</small></a>` +
    `<a class="cat" href="#plantas"><span class="cat__ico">${iconSVG("planta")}</span><strong>Plantas</strong><small>Por exigência e posição no aquário</small></a>` +
    CATEGORIAS.map((c) => `<a class="cat" href="#produtos" data-cat="${c.id}"><span class="cat__ico">${iconSVG(c.icone)}</span><strong>${esc(c.nome)}</strong><small>${esc(c.desc)}</small></a>`).join("");

  /* ---------------- Render: filtros ---------------- */
  function renderFiltrosPeixes() {
    $("#filtrosPeixes").innerHTML = TIPOS_PEIXE.map((t) => {
      const n = t.id === "todos" ? PEIXES.length : PEIXES.filter((p) => p.tipo === t.id).length;
      return `<button class="chip ${state.tipo === t.id ? "is-active" : ""}" data-tipo="${t.id}" role="tab" aria-selected="${state.tipo === t.id}">${esc(t.nome)}<small>${n}</small></button>`;
    }).join("");
  }
  function renderFiltrosProdutos() {
    const cats = [{ id: "todas", nome: "Todos" }, ...CATEGORIAS];
    $("#filtrosProdutos").innerHTML = cats.map((c) =>
      `<button class="chip ${state.cat === c.id ? "is-active" : ""}" data-cat-filter="${c.id}" role="tab" aria-selected="${state.cat === c.id}">${esc(c.nome)}</button>`).join("");
  }

  function renderFiltrosPlantas() {
    $("#filtrosPlantas").innerHTML = Object.entries(FILTROS_PLANTA).map(([campo, f]) => {
      const atual = state.planta[campo];
      const chips = [["", "Todas"], ...f.opcoes].map(([v, nome]) => {
        const n = PLANTAS.filter((p) => !v || p[campo] === v).length;
        return `<button class="chip ${atual === v ? "is-active" : ""}" data-pcampo="${campo}" data-pvalor="${v}" aria-pressed="${atual === v}">${esc(nome)}${v ? `<small>${n}</small>` : ""}</button>`;
      }).join("");
      return `<div class="pfilter"><span class="pfilter__label">${esc(f.nome)}</span><div class="pfilter__chips">${chips}</div></div>`;
    }).join("");
  }

  /* ---------------- Render: plantas ---------------- */
  const rotulo = (campo, v) => (FILTROS_PLANTA[campo].opcoes.find(([id]) => id === v) || [, ""])[1];
  function renderPlantas() {
    const f = state.planta;
    const lista = PLANTAS.filter((p) =>
      (!f.exig || p.exig === f.exig) && (!f.pos || p.pos === f.pos) && (!f.co2 || p.co2 === f.co2) &&
      match(`${p.nome} ${p.sci} planta ${rotulo("pos", p.pos)} ${rotulo("exig", p.exig)}`));
    $("#gradePlantas").innerHTML = lista.map((p) => `
      <article class="plant">
        <div class="plant__img">
          <span class="fish__tag">${esc(rotulo("pos", p.pos).replace(/ \(.*\)/, ""))}</span>
          ${p.novo ? '<span class="fish__tag fish__tag--new">Chegou</span>' : ""}
          ${plantSVG(p)}
        </div>
        <div class="fish__body">
          <span class="exig exig--${p.exig}">Exigência ${esc(rotulo("exig", p.exig).toLowerCase())}</span>
          <h3>${esc(p.nome)}</h3>
          <p class="fish__sci">${esc(p.sci)}</p>
          <dl class="plant__specs">
            <div><dt>Luz</dt><dd>${esc(p.luz)}</dd></div>
            <div><dt>CO₂</dt><dd>${esc(rotulo("co2", p.co2))}</dd></div>
            <div><dt>Crescimento</dt><dd>${esc(p.cresc)}</dd></div>
            <div><dt>Tamanho</dt><dd>${esc(p.tam)}</dd></div>
          </dl>
          <div class="fish__foot">
            <div class="fish__price">${brl(p.preco)}<small>por muda/porção</small></div>
            <button class="add" data-add="${p.id}">Adicionar</button>
          </div>
        </div>
      </article>`).join("");
    $("#semPlantas").hidden = lista.length > 0;
  }

  /* ---------------- Render: peixes ---------------- */
  const tankCls = (t) => (t === "marinho" || t === "corais" ? "fish__tank--marinho" : t === "lago" ? "fish__tank--lago" : "");
  const nomeTipo = (t) => (TIPOS_PEIXE.find((x) => x.id === t) || {}).nome || "";
  const match = (txt) => !state.busca || norm(txt).includes(norm(state.busca));

  function renderPeixes() {
    const lista = PEIXES.filter((p) => (state.tipo === "todos" || p.tipo === state.tipo) && match(`${p.nome} ${p.sci} ${nomeTipo(p.tipo)}`));
    $("#gradePeixes").innerHTML = lista.map((p) => `
      <article class="fish">
        <div class="fish__tank ${tankCls(p.tipo)}">
          <span class="fish__tag">${esc(nomeTipo(p.tipo))}</span>
          ${p.novo ? '<span class="fish__tag fish__tag--new">Chegou</span>' : ""}
          ${fishSVG(p)}
        </div>
        <div class="fish__body">
          <h3>${esc(p.nome)}</h3>
          <p class="fish__sci">${esc(p.sci)}</p>
          <div class="fish__meta"><span>📏 ${esc(p.tam)}</span><span>${esc(p.temp)}</span><span>${esc(p.nivel)}</span></div>
          <div class="fish__foot">
            <div class="fish__price">${brl(p.preco)}<small>por unidade</small></div>
            <button class="add" data-add="${p.id}">Adicionar</button>
          </div>
        </div>
      </article>`).join("");
    $("#semPeixes").hidden = lista.length > 0;
  }

  /* ---------------- Render: produtos ---------------- */
  function renderProdutos() {
    const lista = PRODUTOS.filter((p) => (state.cat === "todas" || p.cat === state.cat) && match(`${p.nome} ${p.marca}`));
    $("#gradeProdutos").innerHTML = lista.map((p) => {
      return `
      <article class="product">
        <div class="product__img">${iconSVG(p.icone)}</div>
        <div class="product__body">
          <span class="product__brand">${esc(p.marca)}</span>
          <h3>${esc(p.nome)}</h3>
          <div class="product__price">
              <strong>${brl(p.preco)}</strong>
            <small>preço de referência · consulte na loja</small>
          </div>
          <button class="add" data-add="${p.id}">Adicionar à lista</button>
        </div>
      </article>`;
    }).join("");
    $("#semProdutos").hidden = lista.length > 0;
  }

  /* ---------------- Carrinho ---------------- */
  const save = () => localStorage.setItem("aqw-cart", JSON.stringify(cart));
  const thumb = (it) => (it.kind === "peixe" ? fishSVG(it, "") : it.kind === "planta" ? plantSVG(it, "") : iconSVG(it.icone));

  function renderCart() {
    const ids = Object.keys(cart);
    const count = ids.reduce((s, k) => s + cart[k], 0);
    const total = ids.reduce((s, k) => s + ITENS[k].preco * cart[k], 0);
    $("#contadorCarrinho").textContent = count;
    $("#subtotal").textContent = brl(total);
    $("#finalizar").disabled = !count;
    $("#itensCarrinho").innerHTML = ids.length
      ? ids.map((k) => {
          const it = ITENS[k];
          return `<div class="cart-item">
            <div class="cart-item__thumb">${thumb(it)}</div>
            <div><strong>${esc(it.nome)}</strong><small>${brl(it.preco)} un.</small>
              <div class="qty"><button data-dec="${k}" aria-label="Diminuir">−</button><span>${cart[k]}</span><button data-inc="${k}" aria-label="Aumentar">+</button></div></div>
            <div class="cart-item__price">${brl(it.preco * cart[k])}</div>
          </div>`;
        }).join("")
      : `<div class="cart__empty"><p>Sua lista está vazia.</p><p>Adicione peixes, corais, plantas ou produtos e envie para a loja pelo WhatsApp. 🐟</p></div>`;
  }

  function add(id) {
    if (!ITENS[id]) return;
    cart[id] = (cart[id] || 0) + 1;
    save(); renderCart();
    const btn = $("#abrirCarrinho");
    btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
    toast(`${ITENS[id].nome} adicionado à lista`);
  }

  function setQty(id, d) {
    cart[id] = (cart[id] || 0) + d;
    if (cart[id] <= 0) delete cart[id];
    save(); renderCart();
  }

  function openCart(open) {
    $("#carrinho").classList.toggle("is-open", open);
    $("#carrinho").setAttribute("aria-hidden", !open);
    $("#overlay").hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  }

  // Com número cadastrado, a mensagem vai pronta. Sem número, usa o link de
  // WhatsApp da loja (que não aceita texto) e copia a mensagem para colar.
  const temNumero = /^\d{12,13}$/.test(LOJA.whatsapp || "");
  const whatsUrl = (msg) => temNumero
    ? `https://wa.me/${LOJA.whatsapp}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`
    : LOJA.whatsappLink;

  async function abrirWhats(msg) {
    if (!temNumero && msg) {
      try { await navigator.clipboard.writeText(msg); toast("Mensagem copiada: é só colar na conversa do WhatsApp."); } catch {}
    }
    window.open(whatsUrl(msg), "_blank", "noopener");
  }

  $("#finalizar").addEventListener("click", () => {
    const ids = Object.keys(cart);
    if (!ids.length) return;
    const total = ids.reduce((s, k) => s + ITENS[k].preco * cart[k], 0);
    const linhas = ids.map((k) => `• ${cart[k]}x ${ITENS[k].nome}`);
    const msg = `Olá! Vi no site da ${LOJA.nome} e tenho interesse nestes itens:\n\n${linhas.join("\n")}\n\nTotal estimado no site: ${brl(total)}\n\nPodem confirmar disponibilidade e valores?`;
    abrirWhats(msg);
  });

  /* ---------------- Toast ---------------- */
  let tTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(tTimer);
    tTimer = setTimeout(() => t.classList.remove("is-show"), 2200);
  }

  /* ---------------- Eventos ---------------- */
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-add],[data-inc],[data-dec],[data-tipo],[data-pcampo],[data-cat-filter],[data-cat]");
    if (!el) return;
    if (el.dataset.add) return add(el.dataset.add);
    if (el.dataset.inc) return setQty(el.dataset.inc, 1);
    if (el.dataset.dec) return setQty(el.dataset.dec, -1);
    if (el.dataset.tipo) { state.tipo = el.dataset.tipo; renderFiltrosPeixes(); return renderPeixes(); }
    if (el.dataset.pcampo) { state.planta[el.dataset.pcampo] = el.dataset.pvalor; renderFiltrosPlantas(); return renderPlantas(); }
    if (el.dataset.catFilter) { state.cat = el.dataset.catFilter; renderFiltrosProdutos(); return renderProdutos(); }
    if (el.dataset.cat) { state.cat = el.dataset.cat; renderFiltrosProdutos(); renderProdutos(); closeMenu(); }
  });

  $("#abrirCarrinho").addEventListener("click", () => openCart(true));
  $("#fecharCarrinho").addEventListener("click", () => openCart(false));
  $("#overlay").addEventListener("click", () => openCart(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") openCart(false); });

  let bTimer;
  $("#busca").addEventListener("input", (e) => {
    clearTimeout(bTimer);
    bTimer = setTimeout(() => {
      state.busca = e.target.value.trim();
      renderPeixes(); renderPlantas(); renderProdutos();
    }, 150);
  });
  $("#busca").addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const alvo = PEIXES.some((p) => match(`${p.nome} ${p.sci}`)) ? "#peixes"
      : PLANTAS.some((p) => match(`${p.nome} ${p.sci}`)) ? "#plantas" : "#produtos";
    $(alvo).scrollIntoView();
  });

  const nav = $("#nav"), tg = $("#menuToggle");
  function closeMenu() { nav.classList.remove("is-open"); tg.setAttribute("aria-expanded", "false"); }
  tg.addEventListener("click", () => {
    const o = nav.classList.toggle("is-open");
    tg.setAttribute("aria-expanded", o);
  });
  $$(".nav a").forEach((a) => a.addEventListener("click", closeMenu));

  $$(".js-whats").forEach((a) => {
    const msg = a.dataset.msg || "Olá! Vim pelo site e gostaria de mais informações.";
    a.href = whatsUrl(msg);
    if (!temNumero && a.dataset.msg) a.addEventListener("click", (e) => { e.preventDefault(); abrirWhats(msg); });
  });

  /* ---------------- Vídeos (miniatura leve, carrega o player ao clicar) ---------------- */
  $("#gradeVideos").innerHTML = VIDEOS.map((v) => `
    <article class="video">
      <div class="video__thumb"><button data-video="${esc(v.id)}" data-titulo="${esc(v.titulo)}" aria-label="Assistir: ${esc(v.titulo)}"><img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy"><span class="video__play">▶</span></button></div>
      <strong>${esc(v.titulo)}</strong>
    </article>`).join("");
  $("#gradeVideos").addEventListener("click", (e) => {
    const b = e.target.closest("[data-video]");
    if (!b) return;
    b.parentElement.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.video)}?autoplay=1" title="${esc(b.dataset.titulo)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  });
  $("#ano").textContent = new Date().getFullYear();

  /* ---------------- Hero: bolhas e cardume ---------------- */
  const bolhas = $("#bolhas");
  for (let i = 0; i < 22; i++) {
    const b = document.createElement("span");
    const s = 4 + Math.random() * 14;
    Object.assign(b.style, { width: s + "px", height: s + "px", left: Math.random() * 100 + "%", animationDuration: 6 + Math.random() * 10 + "s", animationDelay: -Math.random() * 12 + "s" });
    bolhas.appendChild(b);
  }
  const cardume = $("#cardume");
  const nadadores = ["cardinal", "palhaco", "guppy-blue", "oranda", "acara-bandeira", "cirurgiao", "neon", "mandarim"];
  nadadores.forEach((id, i) => {
    const p = PEIXES.find((x) => x.id === id);
    const d = document.createElement("div");
    const rev = i % 2 === 1;
    d.className = "swim" + (rev ? " rev" : "");
    const w = 60 + Math.random() * 70;
    Object.assign(d.style, { top: 8 + ((i * 11) % 60) + "%", width: w + "px", animationDuration: 18 + Math.random() * 16 + "s", animationDelay: -Math.random() * 30 + "s" });
    // As ilustrações olham para a esquerda: quem nada para a direita é espelhado
    d.innerHTML = `<div style="transform:${rev ? "none" : "scaleX(-1)"}">${fishSVG(p, "")}</div>`;
    cardume.appendChild(d);
  });

  /* ---------------- Init ---------------- */
  renderFiltrosPeixes();
  renderFiltrosProdutos();
  renderFiltrosPlantas();
  renderPeixes();
  renderPlantas();
  renderProdutos();
  renderCart();
})();
