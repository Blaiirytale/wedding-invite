window.WeddingGallery = (() => {
  function build() {
    const entries = (CONFIG.gallery ?? []).filter(item => typeof item === "string" ? item : item?.photo);
    if (!entries.length) return null;
    const { el, button, icon, bind, ui, t, image, section } = Wedding;
    const { node, inner } = section("gallery", CONFIG.ui.gallery, "gallery");
    const grid = el("div", "gallery-grid");
    const dialog = el("dialog", "lightbox");
    bind(dialog, CONFIG.ui.gallery, "aria-label");
    const full = el("div", "lightbox-photo");
    const controls = el("div", "lightbox-controls");
    const count = el("p", "lightbox-count");
    count.setAttribute("aria-live", "polite");

    function lightboxButton(label, paths, style) {
      const control = button(null, "lightbox-button " + style);
      bind(control, CONFIG.ui[label], "aria-label");
      control.append(icon(paths));
      return control;
    }

    const close = lightboxButton("close", ["m6 6 12 12", "M18 6 6 18"], "lightbox-close");
    const prev = lightboxButton("previous", ["m15 5-7 7 7 7"], "");
    const next = lightboxButton("next", ["m9 5 7 7-7 7"], "");
    controls.append(prev, count, next);
    dialog.append(full, controls, close);
    const photos = [];
    let current;
    let trigger;
    let display;
    let swipe;
    let fallback;

    const visible = () => photos.filter(photo => !photo.control.hidden);
    const alt = (photo, language) => t(photo.alt, language) || ui("openPhoto", { n: photo.index + 1 }, language);

    function translate() {
      if (!current || !display) return;
      const available = visible();
      display.alt = alt(current, Wedding.lang);
      fallback.textContent = ui("photoUnavailable");
      count.textContent = ui("photoCount", {
        n: available.indexOf(current) + 1,
        total: available.length
      });
      prev.hidden = next.hidden = available.length < 2;
    }

    function show(photo) {
      current = photo;
      display = el("img");
      const currentImage = display;
      const currentFallback = el("p");
      fallback = currentFallback;
      currentFallback.hidden = true;
      currentImage.addEventListener("error", () => {
        currentImage.hidden = true;
        currentFallback.hidden = false;
      }, { once: true });
      full.replaceChildren(display, fallback);
      translate();
      display.src = photo.src;
    }

    function step(direction) {
      const available = visible();
      if (available.length < 2) return;
      const index = available.indexOf(current);
      show(available[(index + direction + available.length) % available.length]);
    }

    for (const [index, entry] of entries.entries()) {
      const { photo: src, alt: description } = typeof entry === "string" ? { photo: entry } : entry;
      const control = button(null, "gallery-tile reveal");
      const photo = { src, alt: description, index, control };
      bind(control, language => ui("openPhoto", { n: index + 1 }, language) +
        (description ? " · " + t(description, language) : ""), "aria-label");
      control.append(image(src, language => description ? t(description, language) : "", {
        onError: () => {
          control.hidden = true;
          if (!visible().length) node.hidden = true;
        }
      }));
      control.addEventListener("click", () => {
        trigger = control;
        show(photo);
        dialog.showModal();
        document.body.classList.add("viewing-photo");
        close.focus();
      });
      photos.push(photo);
      grid.append(control);
    }

    close.addEventListener("click", () => dialog.close());
    prev.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));
    dialog.addEventListener("click", event => {
      if (event.target === dialog || event.target === full) dialog.close();
    });
    dialog.addEventListener("close", () => {
      document.body.classList.remove("viewing-photo");
      current = display = fallback = swipe = null;
      full.replaceChildren();
      trigger?.focus({ preventScroll: true });
    });
    dialog.addEventListener("keydown", event => {
      const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (direction) {
        event.preventDefault();
        step(direction);
      }
    });
    full.addEventListener("touchstart", event => {
      swipe = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    full.addEventListener("touchmove", event => {
      if (event.touches.length > 1) swipe = null;
    }, { passive: true });
    full.addEventListener("touchcancel", () => { swipe = null; });
    full.addEventListener("touchend", event => {
      if (!swipe || (window.visualViewport?.scale ?? 1) > 1.01) {
        swipe = null;
        return;
      }
      const point = event.changedTouches[0];
      const dx = point.clientX - swipe.clientX;
      const dy = point.clientY - swipe.clientY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy)) step(dx > 0 ? -1 : 1);
      swipe = null;
    }, { passive: true });
    document.addEventListener("wedding:language", translate);
    inner.append(grid, dialog);

    if ("IntersectionObserver" in window && matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
      const onscreen = new Set();
      let frame;
      function update() {
        frame = null;
        for (const control of onscreen) {
          const box = control.getBoundingClientRect();
          const offset = ((box.top + box.height / 2) / window.innerHeight - 0.5) * -30;
          control.style.setProperty("--parallax", Math.max(-18, Math.min(18, offset)) + "px");
        }
      }
      const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
      const observer = new IntersectionObserver(changes => {
        for (const entry of changes) {
          if (entry.isIntersecting) onscreen.add(entry.target);
          else onscreen.delete(entry.target);
        }
        queue();
      });
      photos.forEach(photo => observer.observe(photo.control));
      window.addEventListener("scroll", queue, { passive: true });
      window.addEventListener("resize", queue);
    }

    return node;
  }

  return { build };
})();
