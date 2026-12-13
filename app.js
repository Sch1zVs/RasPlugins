const translations = {
  pl: {
    menu: "Menu",
    "nav-projects": "Projekty",
    "nav-lab": "Wypróbuj",
    "nav-features": "Możliwości",
    "nav-download": "Pobieranie",
    "hero-eyebrow": "Narzędzia dla serwerów Paper",
    "hero-title": "Więcej porządku.<br><span>Mniej kombinowania.</span>",
    "hero-lead": "RasPlugins to zestaw pluginów, które współpracują ze sobą i ułatwiają prowadzenie serwera Minecraft.",
    "hero-primary": "Poznaj projekty",
    "hero-secondary": "Zobacz RasCore",
    "hero-meta-one": "Jeden ekosystem",
    "hero-meta-two": "Wspólna ekonomia",
    "chip-core": "Narzędzia serwera",
    "chip-vault": "Format kwot",
    "chip-auction": "Dom aukcyjny",
    "server-label": "PRZYKŁADOWY PODGLĄD",
    "server-name": "Twój serwer",
    "server-online": "ONLINE",
    "chat-spawn": "wrócił na spawn.",
    scroll: "PRZEWIŃ NIŻEJ",
    "projects-kicker": "/ ZESTAW PLUGINÓW",
    "projects-title": "Trzy pluginy.<br><span>Jeden ekosystem.</span>",
    "projects-intro": "Każdy projekt ma swoje zadanie. Razem tworzą spójne zaplecze dla serwera.",
    "core-desc": "Codzienne narzędzia serwerowe, GUI, teleporty, rangi i ekonomia w jednym pluginie.",
    "auction-desc": "Dom aukcyjny z wystawianiem, kupowaniem i zarządzaniem ofertami przez GUI.",
    "vault-desc": "Wspólne API do formatowania kwot dla wszystkich pluginów RasPlugins.",
    "auction-mini": "NOWA OFERTA",
    "vault-mini": "WSPÓLNE FORMATOWANIE",
    "download-jar": "Pobierz JAR",
    "lab-kicker": "/ WYPRÓBUJ NA ŻYWO",
    "lab-title": "Sprawdź w praktyce.<br><span>Bez instalowania.</span>",
    "lab-intro": "Wpisuj komendy, przeliczaj kwoty i złóż własny zestaw pluginów. Wszystko działa w przeglądarce.",
    "tab-term": "Terminal",
    "tab-fmt": "Format kwot",
    "tab-inst": "Kreator zestawu",
    "term-title": "play.example.net · demo",
    "term-ph": "Wpisz komendę, np. /help",
    "term-send": "Wyślij komendę",
    "side-bal": "SALDO",
    "side-missions": "MISJE",
    "side-inv": "EKWIPUNEK",
    "inv-empty": "pusto",
    "inv-kit": "Zestaw Gracz",
    "m-spawn": "Wpisz /spawn",
    "m-bal": "Sprawdź saldo: /bal",
    "m-ah": "Kup coś w /ah",
    "m-kit": "Odbierz /kit gracz",
    "m-done": "Wszystkie misje ukończone!",
    "t-welcome": "Witaj w demo RasPlugins. Wpisz /help albo kliknij komendę poniżej.",
    "t-help": "Dostępne: /spawn /home /sethome /homes /warp /bal /pay /ah /kit /rasvault /who /afk /clear",
    "t-unknown": "Nieznana komenda. Wpisz /help.",
    "t-ras": "Panel RasCore: Spawn · Domy · Warpy · Zestawy · Ekonomia · Narzędzia.",
    "t-tp": "Teleportacja za {n}… (nie ruszaj się klawiszami WASD)",
    "t-spawned": "Jesteś na spawnie.",
    "t-busy": "Trwa teleportacja.",
    "t-sethome": "Dom {n} ustawiony ({c}/7).",
    "t-homefull": "Limit siedmiu domów osiągnięty.",
    "t-nohome": "Nie masz takiego domu. Użyj /sethome <nazwa>.",
    "t-homes": "Twoje domy: {l}",
    "t-nohomes": "Nie masz jeszcze domów. Użyj /sethome <nazwa>.",
    "t-home-ok": "Teleportowano do domu {n}.",
    "t-warps": "Warpy: spawn, mine, arena, shop",
    "t-warp-ok": "Teleportowano do warpu {n}.",
    "t-nowarp": "Nie ma takiego warpu.",
    "t-bal": "Saldo: {v}",
    "t-pay-usage": "Użycie: /pay <gracz> <kwota>",
    "t-badamt": "Niepoprawna kwota. Przykłady: 500, 1.5k, 2m.",
    "t-nofunds": "Brak środków. Masz {v}.",
    "t-pay-ok": "Wysłano {a} graczowi {p}. Saldo: {v}",
    "t-ah-head": "Dom aukcyjny. Kliknij ofertę, aby kupić:",
    "t-ah-buy": "Kupiono {i} za {a}. Saldo: {v}",
    "it-1": "Diamentowy Miecz",
    "it-2": "Elytra",
    "it-3": "Złote Jabłko x16",
    "t-kit-list": "Zestawy: gracz (cooldown 1m). Odbierz: /kit gracz",
    "t-kit-ok": "Odebrano zestaw Gracz. Następny za 1m.",
    "t-kit-cd": "Zestaw będzie dostępny za {s}s.",
    "t-kit-none": "Nie ma takiego zestawu.",
    "t-vault-usage": "Użycie: /rasvault <addmoney|delmoney|resetmoney> <gracz> [kwota]",
    "t-vault-add": "Dodano {a} graczowi {p}.",
    "t-vault-del": "Odjęto {a} graczowi {p}.",
    "t-vault-reset": "Wyzerowano saldo gracza {p}.",
    "t-who": "Online (3): Steve, Alex, Sch1zVs",
    "t-afk-on": "Jesteś teraz AFK.",
    "t-afk-off": "Nie jesteś już AFK.",
    "t-finish": "Gotowe! Pora na prawdziwy serwer. Złóż zestaw w kreatorze obok.",
    "fmt-amount": "Kwota",
    "fmt-amount-ph": "np. 1.5m",
    "fmt-hint": "Wpisz liczbę lub skrót: 1500, 2.5k, 1.25m, 7b, 3t",
    "fmt-prec": "Precyzja",
    "fmt-sym": "Symbol",
    "fmt-note": "Podgląd poglądowy. Symbol, precyzję i skróty ustawisz w config.yml pluginu RasVault.",
    "fmt-examples": "Przykłady (kliknij)",
    "inst-pick": "Wybierz pluginy",
    "inst-dep-vault": "bez zależności",
    "inst-dep-core": "wymaga: RasVault",
    "inst-dep-auction": "wymaga: RasCore + RasVault",
    "inst-out": "Twój folder plugins",
    "inst-req": "Wymagania: {r}",
    "inst-empty": "Wybierz plugin, aby zobaczyć listę plików.",
    "inst-added": "Dodano wymagane: {n}",
    "inst-removed": "Usunięto zależne: {n}",
    "inst-page": "Strona {n} ↗",
    "inst-copy": "Kopiuj listę",
    "copied": "Skopiowano: {v}",
    "copied-many": "Skopiowano listę plików ({n})",
    "doc-search-ph": "Szukaj komendy lub permisji…",
    "doc-empty": "Brak wyników dla tego zapytania.",
    "features-kicker": "/ PO CO RASPLUGINS",
    "features-title": "Prościej zarządzać.<br><span>Łatwiej rozwijać.</span>",
    "features-intro": "Pluginy są projektowane jako części jednego zestawu. RasCore wymaga RasVault, a RasAuction dokłada dom aukcyjny i wymaga obu pozostałych.",
    "features-button": "Zobacz RasCore",
    "feature-one-title": "Współdzielona ekonomia",
    "feature-one-desc": "RasAuction korzysta z ekonomii RasCore, a RasVault udostępnia wspólny format kwot.",
    "feature-two-title": "Przejrzyste GUI",
    "feature-two-desc": "Najważniejsze funkcje są dostępne przez czytelne menu w grze.",
    "feature-three-title": "Konfiguracja pod serwer",
    "feature-three-desc": "Ustawienia i teksty możesz dopasować do swojej społeczności.",
    "download-kicker": "/ PRZED POBRANIEM",
    "download-title": "Najpierw sprawdź <span>szczegóły.</span>",
    "download-desc": "Na stronie każdego pluginu znajdziesz wymagania, komendy i permisje. Plik JAR pobierzesz dopiero na dole tej strony.",
    "download-core": "Zobacz RasCore",
    "download-all": "Zobacz wszystkie pluginy",
    "download-note-title": "Zależności",
    "faq-kicker": "/ FAQ",
    "faq-title": "Masz pytania?<br><span>Tu znajdziesz odpowiedzi.</span>",
    "faq-intro": "Kilka krótkich odpowiedzi, które pomogą zacząć.",
    "faq-q-one": "Czym jest RasPlugins?",
    "faq-a-one": "To zestaw pluginów Paper, które współpracują ze sobą przez wspólne API. RasPlugins to po prostu nazwa mojego projektu.",
    "faq-q-two": "Od którego pluginu zacząć?",
    "faq-a-two": "RasCore zawiera podstawowe narzędzia i ekonomię i wymaga RasVault. RasAuction wymaga RasCore oraz RasVault.",
    "faq-q-three": "Jak zainstalować pluginy?",
    "faq-a-three": "Wymagany jest Paper 26.2+ i Java 25. Pobierz potrzebne pliki JAR (RasVault, RasCore, a jeśli chcesz aukcje, także RasAuction) i włóż je do folderu plugins serwera. Listę plików podpowie Ci kreator zestawu.",
    "faq-q-four": "Kto tworzy RasPlugins?",
    "faq-a-four": "Wszystkie pluginy tworzę ja, Sch1zVs. RasPlugins to moja własna nazwa i nie jest powiązana z żadną inną marką.",
    "faq-q-five": "Czy mogę zmieniać ustawienia i teksty?",
    "faq-a-five": "Tak. RasCore ma config.yml, guipos.yml, lang.yml, kits.yml i Antylog.yml. RasVault ma config.yml, a RasAuction config.yml i lang.yml.",
    "faq-q-six": "Gdzie zgłosić problem?",
    "faq-a-six": "Dołącz log z konsoli serwera, wersję Paper i wersje używanych pluginów. Kontakt: Discord rasiuwu.",
    "footer-copy": "Tworzy Sch1zVs dla społeczności Minecraft.",
    "back-top": "Na górę",
    "details": "Komendy i permisje"
  },
  en: {
    menu: "Menu",
    "nav-projects": "Projects",
    "nav-lab": "Try it",
    "nav-features": "Features",
    "nav-download": "Downloads",
    "hero-eyebrow": "Tools for Paper servers",
    "hero-title": "More order.<br><span>Less hassle.</span>",
    "hero-lead": "RasPlugins is a set of plugins that work together to make running a Minecraft server easier.",
    "hero-primary": "Explore projects",
    "hero-secondary": "View RasCore",
    "hero-meta-one": "One ecosystem",
    "hero-meta-two": "Shared economy",
    "chip-core": "Server essentials",
    "chip-vault": "Currency format",
    "chip-auction": "Auction house",
    "server-label": "EXAMPLE PREVIEW",
    "server-name": "Your server",
    "server-online": "ONLINE",
    "chat-spawn": "returned to spawn.",
    scroll: "SCROLL TO EXPLORE",
    "projects-kicker": "/ PLUGIN SUITE",
    "projects-title": "Three plugins.<br><span>One ecosystem.</span>",
    "projects-intro": "Every project has a purpose. Together they create a cohesive toolkit for your server.",
    "core-desc": "Everyday server tools, GUIs, teleports, ranks and economy in one plugin.",
    "auction-desc": "An auction house for listing, buying and managing offers through a GUI.",
    "vault-desc": "A shared API for formatting currency values across all RasPlugins plugins.",
    "auction-mini": "NEW LISTING",
    "vault-mini": "SHARED FORMATTING",
    "download-jar": "Download JAR",
    "lab-kicker": "/ TRY IT LIVE",
    "lab-title": "See it in action.<br><span>No install needed.</span>",
    "lab-intro": "Type commands, convert amounts and build your own plugin set. Everything runs in your browser.",
    "tab-term": "Terminal",
    "tab-fmt": "Currency format",
    "tab-inst": "Setup builder",
    "term-title": "play.example.net · demo",
    "term-ph": "Type a command, e.g. /help",
    "term-send": "Send command",
    "side-bal": "BALANCE",
    "side-missions": "MISSIONS",
    "side-inv": "INVENTORY",
    "inv-empty": "empty",
    "inv-kit": "Gracz kit",
    "m-spawn": "Run /spawn",
    "m-bal": "Check balance: /bal",
    "m-ah": "Buy something in /ah",
    "m-kit": "Claim /kit gracz",
    "m-done": "All missions complete!",
    "t-welcome": "Welcome to the RasPlugins demo. Type /help or tap a command below.",
    "t-help": "Available: /spawn /home /sethome /homes /warp /bal /pay /ah /kit /rasvault /who /afk /clear",
    "t-unknown": "Unknown command. Type /help.",
    "t-ras": "RasCore panel: Spawn · Homes · Warps · Kits · Economy · Tools.",
    "t-tp": "Teleporting in {n}… (do not move with WASD)",
    "t-spawned": "You are at spawn.",
    "t-busy": "Teleport in progress.",
    "t-sethome": "Home {n} set ({c}/7).",
    "t-homefull": "Home limit of seven reached.",
    "t-nohome": "You have no such home. Use /sethome <name>.",
    "t-homes": "Your homes: {l}",
    "t-nohomes": "You have no homes yet. Use /sethome <name>.",
    "t-home-ok": "Teleported to home {n}.",
    "t-warps": "Warps: spawn, mine, arena, shop",
    "t-warp-ok": "Teleported to warp {n}.",
    "t-nowarp": "No such warp.",
    "t-bal": "Balance: {v}",
    "t-pay-usage": "Usage: /pay <player> <amount>",
    "t-badamt": "Invalid amount. Examples: 500, 1.5k, 2m.",
    "t-nofunds": "Not enough funds. You have {v}.",
    "t-pay-ok": "Sent {a} to {p}. Balance: {v}",
    "t-ah-head": "Auction house. Click a listing to buy:",
    "t-ah-buy": "Bought {i} for {a}. Balance: {v}",
    "it-1": "Diamond Sword",
    "it-2": "Elytra",
    "it-3": "Golden Apple x16",
    "t-kit-list": "Kits: gracz (1m cooldown). Claim: /kit gracz",
    "t-kit-ok": "Claimed kit Gracz. Next one in 1m.",
    "t-kit-cd": "Kit available in {s}s.",
    "t-kit-none": "No such kit.",
    "t-vault-usage": "Usage: /rasvault <addmoney|delmoney|resetmoney> <player> [amount]",
    "t-vault-add": "Added {a} to {p}.",
    "t-vault-del": "Removed {a} from {p}.",
    "t-vault-reset": "Reset the balance of {p}.",
    "t-who": "Online (3): Steve, Alex, Sch1zVs",
    "t-afk-on": "You are now AFK.",
    "t-afk-off": "You are no longer AFK.",
    "t-finish": "Done! Time for a real server. Build your set in the builder next to this tab.",
    "fmt-amount": "Amount",
    "fmt-amount-ph": "e.g. 1.5m",
    "fmt-hint": "Enter a number or shorthand: 1500, 2.5k, 1.25m, 7b, 3t",
    "fmt-prec": "Precision",
    "fmt-sym": "Symbol",
    "fmt-note": "Preview only. You set the symbol, precision and shorthands in RasVault's config.yml.",
    "fmt-examples": "Examples (click)",
    "inst-pick": "Pick your plugins",
    "inst-dep-vault": "no dependencies",
    "inst-dep-core": "requires: RasVault",
    "inst-dep-auction": "requires: RasCore + RasVault",
    "inst-out": "Your plugins folder",
    "inst-req": "Requirements: {r}",
    "inst-empty": "Pick a plugin to see the file list.",
    "inst-added": "Added required: {n}",
    "inst-removed": "Removed dependents: {n}",
    "inst-page": "{n} page ↗",
    "inst-copy": "Copy list",
    "copied": "Copied: {v}",
    "copied-many": "File list copied ({n})",
    "doc-search-ph": "Search commands or permissions…",
    "doc-empty": "No results for this query.",
    "features-kicker": "/ WHY RASPLUGINS",
    "features-title": "Easier to manage.<br><span>Ready to grow.</span>",
    "features-intro": "The plugins are designed as parts of one suite. RasCore requires RasVault, and RasAuction adds an auction house and requires both of the others.",
    "features-button": "View RasCore",
    "feature-one-title": "Shared economy",
    "feature-one-desc": "RasAuction uses the RasCore economy, while RasVault provides a shared currency format.",
    "feature-two-title": "Clear in-game GUIs",
    "feature-two-desc": "Key features are available through clean, readable in-game menus.",
    "feature-three-title": "Server-ready settings",
    "feature-three-desc": "Adjust settings and text to fit your community.",
    "download-kicker": "/ BEFORE YOU DOWNLOAD",
    "download-title": "Check the <span>details first.</span>",
    "download-desc": "Each plugin page lists requirements, commands and permissions. You can download the JAR at the bottom of that page.",
    "download-core": "View RasCore",
    "download-all": "View all plugins",
    "download-note-title": "Dependencies",
    "faq-kicker": "/ FAQ",
    "faq-title": "Got questions?<br><span>Find your answers here.</span>",
    "faq-intro": "A few quick answers to help you get started.",
    "faq-q-one": "What is RasPlugins?",
    "faq-a-one": "A set of Paper plugins that work together through shared APIs. RasPlugins is simply the name of my project.",
    "faq-q-two": "Which plugin should I start with?",
    "faq-a-two": "RasCore includes the essential tools and economy and requires RasVault. RasAuction requires both RasCore and RasVault.",
    "faq-q-three": "How do I install the plugins?",
    "faq-a-three": "You need Paper 26.2+ and Java 25. Download the JAR files you need (RasVault, RasCore, and RasAuction if you want auctions) and put them in your server's plugins folder. The setup builder will list the files for you.",
    "faq-q-four": "Who makes RasPlugins?",
    "faq-a-four": "I make all of the plugins myself, Sch1zVs. RasPlugins is my own name and is not affiliated with any other brand.",
    "faq-q-five": "Can I change settings and text?",
    "faq-a-five": "Yes. RasCore has config.yml, guipos.yml, lang.yml, kits.yml and Antylog.yml. RasVault has config.yml, and RasAuction has config.yml and lang.yml.",
    "faq-q-six": "Where can I report an issue?",
    "faq-a-six": "Include the server console log, your Paper version and the plugin versions. Contact: Discord rasiuwu.",
    "footer-copy": "Made by Sch1zVs for Minecraft communities.",
    "back-top": "Back to top",
    "details": "Commands and permissions"
  }
};

