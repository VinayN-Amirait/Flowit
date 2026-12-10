import {
  contact, newsletterURL, consultationURL, guideURL, omantelURL, companyMetrics, aiMetrics, caseMetrics,
  customerLogos, whatWeDo, strengths, reasons, solutionGroups, foundation, delivery, strategy, enabling,
  beyond, technologyGroups, stories, aboutPillars, values, journey, vision, team, careers, interests,
  newsCategories, consultationTitle, consultationText, aiTitle, casePhases,
} from "./content.mjs";
import {
  escapeHTML as esc, slug, icon, button, actions, consult, whatsapp, picture, logo, sectionTitle, stats,
  logoGrid, cards, graphicHero, photoHero, newsletter, guideCard, mapFrame, socials,
} from "./ui.mjs";
import { articles } from "./articles.mjs";

const groupAlt = "Omantel AI Strategy Programme participants with FLOWIT";
const guideTitle = "AI can't fix a broken IT foundation.";
const sortedArticles = [...articles].sort((a, b) => b.date.localeCompare(a.date));
const formatDate = date => new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
}).format(new Date(`${date}T00:00:00Z`));
const articleURL = article => `/insights/${article.slug}/`;

function section(title, inner, classes = "", id = "") {
  return `<section class="section ${classes}"${id ? ` id="${id}"` : ""}><div class="wrap">
    ${title ? sectionTitle(title) : ""}${inner}</div></section>`;
}

function articleCards(entries) {
  return entries.map(article => `<article class="article-card" data-category="${esc(article.category)}">
    <a class="article-card__link" href="${articleURL(article)}">
      ${picture(article.cover, "", "article-card__cover")}
      <div class="article-card__content">
        <div class="article-meta"><span>${esc(article.category)}</span><time datetime="${article.date}">${formatDate(article.date)}</time></div>
        <h3>${esc(article.title)}</h3><p>${esc(article.summary)}</p>
        <span class="article-card__more">Read article</span>
      </div></a></article>`).join("");
}

function home() {
  return `<section class="home-hero">
    <div class="home-hero__media">${picture("omantel-group", groupAlt, "", { eager: true, small: "omantel-group-small" })}</div>
    <div class="wrap home-hero__inner">
      <div class="home-hero__copy">
        <div class="hero-line" aria-hidden="true"></div>
        <h1>Your Omani <br class="desktop-break">software and <em>technology partner.</em></h1>
        <p class="lede">World-class platforms for IT operations, AI and business, implemented by our own Omani team and supported from the ground.</p>
        ${actions(consult("lime"), button("Explore our solutions", "/solutions/", "on-dark"))}
      </div>
      <p class="home-hero__caption"><span aria-hidden="true"></span>Omantel AI Strategy Programme</p>
    </div>
  </section>
  <section class="known"><div class="wrap"><h2>Trusted by leading organisations in Oman</h2>
    ${logoGrid(customerLogos, "logo-grid--quiet")}</div></section>
  <div class="home-stats"><div class="wrap">${stats(companyMetrics)}</div></div>
  ${section("What we do", cards(whatWeDo), "what-we-do")}
  ${section("Where we are strongest", `<div class="strengths-grid">${strengths.map(([glyph, title, text, proof, href]) =>
    `<a class="strength" href="${href}"><span class="icon-box">${icon(glyph)}</span><h3>${esc(title)}</h3>
      <p>${esc(text)}</p><p class="strength__proof">${icon("check")}${esc(proof)}</p></a>`
  ).join("")}</div>`, "section--wash strengths-section")}
  <section class="growth-band"><div class="growth-band__photo">${picture("omantel-group", groupAlt)}</div>
    <div class="wrap growth-band__inner"><div><h2>Built by Omanis.<br>Growing fast.</h2>
      <p>In under two years FLOWIT became a strategic AI partner of Omantel, delivered programmes for Khimji Ramdas, and built a team of 15 experts. Every programme we deliver builds Omani capability.</p></div>
    ${stats(companyMetrics, "stats--glass")}</div></section>
  ${section("", `<article class="feature-story">
      <a class="feature-story__visual" href="${omantelURL}" aria-label="Read the Omantel story">${picture("omantel-story-card", "FLOWIT and Omantel AI Strategy Programme story card")}</a>
      <div class="feature-story__copy"><p class="eyebrow">Featured customer story</p>
        <h2>Omantel: from AI strategy to agentic AI solutions that deliver real value</h2>
        <p>6 months · 35 members across Omantel · 6 agentic AI use cases · 5 phases</p>
        ${button("Read the story", omantelURL)}</div>
    </article>`)}
  <section class="ai-band"><div class="wrap ai-band__inner">
    <div class="ai-band__copy"><p class="eyebrow">AI &amp; Strategy</p><h2>${esc(aiTitle)}</h2>
      <p>From AI use cases and roadmaps to hands-on training on the tools your people use every day.</p>
      ${button("Explore AI & Strategy", "/ai-strategy-programs/", "lime")}</div>
    ${picture("trainer", "FLOWIT trainer leading an enterprise AI session", "ai-band__image", { position: "center 48%" })}
  </div></section>
  ${section("Why FLOWIT", cards(reasons, "info-grid--compact"))}
  <section class="section section--wash"><div class="wrap">
    <div class="section-top">${sectionTitle("Latest insights")}${button("View all insights", "/insights/", "outline")}</div>
    <div class="article-grid">${articleCards(sortedArticles.slice(0, 3))}</div>
    ${newsletter(true)}
  </div></section>`;
}

