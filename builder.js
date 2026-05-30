const GUEST_INDEX_HTML = "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n  <meta name=\"theme-color\" content=\"#221136\" />\n  <title>Restaurant Allergen Guide</title>\n  <link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n  <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n  <link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap\" rel=\"stylesheet\">\n  <link rel=\"stylesheet\" href=\"styles.css\" />\n</head>\n<body>\n  <div class=\"app-shell\">\n    <header class=\"hero\" aria-labelledby=\"page-title\">\n      <nav class=\"topbar\" aria-label=\"Site header\">\n        <a class=\"logo\" href=\"#top\" aria-label=\"Restaurant Allergen Guide Home\">\n          <span class=\"logo-mark\">A</span>\n          <span class=\"logo-text\" data-restaurant-name>Restaurant Name</span>\n        </a>\n        <button class=\"ghost-button\" id=\"reset-button\" type=\"button\">Reset</button>\n      </nav>\n\n      <section class=\"hero-card\" id=\"top\">\n        <div class=\"hero-copy\">\n          <p class=\"restaurant-label\" data-restaurant-name>Restaurant Name</p>\n          <h1 id=\"page-title\">Find allergy-friendly menu options fast.</h1>\n          <p class=\"hero-subtitle\">\n            Tap an allergen, or multiple allergens, below to instantly see which menu items are clear, contain it, or may involve cross contamination.\n          </p>\n        </div>\n\n        <div class=\"hero-panel\" aria-label=\"Current selection summary\">\n          <span class=\"panel-label\">Selected allergen(s)</span>\n          <strong id=\"selected-allergen\">None selected</strong>\n          <span class=\"panel-note\" id=\"selected-note\">Select one or more allergens to begin.</span>\n        </div>\n      </section>\n    </header>\n\n    <main class=\"content\">\n      <section class=\"disclaimer\" aria-label=\"Allergy disclaimer\">\n        <strong>Important:</strong>\n        <span id=\"disclaimer-text\">Always tell your server about allergies before ordering. Ingredient lists can change, and cross-contact may be possible.</span>\n      </section>\n\n      <section class=\"controls-card\" aria-labelledby=\"allergen-heading\">\n        <div class=\"section-heading\">\n          <div>\n            <p class=\"eyebrow\">Step 1</p>\n            <h2 id=\"allergen-heading\">Choose an allergen</h2>\n          </div>\n          <span class=\"small-pill\" id=\"item-total\">0 menu items</span>\n        </div>\n\n        <div class=\"allergen-grid\" id=\"allergen-buttons\" role=\"list\" aria-label=\"Allergen filters\"></div>\n\n        <div class=\"selected-chips-wrap\" aria-live=\"polite\">\n          <div class=\"selected-chips-header\">\n            <span>Selected allergen(s)</span>\n            <button class=\"clear-selection-button\" id=\"clear-selection-button\" type=\"button\">Clear all</button>\n          </div>\n          <div class=\"selected-chips\" id=\"selected-chips\">\n            <span class=\"empty-chip-message\">No allergens selected yet.</span>\n          </div>\n        </div>\n      </section>\n\n      <section class=\"status-grid\" aria-label=\"Allergen counts\">\n        <article class=\"stat-card safe-stat\">\n          <span class=\"stat-label\">Clear</span>\n          <strong id=\"free-count\">0</strong>\n          <span class=\"stat-caption\">items without the selected allergen(s)</span>\n        </article>\n        <article class=\"stat-card caution-stat\">\n          <span class=\"stat-label\">Cross contamination</span>\n          <strong id=\"cross-count\">0</strong>\n          <span class=\"stat-caption\">items with possible cross-contact</span>\n        </article>\n        <article class=\"stat-card danger-stat\">\n          <span class=\"stat-label\">Contains</span>\n          <strong id=\"contains-count\">0</strong>\n          <span class=\"stat-caption\">items that contain selected allergen(s)</span>\n        </article>\n      </section>\n\n      <section class=\"results-shell\" aria-labelledby=\"results-heading\">\n        <div class=\"section-heading results-heading-row\">\n          <div>\n            <p class=\"eyebrow\">Step 2</p>\n            <h2 id=\"results-heading\">Review your results</h2>\n          </div>\n        </div>\n\n        <div class=\"results-grid\">\n          <article class=\"result-card free-card\">\n            <header class=\"result-card-header\">\n              <div>\n                <p class=\"card-kicker\">May be options</p>\n                <h3>Does not contain selected allergen(s)</h3>\n              </div>\n              <span class=\"result-count\" id=\"free-count-small\">0</span>\n            </header>\n            <div class=\"result-list\" id=\"free-list\"></div>\n          </article>\n\n          <article class=\"result-card cross-card\">\n            <header class=\"result-card-header\">\n              <div>\n                <p class=\"card-kicker\">Ask server</p>\n                <h3>Possible cross contamination</h3>\n              </div>\n              <span class=\"result-count\" id=\"cross-count-small\">0</span>\n            </header>\n            <div class=\"result-list\" id=\"cross-list\"></div>\n          </article>\n\n          <article class=\"result-card contains-card\">\n            <header class=\"result-card-header\">\n              <div>\n                <p class=\"card-kicker\">Avoid</p>\n                <h3>Contains selected allergen(s)</h3>\n              </div>\n              <span class=\"result-count\" id=\"contains-count-small\">0</span>\n            </header>\n            <div class=\"result-list\" id=\"contains-list\"></div>\n          </article>\n        </div>\n      </section>\n\n\n    </main>\n  </div>\n\n  <div class=\"sticky-results-bar\" id=\"sticky-results-bar\" aria-live=\"polite\">\n    <div class=\"sticky-results-copy\">\n      <strong id=\"selected-count-label\">No allergens selected</strong>\n      <span>Select all allergens that apply, then review your results.</span>\n    </div>\n    <button class=\"view-results-button\" id=\"view-results-button\" type=\"button\">View Results</button>\n  </div>\n\n  <script src=\"menu-data.js\"></script>\n  <script src=\"script.js\"></script>\n</body>\n</html>\n";
const GUEST_STYLES_CSS = ":root {\n  --caution: #f2c14e;\n  --caution-2: #ffe7a3;\n  --bg: #09050f;\n  --surface: rgba(255, 255, 255, 0.075);\n  --purple: #2b1243;\n  --purple-2: #42185f;\n  --yellow: #d5a019;\n  --yellow-2: #f0c960;\n  --red: #8e2018;\n  --red-2: #ff7666;\n  --safe: #40d98f;\n  --safe-2: #a7f3c1;\n  --text: #fffaf4;\n  --muted: #cabde5;\n  --muted-2: #9f92be;\n  --border: rgba(255, 255, 255, 0.13);\n  --border-strong: rgba(255, 255, 255, 0.22);\n  --shadow: 0 24px 70px rgba(0, 0, 0, 0.45);\n  --radius-lg: 28px;\n  --radius-pill: 999px;\n}\n\n* { box-sizing: border-box; }\nhtml { scroll-behavior: smooth; }\n\nbody {\n  margin: 0;\n  min-height: 100vh;\n  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  color: var(--text);\n  background:\n    radial-gradient(circle at 12% 0%, rgba(213, 160, 25, 0.26), transparent 28rem),\n    radial-gradient(circle at 88% 12%, rgba(142, 32, 24, 0.38), transparent 26rem),\n    radial-gradient(circle at 50% -8%, rgba(98, 38, 142, 0.55), transparent 34rem),\n    linear-gradient(145deg, #07030d 0%, #13081e 48%, #08040d 100%);\n  background-attachment: fixed;\n  padding-bottom: 112px;\n}\n\nbody::before {\n  content: \"\";\n  position: fixed;\n  inset: 0;\n  pointer-events: none;\n  opacity: 0.25;\n  background-image:\n    linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),\n    linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);\n  background-size: 46px 46px;\n  mask-image: linear-gradient(to bottom, black, transparent 75%);\n}\n\nbutton { font: inherit; }\nbutton, a { -webkit-tap-highlight-color: transparent; }\n\n.app-shell {\n  position: relative;\n  z-index: 1;\n  width: min(1120px, 100%);\n  margin: 0 auto;\n  padding: 18px 16px 40px;\n}\n\n.topbar {\n  position: sticky;\n  top: 12px;\n  z-index: 10;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 16px;\n  padding: 10px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius-pill);\n  background: rgba(9, 5, 15, 0.68);\n  backdrop-filter: blur(22px);\n  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.25);\n}\n\n.logo {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  color: var(--text);\n  text-decoration: none;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n}\n\n.logo-mark {\n  display: grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  border-radius: 50%;\n  color: #21102d;\n  background: linear-gradient(145deg, #ffe28a 0%, var(--yellow) 48%, #b12a21 100%);\n  box-shadow: 0 12px 30px rgba(213, 160, 25, 0.2);\n}\n\n.logo-text {\n  font-size: 0.95rem;\n  max-width: 54vw;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.ghost-button {\n  border: 1px solid var(--border);\n  border-radius: var(--radius-pill);\n  color: var(--text);\n  background: rgba(255, 255, 255, 0.06);\n  padding: 10px 14px;\n  cursor: pointer;\n  font-weight: 700;\n}\n\n.hero-card, .controls-card, .result-card, .stat-card, .disclaimer {\n  border: 1px solid var(--border);\n  background: linear-gradient(160deg, rgba(255, 255, 255, 0.105), rgba(255, 255, 255, 0.045));\n  backdrop-filter: blur(22px);\n  box-shadow: var(--shadow);\n}\n\n.hero-card {\n  display: grid;\n  gap: 18px;\n  grid-template-columns: 1fr;\n  align-items: stretch;\n  overflow: hidden;\n  padding: 22px;\n  border-radius: 34px;\n}\n\n.eyebrow {\n  margin: 0 0 8px;\n  color: var(--yellow-2);\n  font-size: 0.74rem;\n  font-weight: 800;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n}\n\n.restaurant-label {\n  display: inline-flex;\n  width: fit-content;\n  margin: 0 0 10px;\n  padding: 8px 12px;\n  border: 1px solid rgba(240, 201, 96, 0.42);\n  border-radius: var(--radius-pill);\n  color: #fff8dd;\n  background: linear-gradient(135deg, rgba(213, 160, 25, 0.23), rgba(142, 32, 24, 0.16));\n  font-size: 0.82rem;\n  font-weight: 900;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n\nh1, h2, h3, p { margin-top: 0; }\nh1 {\n  max-width: 760px;\n  margin-bottom: 12px;\n  font-size: clamp(2.2rem, 9vw, 5.7rem);\n  line-height: 0.92;\n  letter-spacing: -0.075em;\n}\n\n.hero-subtitle {\n  max-width: 660px;\n  margin-bottom: 0;\n  color: var(--muted);\n  font-size: clamp(1rem, 2vw, 1.2rem);\n  line-height: 1.6;\n}\n\n.hero-panel {\n  position: relative;\n  display: grid;\n  align-content: end;\n  min-height: 190px;\n  overflow: hidden;\n  padding: 22px;\n  border-radius: 26px;\n  background:\n    radial-gradient(circle at top right, rgba(255, 224, 138, 0.46), transparent 12rem),\n    linear-gradient(145deg, rgba(142, 32, 24, 0.74), rgba(43, 18, 67, 0.9));\n  border: 1px solid rgba(255, 255, 255, 0.16);\n}\n\n.panel-label, .panel-note {\n  position: relative;\n  color: rgba(255, 250, 244, 0.74);\n  font-size: 0.82rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n}\n\n.hero-panel strong {\n  position: relative;\n  display: block;\n  margin: 10px 0;\n  font-size: clamp(2rem, 10vw, 4rem);\n  line-height: 0.92;\n  letter-spacing: -0.055em;\n}\n\n.content { display: grid; gap: 16px; margin-top: 16px; }\n.controls-card { padding: 18px; border-radius: var(--radius-lg); }\n\n.section-heading {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 16px;\n  margin-bottom: 14px;\n}\n\n.section-heading h2 {\n  margin: 0;\n  font-size: clamp(1.35rem, 4vw, 2.1rem);\n  letter-spacing: -0.045em;\n}\n\n.small-pill {\n  flex: 0 0 auto;\n  display: inline-flex;\n  align-items: center;\n  min-height: 34px;\n  padding: 8px 12px;\n  border: 1px solid var(--border);\n  border-radius: var(--radius-pill);\n  color: var(--muted);\n  background: rgba(255, 255, 255, 0.055);\n  font-size: 0.82rem;\n  font-weight: 800;\n}\n\n.allergen-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n\n.allergen-button {\n  position: relative;\n  min-height: 56px;\n  overflow: hidden;\n  border: 1px solid var(--border);\n  border-radius: 18px;\n  padding: 13px 13px 13px 44px;\n  color: var(--text);\n  background: rgba(255, 255, 255, 0.055);\n  text-align: left;\n  cursor: pointer;\n  font-weight: 800;\n  letter-spacing: -0.02em;\n}\n\n.allergen-button::before {\n  content: \"\";\n  position: absolute;\n  left: 14px;\n  top: 50%;\n  width: 18px;\n  height: 18px;\n  transform: translateY(-50%);\n  border-radius: 50%;\n  background: linear-gradient(145deg, var(--purple-2), var(--red));\n  box-shadow: inset 0 0 0 5px rgba(255, 255, 255, 0.16);\n}\n\n.allergen-button.active {\n  color: #21102d;\n  border-color: rgba(255, 255, 255, 0.44);\n  background: linear-gradient(145deg, #ffeaa2 0%, var(--yellow) 42%, #bf3329 100%);\n  box-shadow: 0 18px 40px rgba(213, 160, 25, 0.18);\n}\n\n.selected-chips-wrap {\n  display: grid;\n  gap: 10px;\n  margin-top: 14px;\n  padding: 14px;\n  border-radius: 20px;\n  border: 1px solid var(--border);\n  background: rgba(0, 0, 0, 0.18);\n}\n\n.selected-chips-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  color: var(--muted);\n  font-size: 0.78rem;\n  font-weight: 900;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n}\n\n.clear-selection-button {\n  color: #fff7f5;\n  background: linear-gradient(135deg, #c0392b, #8c1c13);\n  border: 1px solid rgba(255, 205, 198, 0.58);\n  border-radius: var(--radius-pill);\n  padding: 7px 10px;\n  cursor: pointer;\n  font-size: 0.72rem;\n  font-weight: 900;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n}\n\n.selected-chips { display: flex; flex-wrap: wrap; gap: 8px; min-height: 36px; align-items: center; overflow: visible; }\n\n.selected-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  max-width: 100%;\n  border: 1px solid rgba(255, 255, 255, 0.34);\n  border-radius: var(--radius-pill);\n  padding: 8px 10px 8px 12px;\n  color: #21102d;\n  background: linear-gradient(145deg, #ffeaa2 0%, var(--yellow) 45%, #bf3329 100%);\n  cursor: pointer;\n  font-size: 0.84rem;\n  font-weight: 900;\n  white-space: normal;\n  overflow-wrap: anywhere;\n}\n\n.selected-chip strong {\n  display: grid;\n  place-items: center;\n  width: 19px;\n  height: 19px;\n  border-radius: 50%;\n  color: #ffeaa2;\n  background: rgba(33, 16, 45, 0.9);\n  line-height: 1;\n}\n\n.empty-chip-message { color: var(--muted-2); font-size: 0.92rem; }\n\n.status-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }\n\n.stat-card { display: grid; gap: 4px; min-height: 130px; padding: 18px; border-radius: 26px; }\n.stat-label, .stat-caption { color: var(--muted); font-weight: 700; }\n.stat-label { font-size: 0.75rem; letter-spacing: 0.1em; text-transform: uppercase; }\n.stat-card strong { display: block; font-size: clamp(2.25rem, 11vw, 4rem); line-height: 0.95; letter-spacing: -0.07em; }\n.stat-caption { margin-top: auto; font-size: 0.82rem; }\n\n.danger-stat { background: radial-gradient(circle at 90% 0%, rgba(255,118,102,.28), transparent 10rem), linear-gradient(160deg, rgba(142,32,24,.34), rgba(255,255,255,.045)); }\n.safe-stat { background: radial-gradient(circle at 90% 0%, rgba(64,217,143,.34), transparent 10rem), linear-gradient(160deg, rgba(64,217,143,.18), rgba(255,255,255,.045)); }\n.caution-stat { background: radial-gradient(circle at 90% 0%, rgba(242,193,78,.34), transparent 10rem), linear-gradient(160deg, rgba(242,193,78,.18), rgba(255,255,255,.045)); }\n\n.results-shell { display: grid; gap: 14px; }\n.results-heading-row { align-items: center; margin-bottom: 0; }\n.results-grid { display: grid; grid-template-columns: 1fr; gap: 14px; }\n.result-card { overflow: hidden; border-radius: var(--radius-lg); }\n\n.result-card-header {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 18px;\n  border-bottom: 1px solid var(--border);\n}\n\n.card-kicker {\n  margin: 0 0 5px;\n  color: var(--muted-2);\n  font-size: 0.72rem;\n  font-weight: 900;\n  letter-spacing: 0.11em;\n  text-transform: uppercase;\n}\n\n.result-card h3 { margin: 0; font-size: 1.18rem; letter-spacing: -0.04em; }\n.result-count {\n  display: grid;\n  place-items: center;\n  min-width: 44px;\n  height: 44px;\n  border-radius: 15px;\n  font-size: 1.15rem;\n  font-weight: 900;\n  background: rgba(255, 255, 255, 0.08);\n  border: 1px solid var(--border);\n}\n\n.contains-card .result-count { color: #ffd4cf; }\n.free-card .result-count { color: var(--safe-2); }\n.cross-card .result-count { color: var(--caution-2); }\n\n.result-list { display: grid; gap: 10px; padding: 14px; }\n.category-group { border: 1px solid rgba(255,255,255,.1); border-radius: 20px; background: rgba(0,0,0,.16); overflow: hidden; }\n.category-header { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 13px; background: rgba(255,255,255,.045); }\n.category-title { margin: 0; color: var(--text); font-size: 0.83rem; font-weight: 900; letter-spacing: 0.07em; text-transform: uppercase; }\n.category-count { color: var(--muted); font-size: 0.72rem; font-weight: 800; white-space: nowrap; }\n\n.item-list { display: grid; gap: 1px; margin: 0; padding: 0; list-style: none; }\n.item-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 13px; background: rgba(255,255,255,.022); }\n.item-copy { display: grid; gap: 4px; min-width: 0; }\n.item-name { font-weight: 700; line-height: 1.35; }\n.item-description { display: block; color: var(--muted); font-size: 0.82rem; line-height: 1.35; }\n\n.item-badge {\n  flex: 0 0 auto;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 34px;\n  min-height: 28px;\n  padding: 5px 9px;\n  border-radius: var(--radius-pill);\n  font-size: 0.7rem;\n  font-weight: 900;\n  letter-spacing: 0.05em;\n  text-transform: uppercase;\n}\n\n.contains-card .item-badge { color: #ffe2de; background: rgba(142,32,24,.35); border: 1px solid rgba(255,118,102,.35); }\n.free-card .item-badge { color: #d9ffe8; background: rgba(64,217,143,.16); border: 1px solid rgba(64,217,143,.38); }\n.cross-card .item-badge { color: #fff4cf; background: rgba(242,193,78,.18); border: 1px solid rgba(242,193,78,.46); }\n\n.empty-state { padding: 22px; color: var(--muted); text-align: center; line-height: 1.5; }\n\n.disclaimer {\n  display: flex;\n  gap: 10px;\n  align-items: flex-start;\n  padding: 16px;\n  border-radius: 22px;\n  color: var(--muted);\n  line-height: 1.5;\n}\n\n.disclaimer strong { color: var(--yellow-2); white-space: nowrap; }\n\n.sticky-results-bar {\n  position: fixed;\n  left: 50%;\n  bottom: 16px;\n  transform: translateX(-50%) translateY(130%);\n  z-index: 50;\n  width: min(920px, calc(100% - 24px));\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n  padding: 12px;\n  border: 1px solid rgba(255,255,255,.14);\n  border-radius: 24px;\n  background: rgba(20,9,32,.92);\n  box-shadow: 0 22px 70px rgba(0,0,0,.55);\n  backdrop-filter: blur(18px);\n  opacity: 0;\n  pointer-events: none;\n  transition: transform .24s ease, opacity .24s ease;\n}\n\n.sticky-results-bar.visible { transform: translateX(-50%) translateY(0); opacity: 1; pointer-events: auto; }\n.sticky-results-copy { display: grid; gap: 2px; min-width: 0; }\n.sticky-results-copy strong { color: var(--yellow-2); font-size: .92rem; }\n.sticky-results-copy span { color: var(--muted); font-size: .78rem; line-height: 1.25; }\n\n.view-results-button {\n  border: 0;\n  border-radius: 999px;\n  padding: 12px 18px;\n  white-space: nowrap;\n  font-weight: 800;\n  color: #20112d;\n  background: linear-gradient(135deg, var(--yellow-2), var(--yellow));\n  cursor: pointer;\n}\n\n@media (min-width: 680px) {\n  .app-shell { padding: 24px 24px 54px; }\n  .hero-card { grid-template-columns: minmax(0, 1.55fr) minmax(280px, .65fr); padding: 28px; }\n  .allergen-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n}\n\n@media (min-width: 960px) {\n  .results-grid { grid-template-columns: 1fr 1fr 1fr; align-items: start; }\n  .allergen-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }\n}\n\n@media (max-width: 720px) { .status-grid { grid-template-columns: 1fr; } }\n@media (max-width: 460px) {\n  .app-shell { padding-left: 12px; padding-right: 12px; }\n  .logo-text { display: none; }\n  .hero-card, .controls-card { border-radius: 26px; }\n  .hero-card { padding: 18px; }\n  .hero-panel { min-height: 148px; }\n  .allergen-grid { grid-template-columns: 1fr; }\n  .section-heading { display: grid; }\n  .small-pill { width: fit-content; }\n}\n";
const GUEST_SCRIPT_JS = "const state = { selectedAllergens: [] };\n\nconst elements = {\n  buttons: document.getElementById(\"allergen-buttons\"),\n  selectedAllergen: document.getElementById(\"selected-allergen\"),\n  selectedNote: document.getElementById(\"selected-note\"),\n  itemTotal: document.getElementById(\"item-total\"),\n  reset: document.getElementById(\"reset-button\"),\n  clearSelection: document.getElementById(\"clear-selection-button\"),\n  selectedChips: document.getElementById(\"selected-chips\"),\n  containsCount: document.getElementById(\"contains-count\"),\n  crossCount: document.getElementById(\"cross-count\"),\n  freeCount: document.getElementById(\"free-count\"),\n  containsCountSmall: document.getElementById(\"contains-count-small\"),\n  crossCountSmall: document.getElementById(\"cross-count-small\"),\n  freeCountSmall: document.getElementById(\"free-count-small\"),\n  containsList: document.getElementById(\"contains-list\"),\n  crossList: document.getElementById(\"cross-list\"),\n  freeList: document.getElementById(\"free-list\"),\n  stickyResultsBar: document.getElementById(\"sticky-results-bar\"),\n  viewResultsButton: document.getElementById(\"view-results-button\"),\n  selectedCountLabel: document.getElementById(\"selected-count-label\")\n};\n\nfunction init() {\n  const name = RESTAURANT_INFO.name || \"Restaurant\";\n  document.title = `${name} Allergen Guide`;\n  document.querySelectorAll(\"[data-restaurant-name]\").forEach(node => node.textContent = name);\n  document.querySelector(\".logo\")?.setAttribute(\"aria-label\", `${name} Allergen Guide Home`);\n  document.getElementById(\"disclaimer-text\").textContent = RESTAURANT_INFO.disclaimer || \"Always tell your server about allergies before ordering. Ingredient lists can change, and cross-contact may be possible.\";\n  elements.itemTotal.textContent = `${MENU_ITEMS.length} menu items`;\n  renderButtons();\n  bindEvents();\n  render();\n}\n\nfunction renderButtons() {\n  elements.buttons.innerHTML = \"\";\n  ALLERGENS.forEach(allergen => {\n    const button = document.createElement(\"button\");\n    button.type = \"button\";\n    button.className = \"allergen-button\";\n    button.dataset.allergen = allergen;\n    button.setAttribute(\"aria-pressed\", \"false\");\n    button.textContent = allergen;\n    button.addEventListener(\"click\", () => {\n      toggleAllergen(allergen);\n      render();\n    });\n    elements.buttons.appendChild(button);\n  });\n}\n\nfunction bindEvents() {\n  elements.reset.addEventListener(\"click\", clearSelections);\n  elements.clearSelection.addEventListener(\"click\", clearSelections);\n  elements.viewResultsButton.addEventListener(\"click\", () => {\n    document.getElementById(\"results-heading\").scrollIntoView({ behavior: \"smooth\", block: \"start\" });\n  });\n}\n\nfunction toggleAllergen(allergen) {\n  if (state.selectedAllergens.includes(allergen)) {\n    state.selectedAllergens = state.selectedAllergens.filter(item => item !== allergen);\n  } else {\n    state.selectedAllergens = [...state.selectedAllergens, allergen];\n  }\n}\n\nfunction getItemStatus(item, selected) {\n  if (!selected.length) return \"none\";\n  if (selected.some(allergen => item.allergens.includes(allergen))) return \"contains\";\n  if (selected.some(allergen => (item.crossContamination || []).includes(allergen))) return \"cross\";\n  return \"clear\";\n}\n\nfunction render() {\n  updateActiveButtons();\n  updateStickyResultsBar();\n  renderSelectedChips();\n\n  const selected = state.selectedAllergens;\n  const selectedLabel = formatSelectedAllergens(selected);\n\n  const contains = selected.length ? MENU_ITEMS.filter(item => getItemStatus(item, selected) === \"contains\") : [];\n  const cross = selected.length ? MENU_ITEMS.filter(item => getItemStatus(item, selected) === \"cross\") : [];\n  const free = selected.length ? MENU_ITEMS.filter(item => getItemStatus(item, selected) === \"clear\") : [];\n\n  elements.selectedAllergen.textContent = selectedLabel;\n  elements.selectedNote.textContent = selected.length ? `Showing ${selectedLabel} results` : \"Select one or more allergens to begin.\";\n\n  updateCount(elements.freeCount, free.length);\n  updateCount(elements.crossCount, cross.length);\n  updateCount(elements.containsCount, contains.length);\n  elements.freeCountSmall.textContent = free.length;\n  elements.crossCountSmall.textContent = cross.length;\n  elements.containsCountSmall.textContent = contains.length;\n\n  renderGroupedItems(elements.freeList, free, \"Clear\", selected.length ? \"No items are listed without the selected allergen(s).\" : \"Select one or more allergens to see items that do not contain them.\");\n  renderGroupedItems(elements.crossList, cross, \"Cross Contamination\", selected.length ? \"No items are marked for cross contamination with the selected allergen(s).\" : \"Select one or more allergens to see possible cross contamination items.\");\n  renderGroupedItems(elements.containsList, contains, \"Contains\", selected.length ? \"No items contain the selected allergen(s).\" : \"Select one or more allergens to see items that contain them.\");\n}\n\nfunction clearSelections() {\n  state.selectedAllergens = [];\n  render();\n}\n\nfunction removeAllergen(allergen) {\n  state.selectedAllergens = state.selectedAllergens.filter(item => item !== allergen);\n  render();\n}\n\nfunction renderSelectedChips() {\n  elements.selectedChips.innerHTML = \"\";\n  if (!state.selectedAllergens.length) {\n    const empty = document.createElement(\"span\");\n    empty.className = \"empty-chip-message\";\n    empty.textContent = \"No allergens selected yet.\";\n    elements.selectedChips.appendChild(empty);\n    elements.clearSelection.disabled = true;\n    return;\n  }\n\n  elements.clearSelection.disabled = false;\n  state.selectedAllergens.forEach(allergen => {\n    const chip = document.createElement(\"button\");\n    chip.type = \"button\";\n    chip.className = \"selected-chip\";\n    chip.setAttribute(\"aria-label\", `Remove ${allergen}`);\n    chip.innerHTML = `<span>${allergen}</span><strong aria-hidden=\"true\">\u00d7</strong>`;\n    chip.addEventListener(\"click\", () => removeAllergen(allergen));\n    elements.selectedChips.appendChild(chip);\n  });\n}\n\nfunction updateStickyResultsBar() {\n  const count = state.selectedAllergens.length;\n  if (!count) {\n    elements.stickyResultsBar.classList.remove(\"visible\");\n    elements.selectedCountLabel.textContent = \"No allergens selected\";\n    return;\n  }\n  elements.stickyResultsBar.classList.add(\"visible\");\n  elements.selectedCountLabel.textContent = `${count} allergen${count === 1 ? \"\" : \"s\"} selected`;\n}\n\nfunction updateActiveButtons() {\n  document.querySelectorAll(\".allergen-button\").forEach(button => {\n    const active = state.selectedAllergens.includes(button.dataset.allergen);\n    button.classList.toggle(\"active\", active);\n    button.setAttribute(\"aria-pressed\", active ? \"true\" : \"false\");\n  });\n}\n\nfunction formatSelectedAllergens(selected) {\n  if (!selected.length) return \"None selected\";\n  if (selected.length <= 2) return selected.join(\" + \");\n  return `${selected.slice(0, 2).join(\" + \")} + ${selected.length - 2} more`;\n}\n\nfunction updateCount(element, count) { element.textContent = count; }\n\nfunction renderGroupedItems(container, items, badgeText, emptyText) {\n  container.innerHTML = \"\";\n  if (!items.length) {\n    const empty = document.createElement(\"div\");\n    empty.className = \"empty-state\";\n    empty.textContent = emptyText;\n    container.appendChild(empty);\n    return;\n  }\n\n  const grouped = groupByCategory(items);\n  Object.keys(grouped).forEach(category => {\n    const group = document.createElement(\"section\");\n    group.className = \"category-group\";\n\n    const header = document.createElement(\"div\");\n    header.className = \"category-header\";\n\n    const title = document.createElement(\"h4\");\n    title.className = \"category-title\";\n    title.textContent = category;\n\n    const count = document.createElement(\"span\");\n    count.className = \"category-count\";\n    count.textContent = `${grouped[category].length} item${grouped[category].length === 1 ? \"\" : \"s\"}`;\n\n    const list = document.createElement(\"ul\");\n    list.className = \"item-list\";\n\n    grouped[category].slice().sort((a, b) => a.name.localeCompare(b.name)).forEach(item => {\n      const row = document.createElement(\"li\");\n      row.className = \"item-row\";\n\n      const itemCopy = document.createElement(\"span\");\n      itemCopy.className = \"item-copy\";\n\n      const name = document.createElement(\"span\");\n      name.className = \"item-name\";\n      name.textContent = item.name;\n      itemCopy.appendChild(name);\n\n      if (item.description) {\n        const description = document.createElement(\"span\");\n        description.className = \"item-description\";\n        description.textContent = item.description;\n        itemCopy.appendChild(description);\n      }\n\n      const badge = document.createElement(\"span\");\n      badge.className = \"item-badge\";\n      badge.textContent = badgeText;\n\n      row.appendChild(itemCopy);\n      row.appendChild(badge);\n      list.appendChild(row);\n    });\n\n    header.append(title, count);\n    group.append(header, list);\n    container.appendChild(group);\n  });\n}\n\nfunction groupByCategory(items) {\n  return items.reduce((acc, item) => {\n    if (!acc[item.category]) acc[item.category] = [];\n    acc[item.category].push(item);\n    return acc;\n  }, {});\n}\n\ninit();\n";

