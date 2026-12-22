/* Language and theme switches. Everything else is CSS. */
(function () {
  var root = document.documentElement;
  var KEY_LANG = "ky-lang";
  var KEY_THEME = "ky-theme";

  var TEXT = {
    en: {
      title: "Khaled Ashraf Yassin · UX/UI Designer",
      desc: "Khaled Ashraf Yassin, UX/UI designer with a strong technical background in communication and computer engineering. Mobile and web product design: UX research, wireframing, prototyping and high-fidelity UI in Figma.",
      themeLabel: { dark: "Switch to light theme", light: "Switch to dark theme" }
    },
    ar: {
      title: "خالد أشرف ياسين · مصمم تجربة وواجهة مستخدم",
      desc: "خالد أشرف ياسين، مصمم تجربة وواجهة مستخدم بخلفية تقنية في هندسة الاتصالات والحاسبات. تصميم تطبيقات موبايل وويب: بحث المستخدم، wireframes، prototyping، وواجهة نهائية في Figma.",
      themeLabel: { dark: "التبديل للوضع الفاتح", light: "التبديل للوضع الغامق" }
    }
  };

  var langButtons = document.querySelectorAll("[data-lang-btn]");
  var themeButton = document.querySelector("[data-theme-btn]");
  var themeColor = document.getElementById("theme-color");
  var mq = window.matchMedia("(prefers-color-scheme: light)");

  function read(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage blocked */ }
  }
  function setMeta(id, text) {
    var el = document.getElementById(id);
    if (el) el.setAttribute("content", text);
  }

  function currentLang() {
    return root.lang === "ar" ? "ar" : "en";
  }

  function updateThemeLabel() {
    if (!themeButton) return;
    var theme = root.dataset.theme === "light" ? "light" : "dark";
    themeButton.setAttribute("aria-label", TEXT[currentLang()].themeLabel[theme]);
    themeButton.setAttribute("title", TEXT[currentLang()].themeLabel[theme]);
  }

  function setLang(lang, persist) {
    lang = lang === "ar" ? "ar" : "en";
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";

    document.title = TEXT[lang].title;
    setMeta("meta-desc", TEXT[lang].desc);
    setMeta("og-title", TEXT[lang].title);
    setMeta("og-desc", TEXT[lang].desc);

    for (var i = 0; i < langButtons.length; i++) {
      var btn = langButtons[i];
      btn.setAttribute("aria-pressed", btn.dataset.langBtn === lang ? "true" : "false");
    }

    updateThemeLabel();
    if (persist) write(KEY_LANG, lang);
  }

  function setTheme(theme, persist) {
    theme = theme === "light" ? "light" : "dark";
    root.dataset.theme = theme;
    if (themeColor) themeColor.setAttribute("content", theme === "light" ? "#f7f5f1" : "#0b0b0c");
    updateThemeLabel();
    if (persist) write(KEY_THEME, theme);
  }

  for (var i = 0; i < langButtons.length; i++) {
    langButtons[i].addEventListener("click", function () {
      setLang(this.dataset.langBtn, true);
    });
  }

  if (themeButton) {
    themeButton.addEventListener("click", function () {
      setTheme(root.dataset.theme === "light" ? "dark" : "light", true);
    });
  }

  /* Follow the system theme until the visitor picks one. */
  var onSystemChange = function (event) {
    if (!read(KEY_THEME)) setTheme(event.matches ? "light" : "dark", false);
  };
  if (mq.addEventListener) mq.addEventListener("change", onSystemChange);
  else if (mq.addListener) mq.addListener(onSystemChange);

  /* Sync UI with whatever the inline head script restored. */
  setLang(currentLang(), false);
  setTheme(root.dataset.theme, false);
})();
