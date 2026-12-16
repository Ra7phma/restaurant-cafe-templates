"""One-time patch: adds pricing, FAQ, favicons and accessibility polish."""
import pathlib
import sys

ROOT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ".")


def patch(path, pairs):
    p = ROOT / path
    s = p.read_text(encoding="utf-8")
    for old, new in pairs:
        n = s.count(old)
        if n != 1:
            sys.exit("%s: expected 1 match, found %d: %r" % (path, n, old[:70]))
        s = s.replace(old, new, 1)
    p.write_text(s, encoding="utf-8")
    print("patched", path)


def icon(fill, text, letter):
    return (
        '<link rel="icon" href="data:image/svg+xml,'
        "%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E"
        "%3Ccircle cx='32' cy='32' r='32' fill='" + fill + "'/%3E"
        "%3Ctext x='32' y='45' font-family='Georgia,serif' font-weight='700' font-size='38' "
        "fill='" + text + "' text-anchor='middle'%3E" + letter + "%3C/text%3E%3C/svg%3E\">"
    )


# ---- index.html ---------------------------------------------------------
patch("index.html", [
    (
        r"""<meta name="description" content="A hand-crafted collection of website templates for restaurants, cafés, bakeries and food businesses. Pick a design, we make it yours.">""",
        r"""<meta name="description" content="A hand-crafted collection of website templates for restaurants, cafés, bakeries and food businesses. Pick a design, we make it yours.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='32' fill='%2317140f'/%3E%3Ctext x='32' y='45' font-family='Georgia,serif' font-weight='700' font-size='38' fill='%23fbf7ef' text-anchor='middle'%3EM%3C/text%3E%3C/svg%3E">
<meta property="og:type" content="website">
<meta property="og:title" content="Mise Studio — Restaurant &amp; Café Website Templates">
<meta property="og:description" content="Six ready-made website designs for restaurants, cafés, bakeries and food trucks. Pick one, we make it yours.">
<meta property="og:url" content="https://ra7phma.github.io/restaurant-cafe-templates/">
<meta property="og:image" content="https://ra7phma.github.io/restaurant-cafe-templates/assets/img/saffron-hero.jpg">
<meta name="twitter:card" content="summary_large_image">""",
    ),
    (
        r"""<body>

<header class="nav" id="nav">""",
        r"""<body>

<a class="skip-link" href="#top">Skip to content</a>

<header class="nav" id="nav">""",
    ),
    (
        r"""  <nav class="nav-links">
    <a href="#templates">Templates</a>
    <a href="#included">What's included</a>
    <a href="#process">How it works</a>
  </nav>""",
        r"""  <nav class="nav-links">
    <a href="#templates">Templates</a>
    <a href="#included">What's included</a>
    <a href="#pricing">Pricing</a>
    <a href="#faq">FAQ</a>
  </nav>""",
    ),
    (
        r"""<div class="mobile-menu" id="mobileMenu">
  <a href="#templates">Templates</a>
  <a href="#included">What's included</a>
  <a href="#process">How it works</a>
  <a href="#contact" class="btn btn-dark">Get a website</a>
</div>""",
        r"""<div class="mobile-menu" id="mobileMenu">
  <a href="#templates">Templates</a>
  <a href="#included">What's included</a>
  <a href="#process">How it works</a>
  <a href="#pricing">Pricing</a>
  <a href="#faq">FAQ</a>
  <a href="#contact" class="btn btn-dark">Get a website</a>
</div>""",
    ),
    (
        r"""    <div class="filters" role="tablist" aria-label="Filter templates">
      <button class="filter is-active" data-filter="all">All <span>6</span></button>
      <button class="filter" data-filter="restaurant">Restaurant <span>2</span></button>
      <button class="filter" data-filter="cafe">Café <span>1</span></button>
      <button class="filter" data-filter="bakery">Bakery <span>1</span></button>
      <button class="filter" data-filter="street">Street food <span>1</span></button>
    </div>""",
        r"""    <div class="filters" role="group" aria-label="Filter templates">
      <button class="filter is-active" type="button" data-filter="all" aria-pressed="true" aria-controls="grid">All <span>6</span></button>
      <button class="filter" type="button" data-filter="restaurant" aria-pressed="false" aria-controls="grid">Restaurant <span>2</span></button>
      <button class="filter" type="button" data-filter="cafe" aria-pressed="false" aria-controls="grid">Café <span>1</span></button>
      <button class="filter" type="button" data-filter="bakery" aria-pressed="false" aria-controls="grid">Bakery <span>1</span></button>
      <button class="filter" type="button" data-filter="street" aria-pressed="false" aria-controls="grid">Street food <span>1</span></button>
    </div>
    <p class="sr-only" id="filterStatus" role="status" aria-live="polite"></p>""",
    ),
    (
        r"""  <!-- CTA -->
  <section class="cta" id="contact">""",
        r"""  <!-- PRICING -->
  <section class="section pricing" id="pricing">
    <div class="section-head">
      <div>
        <p class="eyebrow"><span class="dot"></span> Simple pricing</p>
        <h2>One price. No surprises.</h2>
      </div>
      <p class="section-note">Pick the level that fits. Every project gets a fixed quote before we start, so you always know what you pay.</p>
    </div>
    <div class="price-grid">
      <article class="price-card reveal">
        <p class="price-tag">Starter</p>
        <h3>Your template, live</h3>
        <p class="price-amount"><small>from</small> €490</p>
        <p class="price-for">For cafés, food trucks and small kitchens with one location.</p>
        <ul class="price-list">
          <li>One template of your choice</li>
          <li>Your name, logo, colours and photos</li>
          <li>Menu, opening hours and address</li>
          <li>Contact and social links</li>
          <li>Looks sharp on phones and desktops</li>
        </ul>
        <a class="btn btn-ghost" href="mailto:hello@example.com?subject=Starter%20website">Ask about Starter</a>
      </article>
      <article class="price-card featured reveal">
        <span class="price-flag">Most popular</span>
        <p class="price-tag">Full table</p>
        <h3>Template plus setup</h3>
        <p class="price-amount"><small>from</small> €890</p>
        <p class="price-for">For busy restaurants that want bookings and their own domain.</p>
        <ul class="price-list">
          <li>Everything in Starter</li>
          <li>Booking or order form sent to your email or WhatsApp</li>
          <li>Your own domain bought and set up</li>
          <li>Photo clean-up and cropping</li>
          <li>Two rounds of small changes</li>
          <li>Google title and description set up</li>
        </ul>
        <a class="btn btn-cream" href="mailto:hello@example.com?subject=Full%20table%20website">Ask about Full table</a>
      </article>
      <article class="price-card reveal">
        <p class="price-tag">Bespoke</p>
        <h3>A site made only for you</h3>
        <p class="price-amount"><small>from</small> €1,900</p>
        <p class="price-for">For new openings or brands that want their own look.</p>
        <ul class="price-list">
          <li>A design made for your brand, not from a template</li>
          <li>Up to five pages</li>
          <li>Help with menu and story text</li>
          <li>Online booking or ordering tool connected</li>
          <li>30 days of launch support</li>
        </ul>
        <a class="btn btn-ghost" href="mailto:hello@example.com?subject=Bespoke%20website">Ask about Bespoke</a>
      </article>
    </div>
    <p class="price-note">Prices are a starting point. A full menu, more pages or extra photos may change the quote — we tell you before we begin.</p>
  </section>

  <!-- FAQ -->
  <section class="section faq" id="faq">
    <div class="faq-wrap">
      <div class="faq-copy">
        <p class="eyebrow"><span class="dot"></span> Good questions</p>
        <h2>You ask.<br>We answer.</h2>
        <p class="lead">Still unsure about something? Send a short message. We answer the same day.</p>
        <a class="btn btn-dark" href="#contact">Ask us anything</a>
      </div>
      <div class="faq-list">
        <details class="faq-item reveal">
          <summary>Do I need to know how to code?</summary>
          <p>No. You send your menu, photos and hours. We build the site and put it online. Later changes go through us, or we show you the few places to edit.</p>
        </details>
        <details class="faq-item reveal">
          <summary>How long does it take?</summary>
          <p>Most template sites go live in one or two days after we get your details. A bespoke site takes about two weeks.</p>
        </details>
        <details class="faq-item reveal">
          <summary>Can I use my own photos?</summary>
          <p>Yes. Phone photos are fine. We crop and brighten them, and keep them small so your site still loads fast.</p>
        </details>
        <details class="faq-item reveal">
          <summary>Will people find me on Google?</summary>
          <p>We add clear titles, headings and descriptions to every page. We also link your site to your Google Business profile, so local searches can find you.</p>
        </details>
        <details class="faq-item reveal">
          <summary>What do you need from me to start?</summary>
          <p>Your logo, a few food photos, your menu, opening hours and address. A phone photo of your paper menu is enough.</p>
        </details>
        <details class="faq-item reveal">
          <summary>What happens after launch?</summary>
          <p>Small text and photo changes are free for 30 days. After that, we can agree a small monthly care plan or bill each change by the hour.</p>
        </details>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="cta" id="contact">""",
    ),
    (
        r"""    <nav>
      <a href="#templates">Templates</a>
      <a href="#included">What's included</a>
      <a href="#process">How it works</a>
      <a href="#contact">Contact</a>
    </nav>""",
        r"""    <nav>
      <a href="#templates">Templates</a>
      <a href="#included">What's included</a>
      <a href="#process">How it works</a>
      <a href="#pricing">Pricing</a>
      <a href="#faq">FAQ</a>
      <a href="#contact">Contact</a>
    </nav>""",
    ),
])

