# 🧭 Right Place, Right Time

**The right Belgian resources, in one place.**

Finding reliable information in Belgium is hard: it's scattered across federal, regional and community websites, in different languages. This site collects the official and trusted links — migration, healthcare, LGBTQ+ support, legal aid, education, work, housing, emergencies and more — on one searchable page.

🌍 Available in **English · Nederlands · Français · العربية** (with right-to-left support).

**Live site:** https://linnibrahim.github.io/rightplacerighttime.be/

## How it works

A fully static site — no build step, no framework, no tracking.

- `index.html` — the page
- `data/data.js` — the resource database (all links, categories, translations)
- `js/app.js` — search, filters and language switching
- `css/style.css` — styles

## Contributing

Found a broken link, or know a resource that belongs here? Open an issue or a pull request.

To add a resource, edit `data/data.js` and copy an existing entry:

```js
{ id: "unique-id", category: "health", url: "https://example.be",
  region: "federal",            // federal | flanders | brussels | wallonia
  langs: ["nl","fr","en"],      // languages the target site is available in
  phone: "0800 12 345",         // optional
  name: "Name of the service",
  desc: { en: "…", nl: "…", fr: "…", ar: "…" },
  tags: ["searchable","keywords"] }
```

Guidelines:
- Prefer **official** (government) or established non-profit sources.
- No commercial services, no paywalled content.
- Keep descriptions short and practical: what it is, who it's for.

## Run locally

Just open `index.html` in a browser — nothing to install.

## License

[MIT](LICENSE) — free to use, copy and adapt.
