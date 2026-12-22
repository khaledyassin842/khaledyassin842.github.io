/* Language and theme switches, plus a light motion layer. Everything else is CSS. */
(function () {
  var root = document.documentElement;
  var KEY_LANG = "ky-lang";
  var KEY_THEME = "ky-theme";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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
  var topbar = document.querySelector(".topbar");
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

  /* Fade the colours across a theme change, then drop the helper class. */
  var themeTimer = null;
  function easeTheme() {
    if (reduceMotion.matches) return;
    root.classList.add("theme-anim");
    if (themeTimer) clearTimeout(themeTimer);
    themeTimer = setTimeout(function () { root.classList.remove("theme-anim"); }, 340);
  }

  function setTheme(theme, persist) {
    theme = theme === "light" ? "light" : "dark";
    if (root.dataset.theme !== theme) easeTheme();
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

  setLang(currentLang(), false);
  setTheme(root.dataset.theme, false);

  /* Header hairline once the page has scrolled. */
  if (topbar) {
    var syncHeader = function () {
      topbar.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", syncHeader, { passive: true });
    syncHeader();
  }

  /* Scroll reveal: sections, cards and the footer, once each. */
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    var items = [];

    Array.prototype.forEach.call(document.querySelectorAll("main .section"), function (section) {
      var label = section.querySelector(".section-label");
      if (label) items.push({ el: label, delay: 0 });

      var cards = section.querySelectorAll(".work > article");
      if (cards.length) {
        Array.prototype.forEach.call(cards, function (card, index) {
          items.push({ el: card, delay: (index % 2) * 70 });
        });
      } else {
        Array.prototype.forEach.call(section.children, function (child) {
          if (!child.classList.contains("section-label")) items.push({ el: child, delay: 40 });
        });
      }
    });

    var footer = document.querySelector(".footer");
    if (footer) items.push({ el: footer, delay: 0 });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    items.forEach(function (item) {
      item.el.classList.add("reveal");
      if (item.delay) item.el.style.setProperty("--d", item.delay + "ms");
      observer.observe(item.el);
    });
  }
})();