# ---- assets/css/showcase.css --------------------------------------------
patch("assets/css/showcase.css", [
    (
        r"""::selection{background:var(--ink);color:var(--cream)}""",
        r"""::selection{background:var(--ink);color:var(--cream)}

/* ---------- Accessibility helpers ---------- */
.skip-link{
  position:fixed;left:1rem;top:-100px;z-index:100;
  background:var(--ink);color:var(--cream);padding:.7rem 1.1rem;border-radius:999px;
  font-weight:700;font-size:.9rem;transition:top .2s ease;
}
.skip-link:focus{top:1rem}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
a:focus-visible,button:focus-visible,summary:focus-visible{outline:2.5px solid var(--accent);outline-offset:3px;border-radius:6px}""",
    ),
    (
        r"""/* ---------- CTA ---------- */""",
        r"""/* ---------- Pricing ---------- */
.pricing{border-top:1px solid var(--line)}
.price-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(1rem,2vw,1.6rem);align-items:stretch}
.price-card{
  position:relative;display:flex;flex-direction:column;
  background:var(--cream);border:1px solid rgba(23,20,15,.08);border-radius:var(--radius);
  padding:clamp(1.5rem,2.6vw,2.2rem);
  transition:transform .3s ease, box-shadow .3s ease;
}
.price-card:hover{transform:translateY(-4px);box-shadow:0 20px 40px -22px rgba(23,20,15,.32)}
.price-tag{font-size:.74rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);margin-bottom:.6rem}
.price-card h3{font-family:var(--font-display);font-weight:600;font-size:1.55rem;line-height:1.1;letter-spacing:-.02em;margin-bottom:1rem}
.price-amount{
  font-family:var(--font-display);font-weight:600;font-size:clamp(2.4rem,4vw,3.1rem);line-height:1;letter-spacing:-.03em;
  display:flex;align-items:baseline;gap:.45rem;margin-bottom:.7rem;
}
.price-amount small{font-family:var(--font-body);font-size:.78rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft)}
.price-for{color:var(--ink-soft);font-size:.92rem;margin-bottom:1.3rem;padding-bottom:1.3rem;border-bottom:1px solid var(--line)}
.price-list{list-style:none;display:flex;flex-direction:column;gap:.65rem;margin-bottom:1.8rem;font-size:.93rem;color:var(--ink-soft)}
.price-list li{display:flex;gap:.6rem;align-items:flex-start}
.price-list li::before{
  content:"✓";flex:none;width:1.25rem;height:1.25rem;border-radius:50%;
  background:rgba(23,20,15,.07);color:var(--ink);font-size:.7rem;font-weight:800;
  display:grid;place-items:center;margin-top:.15rem;
}
.price-card .btn{margin-top:auto;justify-content:center}
.price-card.featured{background:var(--ink);color:var(--cream);border-color:var(--ink);box-shadow:0 30px 60px -28px rgba(23,20,15,.55)}
.price-card.featured .price-tag{color:#ffd23f}
.price-card.featured .price-amount small{color:rgba(251,247,239,.68)}
.price-card.featured .price-for{color:rgba(251,247,239,.72);border-color:rgba(251,247,239,.16)}
.price-card.featured .price-list{color:rgba(251,247,239,.82)}
.price-card.featured .price-list li::before{background:rgba(251,247,239,.14);color:#ffd23f}
.price-flag{
  position:absolute;top:1.15rem;right:1.15rem;
  background:#ffd23f;color:var(--ink);
  font-size:.68rem;font-weight:800;letter-spacing:.07em;text-transform:uppercase;
  padding:.32rem .7rem;border-radius:999px;
}
.price-note{margin-top:1.6rem;font-size:.84rem;color:var(--ink-soft);max-width:52em}

/* ---------- FAQ ---------- */
.faq{border-top:1px solid var(--line)}
.faq-wrap{display:grid;grid-template-columns:.85fr 1.15fr;gap:clamp(2rem,6vw,6rem);align-items:start}
.faq-copy .lead{margin-top:1.2rem;margin-bottom:2rem}
.faq-list{display:flex;flex-direction:column}
.faq-item{border-bottom:1px solid var(--line)}
.faq-item:first-child{border-top:1px solid var(--line)}
.faq-item summary{
  list-style:none;cursor:pointer;position:relative;
  display:flex;justify-content:space-between;align-items:center;gap:1.5rem;
  padding:1.35rem 0;font-family:var(--font-display);font-weight:600;font-size:1.2rem;letter-spacing:-.01em;
}
.faq-item summary::-webkit-details-marker{display:none}
.faq-item summary::after{
  content:"+";flex:none;width:2rem;height:2rem;border-radius:50%;
  display:grid;place-items:center;font-family:var(--font-body);font-size:1.3rem;font-weight:500;line-height:1;
  background:var(--bg-2);color:var(--ink);transition:transform .3s ease, background .3s ease, color .3s ease;
}
.faq-item[open] summary::after{content:"−";transform:rotate(180deg);background:var(--ink);color:var(--cream)}
.faq-item p{padding:0 3.2rem 1.4rem 0;color:var(--ink-soft);font-size:.95rem}

/* ---------- CTA ---------- */""",
    ),
    (
        r"""@media (max-width:860px){
  .nav-links{display:none}""",
        r"""@media (max-width:1000px){
  .price-grid{grid-template-columns:1fr;max-width:560px;margin:0 auto}
  .faq-wrap{grid-template-columns:1fr}
}
@media (max-width:860px){
  .nav-links{display:none}""",
    ),
])