function solutions() {
  return `${photoHero({ label: "Solutions", title: "One partner for the whole business.",
    description: "Start with one solution. Grow on the same platform.",
    image: "team-working", alt: "FLOWIT team working together during a programme session" })}
  ${section("Solutions", `<div class="solution-grid">${solutionGroups.map(([glyph, group, options]) =>
    `<section class="solution-group" id="${slug(group)}">
      <div class="solution-group__heading"><span class="icon-box">${icon(glyph)}</span><h3>${esc(group)}</h3></div>
      <div>${options.map(([title, text]) =>
        `<article class="solution-card" id="${slug(title)}"><h4>${esc(title)}</h4><p>${esc(text)}</p></article>`
      ).join("")}</div></section>`
  ).join("")}</div>`)}
  <section class="section foundation"><div class="wrap split">
    <div><p class="eyebrow">Healthy IT foundation</p><h2>${guideTitle}</h2>
      <p>Build in the right order: healthy base first, then AI.</p>
      ${actions(button("Get a free IT health check", "/contact/?interest=IT+operations#consultation", "lime"),
        button("Download the guide", guideURL, "on-dark", "download", "download"))}
    </div>
    <ol class="foundation-stack" reversed aria-label="The four layers from Discovery to AI and Automation">${foundation.map(([number, glyph, name, promise]) =>
      `<li><span class="foundation-stack__number">${number}</span>${icon(glyph)}<span><strong>${esc(name)}</strong>
      <small>${esc(promise)}</small></span></li>`
    ).join("")}</ol>
  </div></section>
  ${section("How we deliver", `<ol class="delivery-steps">${delivery.map(([glyph, step]) =>
    `<li><span class="icon-box">${icon(glyph)}</span><strong>${esc(step)}</strong></li>`).join("")}</ol>`, "section--center")}`;
}