const root = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch {} }
};

const languageButton = $("[data-language-toggle]");
const nav = $("[data-nav]");
const menuButton = $("[data-menu-toggle]");

const t = (key, vars = {}) => {
  const dictionary = translations[root.lang === "en" ? "en" : "pl"];
  let text = dictionary[key] ?? translations.pl[key] ?? key;
  for (const name in vars) text = text.split("{" + name + "}").join(vars[name]);
  return text;
};

function setLanguage(language) {
  if (!languageButton) language = "pl";
  const dictionary = translations[language] ?? translations.pl;
  root.lang = language;
  $$("[data-i18n]").forEach((element) => {
    const value = dictionary[element.dataset.i18n];
    if (value !== undefined) element.textContent = value;
  });
  $$("[data-i18n-html]").forEach((element) => {
    const value = dictionary[element.dataset.i18nHtml];
    if (value !== undefined) element.innerHTML = value;
  });
  $$("[data-i18n-ph]").forEach((element) => {
    const value = dictionary[element.dataset.i18nPh];
    if (value !== undefined) element.placeholder = value;
  });
  $$("[data-i18n-label]").forEach((element) => {
    const value = dictionary[element.dataset.i18nLabel];
    if (value !== undefined) element.setAttribute("aria-label", value);
  });
  if (languageButton) {
    languageButton.textContent = language === "pl" ? "EN" : "PL";
    languageButton.setAttribute("aria-label", language === "pl" ? "Switch language to English" : "Zmień język na polski");
    store.set("rasplugins-language", language);
  }
  document.dispatchEvent(new CustomEvent("ras:lang"));
}