const STATUS_OPTIONS = ["Clear", "Cross Contamination", "Contains"];

let app = {
  restaurant: {
    name: "",
    menuVersion: "",
    contactName: "",
    contactEmail: "",
    disclaimer: "Always tell your server about allergies before ordering. Ingredient lists can change, and cross-contact may be possible."
  },
  allergens: ["Milk", "Egg", "Fish", "Shellfish", "Tree Nuts", "Peanuts", "Wheat/Gluten", "Soy/Soybean", "Sesame"],
  sections: []
};

let editing = { sectionIndex: null, itemIndex: null };
const AUTOSAVE_KEY = "allergen-builder-autosave-v6";
let autosaveTimer = null;
const $ = (id) => document.getElementById(id);

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function toast(message) {
  const t = $("toast");
  t.textContent = message;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}

function updateAutosaveNotice(message) {
  const notice = $("autosaveNotice");
  if (!notice) return;
  notice.textContent = message;
}

function getProjectPayload() {
  syncFormToState();
  return {
    format: "allergen-builder-project-v2",
    savedAt: new Date().toISOString(),
    data: app
  };
}

function scheduleAutoSave() {
  clearTimeout(autosaveTimer);
  autosaveTimer = setTimeout(() => {
    try {
      localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(getProjectPayload()));
      updateAutosaveNotice(`Auto-saved ${new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`);
    } catch (error) {
      console.warn("Auto-save failed", error);
      updateAutosaveNotice("Auto-save unavailable in this browser.");
    }
  }, 450);
}