function aiStrategy() {
  return `${photoHero({ label: "AI & Strategy Programs", title: aiTitle,
    description: "We help leadership decide where AI creates value, set the rules, and build the capability inside the organisation to make it real.",
    image: "omantel-group", alt: groupAlt })}
  ${section("AI strategy, end to end", cards(strategy, "info-grid--four"))}
  <section class="section section--wash"><div class="wrap split split--training">
    ${picture("kr-training", "Hands-on AI training with Khimji Ramdas", "split__photo")}
    <div>${sectionTitle("Enabling your people")}<div class="inline-list">${enabling.map(([glyph, title, text]) =>
      `<article><span class="icon-box">${icon(glyph)}</span><div><h3>${esc(title)}</h3><p>${esc(text)}</p></div></article>`
    ).join("")}</div></div>
  </div></section>
  ${section("Beyond AI", `<div class="info-grid">${beyond.map(([glyph, title, text], index) =>
    `<article class="info-card"><span class="icon-box">${icon(glyph)}</span>${index
      ? `<h3>${esc(title)}</h3><p>${esc(text)}</p>`
      : `<h3>${esc(text)}</h3>`}</article>`
  ).join("")}</div>`)}
  <section class="section section--wash"><div class="wrap split partner-callout">
    <div>${sectionTitle("Who delivers it")}
      <p>Our programmes are delivered by Omani experts: certified AI specialists, PhD holders in AI, and engineers with more than 20 years in the field. Our strategic partner, The Knowledge Academy, gives us a global academic backbone for high-level AI and cybersecurity programmes.</p>
    </div><div class="partner-callout__logo">${logo("knowledge-academy", "The Knowledge Academy")}</div></div></section>
  ${section("Results", stats(aiMetrics, "stats--dark"), "section--green")}
  <div class="delivered"><div class="wrap delivered__inner"><p>Delivered for</p>${logoGrid(customerLogos.slice(0, 2))}</div></div>`;
}

function technologies() {
  return `${graphicHero({ label: "Technologies", title: "World-class platforms, delivered locally.",
    description: "We license, implement, integrate and support these platforms, with L1 and L2 support from our team in Muscat.", pattern: "grid" })}
  <section class="section"><div class="wrap">
    ${sectionTitle("Technology partners")}
    <div class="partner-index">${technologyGroups.map(([group, entries]) => `<section class="partner-group">
      <h3>${esc(group)}</h3><div class="partner-grid">${entries.map(([file, name, description]) =>
        `<article class="partner-card"><div>${logo(file, name)}</div><p>${esc(description)}</p></article>`
      ).join("")}</div></section>`).join("")}</div>
    <p class="partner-note">We also work with other leading platforms, including ServiceNow.</p>
  </div></section>`;
}

function storyCards() {
  return `<div class="customer-stories">${stories.map(story => {
    const visual = story.photo
      ? picture(story.photo, story.alt, "customer-story__picture")
      : `<div class="customer-story__art" aria-hidden="true">${icon(story.icon)}</div>`;
    const body = `<div class="customer-story__body">
      <div class="customer-story__meta">${logo(story.logo, story.brand)}<span class="tag">${esc(story.sector)}</span></div>
      <h3>${esc(story.title)}</h3><p>${esc(story.body)}</p>
      ${story.url ? button("Read the story", story.url, "outline") : ""}</div>`;
    return `<article class="customer-story">${visual}${body}</article>`;
  }).join("")}</div>`;
}

function customers() {
  return `${graphicHero({ label: "Customers", title: "Trusted by leading organisations in Oman.",
    description: "Government and commercial organisations rely on FLOWIT to deliver, and to stay." })}
  <div class="customer-logo-wall"><div class="wrap">${logoGrid(customerLogos, "logo-grid--wall")}</div></div>
  ${section("Customer stories", storyCards(), "section--wash", "customer-stories")}`;
}

function insights() {
  return `${graphicHero({ title: "Insights", description: "Practical thinking on AI, automation and IT operations, from the FLOWIT newsletter.", pattern: "grid" })}
  <section class="section insights-index"><div class="wrap">
    ${newsletter()}
    <div class="filter-bar" role="group" aria-label="Filter insights">
      ${["All", ...newsCategories].map((category, index) => `<button type="button" data-filter="${esc(category)}" aria-pressed="${index === 0 ? "true" : "false"}">${esc(category)}</button>`).join("")}
    </div>
    <p class="sr-only" role="status" data-filter-status></p>
    <div id="insight-posts" class="article-grid">${articleCards(sortedArticles)}
      <article class="article-card" data-category="Customer stories"><a class="article-card__link" href="${omantelURL}">
        ${picture("omantel-group-small", "", "article-card__cover")}
        <div class="article-card__content"><div class="article-meta"><span>Customer stories</span><span>Omantel</span></div>
          <h3>${esc(stories[0].title)}</h3><p>${esc(stories[0].body)}</p><span class="article-card__more">Read the story</span></div>
      </a></article>
    </div>
    ${guideCard()}
  </div></section>`;
}