languageButton?.addEventListener("click", () => setLanguage(root.lang === "pl" ? "en" : "pl"));
setLanguage(store.get("rasplugins-language") === "en" ? "en" : "pl");

const closeMenu = () => {
  nav.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
};
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("is-open", open);
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });

$$(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const willOpen = button.getAttribute("aria-expanded") !== "true";
    $$(".faq-question").forEach((other) => {
      other.setAttribute("aria-expanded", "false");
      other.closest(".faq-item").querySelector(".faq-answer").hidden = true;
    });
    button.setAttribute("aria-expanded", String(willOpen));
    button.closest(".faq-item").querySelector(".faq-answer").hidden = !willOpen;
  });
});

const yearNode = $("[data-year]");
if (yearNode) yearNode.textContent = new Date().getFullYear();

$$("[data-gate]").forEach((box) => {
  const check = box.querySelector("input[type=checkbox]");
  const link = box.querySelector("[data-download-gate]");
  const sync = () => {
    link.classList.toggle("is-locked", !check.checked);
    link.setAttribute("aria-disabled", String(!check.checked));
  };
  check.addEventListener("change", sync);
  link.addEventListener("click", (event) => {
    if (link.getAttribute("aria-disabled") === "true") { event.preventDefault(); check.focus(); }
  });
  sync();
});

