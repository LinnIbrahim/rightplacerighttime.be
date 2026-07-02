// Right Place, Right Time — app logic (no dependencies)

const UI = {
  en: {
    tagline: "The right Belgian resources, in one place",
    heroTitle: "Find the right source, fast.",
    heroText: "Official and trusted links for life in Belgium — migration, healthcare, LGBTQ+ support, legal aid, education, work, housing and more. No noise, just the right place.",
    searchPlaceholder: "Search: asylum, doctor, diploma, rent…",
    regionLabel: "Region:",
    allRegions: "All regions",
    allCategories: "All",
    noResults: "No results. Try a different word or category.",
    emergencyBar: 'Emergency? Call <a href="tel:112"><strong>112</strong></a> · Police <a href="tel:101"><strong>101</strong></a> · On-call doctor <a href="tel:1733"><strong>1733</strong></a>',
    visit: "Visit website →",
    siteLangs: "Site in:",
    results: (n) => `${n} resource${n === 1 ? "" : "s"}`,
    disclaimer: "This is an independent, open-source guide. Always check the official source for the latest rules. Found a broken link or missing resource?",
    contribute: "Suggest a change on GitHub"
  },
  nl: {
    tagline: "De juiste Belgische bronnen, op één plek",
    heroTitle: "Vind snel de juiste bron.",
    heroText: "Officiële en betrouwbare links voor het leven in België — migratie, gezondheidszorg, LGBTQ+, juridische hulp, onderwijs, werk, wonen en meer. Geen ruis, gewoon de juiste plek.",
    searchPlaceholder: "Zoek: asiel, dokter, diploma, huur…",
    regionLabel: "Regio:",
    allRegions: "Alle regio's",
    allCategories: "Alles",
    noResults: "Geen resultaten. Probeer een ander woord of een andere categorie.",
    emergencyBar: 'Noodgeval? Bel <a href="tel:112"><strong>112</strong></a> · Politie <a href="tel:101"><strong>101</strong></a> · Huisarts van wacht <a href="tel:1733"><strong>1733</strong></a>',
    visit: "Bezoek website →",
    siteLangs: "Site in:",
    results: (n) => `${n} bron${n === 1 ? "" : "nen"}`,
    disclaimer: "Dit is een onafhankelijke, open-source gids. Controleer altijd de officiële bron voor de laatste regels. Een kapotte link of ontbrekende bron gevonden?",
    contribute: "Stel een wijziging voor op GitHub"
  },
  fr: {
    tagline: "Les bonnes sources belges, au même endroit",
    heroTitle: "Trouvez la bonne source, vite.",
    heroText: "Des liens officiels et fiables pour la vie en Belgique — migration, soins de santé, LGBTQ+, aide juridique, enseignement, emploi, logement et plus. Pas de bruit, juste le bon endroit.",
    searchPlaceholder: "Rechercher : asile, médecin, diplôme, loyer…",
    regionLabel: "Région :",
    allRegions: "Toutes les régions",
    allCategories: "Tout",
    noResults: "Aucun résultat. Essayez un autre mot ou une autre catégorie.",
    emergencyBar: 'Urgence ? Appelez le <a href="tel:112"><strong>112</strong></a> · Police <a href="tel:101"><strong>101</strong></a> · Médecin de garde <a href="tel:1733"><strong>1733</strong></a>',
    visit: "Visiter le site →",
    siteLangs: "Site en :",
    results: (n) => `${n} ressource${n === 1 ? "" : "s"}`,
    disclaimer: "Ceci est un guide indépendant et open source. Vérifiez toujours la source officielle pour les règles les plus récentes. Un lien cassé ou une ressource manquante ?",
    contribute: "Proposer une modification sur GitHub"
  },
  ar: {
    tagline: "المصادر البلجيكية الصحيحة في مكان واحد",
    heroTitle: "اعثر على المصدر الصحيح بسرعة.",
    heroText: "روابط رسمية وموثوقة للحياة في بلجيكا — الهجرة والرعاية الصحية ودعم مجتمع الميم والمساعدة القانونية والتعليم والعمل والسكن والمزيد. بدون ضجيج، فقط المكان الصحيح.",
    searchPlaceholder: "ابحث: لجوء، طبيب، شهادة، إيجار…",
    regionLabel: "المنطقة:",
    allRegions: "كل المناطق",
    allCategories: "الكل",
    noResults: "لا توجد نتائج. جرّب كلمة أو فئة أخرى.",
    emergencyBar: 'حالة طارئة؟ اتصل بـ <a href="tel:112"><strong>112</strong></a> · الشرطة <a href="tel:101"><strong>101</strong></a> · الطبيب المناوب <a href="tel:1733"><strong>1733</strong></a>',
    visit: "← زيارة الموقع",
    siteLangs: "الموقع بـ:",
    results: (n) => `${n} مصدر`,
    disclaimer: "هذا دليل مستقل ومفتوح المصدر. تحقق دائماً من المصدر الرسمي للحصول على أحدث القواعد. وجدت رابطاً معطلاً أو مصدراً ناقصاً؟",
    contribute: "اقترح تعديلاً على GitHub"
  }
};

