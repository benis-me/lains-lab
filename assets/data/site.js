/* =====================================================================
   SITE CONFIG  -  PLACEHOLDER CONTENT
   Replace the institution name, address, emails and links with the
   lab's real details. Names and figures below are fabricated samples.
   ===================================================================== */
window.LAINS = window.LAINS || {};

window.LAINS.site = {
  name: "Low-Altitude Intelligent Network Security Laboratory",
  short: "LAINS Lab",
  abbr: "LAINS",
  tagline: "Securing the intelligent low-altitude airspace.",
  // Institution placeholders (fabricated) - replace with the real ones.
  institution: "Qianshan University of Aeronautics and Technology",
  school: "School of Cyberspace Security",
  established: "2023",

  // Sidebar navigation. Each category is a separate page; `sub` items are
  // section anchors within that page. Categories are collapsible in the sidebar.
  nav: [
    { label: "Home", href: "index.html", sub: [
      { label: "Lab Introduction", href: "index.html#about" },
      { label: "Research Highlights", href: "index.html#highlights" },
      { label: "News", href: "index.html#news" }
    ] },
    { label: "Group", href: "group.html", sub: [
      { label: "Faculty", href: "group.html#faculty" },
      { label: "Ph.D. Students", href: "group.html#phd" },
      { label: "Master Students", href: "group.html#master" },
      { label: "Undergraduate Students", href: "group.html#undergrad" },
      { label: "Alumni", href: "group.html#alumni" }
    ] },
    { label: "Publications", href: "publications.html", sub: [
      { label: "Journal Papers", href: "publications.html#journal" },
      { label: "Conference Papers", href: "publications.html#conference" }
    ] },
    { label: "Demonstrations", href: "demonstrations.html", sub: [
      { label: "Systems", href: "demonstrations.html#systems" },
      { label: "Awards and Honors", href: "demonstrations.html#awards" }
    ] },
    { label: "Join Us", href: "join.html", sub: [
      { label: "Open Positions", href: "join.html#positions" },
      { label: "Research Topics", href: "join.html#topics" },
      { label: "Contact", href: "join.html#contact" }
    ] }
  ],

  // Short description used in the footer.
  about: "A university research group studying the security of intelligent low-altitude networks: UAV swarms, air-ground links, and the systems that keep autonomous airspace trustworthy.",

  contact: {
    email: "lains.lab@qaut.edu.cn",
    phone: "+86 571 8000 0000",
    addressLines: [
      "Room A-512, Cyberspace Security Building",
      "Qianshan University of Aeronautics and Technology",
      "1788 Yunhe Avenue, Hangzhou 310099",
      "Zhejiang, China"
    ],
    coords: "30.2741 N, 120.1551 E"
  },

  links: {
    scholar: "#",
    github: "#",
    arxiv: "#"
  }
};
