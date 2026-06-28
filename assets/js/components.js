/* =====================================================================
   components.js  -  sidebar navigation, shared across pages.
   A static table of contents: every category is shown with all its
   sub-sections expanded. Each category links to its own page; sub-items
   link to that page at the right section.
   The current page's category and the section in view are highlighted.
   No dependencies. Loaded AFTER main.js so section anchors exist.
   ===================================================================== */
(function () {
  "use strict";
  var S = (window.LAINS && window.LAINS.site) || {};
  var nav = S.nav || [];

  function currentFile() {
    var p = location.pathname.split("/").pop();
    return p && p.length ? p : "index.html";
  }
  function pageOf(href) { return String(href).split("#")[0]; }
  function anchorOf(href) { var h = String(href).split("#"); return h[1] || ""; }

  function render() {
    var host = document.getElementById("sidebar-root"); if (!host) return;
    var here = currentFile();
    var c = S.contact || {};
    var year = new Date().getFullYear();

    var groups = nav.map(function (cat) {
      var cur = cat.href === here;
      var subs = (cat.sub || []).map(function (s) {
        var spy = (pageOf(s.href) === here) ? anchorOf(s.href) : "";
        return '<a href="' + s.href + '"' + (spy ? ' data-spy="' + spy + '"' : "") + ">" + s.label + "</a>";
      }).join("");
      return '<div class="sb-group">' +
        '<a class="sb-cat' + (cur ? " current" : "") + '" href="' + cat.href + '"' +
          (cur ? ' aria-current="page"' : "") + ">" + cat.label + "</a>" +
        '<div class="sb-sub">' + subs + "</div></div>";
    }).join("");

    host.innerHTML =
      '<aside class="sidebar">' +
        '<div class="sb-head">' +
          '<a class="sb-name" href="index.html">' + (S.short || "LAINS Lab") + "</a>" +
          '<span class="sb-full">' + (S.name || "") + "</span>" +
        "</div>" +
        '<nav class="sb-nav" aria-label="Sections">' + groups + "</nav>" +
        '<div class="sb-contact">' +
          (S.school ? "<span>" + S.school + "</span>" : "") +
          (S.institution ? "<span>" + S.institution + "</span>" : "") +
          (c.email ? '<a href="mailto:' + c.email + '">' + c.email + "</a>" : "") +
        "</div>" +
        '<p class="sb-copy">&copy; ' + year + " " + (S.short || "LAINS Lab") + "</p>" +
      "</aside>";

    wireSpy();
  }

  function wireSpy() {
    if (!("IntersectionObserver" in window)) return;
    var links = Array.prototype.slice.call(document.querySelectorAll('.sb-sub a[data-spy]'));
    var map = {};
    links.forEach(function (l) {
      var el = document.getElementById(l.getAttribute("data-spy"));
      if (el) map[l.getAttribute("data-spy")] = l;
    });
    var targets = Object.keys(map).map(function (id) { return document.getElementById(id); });
    if (!targets.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) { l.classList.remove("active"); });
          var l = map[en.target.id]; if (l) l.classList.add("active");
        }
      });
    }, { rootMargin: "-12% 0px -78% 0px", threshold: 0 });
    targets.forEach(function (t) { io.observe(t); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
