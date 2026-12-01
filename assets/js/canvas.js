/* buatkode · Kanvas Pemrograman — the interactive canvas.
   Everything stays in this browser (localStorage). Students can save the canvas as a
   .json file, open it again, or print it / save it as a PDF in the paper canvas layout.
   No code is run in the browser: the student traces the code by hand. */
(function () {
  "use strict";

  const { t, apply, lang } = window.I18N;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const KEY = "kanvas.v1";
  const TYPES = ["int", "float", "str", "bool", "list", "other"];

  /* ================= state ================= */
  function blank() {
    return {
      v: 1,
      meta: { nama: "", nim: "", kelas: "", tanggal: "", judul: "", soal: "" },
      understand: { readTwice: false, a: ["", "", "", "", ""] },
      inputs: [{ name: "", type: "int", desc: "" }],
      temps: [],
      outputs: [{ name: "", type: "int", desc: "" }],
      pseudo: "",
      flow: [{ kind: "start", text: lang === "en" ? "Start" : "Mulai", jump: "" }],
      code: "",
      trace: { vars: ["", "", "", "", ""], rows: emptyRows(8, 5), testCase: "", expected: "", actual: "", match: "" },
      reflect: { a: ["", "", "", ""] }
    };
  }
  function emptyRows(n, nv) { return Array.from({ length: n }, () => Array(nv + 2).fill("")); }

  // merge a loaded object over a blank canvas, so older or partial files still open
  function normalise(o) {
    const b = blank();
    if (!o || typeof o !== "object") return b;
    const s = Object.assign(b, JSON.parse(JSON.stringify(o)));
    s.meta = Object.assign(blank().meta, s.meta);
    s.understand = Object.assign(blank().understand, s.understand);
    s.reflect = Object.assign(blank().reflect, s.reflect);
    s.trace = Object.assign(blank().trace, s.trace);
    ["inputs", "temps", "outputs", "flow"].forEach((k) => { if (!Array.isArray(s[k])) s[k] = blank()[k]; });
    const nv = s.trace.vars.length;
    s.trace.rows = (s.trace.rows || []).map((r) => { const x = r.slice(0, nv + 2); while (x.length < nv + 2) x.push(""); return x; });
    if (!s.trace.rows.length) s.trace.rows = emptyRows(8, nv);
    return s;
  }

  let S;
  try { S = normalise(JSON.parse(localStorage.getItem(KEY))); } catch (e) { S = blank(); }

  let saveTimer = null;
  function save() {
    const el = $("#save-state");
    el.textContent = t("saving");
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(S)); el.textContent = t("saved"); }
      catch (e) { el.textContent = t("notSaved"); }
    }, 350);
  }

  const getPath = (p) => p.split(".").reduce((o, k) => (o == null ? o : o[k]), S);
  function setPath(p, v) {
    const ks = p.split("."), last = ks.pop();
    const o = ks.reduce((x, k) => x[k], S);
    o[last] = v;
  }

  /* ================= cubes (same drawing as the buatkode home page) ================= */
  const PAL = { blue: ["#5b8def", "#2b5fd9", "#1a44b8"], amber: ["#ffd166", "#f5b731", "#d99a12"], pale: ["#f4f8ff", "#d6e3fb", "#b9cdf3"] };
  function cube(x, y, a, pal, op = 1) {
    const [tp, l, r] = PAL[pal];
    const p = (pts) => pts.map((q) => q.join(",")).join(" ");
    return `<g opacity="${op}">
      <polygon points="${p([[x + a, y], [x + 2 * a, y + a / 2], [x + a, y + a], [x, y + a / 2]])}" fill="${tp}" stroke="#fff" stroke-width=".8"/>
      <polygon points="${p([[x, y + a / 2], [x + a, y + a], [x + a, y + 2 * a], [x, y + 1.5 * a]])}" fill="${l}" stroke="#fff" stroke-width=".8"/>
      <polygon points="${p([[x + a, y + a], [x + 2 * a, y + a / 2], [x + 2 * a, y + 1.5 * a], [x + a, y + 2 * a]])}" fill="${r}" stroke="#fff" stroke-width=".8"/>
    </g>`;
  }
  function renderHero() {
    let s = "";
    // a staircase of five steps, one per canvas section; the last one is amber
    for (let col = 0; col < 5; col++) for (let r = 0; r <= col; r++) s += cube(10 + col * 46, 236 - r * 27 - col * 5 + col * 0, 23, r === col && col === 4 ? "amber" : (col + r) % 3 ? "blue" : "pale");
    s += cube(20, 30, 14, "pale") + cube(400, 236, 16, "pale") + cube(340, 256, 12, "amber", 0.85);
    const steps = t("heroSteps").map((x, i) => `<li><span class="num">${i + 1}</span>${esc(x)}</li>`).join("");
    $("#hero-art").innerHTML = `<svg class="cubes" viewBox="0 0 460 300">${s}</svg>
      <div class="plan-card"><div class="pc-title">${t("heroCardTitle")}</div><ol>${steps}</ol><div class="pc-foot">${esc(t("heroCardFoot"))}</div></div>`;
  }
  function renderWhy() {
    $("#why-grid").innerHTML = t("why").map(([icon, h, p]) =>
      `<div class="card analogy"><div class="icon" aria-hidden="true">${icon}</div><div><h3>${esc(h)}</h3><p>${esc(p)}</p></div></div>`).join("");
  }

  /* ================= simple bindings ================= */
  function fillBindings() {
    $$("[data-bind]").forEach((el) => {
      const v = getPath(el.dataset.bind);
      if (el.type === "checkbox") el.checked = !!v;
      else if (el.type === "radio") el.checked = v === el.value;
      else el.value = v == null ? "" : v;
    });
  }

  /* ================= question / answer tables ================= */
  function renderQA(boxId, qs, path) {
    $(boxId).innerHTML = `<div class="qa-head"><span>${t("pQ")}</span><span>${t("pA")}</span></div>` +
      qs.map(([q, hint], i) => `
      <div class="qa-row">
        <label class="qa-q" for="${path}-${i}"><b>${esc(q)}</b>${hint ? `<i>${esc(hint)}</i>` : ""}</label>
        <textarea id="${path}-${i}" rows="3" data-bind="${path}.a.${i}"></textarea>
      </div>`).join("");
  }

  /* ================= variable lists ================= */
  function renderVarList(key) {
    const box = $(`[data-list="${key}"]`);
    const rows = S[key];
    box.innerHTML = rows.map((v, i) => `
      <div class="var-row">
        <div class="vr-top">
          <input class="mono vname" aria-label="${t("varName")}" placeholder="${t("varName")}" value="${esc(v.name)}" data-vl="${key}" data-vi="${i}" data-vf="name" spellcheck="false" autocapitalize="off">
          <select aria-label="type" data-vl="${key}" data-vi="${i}" data-vf="type">${TYPES.map((ty) => `<option value="${ty}"${v.type === ty ? " selected" : ""}>${ty === "other" ? t("typeOther") : ty}</option>`).join("")}</select>
          <button type="button" class="x" title="${t("remove")}" aria-label="${t("remove")}" data-vdel="${key}" data-vi="${i}">×</button>
        </div>
        <input class="vdesc" placeholder="${t("varDesc")}" aria-label="${t("varDesc")}" value="${esc(v.desc)}" data-vl="${key}" data-vi="${i}" data-vf="desc">
      </div>`).join("");
  }
  const allVars = () => ["inputs", "temps", "outputs"].flatMap((k) => S[k].map((v) => v.name.trim()).filter(Boolean));

  /* ================= editors with line numbers and highlighting ================= */
  const PY_KW = /^(if|elif|else|for|while|in|def|return|and|or|not|is|True|False|None|break|continue|import|from|as|pass|lambda|try|except|finally|with|global|class)$/;
  const PY_FN = /^(print|input|int|float|str|len|range|round|abs|max|min|sum|list|tuple|bool|type|sorted|enumerate|append)$/;
  const PS_KW = /^(MULAI|SELESAI|BACA|INPUT|MASUKKAN|TAMPILKAN|CETAK|TULIS|OUTPUT|JIKA|MAKA|SELAIN|ITU|AKHIR|SELAMA|LAKUKAN|UNTUK|HINGGA|SAMPAI|ULANGI|HITUNG|DAN|ATAU|TIDAK|START|BEGIN|END|STOP|READ|DISPLAY|PRINT|IF|THEN|ELSE|ELSEIF|ENDIF|WHILE|ENDWHILE|DO|FOR|ENDFOR|TO|STEP|REPEAT|UNTIL|COMPUTE|SET|AND|OR|NOT|RETURN|KEMBALIKAN)$/;
  function highlight(src, kind) {
    const re = kind === "python"
      ? /(#[^\n]*)|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g
      : /(\/\/[^\n]*|#[^\n]*)|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|(←|<-|→)/g;
    let out = "", last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      last = re.lastIndex;
      const w = m[0];
      if (m[1]) out += `<span class="tok-com">${esc(w)}</span>`;
      else if (m[2]) out += `<span class="tok-str">${esc(w)}</span>`;
      else if (m[3]) out += `<span class="tok-num">${esc(w)}</span>`;
      else if (m[4]) {
        if (kind === "python") {
          const next = src.slice(last).match(/^\s*\(/);
          out += PY_KW.test(w) ? `<span class="tok-kw">${w}</span>` : PY_FN.test(w) && next ? `<span class="tok-fn">${w}</span>` : esc(w);
        } else out += PS_KW.test(w) ? `<span class="tok-kw">${w}</span>` : esc(w);
      } else out += `<span class="tok-pp">${esc(w)}</span>`;
    }
    return out + esc(src.slice(last));
  }

  const editors = {};
  function makeEditor(host) {
    const key = host.dataset.editor, kind = host.dataset.lang;
    const fname = kind === "python" ? "solusi.py" : "pseudocode.txt";
    host.innerHTML = `
      <div class="ed-head"><span class="fname">${fname}</span><span class="ed-count"></span><button type="button" class="ed-copy">${lang === "en" ? "Copy" : "Salin"}</button></div>
      <div class="ed-body"><div class="ed-gutter" aria-hidden="true"></div>
        <div class="ed-area"><div class="ed-inner"><pre class="ed-hl" aria-hidden="true"></pre>
          <textarea spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" aria-label="${key}" placeholder="${esc(kind === "python" ? t("codePh") : t("pseudoPh"))}"></textarea></div></div></div>`;
    const ta = $("textarea", host), hl = $(".ed-hl", host), gut = $(".ed-gutter", host), cnt = $(".ed-count", host);
    function paint() {
      const v = ta.value;
      hl.innerHTML = highlight(v, kind) + "\n ";
      const n = Math.max(v.split("\n").length, kind === "python" ? 12 : 8);
      gut.innerHTML = Array.from({ length: n }, (_, i) => `<span>${i + 1}</span>`).join("");
      host.style.setProperty("--rows", n);
      const lines = v.split("\n").filter((l) => l.trim()).length;
      cnt.textContent = lines ? `${lines} ${lang === "en" ? (lines === 1 ? "line" : "lines") : "baris"}` : "";
    }
    ta.value = S[key] || "";
    paint();
    ta.addEventListener("input", () => { S[key] = ta.value; paint(); changed(); });
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Tab" && !e.shiftKey && !e.altKey && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        const a = ta.selectionStart, b = ta.selectionEnd;
        ta.setRangeText("    ", a, b, "end");
        ta.dispatchEvent(new Event("input"));
      } else if (e.key === "Enter" && !e.shiftKey && !e.altKey && !e.metaKey && !e.ctrlKey) {
        // keep the indent of the current line, and indent after a line ending with ':'
        const a = ta.selectionStart, before = ta.value.slice(0, a);
        const line = before.slice(before.lastIndexOf("\n") + 1);
        let ind = (line.match(/^\s*/) || [""])[0];
        if (/:\s*$/.test(line) || (kind !== "python" && /\b(MAKA|THEN|LAKUKAN|DO|SELAIN ITU|ELSE)\s*$/.test(line))) ind += "    ";
        e.preventDefault();
        ta.setRangeText("\n" + ind, a, ta.selectionEnd, "end");
        ta.dispatchEvent(new Event("input"));
      }
    });
    $(".ed-copy", host).addEventListener("click", (e) => {
      navigator.clipboard && navigator.clipboard.writeText(ta.value).then(() => {
        e.target.textContent = lang === "en" ? "Copied" : "Tersalin";
        setTimeout(() => { e.target.textContent = lang === "en" ? "Copy" : "Salin"; }, 1200);
      });
    });
    editors[key] = { set(v) { ta.value = v || ""; paint(); } };
  }

  /* ================= flowchart ================= */
  function renderFlowRows() {
    const n = S.flow.length;
    const opts = (i, cur) => {
      const kind = S.flow[i].kind;
      let o = `<option value="">${kind === "dec" ? t("jumpNo", { n: "…" }) : t("noJump")}</option>`;
      for (let j = 0; j < n; j++) if (j !== i) o += `<option value="${j + 1}"${String(cur) === String(j + 1) ? " selected" : ""}>${kind === "dec" ? t("jumpNo", { n: j + 1 }) : t("jumpTo", { n: j + 1 })}</option>`;
      return o;
    };
    $("#flow-rows").innerHTML = n ? S.flow.map((f, i) => `
      <li class="flow-row k-${f.kind}">
        <span class="num">${i + 1}</span>
        <select aria-label="kind" data-ff="kind" data-fi="${i}">${Object.entries(t("kinds")).map(([k, l]) => `<option value="${k}"${f.kind === k ? " selected" : ""}>${l}</option>`).join("")}</select>
        <input class="mono" placeholder="${t("flowText")}" aria-label="${t("flowText")}" value="${esc(f.text)}" data-ff="text" data-fi="${i}" spellcheck="false">
        <select class="jump" aria-label="jump" data-ff="jump" data-fi="${i}">${opts(i, f.jump)}</select>
        <span class="row-btns">
          <button type="button" class="x" title="${t("up")}" aria-label="${t("up")}" data-fmove="-1" data-fi="${i}"${i === 0 ? " disabled" : ""}>↑</button>
          <button type="button" class="x" title="${t("down")}" aria-label="${t("down")}" data-fmove="1" data-fi="${i}"${i === n - 1 ? " disabled" : ""}>↓</button>
          <button type="button" class="x" title="${t("remove")}" aria-label="${t("remove")}" data-fdel="${i}">×</button>
        </span>
      </li>`).join("") : `<li class="empty-note">${t("flowEmpty")}</li>`;
  }

  function wrapText(s, max) {
    const words = String(s || "").split(/\s+/).filter(Boolean);
    const lines = [];
    let cur = "";
    words.forEach((w) => {
      if (!cur) cur = w;
      else if ((cur + " " + w).length <= max) cur += " " + w;
      else { lines.push(cur); cur = w; }
    });
    if (cur) lines.push(cur);
    if (!lines.length) lines.push("");
    if (lines.length > 3) { lines.length = 3; lines[2] = lines[2].replace(/.{0,2}$/, "…"); }
    return lines.map((l) => (l.length > max + 6 ? l.slice(0, max + 5) + "…" : l));
  }

  function flowSVG(flow) {
    const W = 200, WD = 220, GAP = 34, LANE = 16;
    const nodes = flow.map((f) => {
      const lines = wrapText(f.text, f.kind === "dec" ? 20 : 26);
      const h = f.kind === "dec" ? 36 + lines.length * 15 : Math.max(40, 18 + lines.length * 15);
      return { ...f, lines, h, w: f.kind === "dec" ? WD : W };
    });
    const target = (f, i) => { const k = parseInt(f.jump, 10); return k >= 1 && k <= nodes.length && k - 1 !== i ? k - 1 : -1; };
    const decs = nodes.map((f, i) => (f.kind === "dec" ? i : -1)).filter((i) => i >= 0);
    const jumps = nodes.map((f, i) => (f.kind !== "dec" && target(f, i) >= 0 ? i : -1)).filter((i) => i >= 0);
    const leftPad = 22 + jumps.length * LANE + (jumps.length ? 10 : 0);
    const rightPad = 40 + decs.length * LANE;
    const cx = leftPad + WD / 2;
    const width = leftPad + WD + rightPad;
    let y = 20;
    nodes.forEach((n) => { n.top = y; n.cy = y + n.h / 2; n.bot = y + n.h; y += n.h + GAP; });
    const height = Math.max(80, y - GAP + 14);
    const C = { ink: "#0f1b3d", blue: "#1f5fe0", mid: "#9fbcf6", amber: "#d99a12", amberSoft: "#fff4d6", blueSoft: "#e3ecff", line: "#566484" };
    const font = `font-family="Plus Jakarta Sans, system-ui, sans-serif"`;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Flowchart">
      <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${C.line}"/></marker></defs>
      <rect width="100%" height="100%" fill="#ffffff"/>`;
    // arrows first, so shapes sit on top
    const halfAt = (n) => (n.kind === "io" ? n.w / 2 - 7 : n.w / 2);
    nodes.forEach((n, i) => {
      const tg = target(n, i);
      const isLast = i === nodes.length - 1;
      const goesDown = !isLast && !(n.kind !== "dec" && tg >= 0);
      if (goesDown) {
        s += `<line x1="${cx}" y1="${n.bot}" x2="${cx}" y2="${nodes[i + 1].top - 1}" stroke="${C.line}" stroke-width="1.6" marker-end="url(#ah)"/>`;
        if (n.kind === "dec") s += `<text x="${cx + 6}" y="${n.bot + 15}" ${font} font-size="11" font-weight="700" fill="${C.blue}">${t("yes")}</text>`;
      }
      if (n.kind === "dec") {
        const lx = cx + WD / 2 + 26 + decs.indexOf(i) * LANE;
        const x0 = cx + n.w / 2;
        s += `<text x="${x0 + 4}" y="${n.cy - 6}" ${font} font-size="11" font-weight="700" fill="${C.amber}">${t("no")}</text>`;
        if (tg >= 0) {
          const m = nodes[tg], ty = m.cy + (tg < i ? -6 : 6);
          s += `<polyline points="${x0},${n.cy} ${lx},${n.cy} ${lx},${ty} ${cx + halfAt(m) + 1},${ty}" fill="none" stroke="${C.line}" stroke-width="1.6" marker-end="url(#ah)"/>`;
        } else {
          s += `<line x1="${x0}" y1="${n.cy}" x2="${lx}" y2="${n.cy}" stroke="${C.line}" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#ah)"/>`;
          s += `<text x="${lx - 6}" y="${n.cy + 16}" ${font} font-size="13" font-weight="700" fill="${C.amber}">?</text>`;
        }
      } else if (tg >= 0) {
        const lx = leftPad - 14 - jumps.indexOf(i) * LANE;
        const m = nodes[tg], x0 = cx - halfAt(n), ty = m.cy + (tg < i ? -6 : 6);
        s += `<polyline points="${x0},${n.cy} ${lx},${n.cy} ${lx},${ty} ${cx - halfAt(m) - 1},${ty}" fill="none" stroke="${C.line}" stroke-width="1.6" marker-end="url(#ah)"/>`;
      }
    });
    nodes.forEach((n, i) => {
      const L = cx - n.w / 2, R = cx + n.w / 2;
      if (n.kind === "start") s += `<rect x="${L}" y="${n.top}" width="${n.w}" height="${n.h}" rx="${n.h / 2}" fill="${C.amberSoft}" stroke="${C.amber}" stroke-width="2"/>`;
      else if (n.kind === "io") s += `<polygon points="${L + 14},${n.top} ${R},${n.top} ${R - 14},${n.bot} ${L},${n.bot}" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2"/>`;
      else if (n.kind === "dec") s += `<polygon points="${cx},${n.top} ${R},${n.cy} ${cx},${n.bot} ${L},${n.cy}" fill="#ffffff" stroke="${C.amber}" stroke-width="2"/>`;
      else s += `<rect x="${L}" y="${n.top}" width="${n.w}" height="${n.h}" rx="5" fill="#ffffff" stroke="${C.ink}" stroke-width="1.6"/>`;
      const y0 = n.cy - ((n.lines.length - 1) * 15) / 2 + 4.5;
      n.lines.forEach((l, k) => { s += `<text x="${cx}" y="${y0 + k * 15}" text-anchor="middle" ${font} font-size="12.5" font-weight="600" fill="${C.ink}">${esc(l)}</text>`; });
      const bx = (n.kind === "dec" ? cx - WD / 2 + 20 : L) - 10, by = n.top - 9;
      s += `<g><rect x="${bx}" y="${by}" width="20" height="18" rx="5" fill="${C.amberSoft}" stroke="${C.amber}" stroke-width="1.2"/><text x="${bx + 10}" y="${by + 13}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#7a5200">${i + 1}</text></g>`;
    });
    return s + "</svg>";
  }
  function renderFlowView() {
    const v = $("#flow-view");
    v.innerHTML = S.flow.length ? flowSVG(S.flow) : "";
  }

  // pseudocode → flowchart steps, following IF/ELSE and WHILE blocks by indentation or end markers
  function parsePseudo(src) {
    const raw = src.split("\n").map((l) => l.replace(/\t/g, "    ")).filter((l) => l.trim());
    const lines = raw.map((l) => ({ ind: l.match(/^ */)[0].length, txt: l.trim().replace(/^\d+[.)]\s*/, "") }));
    const U = (s) => s.toUpperCase();
    const isElse = (s) => /^(SELAIN ITU|SELAINNYA|ELSE|LAINNYA)\b:?$/i.test(s.trim());
    const isEnd = (s) => /^(AKHIR(\s+(JIKA|SELAMA|UNTUK|ULANGI))?|ENDIF|END\s*IF|ENDWHILE|END\s*WHILE|ENDFOR|END\s*FOR|\})$/i.test(s.trim());
    const isIf = (s) => /^(JIKA|IF|KALAU|APABILA)\b/i.test(s);
    const isLoop = (s) => /^(SELAMA|WHILE|UNTUK|FOR|ULANGI)\b/i.test(s);
    const cond = (s) => s.replace(/<-/g, "←").replace(/^(JIKA|IF|KALAU|APABILA|SELAMA|WHILE|UNTUK|FOR|ULANGI)\s*/i, "").replace(/\s*(MAKA|THEN|LAKUKAN|DO)?\s*:?\s*$/i, "").trim() + " ?";
    const titled = (s) => s.replace(/^([A-Za-z]+)/, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase());

    let i = 0;
    function block(hInd, stopAtMarkers) {
      const items = [];
      while (i < lines.length) {
        const ln = lines[i];
        if (stopAtMarkers && (isElse(ln.txt) || isEnd(ln.txt))) break;
        if (hInd !== null && ln.ind <= hInd && !stopAtMarkers) break;
        i++;
        if (isEnd(ln.txt) || isElse(ln.txt)) continue; // stray marker
        if (isIf(ln.txt) || isLoop(ln.txt)) {
          const h = ln.ind;
          const indented = i < lines.length && lines[i].ind > h;
          const node = { type: isIf(ln.txt) ? "if" : "loop", cond: cond(ln.txt), body: [], other: [] };
          node.body = indented ? block(h, false) : block(null, true);
          if (i < lines.length && isElse(lines[i].txt) && (lines[i].ind === h || !indented) && node.type === "if") {
            i++;
            const ind2 = i < lines.length && lines[i].ind > h;
            node.other = ind2 ? block(h, false) : block(null, true);
          }
          if (i < lines.length && isEnd(lines[i].txt)) i++;
          items.push(node);
        } else {
          const u = U(ln.txt);
          let kind = "proc";
          if (/^(MULAI|START|BEGIN|SELESAI|END|STOP|BERHENTI)$/.test(u)) kind = "start";
          else if (/^(BACA|INPUT|MASUKKAN|READ|GET|TAMPILKAN|CETAK|TULIS|OUTPUT|PRINT|DISPLAY|SHOW)\b/.test(u)) kind = "io";
          const txt = ln.txt.replace(/<-/g, "←");
          items.push({ type: "simple", kind, text: kind === "proc" ? txt.replace(/^(HITUNG|COMPUTE|SET)\s+/i, "") : titled(txt) });
        }
      }
      return items;
    }
    const tree = block(null, false);

    const steps = [], fix = [];
    const lastFree = (from) => { const n = steps[steps.length - 1]; return steps.length > from && n && n.kind !== "dec" && !n.jumpRef ? n : null; };
    function emit(items) {
      items.forEach((it) => {
        if (it.type === "simple") { steps.push({ kind: it.kind, text: it.text, jump: "" }); return; }
        const d = { kind: "dec", text: it.cond, jump: "" };
        steps.push(d);
        const start = steps.length;
        emit(it.body);
        if (it.type === "loop") {
          const last = lastFree(start - 1);
          if (last && last !== d) last.jumpRef = d;
          fix.push([d, steps.length]);
        } else if (it.other.length) {
          const last = lastFree(start - 1);
          fix.push([d, steps.length]);
          emit(it.other);
          if (last && last !== d) fix.push([last, steps.length]);
        } else fix.push([d, steps.length]);
      });
    }
    emit(tree);
    const START = lang === "en" ? "Start" : "Mulai", END = lang === "en" ? "End" : "Selesai";
    let offset = 0;
    if (!steps.length || steps[0].kind !== "start") { steps.unshift({ kind: "start", text: START, jump: "" }); offset = 1; }
    const needEnd = steps[steps.length - 1].kind !== "start" || steps.length === 1;
    if (needEnd) steps.push({ kind: "start", text: END, jump: "" });
    fix.forEach(([node, idx]) => { const k = idx + offset; if (k < steps.length) node.jump = String(k + 1); });
    steps.forEach((n) => { if (n.jumpRef) { n.jump = String(steps.indexOf(n.jumpRef) + 1); delete n.jumpRef; } });
    return steps;
  }

  /* ================= trace table ================= */
  function renderTrace() {
    const tr = S.trace, nv = tr.vars.length;
    const head = `<thead><tr><th class="c-step">${t("tStep")}</th>${tr.vars.map((v, j) => `
      <th><div class="th-var"><span>${t("tVar")}:</span><button type="button" class="x tiny" title="${t("removeCol")}" aria-label="${t("removeCol")}" data-tcdel="${j}">×</button></div>
      <input class="mono" placeholder="${t("tVarPh")}" aria-label="${t("tVar")} ${j + 1}" value="${esc(v)}" data-tv="${j}" spellcheck="false"></th>`).join("")}
      <th>${t("tOut")}</th><th class="c-x"></th></tr></thead>`;
    const body = tr.rows.map((r, i) => `<tr>${r.map((c, j) => `<td><input class="mono" value="${esc(c)}" data-tr="${i}" data-tc="${j}" aria-label="${j === 0 ? t("tStep") : j === nv + 1 ? t("tOut") : (tr.vars[j - 1] || t("tVar"))} ${i + 1}" spellcheck="false"></td>`).join("")}
      <td class="c-x"><button type="button" class="x tiny" title="${t("removeRow")}" aria-label="${t("removeRow")}" data-trdel="${i}">×</button></td></tr>`).join("");
    $("#trace-table").innerHTML = head + `<tbody>${body}</tbody>`;
  }

  /* ================= derived views: status, checks, mirrors ================= */
  const filled = (s) => !!String(s || "").trim();
  function sectionPct() {
    const m = S.meta, tr = S.trace;
    const frac = (arr) => Math.round((arr.filter(Boolean).length / arr.length) * 100);
    return [
      frac([m.nama, m.nim, m.kelas, m.tanggal, m.judul, m.soal].map(filled)),
      frac([S.understand.readTwice, ...S.understand.a.map(filled)]),
      frac([S.inputs.some((v) => filled(v.name)), S.outputs.some((v) => filled(v.name)), S.pseudo.split("\n").filter(filled).length >= 2, S.flow.filter((f) => filled(f.text)).length >= 3]),
      frac([S.code.split("\n").filter(filled).length >= 1]),
      frac([tr.vars.some(filled), tr.rows.some((r) => r.slice(1).some(filled)), filled(tr.testCase), filled(tr.expected), filled(tr.actual), !!tr.match]),
      frac(S.reflect.a.map(filled))
    ];
  }
  function renderStatus() {
    const p = sectionPct();
    const names = t("stageNames");
    $("#stage-nav").innerHTML = names.map((nm, i) => {
      const cls = p[i] >= 100 ? "done" : p[i] > 0 ? "part" : "";
      return `<a href="#s${i}" class="stage-link ${cls}" data-sec="${i}" title="${esc(p[i] >= 100 ? t("statusDone") : p[i] ? t("statusPart", { p: p[i] }) : t("statusEmpty"))}"><span class="sn">${p[i] >= 100 ? "✓" : i}</span><span class="sl">${esc(nm)}</span><i style="--p:${p[i]}%"></i></a>`;
    }).join("");
    markCurrent();
    $$("[data-status]").forEach((el) => {
      const v = p[+el.dataset.status];
      el.className = "sec-status " + (v >= 100 ? "done" : v ? "part" : "");
      el.textContent = v >= 100 ? t("statusDone") : v ? t("statusPart", { p: v }) : t("statusEmpty");
    });
    const late = [1, 2].filter((k) => p[k] < 50);
    const note = $("#order-note-3");
    note.hidden = !late.length;
    if (late.length) note.innerHTML = `<span class="num">!</span>${esc(t("orderNote", { list: late.join(lang === "en" ? " and " : " dan ") }))}`;
  }
  let currentSec = 0;
  function markCurrent() { $$(".stage-link").forEach((a) => a.classList.toggle("current", +a.dataset.sec === currentSec)); }

  function renderConsistency() {
    $("#pseudo-mirror").innerHTML = filled(S.pseudo) ? highlight(S.pseudo, "pseudo") : `<span class="muted">${t("noPseudo")}</span>`;
    const names = [...new Set(allVars())];
    const has = (txt, w) => new RegExp(`(^|[^A-Za-z0-9_])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^A-Za-z0-9_]|$)`).test(txt);
    const ok = (b) => `<span class="ck ${b ? "y" : "n"}">${b ? "✓" : "✗"}</span>`;
    let h = "";
    if (!names.length) h = `<p class="muted small-p">${t("cNoVars")}</p>`;
    else {
      h = `<table class="ck-table"><thead><tr><th></th><th>${t("cInPseudo")}</th><th>${t("cInCode")}</th></tr></thead><tbody>` +
        names.map((n) => `<tr><td><code>${esc(n)}</code></td><td>${ok(has(S.pseudo, n))}</td><td>${ok(has(S.code, n))}</td></tr>`).join("") + "</tbody></table>";
    }
    const codeL = S.code.split("\n").filter(filled).length, psL = S.pseudo.split("\n").filter(filled).length;
    h += `<ul class="ck-list">
      ${S.inputs.some((v) => filled(v.name)) ? `<li>${ok(/\binput\s*\(/.test(S.code))} ${t("cInputRead")}</li>` : ""}
      ${S.outputs.some((v) => filled(v.name)) ? `<li>${ok(/\bprint\s*\(/.test(S.code))} ${t("cOutputPrint")}</li>` : ""}
      <li class="muted">${t("cLines", { a: codeL, b: psL })}</li></ul>`;
    $("#consistency").innerHTML = h;
  }

  function renderMatch() {
    const tr = S.trace, box = $("#match-msg");
    const norm = (s) => String(s || "").trim().replace(/\s+/g, " ").toLowerCase();
    if (!filled(tr.expected) || !filled(tr.actual)) { box.hidden = true; return; }
    const same = norm(tr.expected) === norm(tr.actual);
    box.hidden = false;
    box.className = "msg " + (same ? "yes" : "no");
    box.innerHTML = `<span class="num">${same ? "✓" : "!"}</span>${esc(same ? t("matchSame") : tr.match === "yes" ? t("matchSaysYes") : t("matchDiff"))}`;
  }

  let flowTimer = null;
  function changed(opts = {}) {
    save();
    renderStatus();
    renderConsistency();
    renderMatch();
    if (opts.flow) { clearTimeout(flowTimer); flowTimer = setTimeout(renderFlowView, 120); }
  }

  function renderAll() {
    fillBindings();
    ["inputs", "temps", "outputs"].forEach(renderVarList);
    renderFlowRows(); renderFlowView();
    renderTrace();
    Object.keys(editors).forEach((k) => editors[k].set(S[k]));
    renderStatus(); renderConsistency(); renderMatch();
  }

  /* ================= events ================= */
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (el.dataset.bind && el.type !== "radio" && el.type !== "checkbox") { setPath(el.dataset.bind, el.value); changed(); }
    else if (el.dataset.vl) { S[el.dataset.vl][+el.dataset.vi][el.dataset.vf] = el.value; changed(); }
    else if (el.dataset.ff === "text") { S.flow[+el.dataset.fi].text = el.value; changed({ flow: true }); }
    else if (el.dataset.tv !== undefined) { S.trace.vars[+el.dataset.tv] = el.value; changed(); }
    else if (el.dataset.tr !== undefined) { S.trace.rows[+el.dataset.tr][+el.dataset.tc] = el.value; changed(); }
  });
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset.bind && el.type === "checkbox") { setPath(el.dataset.bind, el.checked); changed(); }
    else if (el.dataset.bind && el.type === "radio") { setPath(el.dataset.bind, el.value); changed(); }
    else if (el.dataset.vl && el.dataset.vf === "type") { S[el.dataset.vl][+el.dataset.vi].type = el.value; changed(); }
    else if (el.dataset.ff === "kind" || el.dataset.ff === "jump") {
      S.flow[+el.dataset.fi][el.dataset.ff] = el.value;
      renderFlowRows(); renderFlowView(); changed();
      const back = $(`[data-ff="${el.dataset.ff}"][data-fi="${el.dataset.fi}"]`); back && back.focus();
    }
  });
  // Enter in the last trace cell of a row adds a row; arrow keys move between cells
  document.addEventListener("keydown", (e) => {
    const el = e.target;
    if (el.dataset.tr === undefined) return;
    const r = +el.dataset.tr, c = +el.dataset.tc;
    const go = (rr, cc) => { const n = $(`[data-tr="${rr}"][data-tc="${cc}"]`); if (n) { e.preventDefault(); n.focus(); n.select(); } };
    if (e.key === "Enter") {
      if (r === S.trace.rows.length - 1) { S.trace.rows.push(Array(S.trace.vars.length + 2).fill("")); renderTrace(); changed(); }
      go(r + 1, c);
    } else if (e.key === "ArrowDown") go(r + 1, c);
    else if (e.key === "ArrowUp") go(r - 1, c);
  });

  function download(name, text, type) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  const slug = () => {
    const base = [S.meta.nim, S.meta.judul].filter(filled).join("-").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return `${t("fileBase")}${base ? "-" + base : ""}`;
  };

  const actions = {
    example() {
      const hasWork = sectionPct().some((p) => p > 0) && JSON.stringify(S) !== JSON.stringify(blank());
      if (hasWork && !confirm(t("confirmExample"))) return;
      S = normalise(window.KANVAS_EXAMPLE[lang] || window.KANVAS_EXAMPLE.id);
      renderAll(); save();
      $("#s0").scrollIntoView();
      toast(t("exampleLoaded"));
    },
    reset() {
      if (!confirm(t("confirmReset"))) return;
      S = blank(); renderAll(); save();
      $("#s0").scrollIntoView();
    },
    export() { download(`${slug()}.json`, JSON.stringify(S, null, 2), "application/json"); },
    import() { $("#import-file").click(); },
    print() { buildPrint(); window.print(); },
    "flow-add"() {
      S.flow.push({ kind: "proc", text: "", jump: "" });
      renderFlowRows(); renderFlowView(); changed();
      const ins = $$('[data-ff="text"]'); ins.length && ins[ins.length - 1].focus();
    },
    "flow-from-pseudo"() {
      if (!filled(S.pseudo)) { toast(t("pseudoEmpty")); return; }
      const hasFlow = S.flow.filter((f) => filled(f.text)).length > 1;
      if (hasFlow && !confirm(t("confirmFlowReplace"))) return;
      S.flow = parsePseudo(S.pseudo);
      renderFlowRows(); renderFlowView(); changed();
    },
    "flow-svg"() { if (S.flow.length) download(`${slug()}-flowchart.svg`, flowSVG(S.flow), "image/svg+xml"); },
    "trace-add-row"() { S.trace.rows.push(Array(S.trace.vars.length + 2).fill("")); renderTrace(); changed(); },
    "trace-add-col"() {
      const nv = S.trace.vars.length;
      S.trace.vars.push("");
      S.trace.rows.forEach((r) => r.splice(nv + 1, 0, ""));
      renderTrace(); changed();
    },
    "trace-fill-vars"() {
      const names = [...new Set(allVars())];
      if (!names.length) { toast(t("cNoVars")); return; }
      const keep = S.trace.vars.filter(filled);
      const merged = [...new Set([...keep, ...names])];
      const want = Math.max(merged.length, S.trace.vars.length);
      while (S.trace.vars.length < want) { const nv = S.trace.vars.length; S.trace.vars.push(""); S.trace.rows.forEach((r) => r.splice(nv + 1, 0, "")); }
      // write names into empty headers, left to right, without moving existing columns
      const missing = names.filter((n) => !keep.includes(n));
      S.trace.vars = S.trace.vars.map((v) => (filled(v) ? v : missing.shift() || ""));
      renderTrace(); changed();
    }
  };

  document.addEventListener("click", (e) => {
    const b = e.target.closest("button, a");
    if (!b) return;
    if (b.dataset.act && actions[b.dataset.act]) { e.preventDefault(); actions[b.dataset.act](); return; }
    if (b.dataset.add) { S[b.dataset.add].push({ name: "", type: "int", desc: "" }); renderVarList(b.dataset.add); changed(); const ins = $$(`[data-list="${b.dataset.add}"] .vname`); ins[ins.length - 1].focus(); return; }
    if (b.dataset.vdel) { S[b.dataset.vdel].splice(+b.dataset.vi, 1); renderVarList(b.dataset.vdel); changed(); return; }
    if (b.dataset.fdel !== undefined) {
      const i = +b.dataset.fdel;
      S.flow.splice(i, 1);
      // keep jumps pointing at the same steps
      S.flow.forEach((f) => { const k = parseInt(f.jump, 10); if (k === i + 1) f.jump = ""; else if (k > i + 1) f.jump = String(k - 1); });
      renderFlowRows(); renderFlowView(); changed(); return;
    }
    if (b.dataset.fmove) {
      const i = +b.dataset.fi, j = i + +b.dataset.fmove;
      if (j < 0 || j >= S.flow.length) return;
      [S.flow[i], S.flow[j]] = [S.flow[j], S.flow[i]];
      S.flow.forEach((f) => { const k = parseInt(f.jump, 10); if (k === i + 1) f.jump = String(j + 1); else if (k === j + 1) f.jump = String(i + 1); });
      renderFlowRows(); renderFlowView(); changed();
      const btn = $(`[data-fmove="${b.dataset.fmove}"][data-fi="${j}"]`); btn && !btn.disabled && btn.focus();
      return;
    }
    if (b.dataset.trdel !== undefined) { if (S.trace.rows.length > 1) { S.trace.rows.splice(+b.dataset.trdel, 1); renderTrace(); changed(); } return; }
    if (b.dataset.tcdel !== undefined) {
      if (S.trace.vars.length <= 1) return;
      const j = +b.dataset.tcdel;
      S.trace.vars.splice(j, 1);
      S.trace.rows.forEach((r) => r.splice(j + 1, 1));
      renderTrace(); changed(); return;
    }
  });

  $("#import-file").addEventListener("change", (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const o = JSON.parse(rd.result);
        if (!o || typeof o !== "object" || !("meta" in o || "understand" in o)) throw new Error("bad");
        S = normalise(o); renderAll(); save(); $("#s0").scrollIntoView();
      } catch (err) { alert(t("importFail")); }
      e.target.value = "";
    };
    rd.readAsText(f);
  });

  function toast(msg) {
    let el = $("#toast");
    if (!el) { el = document.createElement("div"); el.id = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 4200);
  }

  /* ================= print view: the paper canvas layout ================= */
  function buildPrint() {
    const m = S.meta, tr = S.trace, nv = tr.vars.length;
    const cell = (s) => esc(s).replace(/\n/g, "<br>");
    const qa = (qs, ans) => `<table class="p-tab qa-tab"><thead><tr><th>${t("pQ")}</th><th>${t("pA")}</th></tr></thead><tbody>${qs.map(([q, h], i) => `<tr><td><b>${esc(q)}</b>${h ? `<br><i>${esc(h)}</i>` : ""}</td><td>${cell(ans[i])}</td></tr>`).join("")}</tbody></table>`;
    const vl = (arr) => arr.filter((v) => filled(v.name) || filled(v.desc)).map((v) => `<div class="p-var"><code>${esc(v.name)}</code> <small>${esc(v.type === "other" ? t("typeOther") : v.type)}</small><br>${esc(v.desc)}</div>`).join("") || "&nbsp;";
    const codeLines = S.code.split("\n");
    while (codeLines.length < 12) codeLines.push("");
    const traceRows = tr.rows.filter((r) => r.some(filled));
    while (traceRows.length < 6) traceRows.push(Array(nv + 2).fill(""));
    const ticked = (v) => (tr.match === v ? "☒" : "☐");
    $("#print-view").innerHTML = `
      <div class="p-run">${esc(t("printTitle1"))} | ${lang === "en" ? "Version" : "Versi"} 1.0</div>
      <h1>${esc(t("printTitle1"))}</h1>
      <p class="p-sub"><i>${esc(t("printSub"))}</i></p>
      <table class="p-tab id-tab"><tbody>
        <tr><th>${t("fNama")}</th><td>${esc(m.nama)}</td><th>${t("fNim")}</th><td>${esc(m.nim)}</td></tr>
        <tr><th>${t("fKelas")}</th><td>${esc(m.kelas)}</td><th>${t("fTanggal")}</th><td>${esc(m.tanggal)}</td></tr>
        <tr><th>${t("fJudul")}</th><td colspan="3">${esc(m.judul)}</td></tr>
        ${filled(m.soal) ? `<tr><th>${t("fSoal")}</th><td colspan="3">${cell(m.soal)}</td></tr>` : ""}
      </tbody></table>
      <h2>1. ${esc(t("s1Title"))}</h2><p class="p-sub"><i>${esc(t("s1Intro"))}</i> ${S.understand.readTwice ? "☒" : "☐"} ${esc(t("readTwice"))}</p>
      ${qa(t("q1"), S.understand.a)}
      <h2 class="p-break">2. ${esc(t("s2Title"))}</h2><p class="p-sub"><i>${esc(t("s2Intro"))}</i></p>
      <table class="p-tab ipo-tab"><thead><tr><th>INPUT</th><th>${t("ipoProc")}</th><th>OUTPUT</th></tr></thead>
        <tbody><tr><td>${vl(S.inputs)}</td><td>
          ${S.temps.some((v) => filled(v.name)) ? `<p><b>${esc(t("tempVars"))}</b></p>${vl(S.temps)}` : ""}
          <p><b><u>PSEUDOCODE</u></b></p><pre>${esc(S.pseudo)}</pre>
          <p><b><u>FLOWCHART</u></b></p><div class="p-flow">${S.flow.length ? flowSVG(S.flow) : ""}</div>
        </td><td>${vl(S.outputs)}</td></tr></tbody></table>
      <h2 class="p-break">3. ${esc(t("s3Title"))}</h2><p class="p-sub"><i>${esc(t("s3Intro"))}</i></p>
      <table class="p-tab code-tab"><thead><tr><th colspan="2">${esc(t("pCodeHead"))}</th></tr><tr><th><i>${t("pLine")}</i></th><th><i>${t("pCode")}</i></th></tr></thead>
        <tbody>${codeLines.map((l, i) => `<tr><td>${i + 1}</td><td><pre>${esc(l)}</pre></td></tr>`).join("")}</tbody></table>
      <h2 class="p-break">4. ${lang === "en" ? "Trace the Algorithm" : "Menelusuri Algoritma (<i>Tracing</i>)"}</h2><p class="p-sub"><i>${esc(t("s4Intro"))}</i></p>
      <table class="p-tab trace-tab"><thead><tr><th>${t("tStep")}</th>${tr.vars.map((v) => `<th>${t("tVar")}: <code>${esc(v)}</code></th>`).join("")}<th>${t("tOut")}</th></tr></thead>
        <tbody>${traceRows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>
      <p class="p-sub"><i>${t("tCase")}:</i> ${esc(tr.testCase) || "____"} &nbsp; <i>${t("tExpected")}:</i> ${esc(tr.expected) || "____"} &nbsp; <i>${t("tActual")}:</i> ${esc(tr.actual) || "____"}<br>
        <i>${t("tMatch")}</i> ${ticked("yes")} ${t("yes")} ${ticked("no")} ${t("no")}</p>
      <h2>5. ${esc(t("s5Title"))}</h2><p class="p-sub"><i>${esc(t("s5Intro"))}</i></p>
      ${qa(t("q5"), S.reflect.a)}`;
  }
  window.addEventListener("beforeprint", buildPrint);

  /* ================= scroll spy for the section bar ================= */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((ents) => {
      ents.forEach((en) => { if (en.isIntersecting) { currentSec = +en.target.id.slice(1); markCurrent(); } });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["s0", "s1", "s2", "s3", "s4", "s5"].forEach((id) => io.observe(document.getElementById(id)));
  }

  /* ================= start ================= */
  apply();
  renderHero();
  renderWhy();
  renderQA("#qa-understand", t("q1"), "understand");
  renderQA("#qa-reflect", t("q5"), "reflect");
  $$("[data-editor]").forEach(makeEditor);
  renderAll();
  $("#save-state").textContent = t("saved");
})();
