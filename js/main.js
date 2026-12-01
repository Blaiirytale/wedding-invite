const Wedding = (() => {
  const locale = { en: "en-US", zh: "zh-Hant-TW" };
  const languages = Object.keys(locale);
  const bindings = [];
  const start = new Date(CONFIG.weddingDateISO);
  // Format the civil date as written in the invitation, regardless of the guest's time zone.
  const civil = new Date(CONFIG.weddingDateISO.slice(0, 10) + "T12:00:00Z");
  let lang = languages.includes(CONFIG.defaultLang) ? CONFIG.defaultLang : "en";

  try {
    const saved = localStorage.getItem("wedding-language");
    if (languages.includes(saved)) lang = saved;
  } catch {
    // Storage may be disabled in private browsing or when opened from disk.
  }

  function t(value, language = lang) {
    if (typeof value === "function") return value(language);
    return typeof value === "object" && value !== null ? (value[language] ?? value.en ?? "") : (value ?? "");
  }

  function ui(key, values = {}, language = lang) {
    return t(CONFIG.ui[key], language).replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
  }

  function bind(node, value, attr) {
    const update = () => {
      const translated = t(value);
      if (attr) node.setAttribute(attr, translated);
      else node.textContent = translated;
    };
    bindings.push(update);
    update();
    return node;
  }

  function el(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value != null) bind(node, value);
    return node;
  }

  function icon(paths, className = "icon") {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", className);
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    for (const shape of paths) {
      const path = document.createElementNS(svg.namespaceURI, "path");
      path.setAttribute("d", shape);
      svg.append(path);
    }
    return svg;
  }

  const wave = () => icon(["M1 12c4 0 4-3 7-3s4 3 7 3 4-3 8-3", "M3 16c3 0 4-2 7-2s4 2 7 2 3-2 5-2"], "wave");

  function button(value, className = "button") {
    const node = el("button", className, value);
    node.type = "button";
    return node;
  }

  function link(href, value, className = "button") {
    const node = el("a", className, value);
    node.href = href;
    return node;
  }

  function image(src, alt, { eager = false, onError } = {}) {
    const img = el("img");
    img.loading = eager ? "eager" : "lazy";
    img.decoding = "async";
    bind(img, alt ?? "", "alt");
    img.addEventListener("error", () => {
      img.hidden = true;
      onError?.();
    }, { once: true });
    if (src) img.src = src;
    else img.hidden = true;
    return img;
  }

  function section(id, title, className = "") {
    const node = el("section", "section " + className);
    node.id = id;
    const inner = el("div", "section-inner");
    const header = el("header", "section-heading reveal");
    const heading = el("h2", "", title);
    heading.id = id + "-title";
    node.setAttribute("aria-labelledby", heading.id);
    header.append(wave(), heading);
    inner.append(header);
    node.append(inner);
    return { node, inner, header };
  }

  function date(language, options) {
    return new Intl.DateTimeFormat(locale[language], { ...options, timeZone: "UTC" }).format(civil);
  }

  function formalDate(language) {
    if (CONFIG.formalDate) return t(CONFIG.formalDate, language);
    if (language === "zh") return date(language, { year: "numeric", month: "long", day: "numeric", weekday: "long" });
    const ordinals = [
      "", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth",
      "tenth", "eleventh", "twelfth", "thirteenth", "fourteenth", "fifteenth", "sixteenth", "seventeenth",
      "eighteenth", "nineteenth", "twentieth", "twenty-first", "twenty-second", "twenty-third",
      "twenty-fourth", "twenty-fifth", "twenty-sixth", "twenty-seventh", "twenty-eighth",
      "twenty-ninth", "thirtieth", "thirty-first"
    ];
    const small = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
      "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
    const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
    const year = civil.getUTCFullYear();
    const rest = year % 100;
    const words = [
      year >= 1000 ? small[Math.floor(year / 1000)] + " thousand" : "",
      year % 1000 >= 100 ? small[Math.floor((year % 1000) / 100)] + " hundred" : "",
      rest < 20 ? small[rest] : [tens[Math.floor(rest / 10)], small[rest % 10]].filter(Boolean).join("-")
    ].filter(Boolean).join(" ");
    return date(language, { weekday: "long" }) + ", the " + ordinals[civil.getUTCDate()] +
      " of " + date(language, { month: "long" }) + ", " + words;
  }

  function names(language, short = true) {
    return (short && CONFIG.coverNames?.[language]) || [t(CONFIG.groom, language), t(CONFIG.bride, language)];
  }

  function namePair(tag, className) {
    const pair = el(tag, className + " name-pair");
    pair.append(el("span", "partner", language => names(language)[0]),
      el("span", "ampersand", "&"),
      el("span", "partner", language => names(language)[1]));
    return pair;
  }

  function metadata(language) {
    const data = CONFIG.metadata;
    const entries = [
      ["name", "description", t(data.description, language)],
      ["property", "og:type", "website"],
      ["property", "og:title", t(data.title, language)],
      ["property", "og:description", t(data.description, language)],
      ["property", "og:image", new URL(data.image, data.url || document.baseURI).href],
      ["property", "og:image:alt", t(data.imageAlt, language)],
      ["property", "og:locale", language === "zh" ? "zh_TW" : "en_US"],
      ["property", "og:locale:alternate", language === "zh" ? "en_US" : "zh_TW"],
      ["name", "twitter:card", "summary_large_image"]
    ];
    if (data.url) entries.push(["property", "og:url", data.url]);
    return { title: t(data.title, language), entries };
  }

  function metaNode([attr, key, content]) {
    const node = el("meta");
    node.setAttribute(attr, key);
    node.content = content;
    return node;
  }

  // Paste this generated snapshot into index.html for crawlers that read the initial HTML.
  function shareMetadata() {
    const { title, entries } = metadata(CONFIG.defaultLang);
    return [el("title", "", title), ...entries.map(metaNode)].map(node => node.outerHTML).join("\n  ");
  }

  function setLanguage(language, persist = false) {
    lang = language;
    document.documentElement.lang = language === "zh" ? "zh-Hant" : "en";
    bindings.forEach(update => update());
    const { title, entries } = metadata(language);
    document.title = title;
    for (const entry of entries) {
      const [attr, key, content] = entry;
      const existing = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (existing) existing.content = content;
      else document.head.append(metaNode(entry));
    }
    document.dispatchEvent(new Event("wedding:language"));
    if (persist) {
      try { localStorage.setItem("wedding-language", lang); } catch {}
    }
  }

  function languageToggle() {
    const group = el("div", "language");
    group.setAttribute("role", "group");
    bind(group, language => ui("language", {}, language), "aria-label");
    for (const [code, label] of [["en", "EN"], ["zh", "中"]]) {
      const control = button(label, "language-button");
      control.lang = code === "zh" ? "zh-Hant" : "en";
      control.setAttribute("aria-label", code === "zh" ? "繁體中文" : "English");
      const update = () => control.setAttribute("aria-pressed", String(lang === code));
      bindings.push(update);
      update();
      control.addEventListener("click", () => setLanguage(code, true));
      group.append(control);
    }
    return group;
  }

  function verse(verse, featured = false) {
    const figure = el("figure", featured ? "verse-quote" : "verse-quote verse-inset reveal");
    const quote = el("blockquote");
    const lines = {
      en: t(verse, "en").split("\n"),
      zh: t(verse, "zh").split("\n")
    };
    const length = Math.max(lines.en.length, lines.zh.length);
    for (let index = 0; index < length; index++) {
      if (index) quote.append(" ");
      const line = el("span", "verse-line", language => lines[language][index] ?? "");
      line.style.setProperty("--verse-delay", `${0.1 + index * .24}s`);
      quote.append(line);
    }
    const reference = el("figcaption", "eyebrow verse-reference",
      language => language === "zh" ? verse.zhRef ?? verse.ref : verse.ref);
    reference.style.setProperty("--verse-delay", `${0.18 + length * .24}s`);
    figure.append(quote, reference);
    return figure;
  }

  function verseSection() {
    const passage = CONFIG.verses?.show && CONFIG.verses.main;
    if (!passage?.en && !passage?.zh) return null;
    const node = el("section", "section verse-section");
    node.id = "verse";
    node.setAttribute("aria-labelledby", "verse-title");
    const content = el("div", "verse-content reveal");
    const title = el("h2", "sr-only", CONFIG.ui.verse);
    title.id = "verse-title";
    const cross = icon(["M12 3.5v17", "M7.5 9h9"], "verse-cross");
    const olive = icon([
      "M1.8 19.4c6.7.2 15.2-3.2 20.4-11.1",
      "M7.2 18.8c-2.5-.9-3.6-2.6-4-4.1 2.3.7 3.6 1.7 4 4.1Z",
      "M11.6 17.3c-2-.9-3-3.3-2.7-5.5 2 .9 3 3 2.7 5.5Z",
      "M15.6 14.9c-.9-1.7-.8-3.9.4-5.8 1.1 1.8.9 4.2-.4 5.8Z",
      "M18.9 11.9c-.2-1.7.8-3.8 2.3-5 .5 2-.3 3.7-2.3 5Z",
      "M10.6 17.9c2.2-.5 4.1.2 5.4 1.4-2.3.7-4.2.4-5.4-1.4Z",
      "M14.9 15.4c2-1.3 3.7-1.3 5.5-.6-1.8 1.5-3.8 1.7-5.5.6Z"
    ], "verse-olive");
    const next = link("#formal-invitation", CONFIG.ui.continueToInvitation, "button verse-continue");
    content.append(title, cross, olive, verse(passage, true), next);
    node.append(content);
    return node;
  }

  function placedVerses(place) {
    if (!CONFIG.verses?.show) return [];
    return (CONFIG.verses.sections ?? []).filter(item => item.place === place && (item.en || item.zh)).map(item => verse(item));
  }

  function cover(nextSection) {
    const node = el("section", "cover");
    node.id = "cover";
    node.setAttribute("aria-labelledby", "couple-names");
    if (CONFIG.coverPhoto) node.append(image(CONFIG.coverPhoto, CONFIG.coverAlt, { eager: true }));
    const content = el("div", "cover-content");
    const heading = namePair("h1", "cover-names");
    heading.id = "couple-names";
    const weddingDate = el("time", "eyebrow cover-date", language => date(language, {
      year: "numeric", month: "long", day: "numeric"
    }));
    weddingDate.dateTime = CONFIG.weddingDateISO;
    content.append(el("span", "eyebrow", CONFIG.ui.wedding), heading, weddingDate);
    const scroll = link(nextSection ? "#verse" : "#formal-invitation", null, "cover-scroll");
    scroll.append(el("span", "eyebrow", nextSection ? CONFIG.ui.readVerse : CONFIG.ui.browse),
      icon(["M12 4v15", "m7 14 5 5 5-5"]));
    node.append(content, scroll);
    return node;
  }

  function invitation() {
    const { node, inner } = section("formal-invitation", CONFIG.ui.invitation, "formal");
    const body = el("div", "formal-body reveal");
    const parents = el("div", "family-names");
    for (const parent of [CONFIG.groomParents, CONFIG.brideParents]) {
      if (parent) parents.append(el("p", "", parent));
    }
    const namesLine = el("p", "formal-names", language => names(language, false).join(" & "));
    if (parents.childElementCount) body.append(parents);
    body.append(el("p", "invite-line", CONFIG.inviteLine), namesLine,
      el("p", "formal-date", formalDate));
    const passages = placedVerses("invitation");
    if (passages.length) body.append(...passages);
    else if (CONFIG.quote) body.append(el("blockquote", "formal-quote", language => "“" + t(CONFIG.quote, language) + "”"));
    inner.append(body);
    return node;
  }

  function details() {
    const { venue, schedule } = CONFIG;
    if (!venue?.name && !schedule?.length) return null;
    const { node, inner } = section("details", CONFIG.ui.details, "details");
    const grid = el("div", "details-grid reveal");
    if (schedule?.length) {
      const panel = el("div", "schedule");
      const list = el("ol", "schedule-list");
      for (const event of schedule) {
        const item = el("li");
        const time = el("time", "event-time", event.time);
        if (typeof event.time === "string" && /^\d\d:\d\d$/.test(event.time)) time.dateTime = event.time;
        item.append(time, el("span", "", event.title));
        list.append(item);
      }
      panel.append(el("h3", "", CONFIG.ui.schedule), list);
      grid.append(panel);
    }
    if (venue?.name) {
      const panel = el("div", "venue");
      panel.append(el("h3", "", CONFIG.ui.venue), el("p", "venue-name", venue.name));
      if (venue.address) panel.append(el("p", "", venue.address));
      if (venue.parking) panel.append(el("p", "parking", venue.parking));
      if (venue.mapLink) {
        const map = link(venue.mapLink, CONFIG.ui.maps);
        map.target = "_blank";
        map.rel = "noopener noreferrer";
        panel.append(map);
      }
      grid.append(panel);
      if (venue.mapEmbed) {
        const frame = el("iframe", "map-embed");
        bind(frame, venue.name, "title");
        frame.loading = "lazy";
        frame.src = venue.mapEmbed;
        frame.referrerPolicy = "strict-origin-when-cross-origin";
        grid.append(frame);
      }
    }
    inner.append(grid);
    return node;
  }

  function dress() {
    const { dressCode } = CONFIG;
    if (!dressCode?.text && !dressCode?.colors?.length) return null;
    const { node, inner } = section("dress", CONFIG.ui.dress, "dress");
    if (dressCode.text) inner.append(el("p", "section-copy reveal", dressCode.text));
    if (dressCode.colors?.length) {
      const swatches = el("ul", "swatches reveal");
      dressCode.colors.forEach((color, index) => {
        const item = el("li");
        const swatch = el("span", "swatch");
        swatch.style.backgroundColor = color;
        item.append(swatch, el("span", "sr-only", dressCode.colorNames?.[index] ?? color));
        swatches.append(item);
      });
      inner.append(swatches);
    }
    return node;
  }

  function faq() {
    if (!CONFIG.faq?.length) return null;
    const { node, inner } = section("faq", CONFIG.ui.faq, "faq");
    const list = el("div", "faq-list reveal");
    for (const { q, a } of CONFIG.faq) {
      const item = el("details");
      item.setAttribute("name", "wedding-faq");
      const question = el("summary");
      question.append(el("span", "", q), icon(["M5 12h14", "M12 5v14"]));
      item.append(question, el("p", "", a));
      list.append(item);
    }
    inner.append(list);
    return node;
  }

  function gift() {
    const { gift: data } = CONFIG;
    if (!data?.show) return null;
    const { node, inner } = section("gift", CONFIG.ui.gift, "gift");
    if (data.note) inner.append(el("p", "section-copy reveal", data.note));
    const cards = el("div", "gift-cards");
    for (const account of data.accounts ?? []) {
      const card = el("article", "gift-card reveal");
      card.append(el("h3", "", account.label), el("p", "", account.bank), el("p", "", account.name));
      if (account.number) {
        let status = "";
        let timer;
        const line = el("div", "account-line");
        const number = el("span", "account-number", account.number);
        const copy = button(CONFIG.ui.copy, "copy-button");
        const feedback = el("span", "copy-feedback", language => status ? ui(status, {}, language) : "");
        feedback.setAttribute("role", "status");
        copy.addEventListener("click", async () => {
          clearTimeout(timer);
          try {
            await navigator.clipboard.writeText(number.textContent);
            status = "copied";
          } catch {
            const range = document.createRange();
            range.selectNodeContents(number);
            const selection = getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
            status = "copyError";
          }
          copy.textContent = ui(status === "copied" ? "copied" : "copy");
          feedback.textContent = ui(status);
          timer = setTimeout(() => {
            status = "";
            copy.textContent = ui("copy");
            feedback.textContent = "";
          }, 3200);
        });
        document.addEventListener("wedding:language", () => {
          if (status === "copied") copy.textContent = ui("copied");
        });
        line.append(number, copy);
        card.append(line, feedback);
      }
      if (account.qr) {
        const qr = image(account.qr, language => ui("qr", { label: t(account.label, language) }, language));
        qr.className = "gift-qr";
        card.append(qr);
      }
      cards.append(card);
    }
    if (cards.childElementCount) inner.append(cards);
    return node;
  }

  function closing() {
    const node = el("footer", "closing");
    const src = CONFIG.closingPhoto ?? CONFIG.coverPhoto;
    if (src) node.append(image(src, CONFIG.closingAlt ?? CONFIG.coverAlt));
    const content = el("div", "closing-content reveal");
    content.append(window.WeddingIntro.dove("closing-dove"), el("p", "closing-message", CONFIG.closing),
      ...placedVerses("closing"), namePair("p", "closing-names"), el("span", "closing-monogram", CONFIG.monogram));
    const blessing = CONFIG.verses?.show && CONFIG.verses.blessing;
    if (blessing && (t(blessing, "en") || t(blessing, "zh"))) {
      content.append(el("p", "closing-blessing eyebrow", blessing));
    }
    node.append(content);
    return node;
  }

  function observe() {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("revealed");
        observer.unobserve(target);
      }
    }, { threshold: 0, rootMargin: "0px 0px -24px" });
    document.querySelectorAll(".reveal").forEach(node => {
      node.classList.add("reveal-pending");
      observer.observe(node);
    });
  }

  function init() {
    const root = document.getElementById("invitation");
    const bar = el("header", "topbar");
    const brand = link("#cover", CONFIG.monogram, "brand");
    bind(brand, CONFIG.ui.top, "aria-label");
    const controls = el("div", "topbar-controls");
    const music = window.WeddingMusic.build();
    controls.append(languageToggle());
    if (music.control) controls.append(music.control);
    bar.append(brand, controls);
    const main = el("main");
    main.id = "main";
    main.tabIndex = -1;
    const scripture = verseSection();
    for (const entry of [cover(scripture), scripture, invitation(), window.WeddingCountdown.build(), window.WeddingGallery.build(),
      window.WeddingStory.build(), details(), dress(), faq(), gift(), window.WeddingRSVP.build()]) {
      if (entry) main.append(entry);
    }
    root.append(bar, main, closing());
    const intro = document.getElementById("intro");
    window.WeddingIntro.build(intro, root, main, music.start, observe);
    setLanguage(lang);
  }

  document.addEventListener("DOMContentLoaded", init);
  return { el, t, ui, bind, icon, wave, button, link, image, section, languageToggle, namePair,
    start, names, placedVerses, shareMetadata, get lang() { return lang; } };
})();