const tocLinks = $$(".doc-toc a");
if (tocLinks.length && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) tocLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id));
  }), { rootMargin: "-20% 0px -70% 0px" });
  $$(".doc-section").forEach((section) => observer.observe(section));
}

const toast = (() => {
  const element = document.createElement("div");
  element.className = "toast";
  element.setAttribute("role", "status");
  document.body.appendChild(element);
  let timer = 0;
  return (message) => {
    element.textContent = message;
    element.classList.add("is-on");
    clearTimeout(timer);
    timer = setTimeout(() => element.classList.remove("is-on"), 2300);
  };
})();

const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.cssText = "position:fixed;opacity:0;left:-9999px;top:0";
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); } catch {}
    area.remove();
  }
  const lines = text.split("\n").length;
  toast(lines > 1 ? t("copied-many", { n: lines }) : t("copied", { v: text }));
};

document.addEventListener("click", (event) => {
  const target = event.target.closest?.("[data-copy]");
  if (target) copyText(target.dataset.copy || target.textContent.trim());
});

const field = (node) => (node && node.nodeType === 3 ? node.parentElement : node)?.closest?.("input,textarea");
document.addEventListener("contextmenu", (event) => event.preventDefault());
document.addEventListener("selectstart", (event) => { if (!field(event.target)) event.preventDefault(); });
document.addEventListener("dragstart", (event) => event.preventDefault());

const scroller = (() => {
  const se = document.scrollingElement || root;
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  let pos = 0, target = 0, last = 0, raf = 0, prev = 0, tween = null, ticking = false;
  const maxY = () => Math.max(0, se.scrollHeight - se.clientHeight);
  const clamp = (value) => Math.min(maxY(), Math.max(0, value));
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const sync = () => { pos = target = last = se.scrollTop; };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; tween = null; };
  const paint = () => {
    ticking = false;
    const max = maxY();
    bar.style.setProperty("--p", max > 0 ? (se.scrollTop / max).toFixed(4) : "0");
  };

  const step = (now) => {
    raf = 0;
    const dt = Math.min(48, Math.max(1, now - prev));
    prev = now;
    let go = true;
    if (tween) {
      const k = Math.min(1, Math.max(0, (now - tween.t0) / tween.dur));
      pos = tween.from + (tween.to - tween.from) * ease(k);
      if (k >= 1) { pos = tween.to; target = pos; tween = null; go = false; }
    } else {
      pos += (target - pos) * (1 - Math.exp(-dt / 85));
      if (Math.abs(target - pos) < 0.4) { pos = target; go = false; }
    }
    se.scrollTop = pos;
    const real = se.scrollTop;
    if (Math.abs(real - pos) > 1.5) { pos = target = real; tween = null; go = false; }
    last = real;
    if (go) raf = requestAnimationFrame(step);
  };
  const start = () => {
    if (!raf) { prev = performance.now(); raf = requestAnimationFrame(step); }
  };

  const to = (y) => {
    stop();
    sync();
    const destination = clamp(y);
    const distance = Math.abs(destination - pos);
    if (distance < 2) return;
    tween = { from: pos, to: destination, t0: performance.now(), dur: Math.min(1100, 520 + distance * 0.26) };
    target = destination;
    start();
  };

  const offsetOf = (element) => {
    const keep = se.scrollTop;
    element.scrollIntoView({ block: "start", behavior: "instant" });
    const y = se.scrollTop;
    se.scrollTop = keep;
    return y;
  };

  addEventListener("scroll", () => {
    if (Math.abs(se.scrollTop - last) > 2) { stop(); sync(); }
    if (!ticking) { ticking = true; requestAnimationFrame(paint); }
  }, { passive: true });
  addEventListener("resize", paint);
  paint();

  if (!reduce) {
    root.classList.add("js-scroll");

    if (fine) {
      addEventListener("wheel", (event) => {
        if (event.ctrlKey || event.defaultPrevented || event.deltaY === 0 || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
        if (event.target.closest?.("textarea,[data-native-scroll]")) return;
        event.preventDefault();
        if (!raf) sync();
        else if (tween) { tween = null; target = pos; }
        const unit = event.deltaMode === 1 ? 36 : event.deltaMode === 2 ? se.clientHeight : 1;
        target = clamp(target + event.deltaY * unit);
        start();
      }, { passive: false });
    }

    document.addEventListener("click", (event) => {
      const link = event.target.closest?.("a[href*='#']");
      if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target) return;
      const url = new URL(link.href, location.href);
      if (url.href.split("#")[0] !== location.href.split("#")[0]) return;
      const id = decodeURIComponent(url.hash.slice(1));
      const element = id ? document.getElementById(id) : null;
      if (id && !element) return;
      event.preventDefault();
      stop();
      sync();
      to(element ? offsetOf(element) : 0);
      try { history.pushState(null, "", url.hash || location.pathname.split("/").pop() || "./"); } catch {}
    });
  }

  return { to, sync };
})();