function saveProjectFile() {
  const payload = getProjectPayload();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const slug = (app.restaurant.name || "allergen-project").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "allergen-project";
  a.href = url;
  a.download = `${slug}-builder-project.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  toast("Project file saved.");
}

function restoreAutoSave() {
  try {
    const saved = localStorage.getItem(AUTOSAVE_KEY);
    if (!saved) {
      toast("No auto-saved project found.");
      return;
    }
    app = normalizeData(JSON.parse(saved));
    syncStateToForm();
    renderSections();
    refreshPreview();
    switchView("dashboard");
    toast("Auto-saved project restored.");
  } catch (error) {
    console.error(error);
    toast("Could not restore auto-save.");
  }
}

function handleProjectInput() {
  syncFormToState();
  renderDashboard();
  renderChecklist();
  refreshPreview();
  scheduleAutoSave();
}


function parseAllergens() {
  return $("allergensInput").value.split(",").map(a => a.trim()).filter(Boolean);
}

function syncFormToState() {
  app.restaurant.name = $("restaurantName").value.trim();
  app.restaurant.menuVersion = $("menuVersion").value.trim();
  app.restaurant.contactName = $("contactName").value.trim();
  app.restaurant.contactEmail = $("contactEmail").value.trim();
  app.restaurant.disclaimer = $("disclaimer").value.trim();
  app.allergens = parseAllergens();
}

function syncStateToForm() {
  $("restaurantName").value = app.restaurant.name || "";
  $("menuVersion").value = app.restaurant.menuVersion || "";
  $("contactName").value = app.restaurant.contactName || "";
  $("contactEmail").value = app.restaurant.contactEmail || "";
  $("disclaimer").value = app.restaurant.disclaimer || "";
  $("allergensInput").value = app.allergens.join(", ");
}

function normalizeData(raw) {
  const incoming = raw.format === "allergen-intake-v1" ? raw : (raw.data ? raw.data : raw);
  const restaurant = incoming.restaurant || {};
  const allergens = Array.isArray(incoming.allergens) && incoming.allergens.length ? incoming.allergens : app.allergens;
  const menu = Array.isArray(incoming.menu)
    ? incoming.menu
    : (Array.isArray(incoming.sections) ? incoming.sections.map(s => ({ section: s.name || s.section || "New Section", items: s.items || [] })) : []);

  const sections = menu.map(section => ({
    id: uid(),
    name: section.section || section.name || "New Section",
    items: (section.items || []).map(item => {
      const statuses = {};
      const allergenNotes = {};
      const itemStatuses = item.allergens || item.statuses || {};
      const itemAllergenNotes = item.allergenNotes || item.notesByAllergen || item.chefNotes || item.reviewNotes || {};
      allergens.forEach(allergen => {
        statuses[allergen] = itemStatuses[allergen] || "Clear";
        allergenNotes[allergen] = itemAllergenNotes[allergen] || "";
      });
      return {
        id: uid(),
        name: item.name || "",
        description: item.description || "",
        notes: typeof item.notes === "string" ? item.notes : (item.internalNotes || ""),
        reviewed: Boolean(item.reviewed),
        statuses,
        allergenNotes
      };
    })
  }));

  return {
    restaurant: { ...app.restaurant, ...restaurant },
    allergens,
    sections
  };
}

function switchView(view) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  $(`view-${view}`).classList.add("active");
  document.querySelector(`[data-view="${view}"]`).classList.add("active");
  if (view === "preview") refreshPreview();
  if (view === "dashboard") renderDashboard();
  if (view === "export") renderChecklist();
}

function refreshAllergens() {
  const nextAllergens = parseAllergens();
  app.allergens = nextAllergens;
  app.sections.forEach(section => {
    section.items.forEach(item => {
      const nextStatuses = {};
      nextAllergens.forEach(allergen => {
        nextStatuses[allergen] = item.statuses?.[allergen] || "Clear";
      });
      item.statuses = nextStatuses;
      const nextNotes = {};
      nextAllergens.forEach(allergen => {
        nextNotes[allergen] = item.allergenNotes?.[allergen] || "";
      });
      item.allergenNotes = nextNotes;
    });
  });
  renderSections();
  refreshPreview();
  scheduleAutoSave();
  toast("Allergen list refreshed.");
}

function addSection() {
  syncFormToState();
  app.sections.push({ id: uid(), name: "New Section", items: [] });
  renderSections();
  refreshPreview();
  scheduleAutoSave();
}

function removeSection(index) {
  app.sections.splice(index, 1);
  renderSections();
  refreshPreview();
  scheduleAutoSave();
}

function addItem(sectionIndex) {
  const statuses = {};
  const allergenNotes = {};
  app.allergens.forEach(allergen => {
    statuses[allergen] = "Clear";
    allergenNotes[allergen] = "";
  });
  app.sections[sectionIndex].items.push({ id: uid(), name: "", description: "", notes: "", reviewed: false, statuses, allergenNotes });
  renderSections();
  openEditor(sectionIndex, app.sections[sectionIndex].items.length - 1);
  refreshPreview();
  scheduleAutoSave();
}

function openEditor(sectionIndex, itemIndex) {
  editing = { sectionIndex, itemIndex };
  const item = app.sections[sectionIndex].items[itemIndex];
  $("editorTitle").textContent = item.name || "New Menu Item";
  $("editItemName").value = item.name || "";
  $("editItemDescription").value = item.description || "";
  $("editItemNotes").value = item.notes || "";
  $("editItemReviewed").checked = Boolean(item.reviewed);
  renderStatusEditor();
  $("editorModal").hidden = false;
}

function closeEditor() {
  $("editorModal").hidden = true;
  editing = { sectionIndex: null, itemIndex: null };
}

function renderStatusEditor() {
  const wrap = $("allergenStatusEditor");
  wrap.innerHTML = "";
  const item = app.sections[editing.sectionIndex].items[editing.itemIndex];

  app.allergens.forEach(allergen => {
    const row = document.createElement("div");
    row.className = "status-row";

    if (!item.allergenNotes) item.allergenNotes = {};
    const name = document.createElement("div");
    name.className = "allergen-name";
    name.textContent = allergen;
    row.appendChild(name);

    STATUS_OPTIONS.forEach(status => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "status-option";
      button.dataset.status = status;
      button.textContent = status === "Cross Contamination" ? "Cross" : status;
      if (item.statuses[allergen] === status) button.classList.add("selected");
      button.addEventListener("click", () => {
        item.statuses[allergen] = status;
        scheduleAutoSave();
        renderStatusEditor();
      });
      row.appendChild(button);
    });

    const noteLabel = document.createElement("label");
    noteLabel.className = "allergen-note-label";
    noteLabel.textContent = `Chef-review note for ${allergen}`;

    const note = document.createElement("textarea");
    note.className = "allergen-note-input";
    note.rows = 2;
    note.placeholder = "Why was this marked Clear, Cross, or Contains?";
    note.value = item.allergenNotes?.[allergen] || "";
    note.addEventListener("input", e => {
      if (!item.allergenNotes) item.allergenNotes = {};
      item.allergenNotes[allergen] = e.target.value;
      scheduleAutoSave();
    });

    noteLabel.appendChild(note);
    row.appendChild(noteLabel);
    wrap.appendChild(row);
  });
}

function saveItem() {
  const item = app.sections[editing.sectionIndex].items[editing.itemIndex];
  item.name = $("editItemName").value.trim();
  item.description = $("editItemDescription").value.trim();
  item.notes = $("editItemNotes").value.trim();
  item.reviewed = $("editItemReviewed").checked;
  if (!item.allergenNotes) item.allergenNotes = {};
  app.allergens.forEach(allergen => {
    if (typeof item.allergenNotes[allergen] !== "string") item.allergenNotes[allergen] = "";
  });
  if (!item.name) {
    toast("Add an item name before saving.");
    return;
  }
  renderSections();
  refreshPreview();
  scheduleAutoSave();
  closeEditor();
  toast("Item saved.");
}

function deleteEditingItem() {
  app.sections[editing.sectionIndex].items.splice(editing.itemIndex, 1);
  renderSections();
  refreshPreview();
  scheduleAutoSave();
  closeEditor();
  toast("Item deleted.");
}

function renderSections() {
  updateFilterOptions();

  const wrap = $("sectionsContainer");
  wrap.innerHTML = "";

  if (!app.sections.length) {
    const empty = document.createElement("p");
    empty.className = "hint";
    empty.textContent = "No menu data yet. Import an Intake file or click Add Section.";
    wrap.appendChild(empty);
    renderDashboard();
    renderChecklist();
    return;
  }

  const search = ($("searchInput")?.value || "").toLowerCase().trim();
  const sectionFilter = $("sectionFilter")?.value || "all";
  const statusFilter = $("statusFilter")?.value || "all";
  const allergenFilter = $("allergenFilter")?.value || "all";

  app.sections.forEach((section, sectionIndex) => {
    if (sectionFilter !== "all" && String(sectionIndex) !== sectionFilter) return;

    const filteredItems = section.items
      .map((item, itemIndex) => ({ item, itemIndex }))
      .filter(({ item }) => itemMatchesFilters(item, search, statusFilter, allergenFilter));

    if (!filteredItems.length && (search || statusFilter !== "all" || allergenFilter !== "all")) return;

    const card = document.createElement("section");
    card.className = "review-section-card";

    const head = document.createElement("div");
    head.className = "review-section-head";

    const titleWrap = document.createElement("div");
    titleWrap.className = "review-section-title";

    const input = document.createElement("input");
    input.value = section.name;
    input.placeholder = "Section name";
    input.addEventListener("input", e => {
      section.name = e.target.value;
      renderDashboard();
      renderChecklist();
      refreshPreview();
      scheduleAutoSave();
    });

    const reviewedCount = section.items.filter(item => item.reviewed).length;
    const missingCount = section.items.filter(item => itemHasMissing(item)).length;
    const complete = section.items.length > 0 && reviewedCount === section.items.length && missingCount === 0;

    const sub = document.createElement("span");
    sub.innerHTML = `${section.items.length} item(s) • ${reviewedCount}/${section.items.length} reviewed • ${missingCount} missing <span class="section-status-pill ${complete ? "complete" : "incomplete"}">${complete ? "Complete" : "Incomplete"}</span>`;

    titleWrap.append(input, sub);

    const markSection = document.createElement("button");
    markSection.className = "secondary";
    markSection.textContent = "Mark Section Reviewed";
    markSection.addEventListener("click", () => {
      section.items.forEach(item => item.reviewed = true);
      renderSections();
      refreshPreview();
      toast("Section marked reviewed.");
    });

    const add = document.createElement("button");
    add.className = "mini";
    add.textContent = "Add Item";
    add.addEventListener("click", () => addItem(sectionIndex));

    const remove = document.createElement("button");
    remove.className = "danger";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => removeSection(sectionIndex));

    head.append(titleWrap, markSection, add, remove);

    const list = document.createElement("div");
    list.className = "review-card-list";

    if (!filteredItems.length) {
      const empty = document.createElement("p");
      empty.className = "hint";
      empty.textContent = "No items match the current filters.";
      list.appendChild(empty);
    }

    filteredItems.forEach(({ item, itemIndex }) => {
      const itemCard = document.createElement("article");
      itemCard.className = `review-item-card ${item.reviewed && !itemHasMissing(item) ? "" : "needs-review"}`;
      itemCard.dataset.itemId = item.id;

      const top = document.createElement("div");
      top.className = "review-item-top";

      const main = document.createElement("div");
      main.className = "review-item-main";
      const hasNotes = Boolean(item.notes) || itemHasAllergenNotes(item);
      main.innerHTML = `<strong>${escapeHtml(item.name || "Untitled Item")}${hasNotes ? '<span class="notes-dot">● Notes</span>' : ""}</strong><span>${escapeHtml(item.description || "No description")}</span>`;

      const actions = document.createElement("div");
      actions.className = "review-item-actions";

      const reviewedLabel = document.createElement("label");
      reviewedLabel.className = "review-check";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = Boolean(item.reviewed);
      checkbox.addEventListener("change", () => {
        item.reviewed = checkbox.checked;
        renderSections();
        refreshPreview();
        scheduleAutoSave();
      });
      const reviewedText = document.createElement("span");
      reviewedText.className = "review-check-text";
      reviewedText.textContent = "Reviewed";
      reviewedLabel.append(checkbox, reviewedText);

      const edit = document.createElement("button");
      edit.className = "secondary";
      edit.textContent = "Edit";
      edit.addEventListener("click", () => openEditor(sectionIndex, itemIndex));

      actions.append(reviewedLabel, edit);
      top.append(main, actions);

      const statusGrid = document.createElement("div");
      statusGrid.className = "review-status-grid";

      app.allergens.forEach(allergen => {
        const status = item.statuses?.[allergen] || "";
        const chip = document.createElement("div");
        chip.className = `status-chip ${statusClass(status)}`;
        const hasAllergenNote = Boolean(item.allergenNotes?.[allergen]);
        chip.innerHTML = `<span class="allergen-label">${escapeHtml(allergen)}${hasAllergenNote ? " • note" : ""}</span><span class="status-label">${statusLabel(status)}</span>`;
        statusGrid.appendChild(chip);
      });

      itemCard.append(top, statusGrid);
      list.appendChild(itemCard);
    });

    card.append(head, list);
    wrap.appendChild(card);
  });

  renderDashboard();
  renderChecklist();
}

function getStatusCounts(item) {
  const values = app.allergens.map(a => item.statuses?.[a] || "Clear");
  return {
    clear: values.filter(v => v === "Clear").length,
    cross: values.filter(v => v === "Cross Contamination").length,
    contains: values.filter(v => v === "Contains").length
  };
}


function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function statusClass(status) {
  if (status === "Clear") return "clear";
  if (status === "Cross Contamination") return "cross";
  if (status === "Contains") return "contains";
  return "missing";
}

function statusLabel(status) {
  if (status === "Cross Contamination") return "Cross";
  return status || "Missing";
}

function itemHasMissing(item) {
  return app.allergens.some(allergen => !item.statuses?.[allergen]);
}

function itemHasAllergenNotes(item) {
  return app.allergens.some(allergen => Boolean(item.allergenNotes?.[allergen]));
}

function itemMatchesFilters(item, search, statusFilter, allergenFilter) {
  const allergenNoteText = app.allergens.map(allergen => item.allergenNotes?.[allergen] || "").join(" ");
  const haystack = `${item.name || ""} ${item.description || ""} ${item.notes || ""} ${allergenNoteText}`.toLowerCase();
  if (search && !haystack.includes(search)) return false;

  const statuses = app.allergens.map(allergen => item.statuses?.[allergen] || "");

  if (statusFilter === "needs-review" && item.reviewed && !itemHasMissing(item)) return false;
  if (statusFilter === "missing" && !itemHasMissing(item)) return false;
  if (statusFilter === "contains" && !statuses.includes("Contains")) return false;
  if (statusFilter === "cross" && !statuses.includes("Cross Contamination")) return false;
  if (statusFilter === "notes" && !item.notes && !itemHasAllergenNotes(item)) return false;

  if (allergenFilter !== "all") {
    const status = item.statuses?.[allergenFilter] || "";
    if (!status || status === "Clear") return false;
  }

  return true;
}

function updateFilterOptions() {
  const sectionFilter = $("sectionFilter");
  const allergenFilter = $("allergenFilter");

  if (sectionFilter) {
    const current = sectionFilter.value || "all";
    sectionFilter.innerHTML = '<option value="all">All Sections</option>';
    app.sections.forEach((section, index) => {
      const option = document.createElement("option");
      option.value = String(index);
      option.textContent = section.name || `Section ${index + 1}`;
      sectionFilter.appendChild(option);
    });
    sectionFilter.value = [...sectionFilter.options].some(o => o.value === current) ? current : "all";
  }

  if (allergenFilter) {
    const current = allergenFilter.value || "all";
    allergenFilter.innerHTML = '<option value="all">All Allergens</option>';
    app.allergens.forEach(allergen => {
      const option = document.createElement("option");
      option.value = allergen;
      option.textContent = `Contains/Cross: ${allergen}`;
      allergenFilter.appendChild(option);
    });
    allergenFilter.value = [...allergenFilter.options].some(o => o.value === current) ? current : "all";
  }
}

function getDashboardStats() {
  const items = app.sections.flatMap(section => section.items || []);
  let clear = 0;
  let cross = 0;
  let contains = 0;
  let missing = 0;

  items.forEach(item => {
    app.allergens.forEach(allergen => {
      const status = item.statuses?.[allergen] || "";
      if (status === "Clear") clear++;
      else if (status === "Cross Contamination") cross++;
      else if (status === "Contains") contains++;
      else missing++;
    });
  });

  return {
    items,
    clear,
    cross,
    contains,
    missing,
    reviewed: items.filter(item => item.reviewed).length
  };
}

function renderDashboard() {
  const stats = getDashboardStats();

  if ($("dashRestaurant")) $("dashRestaurant").textContent = app.restaurant.name || "None";
  if ($("dashSections")) $("dashSections").textContent = app.sections.length;
  if ($("dashItems")) $("dashItems").textContent = stats.items.length;
  if ($("dashReviewed")) $("dashReviewed").textContent = `${stats.reviewed} / ${stats.items.length}`;
  if ($("dashClear")) $("dashClear").textContent = stats.clear;
  if ($("dashCross")) $("dashCross").textContent = stats.cross;
  if ($("dashContains")) $("dashContains").textContent = stats.contains;
  if ($("dashMissing")) $("dashMissing").textContent = stats.missing;

  const wrap = $("sectionDashboard");
  if (!wrap) return;

  wrap.innerHTML = "";

  if (!app.sections.length) {
    wrap.innerHTML = '<p class="hint">Import an Intake file or add menu data to begin.</p>';
    return;
  }

  app.sections.forEach((section, index) => {
    const items = section.items || [];
    const reviewed = items.filter(item => item.reviewed).length;
    const missingItems = items.filter(item => itemHasMissing(item)).length;

    const complete = items.length > 0 && reviewed === items.length && missingItems === 0;
    const card = document.createElement("article");
    card.className = `section-dashboard-card ${complete ? "review-complete" : "review-incomplete"}`;
    card.innerHTML = `
      <div>
        <strong>${escapeHtml(section.name || "Untitled Section")}</strong>
        <p>${items.length} item(s) • ${reviewed}/${items.length} reviewed • ${missingItems} item(s) missing statuses</p>
      </div>
      <span class="section-status-pill ${complete ? "complete" : "incomplete"}">${complete ? "Complete" : "Incomplete"}</span>
    `;

    const button = document.createElement("button");
    button.className = "secondary";
    button.textContent = "Review";
    button.addEventListener("click", () => {
      switchView("review");
      $("sectionFilter").value = String(index);
      renderSections();
    });

    card.appendChild(button);
    wrap.appendChild(card);
  });
}

function renderChecklist() {
  const wrap = $("checklist");
  if (!wrap) return;

  const stats = getDashboardStats();
  const allReviewed = stats.items.length > 0 && stats.reviewed === stats.items.length;
  const checklist = [
    {
      label: "Restaurant name added",
      detail: app.restaurant.name ? app.restaurant.name : "Add a restaurant name in Setup.",
      state: app.restaurant.name ? "pass" : "fail"
    },
    {
      label: "Menu data imported or entered",
      detail: `${app.sections.length} section(s), ${stats.items.length} item(s).`,
      state: stats.items.length ? "pass" : "fail"
    },
    {
      label: "All allergen statuses completed",
      detail: stats.missing ? `${stats.missing} status cell(s) still missing.` : "No missing allergen statuses.",
      state: stats.missing ? "warn" : "pass"
    },
    {
      label: "All items marked reviewed",
      detail: `${stats.reviewed} of ${stats.items.length} item(s) reviewed.`,
      state: allReviewed ? "pass" : "warn"
    },
    {
      label: "Guest preview checked",
      detail: "Open Guest Preview before final export.",
      state: "warn"
    }
  ];

  wrap.innerHTML = checklist.map(item => `
    <div class="checklist-item ${item.state}">
      <span class="check-icon">${item.state === "pass" ? "✓" : item.state === "warn" ? "!" : "×"}</span>
      <div><strong>${item.label}</strong><span>${item.detail}</span></div>
    </div>
  `).join("");
}

function markAllReviewed() {
  app.sections.forEach(section => section.items.forEach(item => item.reviewed = true));
  renderSections();
  scheduleAutoSave();
  toast("All items marked reviewed.");
}


function clearReviewFilters() {
  if ($("searchInput")) $("searchInput").value = "";
  if ($("sectionFilter")) $("sectionFilter").value = "all";
  if ($("statusFilter")) $("statusFilter").value = "all";
  if ($("allergenFilter")) $("allergenFilter").value = "all";
  renderSections();
  toast("Filters cleared.");
}

function showNeedsReview() {
  switchView("review");
  if ($("statusFilter")) $("statusFilter").value = "needs-review";
  renderSections();
}

function jumpToNextNeedsReview() {
  for (let sectionIndex = 0; sectionIndex < app.sections.length; sectionIndex++) {
    const section = app.sections[sectionIndex];
    const itemIndex = (section.items || []).findIndex(item => !item.reviewed || itemHasMissing(item));
    if (itemIndex >= 0) {
      switchView("review");
      if ($("searchInput")) $("searchInput").value = "";
      if ($("sectionFilter")) $("sectionFilter").value = String(sectionIndex);
      if ($("statusFilter")) $("statusFilter").value = "needs-review";
      if ($("allergenFilter")) $("allergenFilter").value = "all";
      renderSections();
      setTimeout(() => {
        const item = app.sections[sectionIndex].items[itemIndex];
        document.querySelector(`[data-item-id="${item.id}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
        openEditor(sectionIndex, itemIndex);
      }, 60);
      return;
    }
  }
  toast("Everything is reviewed.");
}

