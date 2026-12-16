# Mise Studio — Food & Drink Website Templates

A showcase of six complete website templates for restaurants, cafés, bakeries and street-food businesses.

**Live demo:** open `index.html` (or the GitHub Pages link once enabled).

## What is inside

```
.
├── index.html               ← Portfolio / gallery page (filters, pricing, FAQ)
├── assets/
│   ├── css/showcase.css     ← Styles for the gallery page
│   ├── js/showcase.js       ← Filters, mobile nav, scroll reveal
│   └── img/                 ← Food photography (compressed JPG)
└── templates/
    ├── saffron/             ← Fine dining (dark, gold, serif)
    ├── mellow/              ← Café (warm cream, rounded, friendly)
    ├── forno/               ← Pizzeria (black, red, bold type)
    ├── butter/              ← Bakery (pastel, playful, stickers)
    ├── sora/                ← Sushi omakase (minimal, paper white)
    └── brasa/               ← Street food truck (teal, yellow, coral)
```

Each template is **one self-contained `index.html` file** with its own CSS and small JavaScript.
Photos are shared from `assets/img/`.

## How to view locally

Just open `index.html` in a browser. No build step, no dependencies.

Or run a tiny server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## How to use a template for a client

1. Copy one template folder, e.g. `templates/mellow/` → `clients/client-name/`.
2. Change the text, menu items, prices, address and phone number in `index.html`.
3. Replace the photos in `assets/img/` (or point `<img src>` to the client's photos).
4. Change the colours in the `:root { ... }` block at the top of the `<style>` tag.
5. Publish it (see below) and connect the client's domain.

The contact / reservation forms are **demo forms**. They show a thank-you message and send nothing.
To make them real, connect them to a form service (Formspree, Basin, Netlify Forms) or a booking tool.

## Publish for free with GitHub Pages

1. Push this repository to GitHub.
2. Open the repository **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then save.
5. Wait about a minute. The site appears at `https://<username>.github.io/<repo-name>/`.

## Photos & content

All names, menus, prices, reviews and addresses are fictional demo content.
The package prices in the Pricing section (€490 / €890 / €1,900) are examples — change them to your own before you share the site with clients.
The photos were generated as placeholders — replace them with real photos of the client's food and space before going live.

## License

Free to use and modify for your own client projects.