const LANG_NAMES = { nl: "NL", fr: "FR", de: "DE", en: "EN", ar: "AR" };

const state = {
  lang: localStorage.getItem("rprt-lang") || "en",
  category: "all",
  region: "all",
  query: ""
};

const $ = (sel) => document.querySelector(sel);
const t = (key) => UI[state.lang][key] ?? UI.en[key];

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll(".lang-switch button").forEach((b) =>
    b.classList.toggle("active", b.dataset.lang === state.lang)
  );
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.innerHTML = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  // Region dropdown labels
  const regionSelect = $("#region");
  [...regionSelect.options].forEach((opt) => {
    if (opt.value === "all") opt.textContent = t("allRegions");
    else opt.textContent = DATA.regions[opt.value][state.lang];
  });
  renderChips();
  render();
}

function renderChips() {
  const wrap = $("#category-chips");
  wrap.innerHTML = "";
  const all = document.createElement("button");
  all.className = "chip" + (state.category === "all" ? " active" : "");
  all.textContent = t("allCategories");
  all.onclick = () => { state.category = "all"; renderChips(); render(); };
  wrap.appendChild(all);
  DATA.categories.forEach((cat) => {
    const b = document.createElement("button");
    b.className = "chip" + (state.category === cat.id ? " active" : "");
    b.textContent = `${cat.icon} ${cat.name[state.lang]}`;
    b.onclick = () => { state.category = cat.id; renderChips(); render(); };
    wrap.appendChild(b);
  });
}

function matches(r) {
  if (state.category !== "all" && r.category !== state.category) return false;
  if (state.region !== "all" && r.region !== state.region && r.region !== "federal") return false;
  if (state.query) {
    const q = state.query.toLowerCase();
    const haystack = [
      r.name,
      ...(r.tags || []),
      ...Object.values(r.desc),
      r.phone || ""
    ].join(" ").toLowerCase();
    if (!haystack.includes(q)) return false;
  }
  return true;
}

function card(r) {
  const el = document.createElement("article");
  el.className = "card";
  const siteLangs = (r.langs || []).map((l) => LANG_NAMES[l] || l.toUpperCase()).join(" · ");
  el.innerHTML = `
    <div class="card-head">
      <h3><a href="${r.url}" target="_blank" rel="noopener">${r.name}</a></h3>
      ${r.phone ? `<span class="badge phone">☎ ${r.phone}</span>` : ""}
    </div>
    <p>${r.desc[state.lang] || r.desc.en}</p>
    <div class="card-meta">
      <span class="badge">${DATA.regions[r.region][state.lang]}</span>
      <span class="badge site-langs">${t("siteLangs")} ${siteLangs}</span>
    </div>
    <a class="visit" href="${r.url}" target="_blank" rel="noopener">${t("visit")}</a>
  `;
  return el;
}

function render() {
  const results = $("#results");
  results.innerHTML = "";
  let total = 0;
  DATA.categories.forEach((cat) => {
    const items = DATA.resources.filter((r) => r.category === cat.id && matches(r));
    if (!items.length) return;
    total += items.length;
    const section = document.createElement("section");
    section.className = "category-section";
    section.innerHTML = `<h2 class="category-title">${cat.icon} ${cat.name[state.lang]}</h2>`;
    const grid = document.createElement("div");
    grid.className = "cards";
    items.forEach((r) => grid.appendChild(card(r)));
    section.appendChild(grid);
    results.appendChild(section);
  });
  $("#count").textContent = UI[state.lang].results(total);
  $("#no-results").hidden = total > 0;
}

// Events
document.querySelectorAll(".lang-switch button").forEach((b) => {
  b.addEventListener("click", () => {
    state.lang = b.dataset.lang;
    localStorage.setItem("rprt-lang", state.lang);
    applyLanguage();
  });
});
$("#search").addEventListener("input", (e) => { state.query = e.target.value.trim(); render(); });
$("#region").addEventListener("change", (e) => { state.region = e.target.value; render(); });
$("#brand-link").addEventListener("click", (e) => {
  e.preventDefault();
  state.category = "all"; state.region = "all"; state.query = "";
  $("#search").value = ""; $("#region").value = "all";
  renderChips(); render();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

applyLanguage();