function handleDropZoneFiles(files) {
  const file = files?.[0];
  if (!file) return;
  if (!file.name.toLowerCase().endsWith(".json")) {
    toast("Please drop a JSON file.");
    return;
  }
  importFile(file);
}

function bindDropZone() {
  const zone = $("builderDropZone");
  if (!zone) return;
  ["dragenter", "dragover"].forEach(eventName => {
    zone.addEventListener(eventName, event => {
      event.preventDefault();
      zone.classList.add("drag-over");
    });
  });
  ["dragleave", "drop"].forEach(eventName => {
    zone.addEventListener(eventName, event => {
      event.preventDefault();
      zone.classList.remove("drag-over");
    });
  });
  zone.addEventListener("drop", event => handleDropZoneFiles(event.dataTransfer?.files));
}

function bindKeyboardShortcuts() {
  document.addEventListener("keydown", event => {
    if (!$('editorModal')?.hidden) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        saveItem();
      }
      if (event.key === "Escape") {
        closeEditor();
      }
    }
  });
}

function buildGuestData() {
  syncFormToState();
  const menuItems = [];

  app.sections.forEach(section => {
    section.items.forEach(item => {
      const name = item.name.trim();
      if (!name) return;

      const contains = [];
      const cross = [];

      app.allergens.forEach(allergen => {
        const status = item.statuses?.[allergen] || "Clear";
        if (status === "Contains") contains.push(allergen);
        if (status === "Cross Contamination") cross.push(allergen);
      });

      menuItems.push({
        category: section.name.trim() || "UNCATEGORIZED",
        name,
        description: item.description?.trim() || "",
        allergens: contains,
        crossContamination: cross
      });
    });
  });

  return {
    info: app.restaurant,
    allergens: app.allergens,
    menuItems
  };
}