function visit() {
  return `<section class="section section--wash" id="visit"><div class="wrap visit-grid">
    ${picture("muscat-office", "FLOWIT's new office in Al Khuwayr, Muscat", "visit-grid__photo")}
    <div class="visit-grid__content">${sectionTitle("Visit us")}<address>${esc(contact.address)}</address>
      <p>Our door is open for a coffee and a conversation about your next project.</p>
      ${actions(consult(), whatsapp("WhatsApp us for prices"), button("Get directions", contact.directions, "outline", "map"))}
      ${mapFrame()}</div>
  </div></section>`;
}

function about() {
  return `${photoHero({ label: "About FLOWIT", title: "Omani people. World-class technology. Seamless delivery.",
    description: "Rakaiz Development Projects SPC, known as FLOWIT, is a 100% Omani software and technology company, founded in Muscat in 2024.",
    image: "omantel-group", alt: groupAlt, extra: actions(consult("lime")) })}
  <section class="section" id="who-we-are"><div class="wrap split">
    <div>${sectionTitle("Who we are")}
      <p>We bring world-class platforms for IT operations, AI and business to organisations in Oman. We implement them with our own local team, and we stay accountable long after go-live.</p>
      <p>Our consultants and engineers are Omani, certified in the technologies we deliver, and on the ground when it matters. L1 and L2 support for every solution comes from our team in Muscat, with the vendor behind us for L3.</p></div>
    ${picture("office-sign", "FLOWIT’s office signboard in Muscat", "split__photo split__photo--sign", { position: "center 54%" })}
  </div></section>
  ${section("FLOWIT in numbers", stats(companyMetrics), "section--wash")}
  ${section("What we stand for", cards(aboutPillars))}
  ${section("Our values", `<ul class="values-row" role="list">${values.map(([glyph, label]) =>
    `<li><span class="icon-box">${icon(glyph)}</span><strong>${esc(label)}</strong></li>`).join("")}</ul>`, "section--wash")}
  ${section("Our journey", `<ol class="journey">${journey.map(([year, text, file, alt]) =>
    `<li><span class="journey__year">${year}</span>${picture(file, alt, "journey__photo")}<p>${esc(text)}</p></li>`).join("")}</ol>`)}
  ${section("Supporting Oman Vision 2040", cards(vision), "section--wash")}
  ${section("Our team", `<div class="team-grid">${team.map(([name, role, photo]) => {
    const image = photo
      ? picture(photo, name, "team-card__portrait team-card__portrait--photo")
      : `<div class="team-card__portrait team-card__portrait--initials" aria-hidden="true"><span>${esc(name.replace("Dr. ", "").split(/\s+/).slice(0, 2).map(word => word[0]).join(""))}</span></div>`;
    return `<article class="team-card">${image}<div class="team-card__copy"><h3>${esc(name)}</h3><p>${esc(role)}</p></div></article>`;
  }).join("")}</div><p class="team-note">Plus our network of certified specialists who join each project.</p>`)}
  ${visit()}`;
}

function careerPage() {
  return `${photoHero({ label: "Careers", title: "Grow with an Omani technology company.",
    description: "We look for curious people at any career stage who enjoy solving problems and learning every day.",
    image: "team-working", alt: "FLOWIT team working together" })}
  ${section("Why join FLOWIT", `<ul class="career-benefits" role="list">${careers.map(([glyph, text]) =>
    `<li class="info-card"><span class="icon-box">${icon(glyph)}</span><p>${esc(text)}</p></li>`
  ).join("")}</ul>`)}
  <section class="section section--wash"><div class="wrap apply-band">
    <div>${sectionTitle("How to apply")}<p>Send your CV to <a href="mailto:${contact.email}">${contact.email}</a>, or follow us on LinkedIn for new roles.</p></div>
    ${actions(button("Send your CV", `mailto:${contact.email}?subject=Careers%20at%20FLOWIT`, "solid", "mail"),
      button("Follow us on LinkedIn", contact.social.LinkedIn, "outline", "linkedin"))}
  </div></section>`;
}