(() => {
  const wipe = $(".page-wipe");
  const seen = new Set();
  const internal = (link) => {
    const url = new URL(link.href, location.href);
    return url.protocol === location.protocol && url.host === location.host ? url : null;
  };

  const warm = (event) => {
    const link = event.target.closest?.("a[href]");
    if (!link || link.target || link.hasAttribute("download")) return;
    const url = internal(link);
    if (!url || url.href.split("#")[0] === location.href.split("#")[0] || seen.has(url.pathname)) return;
    seen.add(url.pathname);
    const hint = document.createElement("link");
    hint.rel = "prefetch";
    hint.href = url.pathname + url.search;
    document.head.appendChild(hint);
  };
  document.addEventListener("pointerover", warm, { passive: true });
  document.addEventListener("focusin", warm);

  if (wipe && !reduce) {
    document.addEventListener("click", (event) => {
      const link = event.target.closest?.("a[href]");
      if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      if (url.protocol !== location.protocol || url.href.split("#")[0] === location.href.split("#")[0]) return;
      event.preventDefault();
      root.classList.add("is-leaving");
      wipe.classList.add("is-leaving");
      setTimeout(() => { location.href = link.href; }, 600);
    });
    addEventListener("pageshow", (event) => {
      if (event.persisted) { wipe.classList.remove("is-leaving"); root.classList.remove("is-leaving"); }
    });
  }

  if (!reduce && "IntersectionObserver" in window) {
    const selector = ".section-heading,.project-card,.lab-shell,.feature-copy,.feature-row,.download-panel,.faq-item,.footer,.doc-toc,.doc-section,.ticker";
    const items = $$(selector);
    root.classList.add("js-reveal");
    items.forEach((element) => {
      const siblings = [...element.parentElement.children].filter((child) => child.matches(selector));
      element.style.setProperty("--d", Math.min(siblings.indexOf(element), 6) * 0.09 + "s");
      element.classList.add("reveal");
    });
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-in"); io.unobserve(entry.target); }
    }), { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
    items.forEach((element) => io.observe(element));
  }
})();

const UNITS = ["", "k", "m", "b", "t"];
const SUFFIX = { k: 1e3, m: 1e6, b: 1e9, t: 1e12 };

const formatAmount = (amount, precision, symbol) => {
  let index = 0;
  let value = Math.abs(amount);
  while (index < 4 && value >= 1000) { value /= 1000; index++; }
  let rounded = +value.toFixed(precision);
  if (rounded >= 1000 && index < 4) { rounded = +(rounded / 1000).toFixed(precision); index++; }
  return (amount < 0 ? "-" : "") + rounded + UNITS[index] + (symbol ? " " + symbol : "");
};

const parseAmount = (text) => {
  const match = String(text).trim().toLowerCase().replace(/\s+/g, "").replace(",", ".").match(/^(\d*\.?\d+)([kmbt])?$/);
  if (!match) return NaN;
  const value = parseFloat(match[1]) * (SUFFIX[match[2]] || 1);
  return value <= 1e18 ? value : NaN;
};

const money = (amount) => formatAmount(amount, 2, "$");

(() => {
  const cmd = $(".server-command b");
  if (!cmd || reduce) return;
  const words = ["ah", "spawn", "bal", "kit", "home", "rynek"];
  let word = 0, chars = 0, erasing = false;
  const tick = () => {
    const current = words[word];
    chars += erasing ? -1 : 1;
    cmd.textContent = current.slice(0, chars);
    let delay = erasing ? 55 : 110;
    if (!erasing && chars === current.length) { erasing = true; delay = 1700; }
    else if (erasing && chars === 0) { erasing = false; word = (word + 1) % words.length; delay = 350; }
    setTimeout(tick, delay);
  };
  setTimeout(tick, 2600);
})();

(() => {
  const lab = $("[data-lab]");
  if (!lab) return;
  const tabs = $$("[role=tab]", lab);
  const panels = $$("[data-panel]", lab);
  const show = (name, focus) => {
    tabs.forEach((tab) => {
      const on = tab.dataset.tab === name;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      if (on && focus) tab.focus();
    });
    panels.forEach((panel) => {
      const on = panel.dataset.panel === name;
      panel.hidden = !on;
      if (on) { panel.classList.remove("is-shown"); void panel.offsetWidth; panel.classList.add("is-shown"); }
    });
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => show(tab.dataset.tab));
    tab.addEventListener("keydown", (event) => {
      const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      if (!step) return;
      event.preventDefault();
      show(tabs[(index + step + tabs.length) % tabs.length].dataset.tab, true);
    });
  });
})();