function getMenuDataJs(data) {
  return `const RESTAURANT_INFO = ${JSON.stringify(data.info, null, 2)};

const ALLERGENS = ${JSON.stringify(data.allergens, null, 2)};

const MENU_ITEMS = ${JSON.stringify(data.menuItems, null, 2)};`;
}

function refreshPreview() {
  const data = buildGuestData();
  const html = GUEST_INDEX_HTML
    .replace('<link rel="stylesheet" href="styles.css" />', `<style>${GUEST_STYLES_CSS}</style>`)
    .replace('<script src="menu-data.js"></script>\n  <script src="script.js"></script>', `<script>${getMenuDataJs(data)}</script>\n  <script>${GUEST_SCRIPT_JS}</script>`);
  $("previewFrame").srcdoc = html;
}

async function exportZip() {
  const data = buildGuestData();

  if (!data.info.name || data.info.name === "Restaurant Name") {
    toast("Add a restaurant name before exporting.");
    return;
  }

  if (!data.menuItems.length) {
    toast("Add at least one menu item before exporting.");
    return;
  }

  if (typeof JSZip === "undefined") {
    toast("Export requires internet to load JSZip.");
    return;
  }

  const zip = new JSZip();
  zip.file("index.html", GUEST_INDEX_HTML);
  zip.file("styles.css", GUEST_STYLES_CSS);
  zip.file("script.js", GUEST_SCRIPT_JS);
  zip.file("menu-data.js", getMenuDataJs(data));
  zip.file("README.md", `# ${data.info.name} Allergen Guide

Upload these files to GitHub Pages, Netlify, or Vercel.

The restaurant is responsible for verifying all allergen information before sharing this website with guests.
`);

  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const slug = data.info.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "restaurant";
  a.href = url;
  a.download = `${slug}-allergen-website.zip`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  toast("Website ZIP exported.");
}