function contactPage() {
  return `${graphicHero({ label: "Contact and free consultation", title: consultationTitle, description: consultationText })}
  <section class="section"><div class="wrap contact-grid">
    <section class="form-card" id="consultation" aria-labelledby="consultation-title">
      <h2 id="consultation-title">Consultation form</h2>
      <form action="/api/consultation" method="post" id="consultation-form">
        <div class="form-grid">
          <label>Name <span aria-hidden="true">*</span><input name="name" type="text" autocomplete="name" maxlength="120" required></label>
          <label>Company<input name="company" type="text" autocomplete="organization" maxlength="150"></label>
          <label>Job title<input name="jobTitle" type="text" autocomplete="organization-title" maxlength="120"></label>
          <label>Email <span aria-hidden="true">*</span><input name="email" type="email" autocomplete="email" maxlength="254" required></label>
          <label>Phone<input name="phone" type="tel" autocomplete="tel" maxlength="50"></label>
          <label>Area of interest <span aria-hidden="true">*</span><select name="interest" required>
            <option value="">Select an area</option>${interests.map(interest => `<option>${esc(interest)}</option>`).join("")}
          </select></label>
          <label class="form-wide">Message <span aria-hidden="true">*</span><textarea name="message" rows="5" maxlength="4000" required></textarea></label>
        </div>
        <div class="trap" aria-hidden="true"><label>Fax number<input name="faxNumber" tabindex="-1" autocomplete="off"></label></div>
        <input type="hidden" name="token">
        <p class="form-privacy">By submitting, you agree FLOWIT may use these details to respond to your enquiry. <a href="/privacy-policy/">Privacy policy</a></p>
        <button type="submit" class="button button--solid"><span>Book my free consultation</span></button>
        <p class="form-status" id="form-status" role="status" aria-live="polite" hidden></p>
        <noscript><p>Enable JavaScript to submit this form, or <a href="mailto:${contact.email}">email FLOWIT</a>.</p></noscript>
      </form>
    </section>
    <section class="contact-details" aria-labelledby="contact-details-title">
      <h2 id="contact-details-title">Contact details</h2>
      <p>Need a price or a free consultation? Message us on WhatsApp and our team will reply the same working day.</p>
      ${whatsapp("WhatsApp us (+968 9715 3999)", "solid", true)}
      <dl class="details-list">
        <div><dt>${icon("phone")}Phone</dt><dd><a href="tel:${contact.telephone}">${contact.phone}</a></dd></div>
        <div><dt>${icon("whatsapp")}WhatsApp</dt><dd><a href="${contact.whatsapp}" target="_blank" rel="noopener noreferrer">${contact.phone}</a></dd></div>
        <div><dt>${icon("mail")}Email</dt><dd><a href="mailto:${contact.email}">${contact.email}</a></dd></div>
        <div><dt>${icon("map")}Office</dt><dd><address>${esc(contact.address)}</address></dd></div>
        <div><dt>${icon("calendar")}Hours</dt><dd>${esc(contact.hours)}</dd></div>
      </dl>
      <div class="socials socials--light">${socials()}</div>
      ${picture("muscat-office", "FLOWIT's office in Muscat", "contact-office", { position: "center 57%" })}
      ${mapFrame()}
      ${actions(button("Get directions", contact.directions, "outline", "map"), whatsapp("WhatsApp us for prices"))}
    </section>
  </div></section>`;
}

function caseFigure(file, description) {
  return `<figure class="case-figure">${picture(file, description)}<figcaption>${esc(description)}</figcaption></figure>`;
}

