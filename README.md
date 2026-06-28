# LAINS Lab website

Static website for the **Low-Altitude Intelligent Network Security Laboratory (LAINS Lab)**.
Hand-built HTML, CSS, and vanilla JavaScript. No build step, no framework, no runtime
dependencies (fonts and icons are self-hosted). Designed to deploy on GitHub Pages.

> The content shipped here is **placeholder / fabricated** sample data. Replace it with the
> lab's real details before going public (see "What to replace" below).

## Pages

One page per top-level category. The left sidebar is shared across all pages and shows
every category with its sub-sections expanded. Each category links to its page, and each
sub-section link opens that page at the matching section. The current page's category and
the section in view are highlighted as you scroll.

| File | Page (sub-sections) |
|------|------|
| `index.html` | Home: Lab Introduction, Research Highlights, News |
| `group.html` | Group: Faculty, Ph.D., Master, Undergraduate, Alumni |
| `publications.html` | Publications: Journal Papers, Conference Papers |
| `demonstrations.html` | Demonstrations: Systems, Awards and Honors |
| `join.html` | Join Us: Open Positions, Research Topics, Contact |

The sidebar menu and section anchors are generated from the navigation in
`assets/data/site.js`.

## Editing content

You do **not** need to touch the HTML to change content. All text lives in plain data files
under `assets/data/`:

| File | Holds |
|------|-------|
| `site.js` | Lab name, navigation, institution, contact details, footer text |
| `news.js` | The News timeline on the home page |
| `highlights.js` | The four Research Highlight tiles |
| `people.js` | Everyone in Group (faculty, phd, master, undergrad, alumni) |
| `publications.js` | Publications (newest first) |
| `demos.js` | Demonstration cards and the Awards list |
| `join.js` | Open positions, research topics, the "how to apply" note |

Each file assigns to `window.LAINS`. Keep the structure; change the values.

### Add a publication

Add an object to the top of the array in `assets/data/publications.js`:

```js
{
  year: 2026, type: "conference",          // "journal" or "conference"
  title: "Your paper title",
  authors: [{ n: "Student Name", lab: true }, { n: "External Coauthor" }],
  venue: "Full venue name 2026", short: "VENUE",
  note: "Best Paper Award",                 // optional
  links: { pdf: "#", doi: "#", code: "#" }  // omit any you do not have
}
```

`lab: true` highlights an author as a lab member.

### Add a person

Add to the relevant array in `assets/data/people.js`:

```js
{ name: "New Member", role: "PhD Student, Year 1", focus: "Topic",
  links: { email: "#", scholar: "#", github: "#" } }
```

Avatars render automatically from initials. To use a real photo, drop the image in
`assets/img/` and add a `photo` field:

```js
{ name: "New Member", role: "...", focus: "...", photo: "assets/img/new-member.jpg" }
```

## What to replace (placeholders)

- Institution name, school, address, phone, email, and map coordinates in `site.js`
- All `"#"` links (email, Google Scholar, GitHub, PDF, DOI, code, demo links)
- Member names, roles, and photos in `people.js`
- The fabricated publications, demos, awards, news, and positions
- `assets/img/favicon.svg` if the lab has its own mark

## Local preview

Open `index.html` in a browser, or serve the folder so relative paths resolve cleanly:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a GitHub repository and push these files to the `main` branch.
2. In the repo: **Settings -> Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, branch
   `main`, folder `/ (root)`. Save.
4. The site goes live at `https://<user>.github.io/<repo>/` within a minute or two.

The included `.nojekyll` file tells GitHub Pages to serve the files as-is. All asset paths
are relative, so the site works whether it is served from a domain root or a `/<repo>/`
subpath.

## Notes

- **Style:** plain, light, multi-page layout with a shared collapsible left sidebar. No framework.
- **Fonts:** Space Grotesk (headings) and IBM Plex Sans / Mono (body, labels),
  self-hosted in `assets/fonts/`.
- **Accessibility:** semantic markup, keyboard focus styles, readable contrast.