function importFile(file) {
  const reader = new FileReader();

  reader.onload = () => {
    try {
      app = normalizeData(JSON.parse(reader.result));
      syncStateToForm();
      renderSections();
      refreshPreview();
      scheduleAutoSave();
      switchView("review");
      toast("Intake file imported. You can keep editing now.");
    } catch (error) {
      console.error(error);
      toast("Could not import that file.");
    }
  };

  reader.readAsText(file);
}

function loadSample() {
  app = normalizeData({
    format: "allergen-intake-v1",
    restaurant: {
      name: "Sample Restaurant",
      menuVersion: "Spring 2026",
      disclaimer: "Always tell your server about allergies before ordering. Ingredient lists can change, and cross-contact may be possible."
    },
    allergens: ["Milk", "Egg", "Fish", "Shellfish", "Tree Nuts", "Peanuts", "Wheat/Gluten", "Soy/Soybean", "Sesame"],
    menu: [
      {
        section: "Appetizers",
        items: [
          {
            name: "Crispy Sample Bites",
            description: "Crunchy appetizer with a house sauce.",
            allergens: {
              "Milk": "Clear", "Egg": "Contains", "Fish": "Clear", "Shellfish": "Cross Contamination",
              "Tree Nuts": "Clear", "Peanuts": "Clear", "Wheat/Gluten": "Contains", "Soy/Soybean": "Cross Contamination", "Sesame": "Clear"
            },
            allergenNotes: {
              "Milk": "No dairy ingredient is listed in the sample description.",
              "Egg": "Contains because the house sauce may be egg-based; confirm recipe with chef.",
              "Fish": "No fish ingredient is listed in the sample description.",
              "Shellfish": "Cross-contact possible from shared fryer or prep area; confirm with chef.",
              "Tree Nuts": "No tree nut ingredient is listed in the sample description.",
              "Peanuts": "No peanut ingredient is listed in the sample description.",
              "Wheat/Gluten": "Contains because the item is described as crunchy/breaded; confirm breading ingredients.",
              "Soy/Soybean": "Cross-contact possible through fryer oil or house sauce; confirm with chef.",
              "Sesame": "No sesame ingredient is listed in the sample description."
            }
          }
        ]
      }
    ]
  });

  syncStateToForm();
  renderSections();
  refreshPreview();
  scheduleAutoSave();
  switchView("review");
  toast("Sample loaded.");
}