function omantel() {
  const arabicTitle = "من الاستراتيجية إلى حلول ذكاء اصطناعي تصنع قيمة حقيقية";
  return `<nav class="breadcrumbs wrap" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span>
    <a href="/customers/">Customer stories</a><span aria-hidden="true">/</span><span aria-current="page">Omantel</span></nav>
  <section class="case-hero"><div class="wrap case-hero__inner">
    <div class="case-hero__copy"><div class="case-brands">${logo("flowit", "FLOWIT")}${logo("omantel", "Omantel")}</div>
      <p class="eyebrow">Customer story <span aria-hidden="true">·</span> <span lang="ar" dir="rtl">قصة نجاح</span></p>
      <p class="case-hero__ar" lang="ar" dir="rtl">${arabicTitle}</p>
      <h1>From AI strategy to agentic AI solutions that deliver real value</h1>
      <p>Six months with Omantel. 35 members across the business. Six agentic AI use cases, pitched to management with live demos and ROI.</p>
    </div>
    <div class="case-hero__visual"><figure>${picture("omantel-group", groupAlt, "", { eager: true, small: "omantel-group-small" })}
      <figcaption>Omantel AI Strategy Programme</figcaption></figure>${stats(caseMetrics)}</div>
  </div></section>
  <dl class="wrap case-facts">
    <div><dt>Client</dt><dd>Omantel</dd></div><div><dt>Industry</dt><dd>Telecommunications</dd></div>
    <div><dt>Engagement</dt><dd>AI Strategy Programme, Jun–Nov 2026</dd></div>
    <div><dt>Services</dt><dd>AI Strategy · Strategic Enablement · Agentic AI</dd></div>
  </dl>
  <article class="case-content article-width">
    <section><p class="eyebrow">The challenge</p><h2>Turning AI interest into business value</h2>
      <p class="case-lede">Omantel wanted to move beyond AI experiments and build real, measurable value from AI across the business.</p>
      <p>Teams needed a shared understanding of what AI can and cannot do, a clear way to choose the right problems, and the confidence to build solutions that are secure, governed and ready for the enterprise. Omantel wanted a partner that could connect strategy with delivery, not another set of tools or a one-off workshop.</p>
      ${caseFigure("case-challenge", "Cross-functional Omantel teams working on their AI use cases.")}
    </section>
    <section><p class="eyebrow">Our approach</p><h2>Five phases, from strategy to working solutions</h2>
      <p>Each of six cross-functional teams brought a real challenge from its own work. With FLOWIT’s AI consultants alongside them, they framed the problem, designed the solution, built a working prototype and calculated the business case.</p>
      <ol class="case-phases">${casePhases.map(([title, text], i) =>
        `<li><span class="case-phases__number" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><h3>${esc(title)}</h3><p>${esc(text)}</p></li>`).join("")}</ol>
      ${caseFigure("omantel-group", "The Omantel AI Strategy Programme team with FLOWIT.")}
    </section>
    <section><p class="eyebrow">The outcome</p><h2>Six agentic AI solutions, ready for implementation</h2>
      <p>On 17 November 2026, the six teams presented to an Omantel management panel with live demos, showing the problem each solution solves, the time and cost it saves, and the expected return on investment.</p>
      <ul class="case-outcomes">
        <li><strong>6 agentic AI use cases</strong> across customer experience, quality assurance, finance, ERP and supply chain.</li>
        <li><strong>Most solutions ready for implementation</strong>, with business cases presented to management.</li>
        <li><strong>35 members across Omantel</strong> able to identify, design and govern AI solutions in their teams.</li>
        <li><strong>A clear path to production</strong>, with FLOWIT continuing alongside Omantel.</li>
      </ul>
      ${caseFigure("case-pitch", "Pitch day: a live demo to the Omantel management panel.")}
    </section>
    <aside class="case-summary" lang="ar" dir="rtl"><h2>${arabicTitle}</h2>
      <p>على مدى ستة أشهر، عملت FLOWIT مع 35 عضواً من مختلف فرق عُمانتل، من وضع استراتيجية الذكاء الاصطناعي والحوكمة إلى بناء ستة حلول قائمة على وكلاء الذكاء الاصطناعي. عُرضت أمام الإدارة بعروض حية توضّح العائد على الاستثمار.</p></aside>
  </article>
  <section class="wrap case-contact"><div><h2>Ready to move from AI ambition to AI in production?</h2>
    <p>Talk to FLOWIT about your AI strategy.</p></div>
    ${button(contact.email, `mailto:${contact.email}`, "white", "mail")}</section>`;
}