(() => {
  const out = $("[data-term-out]");
  if (!out) return;
  const form = $("[data-term-form]");
  const input = $("[data-term-input]");
  const balNode = $("[data-term-bal]");
  const invNode = $("[data-term-inv]");
  const barNode = $("[data-mission-bar]");
  const missionNodes = $$("[data-m]");
  const state = { bal: 2500, inv: [], done: new Set(), homes: [], kitAt: 0, busy: false, afk: false, history: [], cursor: 0 };
  const commands = ["help", "ras", "spawn", "home", "sethome", "homes", "warp", "bal", "pay", "ah", "kit", "rasvault", "who", "afk", "clear"];
  const items = [{ id: 1, price: 850 }, { id: 2, price: 2500 }, { id: 3, price: 320 }];

  const line = (text, kind = "tl-info", tag) => {
    const row = document.createElement("div");
    row.className = "tl " + kind;
    if (tag) {
      const label = document.createElement("span");
      label.className = "tl-tag";
      label.textContent = "[" + tag + "]";
      row.appendChild(label);
    }
    row.appendChild(document.createTextNode(text));
    out.appendChild(row);
    while (out.children.length > 60) out.firstChild.remove();
    return row;
  };

  const refresh = (bump) => {
    balNode.textContent = money(state.bal);
    if (bump) { balNode.classList.remove("is-bump"); void balNode.offsetWidth; balNode.classList.add("is-bump"); }
    invNode.textContent = "";
    if (!state.inv.length) {
      const empty = document.createElement("span");
      empty.className = "inv-empty";
      empty.textContent = t("inv-empty");
      invNode.appendChild(empty);
    }
    state.inv.forEach((key) => {
      const chip = document.createElement("span");
      chip.textContent = t(key);
      invNode.appendChild(chip);
    });
    missionNodes.forEach((node) => node.classList.toggle("is-done", state.done.has(node.dataset.m)));
    barNode.style.width = (state.done.size / missionNodes.length) * 100 + "%";
  };

  const complete = (id) => {
    if (state.done.has(id)) return;
    state.done.add(id);
    refresh();
    if (state.done.size === missionNodes.length) {
      setTimeout(() => {
        toast(t("m-done"));
        line(t("t-finish"), "tl-ok", "RasPlugins");
        const box = out.getBoundingClientRect();
        document.dispatchEvent(new CustomEvent("ras:burst", { detail: { x: box.left + box.width / 2, y: box.top + box.height / 2 } }));
      }, 450);
    }
  };

  const teleport = (done) => {
    if (state.busy) { line(t("t-busy"), "tl-err", "RasCore"); return; }
    state.busy = true;
    let n = 3;
    line(t("t-tp", { n }), "tl-info", "RasCore");
    const timer = setInterval(() => {
      n--;
      if (n > 0) line(t("t-tp", { n }), "tl-info", "RasCore");
      else { clearInterval(timer); state.busy = false; done(); }
    }, 650);
  };

  const buy = (item, button) => {
    const name = t("it-" + item.id);
    if (state.bal < item.price) { line(t("t-nofunds", { v: money(state.bal) }), "tl-err", "RasAuction"); return; }
    state.bal -= item.price;
    state.inv.push("it-" + item.id);
    button.classList.add("is-sold");
    line(t("t-ah-buy", { i: name, a: money(item.price), v: money(state.bal) }), "tl-ok", "RasAuction");
    refresh(true);
    complete("ah");
  };

  const showAuction = () => {
    line(t("t-ah-head"), "tl-info", "RasAuction");
    const list = document.createElement("div");
    list.className = "tl tl-list";
    items.forEach((item) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "ah-item";
      const icon = document.createElement("i");
      icon.textContent = "◆";
      const name = document.createElement("span");
      name.textContent = t("it-" + item.id);
      const price = document.createElement("b");
      price.textContent = money(item.price);
      button.append(icon, name, price);
      button.addEventListener("click", () => buy(item, button));
      list.appendChild(button);
    });
    out.appendChild(list);
  };

  const run = (raw) => {
    const text = raw.trim();
    if (!text) return;
    line("› " + text, "tl-cmd");
    state.history.push(text);
    state.cursor = state.history.length;
    const [first, ...args] = text.replace(/^\//, "").split(/\s+/);
    const name = first.toLowerCase();
    const arg = (args[0] || "").slice(0, 16);

    switch (name) {
      case "help": case "pomoc":
        line(t("t-help"), "tl-info", "RasCore");
        break;
      case "ras": case "menu": case "gui":
        line(t("t-ras"), "tl-ok", "RasCore");
        break;
      case "spawn":
        teleport(() => { line(t("t-spawned"), "tl-ok", "RasCore"); complete("spawn"); });
        break;
      case "sethome": {
        const home = arg || "home";
        if (!state.homes.includes(home) && state.homes.length >= 7) { line(t("t-homefull"), "tl-err", "RasCore"); break; }
        if (!state.homes.includes(home)) state.homes.push(home);
        line(t("t-sethome", { n: home, c: state.homes.length }), "tl-ok", "RasCore");
        break;
      }
      case "homes":
        line(state.homes.length ? t("t-homes", { l: state.homes.join(", ") }) : t("t-nohomes"), "tl-info", "RasCore");
        break;
      case "home":
        if (!arg) { line(state.homes.length ? t("t-homes", { l: state.homes.join(", ") }) : t("t-nohomes"), "tl-info", "RasCore"); break; }
        if (!state.homes.includes(arg)) { line(t("t-nohome"), "tl-err", "RasCore"); break; }
        teleport(() => line(t("t-home-ok", { n: arg }), "tl-ok", "RasCore"));
        break;
      case "warp":
        if (!arg) { line(t("t-warps"), "tl-info", "RasCore"); break; }
        if (!["spawn", "mine", "arena", "shop"].includes(arg.toLowerCase())) { line(t("t-nowarp"), "tl-err", "RasCore"); break; }
        teleport(() => line(t("t-warp-ok", { n: arg.toLowerCase() }), "tl-ok", "RasCore"));
        break;
      case "bal": case "balance": case "money":
        line(t("t-bal", { v: money(state.bal) }), "tl-ok", "RasCore");
        complete("bal");
        break;
      case "pay": {
        if (!args[0] || !args[1]) { line(t("t-pay-usage"), "tl-err", "RasCore"); break; }
        const amount = parseAmount(args[1]);
        if (!(amount > 0)) { line(t("t-badamt"), "tl-err", "RasCore"); break; }
        if (amount > state.bal) { line(t("t-nofunds", { v: money(state.bal) }), "tl-err", "RasCore"); break; }
        state.bal -= amount;
        line(t("t-pay-ok", { a: money(amount), p: arg, v: money(state.bal) }), "tl-ok", "RasCore");
        refresh(true);
        break;
      }
      case "ah": case "rynek":
        showAuction();
        break;
      case "kit": case "kits": case "kity": {
        if (!arg) { line(t("t-kit-list"), "tl-info", "RasCore"); break; }
        if (!["gracz", "player"].includes(arg.toLowerCase())) { line(t("t-kit-none"), "tl-err", "RasCore"); break; }
        const wait = Math.ceil((state.kitAt - Date.now()) / 1000);
        if (wait > 0) { line(t("t-kit-cd", { s: wait }), "tl-err", "RasCore"); break; }
        state.kitAt = Date.now() + 60000;
        if (!state.inv.includes("inv-kit")) state.inv.push("inv-kit");
        line(t("t-kit-ok"), "tl-ok", "RasCore");
        refresh(true);
        complete("kit");
        break;
      }
      case "rasvault": {
        const sub = (args[0] || "").toLowerCase();
        const player = (args[1] || "").slice(0, 16);
        if (!["addmoney", "delmoney", "resetmoney"].includes(sub) || !player) { line(t("t-vault-usage"), "tl-err", "RasVault"); break; }
        const self = player.toLowerCase() === "steve";
        if (sub === "resetmoney") {
          if (self) state.bal = 0;
          line(t("t-vault-reset", { p: player }), "tl-ok", "RasVault");
          refresh(true);
          break;
        }
        const amount = parseAmount(args[2] || "");
        if (!(amount > 0)) { line(t("t-badamt"), "tl-err", "RasVault"); break; }
        if (self) state.bal = Math.max(0, state.bal + (sub === "addmoney" ? amount : -amount));
        line(t(sub === "addmoney" ? "t-vault-add" : "t-vault-del", { a: money(amount), p: player }), "tl-ok", "RasVault");
        refresh(true);
        break;
      }
      case "who": case "list":
        line(t("t-who"), "tl-info", "RasCore");
        break;
      case "afk":
        state.afk = !state.afk;
        line(t(state.afk ? "t-afk-on" : "t-afk-off"), "tl-info", "RasCore");
        break;
      case "clear": case "cls":
        out.textContent = "";
        break;
      default:
        line(t("t-unknown"), "tl-err");
    }
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    run(input.value);
    input.value = "";
  });
  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp" && state.history.length) {
      event.preventDefault();
      state.cursor = Math.max(0, state.cursor - 1);
      input.value = state.history[state.cursor];
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      state.cursor = Math.min(state.history.length, state.cursor + 1);
      input.value = state.history[state.cursor] || "";
    } else if (event.key === "Tab") {
      const typed = input.value.replace(/^\//, "").toLowerCase();
      const match = typed && !typed.includes(" ") ? commands.find((c) => c.startsWith(typed)) : null;
      if (match) { event.preventDefault(); input.value = "/" + match; }
    }
  });
  $$("[data-cmd]").forEach((button) => button.addEventListener("click", () => run(button.dataset.cmd)));

  line(t("t-welcome"), "tl-info", "RasPlugins");
  refresh();
  document.addEventListener("ras:lang", () => refresh());
})();

