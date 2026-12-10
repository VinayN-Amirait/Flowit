import {
  navigation, contact, newsletterURL, whatsappMessage, consultationURL, guideURL,
  consultationTitle, consultationText, trustLogos,
} from "./content.mjs";

export function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

export function slug(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const strokes = {
  layers: '<path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m2 12 10 5 10-5M2 17l10 5 10-5"/>',
  sparkles: '<path d="M10 2 8 8 2 10l6 2 2 6 2-6 6-2-6-2-2-6ZM19 12l1.2 3.8L24 17l-3.8 1.2L19 22l-1.2-3.8L14 17l3.8-1.2L19 12Z"/>',
  headset: '<path d="M3 13v-2a9 9 0 0 1 18 0v2m-4 6c0 1.7-1.5 3-3 3h-2"/><rect x="3" y="11" width="4.5" height="7.5" rx="2"/><rect x="16.5" y="11" width="4.5" height="7.5" rx="2"/>',
  network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4m-7 4v-4h14v4"/>',
  database: '<ellipse cx="12" cy="5" rx="8.5" ry="3"/><path d="M3.5 5v14c0 4 17 4 17 0V5M3.5 12c0 4 17 4 17 0"/>',
  shield: '<path d="M12 22s7-3.5 8-9V5l-8-3-8 3v8c1 5.5 8 9 8 9Z"/><path d="m9 12 2 2 4-4"/>',
  map: '<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  badge: '<circle cx="12" cy="9" r="6"/><path d="m8 14-2 8 6-3 6 3-2-8m-6-5 1.5 1.5L14 8"/>',
  handshake: '<path d="m8 13 4.5 4.5a2.2 2.2 0 0 0 3 0l2.5-2.5 2 1 3-6-4-4-4 2-3-2-4 1-3-1-4 4 3 6 2-1 2 2a2 2 0 0 0 3 0m1-11-3 3a2 2 0 0 0 3 3l2-2 4 4"/>',
  chart: '<path d="M3 3v18h18M8 17v-4m5 4V9m5 8V5"/>',
  users: '<circle cx="9" cy="7" r="3.5"/><path d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2m1-17a3.5 3.5 0 0 1 0 7m2 3a4 4 0 0 1 3 4v3"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m6 6H2m8 0v2h4v-2"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  code: '<path d="m7 6-6 6 6 6m10-12 6 6-6 6m-3-15-4 18"/>',
  clipboard: '<rect x="5" y="4.5" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="5" rx="1"/><path d="M9 12h6m-6 4h6"/>',
  school: '<path d="m2 10 10-5 10 5-10 5-10-5Zm4 2v5c2 3 10 3 12 0v-5m4-2v7"/>',
  lightbulb: '<path d="M9 18h6m-6 3h6m2-8a7 7 0 1 0-10 0c1 1 2 2 2 3h6c0-1 1-2 2-3Z"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M4 17v4h16v-4"/>',
  link: '<path d="m9 15 6-6m-7 8-1 1a3.5 3.5 0 0 1-5-5l5-5a3.5 3.5 0 0 1 5 0m4-1 1-1a3.5 3.5 0 0 1 5 5l-5 5a3.5 3.5 0 0 1-5 0"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
  phone: '<path d="M8 3H5c-1 0-2 1-2 2 0 9 7 16 16 16 1 0 2-1 2-2v-3l-5-2-2 2a14 14 0 0 1-6-6l2-2-2-5Z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7m0-10h.01m4 10v-7m0 3a2.5 2.5 0 0 1 5 0v4"/>',
  x: '<path d="M4 4h4l12 16h-4L4 4Zm0 16 6.5-7.5M20 4l-6.4 7.4"/>',
};

const whatsappIcon = '<path d="M20.5 3.5a11.8 11.8 0 0 0-18.6 14L.3 23.7l6.4-1.6A11.8 11.8 0 0 0 20.5 3.5ZM12.2 21c-1.6 0-3.2-.4-4.6-1.2l-.4-.2-3.8 1 .9-3.7-.2-.4A9.7 9.7 0 1 1 12.2 21Zm5.5-7.2c-.3-.2-1.7-.9-2-1-.3-.1-.5-.2-.7.2l-.9 1c-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2-.2-.3 0-.5.1-.6l.5-.6.3-.5.1-.5L9.5 6.7c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2.1 3.2 5 4.4l1.7.6c.7.2 1.4.2 1.9.1.6-.1 1.7-.7 1.9-1.4.3-.7.3-1.3.2-1.4l-.6-.5Z"/>';

export function icon(name, className = "") {
  if (name === "whatsapp") {
    return `<svg class="icon ${className}" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${whatsappIcon}</svg>`;
  }
  return `<svg class="icon ${className}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${strokes[name] ?? ""}</svg>`;
}

export function button(label, href, variant = "solid", glyph = "", attributes = "") {
  const external = /^https:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : "";
  return `<a class="button button--${variant}" href="${escapeHTML(href)}"${external} ${attributes}>${glyph ? icon(glyph) : ""}<span>${escapeHTML(label)}</span></a>`;
}
export function actions(...buttons) { return `<div class="actions">${buttons.join("")}</div>`; }
export function consult(variant = "solid") { return button("Book a free consultation", consultationURL, variant); }
export function whatsapp(label, variant = "outline", direct = false) {
  return button(label, direct ? contact.whatsapp : whatsappMessage, variant, "whatsapp");
}

export function picture(file, alt, classes = "", options = {}) {
  const { eager = false, small, position, width, height } = options;
  const source = small ? `<source media="(max-width: 700px)" srcset="/media/${small}.webp">` : "";
  const sizing = width && height ? ` width="${width}" height="${height}"` : "";
  return `<picture class="${classes}">${source}<img src="/media/${file}.webp" alt="${escapeHTML(alt)}"${sizing} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${position ? ` style="object-position:${position}"` : ""}></picture>`;
}

export function logo(file, alt, classes = "") {
  return picture(file, alt, `brand-image ${classes}`);
}

export function sectionTitle(title, text = "") {
  return `<header class="section-heading"><h2>${escapeHTML(title)}</h2>${text ? `<p>${escapeHTML(text)}</p>` : ""}</header>`;
}

export function stats(entries, classes = "") {
  return `<dl class="stats ${classes}">${entries.map(([amount, label]) => {
    const number = amount.match(/^(\d+)([%+])?$/);
    const attrs = number ? ` data-count="${number[1]}" data-suffix="${number[2] ?? ""}"` : "";
    return `<div class="stat"><dt>${escapeHTML(label)}</dt><dd${attrs}>${escapeHTML(amount)}</dd></div>`;
  }).join("")}</dl>`;
}

export function logoGrid(logos, classes = "") {
  return `<ul class="logo-grid ${classes}" role="list">${logos.map(([file, alt]) =>
    `<li title="${escapeHTML(alt)}">${logo(file, alt)}</li>`).join("")}</ul>`;
}

export function cards(items, classes = "") {
  return `<div class="info-grid ${classes}">${items.map(([glyph, title, text, href]) => {
    const content = `<span class="icon-box">${icon(glyph)}</span><h3>${escapeHTML(title)}</h3><p>${escapeHTML(text)}</p>`;
    return href
      ? `<a class="info-card info-card--link" href="${href}">${content}</a>`
      : `<article class="info-card">${content}</article>`;
  }).join("")}</div>`;
}

export function graphicHero({ label, title, description, pattern = "network", extra = "" }) {
  return `<section class="graphic-hero pattern--${pattern}"><div class="wrap graphic-hero__content">
    ${label ? `<p class="eyebrow">${escapeHTML(label)}</p>` : ""}
    <h1>${escapeHTML(title)}</h1><p class="lede">${escapeHTML(description)}</p>${extra}
  </div><div class="graphic-hero__art" aria-hidden="true"><i></i><i></i><i></i></div></section>`;
}

export function photoHero({ label, title, description, image, alt, extra = "", position }) {
  return `<section class="photo-hero"><div class="photo-hero__media">${picture(image, alt, "", { eager: true, position })}</div>
    <div class="wrap photo-hero__content"><p class="eyebrow">${escapeHTML(label)}</p>
    <h1>${escapeHTML(title)}</h1><p class="lede">${escapeHTML(description)}</p>${extra}</div></section>`;
}

export function newsletter(home = false) {
  const line = home ? "Practical AI and IT insights." : "Practical AI and IT insights, straight to your LinkedIn.";
  return `<aside class="newsletter"><div class="newsletter__copy">
    <span class="icon-box">${icon("mail")}</span><div><h2>The FLOWIT newsletter.</h2><p>${line}</p></div>
  </div>${button("Subscribe on LinkedIn", newsletterURL, "solid", "linkedin")}</aside>`;
}

export function guideCard() {
  return `<section class="guide-card">
    <div class="guide-card__cover">${picture("foundation-guide", "Cover of the FLOWIT Healthy IT Foundation guide")}</div>
    <div class="guide-card__copy"><p class="eyebrow">Free guide</p><h2>AI can't fix a broken IT foundation.</h2>
      <p>The 4 layers every organisation needs before AI can deliver real value.</p>
      ${button("Download", guideURL, "solid", "download", "download")}</div>
  </section>`;
}

export function cta() {
  return `<section class="site-cta"><div class="wrap site-cta__inner">
    <div><h2>${escapeHTML(consultationTitle)}</h2><p>${escapeHTML(consultationText)}</p></div>
    ${actions(consult("lime"), whatsapp("Ask for prices on WhatsApp", "on-dark"))}
  </div></section>`;
}

function navLinks(current = "") {
  return navigation.map(([href, label]) => {
    const active = current.startsWith(href);
    return `<a href="${href}"${active ? ' aria-current="page"' : ""}>${escapeHTML(label)}</a>`;
  }).join("");
}

export function header(current) {
  return `<a class="skip" href="#main">Skip to content</a><header class="site-header">
    <div class="site-header__inner wrap">
      <a class="home-logo" href="/" aria-label="FLOWIT home"><img src="/media/flowit.webp" alt="FLOWIT" width="132" height="41" decoding="async"></a>
      <nav class="primary-nav" id="primary-nav" aria-label="Main navigation">${navLinks(current)}
        <div class="menu-consult">${consult()}</div>
      </nav>
      <div class="header-cta">${consult()}</div>
      <button class="menu-toggle" aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu" type="button">${icon("menu", "menu-icon")}${icon("close", "close-icon")}</button>
    </div></header>`;
}
function socials() {
  return Object.entries(contact.social).map(([name, url]) =>
    `<a class="social-link" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${name}">${icon(name.toLowerCase())}</a>`
  ).join("");
}
export function footer() {
  return `<aside class="trust-bar" aria-label="Certified and registered in Oman">
    <div class="wrap trust-bar__inner"><p>Certified and registered in Oman</p>
      <div class="trust-bar__logos">${trustLogos.map(([file, name]) => logo(file, name)).join("")}
        <span class="trust-bar__reserved" aria-hidden="true"></span></div></div>
  </aside>
  <footer class="site-footer"><div class="wrap">
    <div class="footer-columns">
      <div class="footer-brand"><a class="footer-logo" href="/" aria-label="FLOWIT home">${logo("flowit", "FLOWIT")}</a>
        <p>Your Omani software and technology partner.</p><p class="footer-tagline">People <span>|</span> Technology <span>|</span> Seamless</p></div>
      <div><h2>Quick links</h2><nav class="footer-nav" aria-label="Footer">${navLinks()}</nav></div>
      <div><h2>Contact</h2><ul class="footer-contacts" role="list">
        <li><a href="tel:${contact.telephone}">${icon("phone")}${contact.phone}</a></li>
        <li><a href="${whatsappMessage}" target="_blank" rel="noopener noreferrer">${icon("whatsapp")}WhatsApp ${contact.phone}</a></li>
        <li><a href="mailto:${contact.email}">${icon("mail")}${contact.email}</a></li>
      </ul><div class="socials">${socials()}</div></div>
      <div><h2>Visit us</h2><address>${escapeHTML(contact.address)}</address>
        <a class="footer-directions" href="${contact.directions}" target="_blank" rel="noopener noreferrer">Get directions</a>
        <a class="footer-wa" href="${whatsappMessage}" target="_blank" rel="noopener noreferrer">WhatsApp us for prices or a free consultation<br>${contact.phone}</a></div>
    </div>
    <div class="footer-news">${button("Subscribe on LinkedIn", newsletterURL, "on-dark", "linkedin")}</div>
    <div class="footer-end"><small>© 2026 Rakaiz Development Projects SPC, known as FLOWIT. CR 1583721. All rights reserved.</small>
      <a href="/privacy-policy/">Privacy policy</a></div></div>
  </footer>`;
}

export function mapFrame() {
  const query = encodeURIComponent("FLOWIT, ALQARAR Building 188, 25 Al Maha Street, Al Khuwayr South, Muscat, Oman");
  return `<iframe class="office-map" title="Google Map showing the FLOWIT office in Al Khuwayr, Muscat"
    src="https://maps.google.com/maps?q=${query}&amp;z=16&amp;output=embed" referrerpolicy="no-referrer-when-downgrade" loading="lazy" allowfullscreen></iframe>`;
}
export { socials };

export function layout(path, page, inner) {
  const title = page.title === "Home" ? "FLOWIT | Your Omani software and technology partner" : `${page.title} | FLOWIT`;
  return `<!doctype html>
<html lang="en"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0b3124">
  <title>${escapeHTML(title)}</title>
  <meta name="description" content="${escapeHTML(page.description)}">
  <meta property="og:type" content="${page.article ? "article" : "website"}">
  <meta property="og:title" content="${escapeHTML(title)}">
  <meta property="og:description" content="${escapeHTML(page.description)}">
  <link rel="icon" type="image/webp" href="/media/flowit-symbol.webp">
  <link rel="preload" href="/fonts/manrope-bold.woff" as="font" type="font/woff" crossorigin>
  <link rel="stylesheet" href="/site.css">
  <script src="/site.js" defer></script>
</head><body>
  ${header(path)}<main id="main" tabindex="-1">${inner}${page.hideCTA ? "" : cta()}</main>${footer()}
  <a class="floating-wa" href="${whatsappMessage}" target="_blank" rel="noopener noreferrer" aria-label="Prices or a free consultation? WhatsApp us.">
    <span class="floating-wa__tip" aria-hidden="true">Prices or a free consultation? WhatsApp us.</span>${icon("whatsapp")}
  </a>
</body></html>`;
}