function articlePage(article) {
  return `<article class="post">
    <nav class="breadcrumbs wrap" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span>
      <a href="/insights/">Insights</a><span aria-hidden="true">/</span><span aria-current="page">${esc(article.category)}</span></nav>
    <header class="article-width post__header">
      <p class="eyebrow">${esc(article.category)}</p><h1>${esc(article.title)}</h1>
      <div class="post__byline">
        ${picture("maadh-alnaabi", "", "author-avatar")}
        <div><strong>Maadh Alnaabi</strong><span>Managing Director</span></div>
        <div class="post__date"><time datetime="${article.date}">${formatDate(article.date)}</time><span>${article.minutes} min read</span></div>
      </div>
    </header>
    <div class="wrap post__cover">${picture(article.cover, "", "", { eager: true })}</div>
    <div class="article-width post__body">${article.body}</div>
    <div class="article-width post__end">
      <p class="post-source">Originally published on <a href="${esc(article.originalURL)}" target="_blank" rel="noopener noreferrer">${esc(article.source)}</a>.</p>
      <div class="share" aria-label="Share this article"><strong>Share</strong>
        <a class="social-link" data-share="linkedin" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(article.originalURL)}" target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">${icon("linkedin")}</a>
        <a class="social-link" data-share="x" href="https://x.com/intent/tweet?url=${encodeURIComponent(article.originalURL)}" target="_blank" rel="noopener noreferrer" aria-label="Share on X">${icon("x")}</a>
        <button type="button" class="social-link" data-copy-link aria-label="Copy article link">${icon("link")}</button>
        <span class="share__status" role="status"></span>
      </div>
      ${newsletter()}
    </div>
  </article>`;
}

function privacy() {
  return `${graphicHero({ title: "Privacy policy", description: "How FLOWIT handles enquiries made through this website." })}
  <article class="article-width privacy-content">
    <h2>Consultation enquiries</h2>
    <p>When you submit the consultation form, FLOWIT receives the contact details and message you provide so our team can respond to your enquiry. The form uses an email delivery provider to route enquiries to the FLOWIT team.</p>
    <h2>External services</h2>
    <p>The website links to services including WhatsApp, LinkedIn, Instagram and X and displays a Google Map. Those services handle information under their own privacy policies.</p>
    <h2>Contact</h2>
    <p>For questions about information you provide to FLOWIT, email <a href="mailto:${contact.email}">${contact.email}</a>.</p>
  </article>`;
}

function notFound() {
  return graphicHero({ title: "Page not found", description: "You can find FLOWIT’s services, customer stories and contact details from the home page.", extra: actions(button("Back to home", "/")) });
}

export const pages = {
  "/": { title: "Home", description: "World-class platforms for IT operations, AI and business, implemented by our own Omani team and supported from the ground.", render: home },
  "/solutions/": { title: "Solutions", description: "IT operations, AI, risk and trust, and business applications from one Omani partner.", render: solutions },
  "/ai-strategy-programs/": { title: "AI & Strategy Programs", description: "AI strategy and hands-on training programmes delivered by FLOWIT’s Omani experts.", render: aiStrategy },
  "/technologies/": { title: "Technologies", description: "World-class platforms licensed, implemented, integrated and supported by FLOWIT in Muscat.", render: technologies },
  "/customers/": { title: "Customers", description: "Customer stories from leading government and commercial organisations in Oman.", render: customers },
  "/insights/": { title: "Insights", description: "Practical thinking on AI, automation and IT operations, from the FLOWIT newsletter.", render: insights },
  "/about/": { title: "About FLOWIT", description: "Get to know FLOWIT, a 100% Omani software and technology company founded in Muscat.", render: about },
  "/careers/": { title: "Careers", description: "Grow with an Omani technology company and work on real projects with leading organisations in Oman.", render: careerPage },
  "/contact/": { title: "Contact and free consultation", description: consultationText, render: contactPage },
  "/customers/omantel/": { title: "Omantel customer story", description: stories[0].body, render: omantel },
  "/privacy-policy/": { title: "Privacy policy", description: "How FLOWIT handles enquiries made through this website.", render: privacy, hideCTA: true },
  "/404": { title: "Page not found", description: "Find the FLOWIT page you are looking for.", render: notFound, hideCTA: true },
  ...Object.fromEntries(articles.map(article => [
    articleURL(article),
    { title: article.title, description: article.summary, article: true, render: () => articlePage(article) },
  ])),
};