(() => {
  const panel = $("[data-panel=fmt]");
  if (!panel) return;
  const input = $("[data-fmt-input]", panel);
  const range = $("[data-fmt-range]", panel);
  const symbolInput = $("[data-fmt-symbol]", panel);
  const result = $("[data-fmt-out]", panel);
  const raw = $("[data-fmt-raw]", panel);
  const list = $("[data-fmt-list]", panel);
  const precisionButtons = $$("[data-prec]", panel);
  const samples = [999, 1500, 25000, 1250000, 7400000000, 3100000000000];
  const state = { value: 1250000, precision: 2, symbol: "$" };

  const update = (source) => {
    const text = formatAmount(state.value, state.precision, state.symbol);
    if (result.textContent !== text) {
      result.textContent = text;
      result.animate([{ transform: "scale(1.04)", opacity: 0.6 }, { transform: "none", opacity: 1 }], { duration: 240, easing: "cubic-bezier(.2,.7,.2,1)" });
    }
    raw.textContent = "= " + state.value.toLocaleString(root.lang === "en" ? "en-US" : "pl-PL", { maximumFractionDigits: 2 });
    if (source !== "input") { input.value = String(state.value); input.classList.remove("is-bad"); }
    if (source !== "range") range.value = String(Math.min(14, Math.log10(Math.max(1, state.value))));
    precisionButtons.forEach((button) => button.setAttribute("aria-pressed", String(+button.dataset.prec === state.precision)));
    list.querySelectorAll(".fmt-row").forEach((row, index) => {
      row.lastChild.textContent = formatAmount(samples[index], state.precision, state.symbol);
    });
  };

  samples.forEach((sample) => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "fmt-row";
    const left = document.createElement("span");
    left.textContent = sample.toLocaleString("en-US").split(",").join(" ");
    const right = document.createElement("b");
    row.append(left, right);
    row.addEventListener("click", () => { state.value = sample; update(); });
    list.appendChild(row);
  });

  input.addEventListener("input", () => {
    const value = parseAmount(input.value);
    input.classList.toggle("is-bad", Number.isNaN(value));
    if (!Number.isNaN(value)) { state.value = value; update("input"); }
  });
  range.addEventListener("input", () => {
    state.value = +Math.pow(10, parseFloat(range.value)).toPrecision(3);
    update("range");
  });
  symbolInput.addEventListener("input", () => { state.symbol = symbolInput.value.trim().slice(0, 3); update("symbol"); });
  precisionButtons.forEach((button) => button.addEventListener("click", () => { state.precision = +button.dataset.prec; update("prec"); }));
  document.addEventListener("ras:lang", () => update("lang"));
  update();
})();

(() => {
  const pick = $("[data-inst-pick]");
  if (!pick) return;
  const tree = $("[data-inst-tree]");
  const noteNode = $("[data-inst-note]");
  const reqNode = $("[data-inst-req]");
  const links = $("[data-inst-links]");
  const plugins = [
    { id: "vault", name: "RasVault", file: "RasVault-0.2.0.jar", page: "rasvault.html", deps: [], icon: "⌘", tone: "icon-white", chip: "chip-vault", dep: "inst-dep-vault" },
    { id: "core", name: "RasCore", file: "RasCore-1.2.jar", page: "rascore.html", deps: ["vault"], icon: "✦", tone: "icon-pink", chip: "chip-core", dep: "inst-dep-core" },
    { id: "auction", name: "RasAuction", file: "RasAuction-0.2.1.jar", page: "rasauction.html", deps: ["core", "vault"], icon: "◈", tone: "icon-purple", chip: "chip-auction", dep: "inst-dep-auction" }
  ];
  const byId = Object.fromEntries(plugins.map((plugin) => [plugin.id, plugin]));
  const selected = new Set(["core", "vault"]);
  let note = null;

  const cards = plugins.map((plugin) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "inst-card";
    const icon = document.createElement("span");
    icon.className = "inst-ico " + plugin.tone;
    icon.textContent = plugin.icon;
    const text = document.createElement("span");
    const title = document.createElement("b");
    title.textContent = plugin.name;
    const sub = document.createElement("small");
    text.append(title, sub);
    const check = document.createElement("span");
    check.className = "inst-check";
    check.textContent = "✓";
    card.append(icon, text, check);
    card.addEventListener("click", () => toggle(plugin.id));
    pick.appendChild(card);
    return { plugin, card, sub };
  });

  const toggle = (id) => {
    const plugin = byId[id];
    if (selected.has(id)) {
      const dependents = plugins.filter((other) => selected.has(other.id) && other.deps.includes(id));
      selected.delete(id);
      dependents.forEach((other) => selected.delete(other.id));
      note = dependents.length ? { key: "inst-removed", n: dependents.map((other) => other.name).join(", ") } : null;
    } else {
      const added = plugin.deps.filter((dep) => !selected.has(dep));
      selected.add(id);
      plugin.deps.forEach((dep) => selected.add(dep));
      note = added.length ? { key: "inst-added", n: added.map((dep) => byId[dep].name).join(", ") } : null;
    }
    render();
  };

  const render = () => {
    cards.forEach(({ plugin, card, sub }) => {
      card.setAttribute("aria-pressed", String(selected.has(plugin.id)));
      sub.textContent = t(plugin.chip) + " · " + t(plugin.dep);
    });
    const chosen = plugins.filter((plugin) => selected.has(plugin.id));
    tree.textContent = "";
    if (!chosen.length) {
      const empty = document.createElement("div");
      empty.className = "tree-row tree-dir";
      empty.textContent = t("inst-empty");
      tree.appendChild(empty);
    } else {
      const dir = document.createElement("div");
      dir.className = "tree-row tree-dir";
      dir.textContent = "plugins/";
      tree.appendChild(dir);
      chosen.forEach((plugin, index) => {
        const row = document.createElement("div");
        row.className = "tree-row";
        row.style.setProperty("--i", index + 1);
        const file = document.createElement("b");
        file.textContent = plugin.file;
        row.append(document.createTextNode(index === chosen.length - 1 ? "└─ " : "├─ "), file);
        tree.appendChild(row);
      });
    }
    noteNode.textContent = note ? t(note.key, { n: note.n }) : "";
    const needsJava = chosen.some((plugin) => plugin.id !== "vault");
    reqNode.textContent = chosen.length ? t("inst-req", { r: needsJava ? "Paper 26.2+ · Java 25" : "Paper" }) : "";
    links.textContent = "";
    chosen.forEach((plugin) => {
      const anchor = document.createElement("a");
      anchor.className = "mini-link";
      anchor.href = plugin.page;
      anchor.textContent = t("inst-page", { n: plugin.name });
      links.appendChild(anchor);
    });
    if (chosen.length) {
      const copy = document.createElement("button");
      copy.type = "button";
      copy.className = "mini-link";
      copy.dataset.copy = chosen.map((plugin) => plugin.file).join("\n");
      copy.textContent = t("inst-copy");
      links.appendChild(copy);
    }
  };

  document.addEventListener("ras:lang", render);
  render();
})();

