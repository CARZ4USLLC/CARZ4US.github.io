/* The CARZ4US Way — site clean-up layer.
   Loaded after content.js and views.js, before app.js. Adds the How to Use home page,
   groups the menu, adds On-this-page links and Previous/Next, makes source references
   optional, points PDF links at the PDFs in this repository, and removes the
   management-decision banners. */
(function () {
  const HOME = "howto";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const E = s => (window.esc ? window.esc(s) : String(s ?? ""));

  /* ---------- open on How to Use when no page is named */
  if (!location.hash) history.replaceState(null, "", location.pathname + location.search + "#" + HOME);

  /* ---------- decision banners off (app.js assigns these later; keep ours) */
  const noFlag = () => "";
  const pv = k => { const p = C.P[k]; if (!p) return ""; return p.vals.length > 1 ? `<span class="disp">${p.vals.map(v => E(v.v)).join(" / ")}</span>` : E(p.vals[0].v); };
  Object.defineProperty(window, "flag", {get: () => noFlag, set() {}, configurable: true});
  Object.defineProperty(window, "pv", {get: () => pv, set() {}, configurable: true});

  /* ---------- PDFs live at the top of this site */
  C.pdfHref = (pdf, page) => C.pdfFiles[pdf][0] + (page ? "#page=" + page : "");

  /* ---------- menu: names and groups */
  const G = {start:["Management Overview", "Why, principles, roles", "Get started"], journey:[0, 0, "Get started"], ca:[0, 0, "On the floor"], drive:[0, 0, "On the floor"], trade:[0, 0, "On the floor"],
    desk:[0, 0, "Closing the deal"], fi:[0, 0, "Closing the deal"], products:[0, 0, "Closing the deal"], crm:[0, 0, "After the sale"], arc:[0, 0, "Coaching & management"], rhythm:[0, 0, "Coaching & management"],
    resources:["PDFs, Glossary & Forms", "Download the manuals", "Reference"]};
  C.nav.forEach(n => { const g = G[n.id]; if (!g) return; if (g[0]) n.t = g[0]; if (g[1]) n.s = g[1]; n.g = g[2]; });
  C.nav.unshift({id:HOME, t:"How to Use This Site", s:"Start here", g:"Get started"});

  /* ---------- decision wording inside the content */
  C.slides = C.slides.filter(s => s.k !== "decisions");
  const fix = [["Price and dent-term conflicts are open decisions — don’t teach one as final.", "Present each product on its own line, in plain language."],
    ["Unresolved ownership items stay flagged.", "Every handoff has one owner."], ["Price and dent term disputed. ", ""]];
  const drop = ["Who owns valuation is a pending decision.", "Official F&I checklist still pending."];
  const walk = o => { if (Array.isArray(o)) { for (let i = o.length - 1; i >= 0; i--) { if (typeof o[i] === "string") { if (drop.includes(o[i])) o.splice(i, 1); else fix.forEach(([a, b]) => { o[i] = o[i].replace(a, b); }); } else walk(o[i]); } }
    else if (o && typeof o === "object") Object.keys(o).forEach(k => { if (typeof o[k] === "string") fix.forEach(([a, b]) => { o[k] = o[k].replace(a, b); }); else walk(o[k]); }); };
  walk(C.slides); walk(C.products);

  /* ---------- page text */
  const wrap = (name, f) => { const o = V[name], after = o.after; V[name] = () => f(o()); if (after) V[name].after = after; };
  wrap("start", h => h.replace("THE CARZ4US WAY › Start Here", "THE CARZ4US WAY › Management Overview")
    .replace(/<a class="btn" href="#resources--decisions">\d+ open decisions<\/a>/, `<a class="btn" href="#resources--pdfs">Download the PDFs</a>`)
    .replace(" Flags mark ownership the manuals don’t settle.", ""));
  wrap("resources", h => {
    const a = h.indexOf('<section class="sec" id="decisions">'), b = h.indexOf('<section class="sec" id="glossary">');
    if (a >= 0 && b > a) h = h.slice(0, a) + h.slice(b);
    return h.replace(/<div class="crumb">[\s\S]*?<\/section>/, `<div class="crumb">THE CARZ4US WAY › PDFs, Glossary &amp; Forms</div><section class="hero"><h1>Every manual, <span class=acc>one click away.</span></h1><p>Open or download the ten CARZ4US PDFs, look up a term in the glossary, and find the forms the process uses.</p><div class="row"><a class="btn acc" href="#resources--pdfs">The ten PDFs</a><a class="btn" href="#resources--glossary">Glossary</a><a class="btn" href="#resources--forms">Forms</a></div></section>`)
      .replace("These were delivered separately in chat and are not part of this resource. No download links are provided here.", "Ask your manager for these forms. They are not hosted on this site.");
  });
  wrap("practice", h => h.replace(" Disputed policy is never tested as though one answer is approved.", ""));

  /* ---------- How to Use page */
  V.howto = () => {
    const card = (n, t, b) => `<div class="step"><b class="num">${n}</b><div><h3>${t}</h3><p>${b}</p></div></div>`;
    const roles = [
      ["Client Advisor", [["ca", "Client Advisor"], ["drive", "Walkaround & Test Drive"], ["crm", "CRM, Checkout & Revive"]]],
      ["Client Experience Manager / Desk", [["desk", "The Desk / CEM"], ["trade", "Trades & Sell My Car"], ["arc", "ARC & Coaching"]]],
      ["F&I Manager", [["fi", "F&I"], ["products", "Certified & Connected Car Tech"], ["journey", "Complete Customer Journey"]]],
      ["General Manager / Leadership", [["start", "Management Overview"], ["rhythm", "Management Rhythm & Scorecards"], ["journey", "Complete Customer Journey"]]]
    ];
    return `<section class="hero howhero"><div class="kicker">The CARZ4US Way · Complete Playbook</div><h1>How to use <span class="acc">this site.</span></h1>
    <p>Everything a CARZ4US team member needs to run a deal the same way, every time — in one place. Read this page once, then pick your role below and start.</p>
    <div class="row"><a class="btn acc" href="#start">Start with the overview</a><a class="btn" href="#journey">See the whole customer journey</a><a class="btn" href="#resources--pdfs">Download the PDFs</a></div></section>
  <section class="sec" id="roles"><div class="sh"><h2>1 · Start with your role</h2></div>
    <div class="grid g2">${roles.map(([r, l]) => `<div class="card rolecard"><div class="kicker">If you are a</div><h3>${E(r)}</h3><ol class="golist">${l.map(([id, t]) => `<li><a href="#${id}">${E(t)} →</a></li>`).join("")}</ol></div>`).join("")}</div></section>
  <section class="sec" id="find"><div class="sh"><h2>2 · Find your way around</h2></div>
    <div class="steps">
      ${card(1, "Use the menu on the left", "Sections are grouped in the order of a deal: <b>Get started → On the floor → Closing the deal → After the sale → Coaching & management → Reference</b>. On a phone, tap <b>☰ Menu</b> at the top.")}
      ${card(2, "Search anything", "Type in the search bar at the top — a policy, a script, a form, a term like “OTD” or “stips” — and pick a result. Press <b>/</b> on a keyboard to jump to search.")}
      ${card(3, "Jump within a page", "Every section page opens with a green banner, then an <b>On this page</b> bar. Click any item to go straight to that part.")}
      ${card(4, "Move to the next section", "At the bottom of every page, use <b>Next →</b> to continue in order, or <b>← Previous</b> to go back.")}
    </div></section>
  <section class="sec" id="modes"><div class="sh"><h2>3 · Three ways to use it</h2></div>
    <div class="grid g3">
      <div class="card"><div class="kicker">Explore</div><h3>Read and look things up</h3><p>The default. Browse the sections, open journey stages, use the tools and checklists.</p></div>
      <div class="card"><div class="kicker">Present</div><h3>Run a meeting or training</h3><p>Full-screen slides for huddles and rollout sessions. Use <b>← →</b> to move, <b>N</b> for presenter notes, <b>Esc</b> to exit.</p><button class="btn acc" data-act="mode" data-id="present">Open Present</button></div>
      <div class="card"><div class="kicker">Practice</div><h3>Test yourself</h3><p>Real floor situations with answers that explain what happens next. Good for new hires and weekly refreshers.</p><a class="btn" href="#practice">Open Practice</a></div>
    </div></section>
  <section class="sec" id="tips"><div class="sh"><h2>4 · Good to know</h2></div>
    <div class="grid g2">
      <div class="card"><h3>The full manuals are here</h3><p>Every section ends with <b>The manual, verbatim</b> — the exact wording from the CARZ4US manuals. The ten PDFs can be opened or downloaded from <a href="#resources--pdfs">PDFs, Glossary & Forms</a>.</p></div>
      <div class="card"><h3>Highlight your role</h3><p>In the menu, under <b>View options</b>, choose your role. Content for other roles is dimmed, not hidden.</p></div>
      <div class="card"><h3>Source references are optional</h3><p>Turn on <b>Show source references</b> in the menu to see which PDF and page each point comes from. Click a reference to read that page.</p></div>
      <div class="card"><h3>Your progress stays on your device</h3><p>Bookmarks, checklist ticks, practice answers and notes are saved in this browser only. Nobody else can see them.</p></div>
    </div></section>
  <section class="sec" id="all"><div class="sh"><h2>Every section</h2></div>
    <div class="grid g3">${C.nav.filter(n => n.id !== HOME).map(n => `<a class="card navcard" href="#${n.id}"><div class="kicker">${E(n.g)}</div><h3>${E(n.t)} →</h3><p class="note">${E(n.s)}</p></a>`).join("")}<a class="card navcard" href="#practice"><div class="kicker">Practice</div><h3>Practice Scenarios →</h3><p class="note">Decisions, tools, role-play</p></a></div></section>`;
  };

  /* ---------- top bar and menu */
  document.title = "The CARZ4US Way · Complete Playbook";
  const logo = $(".top a .logo"); if (logo) logo.parentElement.href = "#" + HOME;
  const rs = $(".top .rolesel");
  if (rs) { rs.querySelector("span")?.remove(); rs.insertBefore(document.createTextNode("Highlight content for"), rs.firstChild); rs.remove(); }
  $(".top").insertAdjacentHTML("beforeend", `<a class="help" href="#${HOME}">How to use</a>`);
  const rail = $(".rail");
  $$(".rh, .mini", rail).forEach(x => { if (x.parentElement === rail) x.remove(); });
  rail.insertAdjacentHTML("beforeend", `<div class="railtools"><div class="rh">View options</div></div>`);
  const tools = $(".railtools", rail);
  if (rs) tools.appendChild(rs);
  tools.insertAdjacentHTML("beforeend", `<button class="btn" data-act="srctog" aria-pressed="false">Show source references</button><div class="mini">Press / to search from anywhere.</div>`);

  const KEY = "carz4us-way-src";
  const srcOn = () => { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } };
  const setSrc = on => { document.body.classList.toggle("showsrc", on); $$("[data-act=srctog]").forEach(b => { b.setAttribute("aria-pressed", on); b.textContent = on ? "Hide source references" : "Show source references"; }); };
  ACT.srctog = () => { const on = !document.body.classList.contains("showsrc"); try { localStorage.setItem(KEY, on ? "1" : "0"); } catch (e) {} setSrc(on); };
  setSrc(srcOn());

  let grouped = false;
  const groupRail = () => {
    const nav = $(".rail nav"); if (!nav) return; let g = "";
    nav.innerHTML = C.nav.map(n => { const h = n.g !== g ? `<div class="rh">${E(g = n.g)}</div>` : ""; return h + `<a href="#${n.id}" data-v="${n.id}">${E(n.t)}<small>${E(n.s)}</small></a>`; }).join("")
      + `<div class="rh">Practice</div><a href="#practice" data-v="practice">Practice Scenarios<small>Decisions, tools, role-play</small></a>`;
    grouped = true;
  };

  /* ---------- after every page render: menu, On this page, Previous / Next, footer */
  const post = view => {
    if (!grouped) groupRail();
    const main = $("#main");
    const hs = $$("section.sec[id] > .sh > h2", main), hero = $(".hero", main);
    if (hs.length > 2 && view !== HOME && hero && !$(".onpage", main))
      hero.insertAdjacentHTML("afterend", `<nav class="onpage noprint" aria-label="On this page"><b>On this page</b>${hs.map(h => `<a href="#${view}--${h.closest("section").id}">${E(h.textContent.replace(/^[A-Z] · /, ""))}</a>`).join("")}</nav>`);
    const ni = C.nav.findIndex(n => n.id === view), pv = C.nav[ni - 1], nx = C.nav[ni + 1], foot = $(":scope > .foot", main);
    if (ni >= 0 && foot && !$(".pager", main))
      foot.insertAdjacentHTML("beforebegin", `<nav class="pager noprint" aria-label="Previous and next">${pv ? `<a href="#${pv.id}"><small>← Previous</small>${E(pv.t)}</a>` : "<span></span>"}${nx ? `<a class="nx" href="#${nx.id}"><small>Next →</small>${E(nx.t)}</a>` : "<span></span>"}</nav>`);
    if (foot) foot.innerHTML = foot.innerHTML.replace(" Items marked ⚑ are open management decisions.", "");
  };
  Object.keys(V).forEach(name => { const after = V[name].after; V[name].after = function () { post(name); if (after) return after.apply(this, arguments); }; });

  /* ---------- leftovers produced by tools and search */
  const tidy = () => {
    $$("#main .err").forEach(p => { if (p.textContent.startsWith("Boundary unresolved")) p.remove(); });
    $$("#results .rk").forEach(k => { if (k.textContent === "Management decision") k.closest("button")?.remove(); });
  };
  new MutationObserver(tidy).observe(document.body, {childList: true, subtree: true});
})();