# ---- assets/js/showcase.js ----------------------------------------------
patch("assets/js/showcase.js", [
    (
        r"""  // Template filters
  var filters = document.querySelectorAll('.filter');
  var cards = document.querySelectorAll('#grid .card');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter');
      filters.forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      cards.forEach(function (card) {
        var show = cat === 'all' || card.getAttribute('data-cat') === cat;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });""",
        r"""  // Template filters
  var filters = document.querySelectorAll('.filter');
  var cards = document.querySelectorAll('#grid .card');
  var filterStatus = document.getElementById('filterStatus');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter');
      var shown = 0;
      filters.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      cards.forEach(function (card) {
        var show = cat === 'all' || card.getAttribute('data-cat') === cat;
        card.classList.toggle('is-hidden', !show);
        if (show) shown++;
      });
      if (filterStatus) {
        filterStatus.textContent = shown + (shown === 1 ? ' template shown' : ' templates shown');
      }
    });
  });""",
    ),
])

# ---- README.md ----------------------------------------------------------
patch("README.md", [
    (
        r"""├── index.html               ← Portfolio / gallery page with filters""",
        r"""├── index.html               ← Portfolio / gallery page (filters, pricing, FAQ)""",
    ),
    (
        r"""## Photos & content

All names, menus, prices, reviews and addresses are fictional demo content.""",
        r"""## Photos & content

All names, menus, prices, reviews and addresses are fictional demo content.
The package prices in the Pricing section (€490 / €890 / €1,900) are examples — change them to your own before you share the site with clients.""",
    ),
])