(() => {
  const section = $("#komendy");
  if (!section) return;
  const table = $(".doc-table", section);
  if (!table) return;
  const rows = $$(".doc-row:not(.head)", table);

  rows.forEach((row) => $$("code", row).forEach((code) => {
    code.dataset.copy = code.textContent.trim().split(/\s{2,}/)[0];
  }));

  const wrap = document.createElement("label");
  wrap.className = "doc-search";
  const icon = document.createElement("span");
  icon.textContent = "⌕";
  icon.setAttribute("aria-hidden", "true");
  const search = document.createElement("input");
  search.type = "search";
  search.autocomplete = "off";
  search.dataset.i18nPh = "doc-search-ph";
  search.placeholder = t("doc-search-ph");
  wrap.append(icon, search);
  table.before(wrap);

  const empty = document.createElement("div");
  empty.className = "doc-empty";
  empty.dataset.i18n = "doc-empty";
  empty.textContent = t("doc-empty");
  empty.hidden = true;
  table.appendChild(empty);

  search.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    rows.forEach((row) => {
      const match = !query || row.textContent.toLowerCase().includes(query);
      row.hidden = !match;
      if (match) visible++;
    });
    empty.hidden = visible > 0;
  });
})();

if (fine) {
  const probe = document.createElement("div");
  probe.style.cssText = "position:fixed;left:100px;top:0;width:1px;height:1px;visibility:hidden;pointer-events:none";
  document.body.appendChild(probe);
  let factor = 1;
  const calibrate = () => { factor = probe.getBoundingClientRect().left / 100 || 1; };
  calibrate();

  $$(".project-card,.gate,.download-panel").forEach((card) => {
    const tilt = card.classList.contains("project-card") && !reduce;
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", (event.clientX - rect.left) / factor + "px");
      card.style.setProperty("--my", (event.clientY - rect.top) / factor + "px");
      if (tilt) {
        card.style.setProperty("--ry", (((event.clientX - rect.left) / rect.width - 0.5) * 7).toFixed(2) + "deg");
        card.style.setProperty("--rx", ((0.5 - (event.clientY - rect.top) / rect.height) * 7).toFixed(2) + "deg");
      }
    });
    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  });

  if (!reduce) {
    $$(".button,.nav-cta").forEach((control) => {
      control.addEventListener("mousemove", (event) => {
        if (control.classList.contains("is-locked")) return;
        const rect = control.getBoundingClientRect();
        const dx = (event.clientX - rect.left - rect.width / 2) * 0.16;
        const dy = (event.clientY - rect.top - rect.height / 2) * 0.22;
        control.style.setProperty("--bx", Math.max(-7, Math.min(7, dx / factor)).toFixed(1) + "px");
        control.style.setProperty("--by", Math.max(-5, Math.min(5, dy / factor)).toFixed(1) + "px");
      });
      control.addEventListener("mouseleave", () => {
        control.style.setProperty("--bx", "0px");
        control.style.setProperty("--by", "0px");
      });
    });
  }

  const heroArt = $(".hero-art");
  const hero = $(".hero");
  if (heroArt && hero && !reduce) {
    hero.addEventListener("mousemove", (event) => {
      heroArt.style.setProperty("--px", (event.clientX / innerWidth - 0.5) * 2);
      heroArt.style.setProperty("--py", (event.clientY / innerHeight - 0.5) * 2);
    });
    hero.addEventListener("mouseleave", () => {
      heroArt.style.setProperty("--px", 0);
      heroArt.style.setProperty("--py", 0);
    });
  }

  const make = (tag, className) => {
    const node = document.createElement(tag);
    node.className = className;
    document.body.appendChild(node);
    return node;
  };
  const canvas = make("canvas", "cursor-canvas");
  const dot = make("div", "cursor-dot");
  const ring = make("div", "cursor-ring");
  const ctx = canvas.getContext("2d");
  const resize = () => {
    calibrate();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    canvas.style.width = innerWidth / factor + "px";
    canvas.style.height = innerHeight / factor + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  addEventListener("resize", resize);
  root.classList.add("has-cursor");

  const HOVER = "a,button,input,label,select,[role=button],[role=tab],[data-copy],.faq-question";
  const colors = ["#f28cb5", "#f28cb5", "#df6c9e", "#ffd9e8", "#aa8bff"];
  const particles = [];
  let mx = 0, my = 0, rx = 0, ry = 0, lx = null, ly = null, shown = false;

  const spawn = (x, y, burst) => {
    if (particles.length > 160) return;
    const angle = Math.random() * Math.PI * 2;
    const speed = burst ? 0.8 + Math.random() * 2.2 : Math.random() * 0.45;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed + (burst ? 0 : 0.18),
      life: 1,
      decay: 0.019 + Math.random() * 0.022,
      r: 2 + Math.random() * (burst ? 2.4 : 2),
      c: colors[(Math.random() * colors.length) | 0],
      star: Math.random() < 0.14
    });
  };

  addEventListener("mousemove", (event) => {
    mx = event.clientX;
    my = event.clientY;
    if (!shown) { shown = true; rx = mx; ry = my; lx = mx; ly = my; document.body.classList.add("cursor-on"); }
    dot.style.transform = `translate3d(${mx / factor}px,${my / factor}px,0)`;
    ring.classList.toggle("is-hover", !!event.target.closest?.(HOVER));
    if (!reduce) {
      const distance = Math.hypot(mx - lx, my - ly);
      const count = Math.min(3, 1 + Math.floor(distance / 14));
      for (let i = 0; i < count; i++) {
        const k = (i + 1) / count;
        spawn(lx + (mx - lx) * k, ly + (my - ly) * k, false);
      }
    }
    lx = mx;
    ly = my;
  }, { passive: true });
  document.addEventListener("mouseleave", () => document.body.classList.remove("cursor-on"));
  document.addEventListener("mouseenter", () => { if (shown) document.body.classList.add("cursor-on"); });
  addEventListener("mousedown", () => {
    ring.classList.add("is-down");
    if (!reduce) for (let i = 0; i < 11; i++) spawn(mx, my, true);
  });
  addEventListener("mouseup", () => ring.classList.remove("is-down"));
  document.addEventListener("ras:burst", (event) => {
    if (reduce) return;
    for (let i = 0; i < 46; i++) spawn(event.detail.x, event.detail.y, true);
  });

  const star = (x, y, r) => {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const radius = i % 2 ? r * 0.3 : r * 1.7;
      const angle = (Math.PI / 4) * i - Math.PI / 2;
      ctx.lineTo(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
    }
    ctx.closePath();
    ctx.fill();
  };

  const frame = () => {
    rx += (mx - rx) * (reduce ? 1 : 0.18);
    ry += (my - ry) * (reduce ? 1 : 0.18);
    ring.style.transform = `translate3d(${rx / factor}px,${ry / factor}px,0)`;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.97;
      p.vy = p.vy * 0.97 + 0.01;
      p.life -= p.decay;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      ctx.fillStyle = p.c;
      ctx.globalAlpha = Math.min(1, p.life * 1.3);
      if (p.star) star(p.x, p.y, p.r * (0.6 + p.life * 0.6));
      else {
        const size = Math.max(2, Math.round(p.r * p.life));
        ctx.fillRect(Math.round(p.x / 2) * 2, Math.round(p.y / 2) * 2, size, size);
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
