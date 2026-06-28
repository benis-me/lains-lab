/* =====================================================================
   main.js  -  renders content from window.LAINS into the page.
   Plain markup, no animation. Same file runs on every page.
   ===================================================================== */
(function () {
  "use strict";
  var D = window.LAINS || {};
  function qs(s) { return document.querySelector(s); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function initials(name) {
    var p = String(name).replace(/[^A-Za-z\s\-]/g, "").split(/[\s\-]+/).filter(Boolean);
    if (!p.length) return "?";
    return (p.length === 1 ? p[0].slice(0, 2) : p[0][0] + p[p.length - 1][0]).toUpperCase();
  }
  function avatar(pn) {
    return '<div class="avatar">' +
      (pn.photo ? '<img src="' + esc(pn.photo) + '" alt="' + esc(pn.name) + '">' : initials(pn.name)) +
      '</div>';
  }
  var LABELS = { email: "Email", scholar: "Scholar", github: "GitHub", home: "Homepage" };
  function plinks(links) {
    if (!links) return "";
    return ["email", "scholar", "github", "home"].filter(function (k) { return links[k]; })
      .map(function (k) {
        var href = (k === "email" && links[k] !== "#") ? "mailto:" + links[k] : links[k];
        return '<a href="' + href + '">' + LABELS[k] + "</a>";
      }).join(" &middot; ");
  }

  /* ---- home: news ---- */
  function renderNews() {
    var r = qs("#news-root"); if (!r || !D.news) return;
    r.innerHTML = D.news.map(function (n) {
      return '<li><span class="date">' + esc(n.date) + '</span>' +
        '<div class="what"><strong>' + esc(n.title) + '</strong>' +
        '<span class="tag">' + esc(n.tag) + '</span>' +
        '<p>' + esc(n.body) + '</p></div></li>';
    }).join("");
  }

  /* ---- home: research highlights ---- */
  function renderHighlights() {
    var r = qs("#highlights-root"); if (!r || !D.highlights) return;
    r.innerHTML = D.highlights.map(function (h) {
      return '<li><h3>' + esc(h.title) + '</h3><p>' + esc(h.body) + '</p></li>';
    }).join("");
  }

  /* ---- group ---- */
  function renderGroup() {
    var r = qs("#group-root"); if (!r || !D.people) return;
    var P = D.people, out = "";

    if (P.faculty && P.faculty.length) {
      out += '<section class="group-section" id="faculty"><h2>Faculty</h2><div class="faculty-list">' +
        P.faculty.map(function (f) {
          return '<div class="faculty">' + avatar(f) +
            '<div><span class="name">' + esc(f.name) + '</span>' +
            '<span class="role">' + esc(f.title) + '</span>' +
            '<p class="bio">' + esc(f.bio) + '</p>' +
            '<span class="plinks">' + plinks(f.links) + '</span></div></div>';
        }).join("") + '</div></section>';
    }

    [["phd", "Ph.D. Students"], ["master", "Master Students"], ["undergrad", "Undergraduate Students"]].forEach(function (b) {
      var list = P[b[0]]; if (!list || !list.length) return;
      out += '<section class="group-section" id="' + b[0] + '"><h2>' + b[1] + '</h2><div class="people">' +
        list.map(function (p) {
          return '<div class="person">' + avatar(p) +
            '<div><span class="name">' + esc(p.name) + '</span>' +
            '<span class="role">' + esc(p.role) + '</span>' +
            '<span class="focus-line">' + esc(p.focus) + '</span>' +
            (p.links ? '<span class="plinks">' + plinks(p.links) + '</span>' : "") +
            '</div></div>';
        }).join("") + '</div></section>';
    });

    if (P.alumni && P.alumni.length) {
      out += '<section class="group-section" id="alumni"><h2>Alumni</h2><ul class="alumni-list">' +
        P.alumni.map(function (a) {
          return '<li><span class="name">' + esc(a.name) + '</span> ' +
            '<span class="meta">' + esc(a.role) + (a.now ? ", " + esc(a.now) : "") + '</span></li>';
        }).join("") + '</ul></section>';
    }
    r.innerHTML = out;
  }

  /* ---- publications, split into Journal + Conference ---- */
  function pubItem(p) {
    var authors = p.authors.map(function (a) {
      return a.lab ? '<span class="is-lab">' + esc(a.n) + "</span>" : esc(a.n);
    }).join(", ");
    var links = ["pdf", "doi", "code"].filter(function (k) { return p.links && p.links[k]; })
      .map(function (k) { return '<a href="' + p.links[k] + '">[' + k.toUpperCase() + "]</a>"; }).join(" ");
    return '<li><span class="ptitle">' + esc(p.title) + '.</span> ' +
      '<span class="pauth">' + authors + '.</span> ' +
      '<span class="pvenue">' + esc(p.venue) + '.</span> ' +
      (p.note ? '<span class="award">' + esc(p.note) + '.</span> ' : "") +
      (links ? '<span class="plinks">' + links + '</span>' : "") + '</li>';
  }
  function renderPublications() {
    var r = qs("#pub-root"); if (!r || !D.publications) return;
    var pubs = D.publications.slice().sort(function (a, b) { return b.year - a.year; });
    function section(id, title, type) {
      var items = pubs.filter(function (p) { return p.type === type; });
      if (!items.length) return "";
      return '<section class="pub-type" id="' + id + '"><h2>' + title + '</h2>' +
        '<ol class="pubs">' + items.map(pubItem).join("") + '</ol></section>';
    }
    r.innerHTML = section("journal", "Journal Papers", "journal") +
      section("conference", "Conference Papers", "conference");
  }

  /* ---- demonstrations + awards ---- */
  function renderDemos() {
    var r = qs("#demo-root"); if (!r || !D.demos) return;
    r.innerHTML = D.demos.map(function (d) {
      return '<div class="demo"><span class="dtag">' + esc(d.tag) + '</span>' +
        '<h3>' + esc(d.title) + '</h3><p>' + esc(d.body) + '</p>' +
        '<a class="more-link" href="' + esc(d.link) + '">Open demo &rarr;</a></div>';
    }).join("");
  }
  function renderAwards() {
    var r = qs("#awards-root"); if (!r || !D.awards) return;
    r.innerHTML = D.awards.map(function (a) {
      return '<li><span class="yr">' + a.year + '</span>' +
        '<div><span class="name">' + esc(a.title) + '</span><br>' +
        '<span class="desc">' + esc(a.body) + '</span></div></li>';
    }).join("");
  }

  /* ---- join ---- */
  function renderJoin() {
    if (!D.join) return;
    var pos = qs("#pos-root");
    if (pos && D.join.positions) {
      pos.innerHTML = D.join.positions.map(function (p) {
        return '<div class="position"><div class="phead"><h3>' + esc(p.title) + '</h3>' +
          '<span class="open">' + esc(p.status) + '</span></div>' +
          '<p>' + esc(p.body) + '</p><div class="seats">' + esc(p.seats) + '</div></div>';
      }).join("");
    }
    var top = qs("#topics-root");
    if (top && D.join.topics) {
      top.innerHTML = D.join.topics.map(function (t, i) {
        return '<li><span class="n">' + ("0" + (i + 1)).slice(-2) + '</span><span>' + esc(t) + '</span></li>';
      }).join("");
    }
    var note = qs("#apply-note-text");
    if (note && D.join.applyNote) note.textContent = D.join.applyNote;
  }
  function renderContact() {
    var r = qs("#contact-root"); if (!r || !D.site || !D.site.contact) return;
    var c = D.site.contact, rows = "";
    if (c.email) rows += '<div class="row"><span class="ck">Email</span><span><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a></span></div>';
    if (c.addressLines) rows += '<div class="row"><span class="ck">Address</span><span>' + c.addressLines.map(esc).join("<br>") + '</span></div>';
    if (c.phone) rows += '<div class="row"><span class="ck">Phone</span><span>' + esc(c.phone) + '</span></div>';
    r.innerHTML = rows;
  }

  function init() {
    renderNews(); renderHighlights(); renderGroup();
    renderPublications(); renderDemos(); renderAwards();
    renderJoin(); renderContact();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