# ---- templates: add a matching tab icon ---------------------------------
templates = {
    "saffron": ('<meta name="description" content="Saffron & Ember — a wood-fire restaurant serving a seasonal tasting menu in the heart of downtown. Reserve your table.">',
                icon("%230f0d0b", "%23c8a24a", "S")),
    "mellow": ('<meta name="description" content="Mellow Ground is a neighbourhood café serving slow coffee, fresh bakes and all-day brunch. Come in, stay a while.">',
               icon("%2335251c", "%23f6eedf", "M")),
    "forno": ('<meta name="description" content="Forno Nero serves wood-fired Neapolitan pizza with 72-hour dough. Dine in, take away, or order for delivery.">',
              icon("%23e0362c", "%23f5efe3", "F")),
    "butter": ('<meta name="description" content="Butter & Crumb is a small neighbourhood bakery. Fresh sourdough, buttery pastries and custom cakes, baked every morning.">',
               icon("%23f3c6c0", "%234a2f26", "B")),
    "sora": ('<meta name="description" content="Sora is an eight-seat omakase counter serving a nightly chef\'s menu of seasonal nigiri and small courses. Reserve your seat.">',
             icon("%23c8322a", "%23f2efe8", "S")),
    "brasa": ('<meta name="description" content="La Brasa is a street food truck serving tacos, tortas and elote. Find the truck each week, see the menu, or book us for your event.">',
              icon("%230f7c7b", "%23ffd23f", "B")),
}
for name, (meta, ic) in templates.items():
    patch("templates/%s/index.html" % name, [(meta, meta + "\n" + ic)])
