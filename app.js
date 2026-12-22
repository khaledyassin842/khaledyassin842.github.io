/* Language and theme switches, plus a light motion layer. Everything else is CSS. */
(function () {
  var root = document.documentElement;
  var KEY_LANG = "ky-lang";
  var KEY_THEME = "ky-theme";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  var TEXT = {
    en: {
      title: "Khaled Yassin · UX/UI Designer",
      desc: "Khaled Yassin, product UI/UX designer. Mobile and web products from the first user flow to the finished screens, backed by an engineering background.",
      themeLabel: { dark: "Switch to light theme", light: "Switch to dark theme" }
    },
    ar: {
      title: "خالد ياسين · مصمم تجربة وواجهة مستخدم",
      desc: "خالد ياسين، مصمم تجربة وواجهة مستخدم. تطبيقات ومواقع من أول الـflow لحد الشاشات النهائية، بخلفية هندسية بتوجّه القرارات.",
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
        var more = section.querySelector(".work-more");
        if (more) items.push({ el: more, delay: 90 });
      } else {
        Array.prototype.forEach.call(section.children, function (child) {
          if (!child.classList.contains("section-label")) items.push({ el: child, delay: 40 });
        });
      }
    });

    var heroFigure = document.querySelector(".hero-figure");
    if (heroFigure) items.push({ el: heroFigure, delay: 0 });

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

  /* Work filter: All / Mobile / Web, no page reload. */
  var filterBar = document.querySelector("[data-work-filter]");

  if (filterBar) {
    var filterCards = document.querySelectorAll(".work > article");
    var filterBtns = filterBar.querySelectorAll("[data-filter]");

    var applyFilter = function (kind) {
      Array.prototype.forEach.call(filterCards, function (card) {
        var match = kind === "all" || card.dataset.kind === kind;
        if (match) {
          card.classList.add("is-in");
          card.removeAttribute("hidden");
          card.classList.remove("card-in");
          void card.offsetWidth;
          card.classList.add("card-in");
        } else {
          card.setAttribute("hidden", "");
          card.classList.remove("card-in");
        }
      });
    };

    Array.prototype.forEach.call(filterBtns, function (btn) {
      btn.addEventListener("click", function () {
        Array.prototype.forEach.call(filterBtns, function (other) {
          var on = other === btn;
          other.setAttribute("aria-pressed", on ? "true" : "false");
          other.classList.toggle("is-active", on);
        });
        applyFilter(btn.dataset.filter);
      });
    });
  }

  /* Background: the grid drifts with the page, and a soft glow follows a mouse. */
  var bgGrid = document.querySelector(".bg-grid");
  var bgGlow = document.querySelector(".bg-glow");

  if (bgGrid && !reduceMotion.matches) {
    var scrollQueued = false;
    /* The dot pattern repeats every 26px, so the parallax offset is wrapped to
       one tile: the grid still slides against the page, but the layer can never
       travel far enough to expose its own edge at the bottom of the screen. */
    var paintGrid = function () {
      bgGrid.style.setProperty("--sy", String(-(window.scrollY * 0.1) % 52));
      scrollQueued = false;
    };
    window.addEventListener("scroll", function () {
      if (scrollQueued) return;
      scrollQueued = true;
      requestAnimationFrame(paintGrid);
    }, { passive: true });
    paintGrid();
  }

  if (bgGlow && !reduceMotion.matches && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var glowQueued = false;
    var gx = 0;
    var gy = 0;
    var paintGlow = function () {
      /* the glow layer is inset by -160px -80px so it can slide without showing
         an edge, so the pointer position is offset by the same bleed */
      bgGlow.style.setProperty("--gx", (gx + 80) + "px");
      bgGlow.style.setProperty("--gy", (gy + 160) + "px");
      glowQueued = false;
    };
    window.addEventListener("pointermove", function (event) {
      gx = event.clientX;
      gy = event.clientY;
      if (!bgGlow.classList.contains("is-on")) bgGlow.classList.add("is-on");
      if (glowQueued) return;
      glowQueued = true;
      requestAnimationFrame(paintGlow);
    }, { passive: true });
  }
})();
