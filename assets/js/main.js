/* Kolin Biju Kulangara — portfolio interactions */
(function () {
  "use strict";

  var doc = document;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Scroll reveal ---------- */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll(".reveal"));
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  }

  /* ---------- Active navigation ---------- */
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll(".side-nav a[data-nav]"));
  var sections = navLinks
    .map(function (link) { return doc.getElementById(link.getAttribute("data-nav")); })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      var active = link.getAttribute("data-nav") === id;
      link.classList.toggle("is-active", active);
      if (active) { link.setAttribute("aria-current", "true"); }
      else { link.removeAttribute("aria-current"); }
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var visible = {};
    var sectionIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { visible[entry.target.id] = true; }
        else { delete visible[entry.target.id]; }
      });
      var current = null;
      for (var i = 0; i < sections.length; i++) {
        if (visible[sections[i].id]) { current = sections[i].id; break; }
      }
      if (current) { setActive(current); }
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (section) { sectionIO.observe(section); });

    window.addEventListener("scroll", function () {
      if (window.scrollY < window.innerHeight * 0.5) { setActive(null); }
    }, { passive: true });
  }

  /* ---------- Mobile menu ---------- */
  var menuToggle = doc.getElementById("menuToggle");
  var mobileMenu = doc.getElementById("mobileMenu");

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) { return; }
    doc.body.classList.toggle("menu-open", open);
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      setMenu(!mobileMenu.classList.contains("is-open"));
    });
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) { setMenu(false); }
    });
  }

  /* ---------- Case study dialogs ---------- */
  var openDialog = null;

  function closeDialog(dialog) {
    if (dialog && dialog.open) { dialog.close(); }
  }

  doc.querySelectorAll("[data-dialog]").forEach(function (button) {
    button.addEventListener("click", function () {
      var dialog = doc.getElementById(button.getAttribute("data-dialog"));
      if (!dialog || typeof dialog.showModal !== "function") { return; }
      openDialog = dialog;
      dialog.showModal();
      doc.body.classList.add("dialog-open");
    });
  });

  doc.querySelectorAll(".case-study").forEach(function (dialog) {
    dialog.querySelectorAll("[data-close]").forEach(function (el) {
      el.addEventListener("click", function () { closeDialog(dialog); });
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) { closeDialog(dialog); }
    });
    dialog.addEventListener("close", function () {
      if (openDialog === dialog) { openDialog = null; }
      if (!doc.querySelector(".case-study[open]")) { doc.body.classList.remove("dialog-open"); }
    });
  });

  /* ---------- Scroll progress + hero parallax ---------- */
  var progress = doc.getElementById("scrollProgress");
  var portrait = doc.getElementById("portrait");
  var heroStage = doc.querySelector(".hero-stage");
  var heroHead = doc.querySelector(".hero-head");
  var ticking = false;

  function onScroll() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;
    var max = doc.documentElement.scrollHeight - window.innerHeight;
    if (progress && max > 0) {
      progress.style.transform = "scaleX(" + Math.min(1, Math.max(0, y / max)) + ")";
    }
    if (!reduceMotion && heroStage && y < window.innerHeight * 1.2) {
      var p = y * 0.16;
      heroStage.style.transform = "translate3d(0," + p.toFixed(1) + "px,0)";
      if (heroHead) { heroHead.style.transform = "translate3d(0," + (y * 0.08).toFixed(1) + "px,0)"; }
    }
  }

  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---------- Mouse parallax on hero ---------- */
  if (!reduceMotion && finePointer && heroStage) {
    var hero = doc.getElementById("hero");
    var raf = null;
    hero.addEventListener("mousemove", function (event) {
      if (raf) { return; }
      raf = window.requestAnimationFrame(function () {
        raf = null;
        var rect = hero.getBoundingClientRect();
        var mx = (event.clientX - rect.left) / rect.width - 0.5;
        var my = (event.clientY - rect.top) / rect.height - 0.5;
        heroStage.style.setProperty("--px", (-mx * 14).toFixed(1) + "px");
        if (portrait) { portrait.style.translate = (-mx * 10).toFixed(1) + "px " + (-my * 8).toFixed(1) + "px"; }
      });
    });
    hero.addEventListener("mouseleave", function () {
      if (portrait) { portrait.style.translate = "0px 0px"; }
    });
  }

  /* ---------- Custom cursor (desktop, fine pointer only) ---------- */
  if (finePointer && !reduceMotion) {
    var dot = doc.getElementById("cursorDot");
    var ring = doc.getElementById("cursorRing");
    if (dot && ring) {
      var root = doc.documentElement;
      var mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      var ringPos = { x: mouse.x, y: mouse.y };
      var started = false;

      var enableCursor = function () { root.classList.add("has-cursor"); };
      doc.addEventListener("mousemove", function (event) {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
        if (!started) {
          started = true;
          ringPos.x = mouse.x;
          ringPos.y = mouse.y;
          enableCursor();
        }
      }, { passive: true });
      doc.addEventListener("mouseleave", function () { root.classList.remove("has-cursor"); });
      doc.addEventListener("mouseenter", function () { if (started) { enableCursor(); } });

      var interactive = "a, button, .project, .achievement, input, textarea, [data-dialog]";
      doc.addEventListener("mouseover", function (event) {
        if (event.target.closest && event.target.closest(interactive)) { ring.classList.add("is-hover"); }
      });
      doc.addEventListener("mouseout", function (event) {
        if (event.target.closest && event.target.closest(interactive) && !(event.relatedTarget && event.relatedTarget.closest && event.relatedTarget.closest(interactive))) {
          ring.classList.remove("is-hover");
        }
      });

      var render = function () {
        ringPos.x += (mouse.x - ringPos.x) * 0.16;
        ringPos.y += (mouse.y - ringPos.y) * 0.16;
        dot.style.transform = "translate3d(" + mouse.x + "px," + mouse.y + "px,0)";
        ring.style.transform = "translate3d(" + ringPos.x.toFixed(2) + "px," + ringPos.y.toFixed(2) + "px,0)";
        window.requestAnimationFrame(render);
      };
      window.requestAnimationFrame(render);
    }
  }
})();
