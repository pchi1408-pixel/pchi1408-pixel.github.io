/* ==========================================================
   Language (EN/VI) and theme (light/dark) switch.
   Loaded in <head> without defer so the saved choice is applied
   before the page paints (no flash of the wrong language/theme).
   ========================================================== */
(function () {
  var root = document.documentElement;
  var LANG_KEY = "portfolio-lang";
  var THEME_KEY = "portfolio-theme";

  function load(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function save(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* storage blocked: ignore */ }
  }

  var darkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  /* ---------- Language ---------- */
  function currentLang() {
    return root.getAttribute("data-ui-lang") === "vi" ? "vi" : "en";
  }

  function applyLang(lang) {
    lang = lang === "vi" ? "vi" : "en";
    root.setAttribute("data-ui-lang", lang);
    root.setAttribute("lang", lang);

    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-set-lang") === lang ? "true" : "false");
    }

    // CV links point to the file for the active language
    var cvLinks = document.querySelectorAll("[data-cv-en][data-cv-vi]");
    for (var j = 0; j < cvLinks.length; j++) {
      cvLinks[j].setAttribute("href", cvLinks[j].getAttribute(lang === "vi" ? "data-cv-vi" : "data-cv-en"));
    }

    // Document title, if a translation is provided
    var titleSrc = root.getAttribute("data-title-" + lang);
    if (titleSrc) document.title = titleSrc;

    // Translated attributes (aria-label etc.): data-i18n-attr="aria-label" data-en="…" data-vi="…"
    var attrEls = document.querySelectorAll("[data-i18n-attr]");
    for (var k = 0; k < attrEls.length; k++) {
      var val = attrEls[k].getAttribute("data-" + lang);
      if (val) attrEls[k].setAttribute(attrEls[k].getAttribute("data-i18n-attr"), val);
    }
  }

  /* ---------- Theme ---------- */
  function isDark() {
    var t = root.getAttribute("data-theme");
    if (t === "dark") return true;
    if (t === "light") return false;
    return !!(darkQuery && darkQuery.matches);
  }

  function syncThemeUI() {
    var dark = isDark();
    root.classList.toggle("is-dark", dark);
    var btns = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-pressed", dark ? "true" : "false");
    }
  }

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    save(THEME_KEY, theme);
    syncThemeUI();
  }

  /* ---------- Apply saved choices immediately ---------- */
  var savedLang = load(LANG_KEY);
  root.setAttribute("data-ui-lang", savedLang === "vi" ? "vi" : "en");

  var savedTheme = load(THEME_KEY);
  if (savedTheme === "dark" || savedTheme === "light") root.setAttribute("data-theme", savedTheme);
  syncThemeUI();

  if (darkQuery) {
    var onChange = function () { if (!load(THEME_KEY)) syncThemeUI(); };
    if (darkQuery.addEventListener) darkQuery.addEventListener("change", onChange);
    else if (darkQuery.addListener) darkQuery.addListener(onChange);
  }

  /* ---------- Wire up controls once the DOM exists ---------- */
  function init() {
    applyLang(currentLang());
    syncThemeUI();

    document.addEventListener("click", function (ev) {
      var langBtn = ev.target.closest("[data-set-lang]");
      if (langBtn) {
        var lang = langBtn.getAttribute("data-set-lang");
        save(LANG_KEY, lang);
        applyLang(lang);
        return;
      }
      if (ev.target.closest("[data-theme-toggle]")) {
        setTheme(isDark() ? "light" : "dark");
      }
    });

    var year = document.querySelectorAll("[data-year]");
    for (var i = 0; i < year.length; i++) year[i].textContent = String(new Date().getFullYear());
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