function bindEvents() {
  document.querySelectorAll(".nav-btn").forEach(btn => btn.addEventListener("click", () => switchView(btn.dataset.view)));

  ["restaurantName", "menuVersion", "contactName", "contactEmail", "disclaimer", "allergensInput"].forEach(id => {
    $(id).addEventListener("input", handleProjectInput);
  });

  $("refreshAllergensBtn").addEventListener("click", refreshAllergens);
  $("addSectionBtn").addEventListener("click", addSection);
  $("saveItemBtn").addEventListener("click", saveItem);
  $("deleteItemBtn").addEventListener("click", deleteEditingItem);
  $("closeEditorBtn").addEventListener("click", closeEditor);
  $("previewBtn").addEventListener("click", refreshPreview);
  $("exportBtn").addEventListener("click", exportZip);
  $("exportBtn2").addEventListener("click", exportZip);
  $("loadSampleBtn").addEventListener("click", loadSample);
  $("markAllReviewedBtn").addEventListener("click", markAllReviewed);
  $("saveProjectBtn").addEventListener("click", saveProjectFile);
  $("restoreProjectBtn").addEventListener("click", restoreAutoSave);
  $("nextNeedsReviewBtn").addEventListener("click", jumpToNextNeedsReview);
  $("clearFiltersBtn").addEventListener("click", clearReviewFilters);
  $("showNeedsReviewBtn").addEventListener("click", showNeedsReview);
  ["searchInput", "sectionFilter", "statusFilter", "allergenFilter"].forEach(id => {
    const node = $(id);
    if (node) node.addEventListener("input", renderSections);
    if (node) node.addEventListener("change", renderSections);
  });
  $("importInput").addEventListener("change", e => {
    if (e.target.files?.[0]) importFile(e.target.files[0]);
    e.target.value = "";
  });
  bindDropZone();
  bindKeyboardShortcuts();
}

bindEvents();
syncStateToForm();
updateAutosaveNotice(localStorage.getItem(AUTOSAVE_KEY) ? "Auto-save available to restore." : "No auto-save yet. Your work will auto-save after changes.");
renderSections();
refreshPreview();
