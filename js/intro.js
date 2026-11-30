window.WeddingIntro = (() => {
  function dove(className = "dove") {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", className);
    svg.setAttribute("viewBox", "0 0 240 155");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = `
      <g class="dove-wing far-wing">
        <path d="M117 90C131 73 153 44 167 17c4-7 8-5 6 3l-8 24 16-22c5-6 8-4 4 4l-14 29 15-13c5-4 7 0 3 5-14 18-35 39-62 51Z"/>
        <path class="feather" d="M127 89c18-11 29-23 38-40m-35 42c22-10 34-22 42-32"/>
      </g>
      <path d="M107 104c-14 10-42 17-61 17l-12 9c-3 3-1 6 4 5l23-7-12 11c-3 4 1 7 6 4l22-13-9 11c-2 3 1 5 5 3l28-17 26-14Z"/>
      <path d="M64 118c26-5 41-23 60-33 12-6 24-7 40-5 9 1 14-5 19-13 5-10 10-15 19-14 8 0 13 6 13 12l14 6-15 3c-2 9-9 17-19 23-17 10-39 7-56 16-19 10-40 15-62 14Z"/>
      <g class="dove-wing near-wing">
        <path d="M143 98C108 97 81 81 56 59 38 43 26 25 18 12c-4-7 0-9 5-3l24 24L34 12c-4-7 1-8 6-2l26 29L54 19c-3-6 1-7 5-2l28 31-8-17c-2-5 2-6 5-2l21 27-3-12c-1-5 3-5 6-1l18 28c7 8 17 10 21 15 4 5 0 10-4 12Z"/>
        <path class="feather" d="M46 35c22 25 49 46 78 54M66 41c18 18 38 35 65 45M86 49c14 15 27 25 45 32M103 58c9 10 16 16 30 21"/>
      </g>
      <path class="feather" d="M167 91c14 1 25-5 30-12"/>
      <circle cx="207" cy="64" r="1.8" class="dove-eye"/>`;
    return svg;
  }

  function build(root, invitation, main, startMusic, observe) {
    const { el, button, bind, namePair, languageToggle, wave } = Wedding;
    root.className = "intro";
    root.append(el("div", "intro-clouds"), el("div", "intro-horizon"), el("div", "intro-frame"));
    const top = el("div", "intro-top");
    top.append(languageToggle());
    const stage = el("div", "intro-stage");
    const art = el("div", "intro-art");
    const bird = el("div", "bird-route");
    bird.append(dove(), el("div", "envelope-thread"));
    const open = button(null, "envelope-button");
    bind(open, CONFIG.ui.open, "aria-label");
    const envelope = el("span", "envelope");
    envelope.setAttribute("aria-hidden", "true");
    const card = el("span", "envelope-card");
    card.append(wave(), el("span", "card-mark", CONFIG.monogram));
    envelope.append(card, el("span", "envelope-fold"), el("span", "envelope-flap"),
      el("span", "wax-seal", CONFIG.monogram));
    open.append(envelope, el("span", "open-prompt eyebrow", CONFIG.ui.open));
    art.append(bird, open);
    const caption = el("div", "intro-caption");
    caption.append(el("p", "eyebrow", CONFIG.ui.wedding), namePair("h1", "intro-names"));
    stage.append(caption, art);
    const skip = button(CONFIG.ui.skip, "skip-link");
    const transition = el("div", "intro-transition");
    transition.setAttribute("aria-hidden", "true");
    root.append(skip, top, stage, transition);
    root.hidden = false;
    document.body.classList.add("sealed");
    let opening = false;

    function finish() {
      root.hidden = true;
      invitation.hidden = false;
      document.body.classList.remove("sealed");
      window.scrollTo(0, 0);
      observe();
      main.focus({ preventScroll: true });
      const anchor = document.getElementById(location.hash.slice(1));
      if (anchor) anchor.scrollIntoView({ behavior: "instant" });
    }

    function openInvitation(skipMotion = false) {
      if (opening) return;
      opening = true;
      startMusic();
      if (skipMotion || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }
      root.classList.add("is-opening");
      top.inert = true;
      open.disabled = true;
      skip.disabled = true;
      setTimeout(finish, 1560);
    }

    open.addEventListener("click", () => openInvitation());
    skip.addEventListener("click", () => openInvitation(true));
  }

  return { build, dove };
})();
