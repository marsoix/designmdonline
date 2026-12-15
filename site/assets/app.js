/* design-md.online - small, dependency-free interactions. */
(function () {
  "use strict";

  var $ = function (selector, root) {
    return (root || document).querySelector(selector);
  };
  var $$ = function (selector, root) {
    return Array.prototype.slice.call(
      (root || document).querySelectorAll(selector),
    );
  };

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var toastEl = $("[data-toast]");
  var toastTimer = null;

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 1900);
  }

  /* ---------------------------------------------------------------------- */
  /* Theme                                                                  */
  /* ---------------------------------------------------------------------- */

  var themeMeta = $('meta[name="theme-color"]');

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("adm-theme", theme);
    } catch (error) {}
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#13120f" : "#f3eee3");
    }
  }

  function setupTheme() {
    $$("[data-theme-toggle]").forEach(function (button) {
      button.addEventListener("click", function () {
        var next =
          document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(next);
        toast(next === "dark" ? "Dark theme" : "Light theme");
      });
    });
    if (themeMeta) {
      var dark = document.documentElement.dataset.theme === "dark";
      themeMeta.setAttribute("content", dark ? "#13120f" : "#f3eee3");
    }
  }

  /* ---------------------------------------------------------------------- */
  /* Header & mobile nav                                                    */
  /* ---------------------------------------------------------------------- */

  function setupHeader() {
    var header = $("[data-header]");
    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 6);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    var toggle = $("[data-menu-toggle]");
    var nav = $("#site-nav");
    if (!toggle || !nav) return;

    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    };

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    $$("a", nav).forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });

    document.addEventListener("click", function (event) {
      if (
        toggle.getAttribute("aria-expanded") === "true" &&
        !nav.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        setOpen(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setOpen(false);
    });
  }

  /* ---------------------------------------------------------------------- */
  /* Clipboard                                                              */
  /* ---------------------------------------------------------------------- */

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(text, button, message) {
    var done = function (ok) {
      if (ok) {
        toast(message || "Copied to clipboard");
        if (button) {
          var label = $("span", button);
          var original = label ? label.textContent : null;
          button.classList.add("is-copied");
          if (label) label.textContent = "Copied";
          window.setTimeout(function () {
            button.classList.remove("is-copied");
            if (label && original !== null) label.textContent = original;
          }, 1600);
        }
      } else {
        toast("Copy failed — select and copy manually");
      }
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () {
          done(true);
        },
        function () {
          done(fallbackCopy(text));
        },
      );
    } else {
      done(fallbackCopy(text));
    }
  }

  function setupCopy() {
    $$("[data-copy-text]").forEach(function (button) {
      button.addEventListener("click", function () {
        copyText(button.getAttribute("data-copy-text"), button);
      });
    });

    $$("[data-copy-target]").forEach(function (button) {
      button.addEventListener("click", function () {
        var target = $(button.getAttribute("data-copy-target"));
        if (target) copyText(target.textContent, button);
      });
    });

    $$("[data-copy-url]").forEach(function (button) {
      button.addEventListener("click", function () {
        var url = button.getAttribute("data-copy-url");
        if (!url) return;
        button.disabled = true;
        fetch(url, { credentials: "same-origin" })
          .then(function (response) {
            if (!response.ok) throw new Error("Request failed");
            return response.text();
          })
          .then(function (text) {
            copyText(text, button, "DESIGN.md copied");
          })
          .catch(function () {
            toast("Could not load that file");
          })
          .finally(function () {
            button.disabled = false;
          });
      });
    });
  }

  /* ---------------------------------------------------------------------- */
  /* Hero demo                                                              */
  /* ---------------------------------------------------------------------- */

  function setupDemo() {
    var demo = $("[data-demo]");
    if (!demo) return;

    var slides = $$("[data-slide]", demo);
    var dots = $$("[data-demo-dot]", demo);
    var nameEl = $("[data-demo-name]", demo);
    var categoryEl = $("[data-demo-category]", demo);
    var slugEl = $("[data-demo-slug]", demo);
    var prev = $("[data-demo-prev]", demo);
    var next = $("[data-demo-next]", demo);
    var count = slides.length;
    if (!count) return;

    var index = 0;
    var timer = null;
    var paused = false;
    var visible = true;

    var data = slides.map(function (slide) {
      var name = $(".mini-wordmark", slide);
      var category = $(".mini-eyebrow", slide);
      return {
        name: name ? name.textContent.trim() : "",
        category: category ? category.textContent.trim() : "",
        slug: slide.getAttribute("data-slug") || "",
      };
    });

    function render() {
      slides.forEach(function (slide, i) {
        var active = i === index;
        slide.classList.toggle("is-active", active);
        if (active) {
          slide.removeAttribute("aria-hidden");
        } else {
          slide.setAttribute("aria-hidden", "true");
        }
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle("is-active", i === index);
        if (i === index) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
      if (nameEl) nameEl.textContent = data[index].name;
      if (categoryEl) categoryEl.textContent = data[index].category;
      if (slugEl) slugEl.textContent = data[index].slug;
    }

    function go(step) {
      index = (index + step + count) % count;
      render();
    }

    function start() {
      if (reducedMotion || count < 2) return;
      stop();
      timer = window.setInterval(function () {
        if (!paused && visible && !document.hidden) go(1);
      }, 5200);
    }

    function stop() {
      if (timer) window.clearInterval(timer);
      timer = null;
    }

    function pause() {
      paused = true;
    }

    function resume() {
      paused = false;
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        index = i;
        render();
        start();
      });
    });

    if (prev) {
      prev.addEventListener("click", function () {
        go(-1);
        start();
      });
    }

    if (next) {
      next.addEventListener("click", function () {
        go(1);
        start();
      });
    }

    demo.addEventListener("mouseenter", pause);
    demo.addEventListener("mouseleave", resume);
    demo.addEventListener("focusin", pause);
    demo.addEventListener("focusout", function (event) {
      if (!demo.contains(event.relatedTarget)) resume();
    });

    demo.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(-1);
        start();
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(1);
        start();
      }
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }).observe(demo);
    }

    render();
    start();
  }

  /* ---------------------------------------------------------------------- */
  /* Collection filters                                                     */
  /* ---------------------------------------------------------------------- */

  function setupCollection() {
    var grid = $("[data-card-grid]");
    var input = $("[data-search-input]");
    if (!grid) return;

    var cards = $$(".system-card", grid);
    var categoryButtons = $$("[data-filter-category]");
    var modeButtons = $$("[data-filter-mode]");
    var countEl = $("[data-result-count]");
    var emptyEl = $("[data-empty-state]");
    var clearButtons = $$("[data-clear-filters]");
    var total = cards.length;

    var state = {
      query: "",
      category: "all",
      mode: "all",
    };

    var params = new URLSearchParams(window.location.search);
    var initialCategory = params.get("category");
    var initialMode = params.get("mode");
    var initialQuery = params.get("q");

    if (
      initialCategory &&
      categoryButtons.some(function (button) {
        return button.getAttribute("data-filter-category") === initialCategory;
      })
    ) {
      state.category = initialCategory;
    }
    if (initialMode === "light" || initialMode === "dark") {
      state.mode = initialMode;
    }
    if (initialQuery) {
      state.query = initialQuery;
      if (input) input.value = initialQuery;
    }

    function syncUrl() {
      var url = new URL(window.location.href);
      if (state.category !== "all") {
        url.searchParams.set("category", state.category);
      } else {
        url.searchParams.delete("category");
      }
      if (state.mode !== "all") {
        url.searchParams.set("mode", state.mode);
      } else {
        url.searchParams.delete("mode");
      }
      if (state.query) {
        url.searchParams.set("q", state.query);
      } else {
        url.searchParams.delete("q");
      }
      var hasFilters =
        state.query || state.category !== "all" || state.mode !== "all";
      var hash = window.location.hash || (hasFilters ? "#collection" : "");
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", url.pathname + url.search + hash);
      }
    }

    function matches(card) {
      if (
        state.category !== "all" &&
        card.getAttribute("data-category") !== state.category
      ) {
        return false;
      }
      if (state.mode !== "all" && card.getAttribute("data-mode") !== state.mode) {
        return false;
      }
      if (!state.query) return true;
      var haystack = card.getAttribute("data-search") || "";
      return state.query
        .split(/\s+/)
        .filter(Boolean)
        .every(function (token) {
          return haystack.indexOf(token) !== -1;
        });
    }

    function apply() {
      var shown = 0;
      cards.forEach(function (card) {
        var visible = matches(card);
        card.hidden = !visible;
        if (visible) shown++;
      });

      if (countEl) {
        countEl.textContent =
          shown === total
            ? total.toLocaleString("en-US") + " systems"
            : shown.toLocaleString("en-US") + " of " + total + " systems";
      }

      categoryButtons.forEach(function (button) {
        var active =
          button.getAttribute("data-filter-category") === state.category;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });

      modeButtons.forEach(function (button) {
        var active = button.getAttribute("data-filter-mode") === state.mode;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });

      var active = state.query || state.category !== "all" || state.mode !== "all";
      clearButtons.forEach(function (button) {
        button.hidden = !active;
      });

      if (emptyEl) emptyEl.hidden = shown !== 0;
      grid.style.display = shown === 0 ? "none" : "";
      syncUrl();
    }

    if (input) {
      input.addEventListener("input", function () {
        state.query = input.value.trim().toLowerCase();
        apply();
      });
    }

    categoryButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        state.category = button.getAttribute("data-filter-category");
        apply();
      });
    });

    modeButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        state.mode = button.getAttribute("data-filter-mode");
        apply();
      });
    });

    clearButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        state.query = "";
        state.category = "all";
        state.mode = "all";
        if (input) {
          input.value = "";
          input.focus();
        }
        apply();
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      var tag = (document.activeElement && document.activeElement.tagName) || "";
      if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
      if (event.target && event.target.isContentEditable) return;
      if (input) {
        event.preventDefault();
        input.focus();
      }
    });

    apply();
  }

  /* ---------------------------------------------------------------------- */
  /* Detail: document tabs                                                  */
  /* ---------------------------------------------------------------------- */

  function setupDocTabs() {
    var tabs = $$("[data-doc-tab]");
    if (!tabs.length) return;
    var panes = $$("[data-doc-pane]");

    function activate(name) {
      tabs.forEach(function (tab) {
        var active = tab.getAttribute("data-doc-tab") === name;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      panes.forEach(function (pane) {
        var active = pane.getAttribute("data-doc-pane") === name;
        pane.classList.toggle("is-active", active);
        pane.hidden = !active;
        if (active && name === "raw") loadRaw(pane);
      });
    }

    function loadRaw(pane) {
      var pre = $("[data-doc-raw]", pane);
      if (!pre || pre.getAttribute("data-loaded") === "true") return;
      var url = pre.getAttribute("data-raw-url");
      if (!url) return;
      fetch(url, { credentials: "same-origin" })
        .then(function (response) {
          if (!response.ok) throw new Error("Request failed");
          return response.text();
        })
        .then(function (text) {
          pre.textContent = text;
          pre.setAttribute("data-loaded", "true");
        })
        .catch(function () {
          pre.textContent = "Could not load DESIGN.md. Use the download link above.";
        });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        activate(tab.getAttribute("data-doc-tab"));
      });
    });
  }

  /* ---------------------------------------------------------------------- */
  /* Detail: table of contents scrollspy                                    */
  /* ---------------------------------------------------------------------- */

  function setupToc() {
    var links = $$("[data-toc-link]");
    if (!links.length) return;

    var map = {};
    links.forEach(function (link) {
      map[link.getAttribute("href").slice(1)] = link;
    });

    var headings = $$(".prose h2, .prose h3").filter(function (heading) {
      return map[heading.id];
    });
    if (!headings.length) return;

    var current = null;
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.scrollY + 140;
      var active = headings[0];
      for (var i = 0; i < headings.length; i++) {
        if (headings[i].offsetTop <= y) active = headings[i];
      }
      if (!active) return;
      if (current === active.id) return;
      current = active.id;
      links.forEach(function (link) {
        link.classList.toggle(
          "is-active",
          link === map[active.id],
        );
      });
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* ---------------------------------------------------------------------- */

  setupTheme();
  setupHeader();
  setupCopy();
  setupDemo();
  setupCollection();
  setupDocTabs();
  setupToc();
})();
