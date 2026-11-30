window.WeddingIntro = (() => {
  let doveCount = 0;

  function dove(className = "dove") {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const id = "dove-" + ++doveCount;
    svg.setAttribute("class", className);
    svg.setAttribute("viewBox", "0 0 320 220");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = `
      <defs>
        <radialGradient id="${id}-plumage" cx=".39" cy=".27" r=".85" gradientTransform="matrix(.96 .04 -.1 .92 .06 .02)">
          <stop stop-color="#fffefa"/><stop offset=".51" stop-color="#f4f4ef"/><stop offset=".81" stop-color="#dce5eb"/><stop offset="1" stop-color="#aebfcd"/>
        </radialGradient>
        <linearGradient id="${id}-near" x1=".32" y1="0" x2=".72" y2="1">
          <stop stop-color="#fffefa"/><stop offset=".37" stop-color="#f7f8f5"/><stop offset=".76" stop-color="#dce5eb"/><stop offset="1" stop-color="#bccbd7"/>
        </linearGradient>
        <linearGradient id="${id}-far" x1=".24" y1="0" x2=".68" y2="1">
          <stop stop-color="#fbfaf4"/><stop offset=".46" stop-color="#edf0ef"/><stop offset="1" stop-color="#aebfcc"/>
        </linearGradient>
        <linearGradient id="${id}-secondary" x2=".45" y2="1">
          <stop stop-color="#fffffa"/><stop offset="1" stop-color="#d8e2e8"/>
        </linearGradient>
        <radialGradient id="${id}-coverts" cx=".49" cy=".55" r=".62">
          <stop stop-color="#fffef9"/><stop offset=".73" stop-color="#eeefeb"/><stop offset="1" stop-color="#c6d5de"/>
        </radialGradient>
        <linearGradient id="${id}-bill" x2=".2" y2="1">
          <stop stop-color="#c9b6a5"/><stop offset="1" stop-color="#7e8586"/>
        </linearGradient>
      </defs>
      <g class="dove-body-rig">
        <g class="dove-wing wing-far">
          <g class="wing-primaries" fill="url(#${id}-far)">
            <path d="M141 132C144 114 158 92 176 72 189 57 208 39 228 20c4-4 8-3 6 2-6 12-18 28-28 41l25-22c6-5 10-5 7 0-5 10-16 22-27 35l21-15c5-4 9-3 6 2-6 9-15 18-26 28l17-9c5-2 8-1 4 3-14 16-32 29-52 41l-32 17Z"/>
            <path class="dove-detail" d="M205 64c-7 9-20 22-31 32m37-20c-10 11-22 21-36 30m38-16c-11 11-26 20-42 26m40-19c-11 11-25 18-42 26"/>
          </g>
          <g class="wing-secondaries" fill="url(#${id}-secondary)">
            <path d="M142 140c3-21 19-42 35-53 11-8 22-12 34-18-2 6-9 15-17 21l11-5c0 6-10 17-17 21l9-3c-5 12-20 24-43 37Z"/>
            <path class="dove-detail" d="M193 91c-9 8-20 14-31 22m24-7c-7 7-16 12-25 16"/>
          </g>
          <g class="wing-coverts" fill="url(#${id}-coverts)">
            <path d="M146 136c1-15 10-30 22-41 6-6 16-10 23-12-4 7-9 12-13 16l7-3c-8 14-20 24-39 40Z"/>
            <path class="dove-detail" d="M172 103c-3 4-9 8-15 12"/>
          </g>
        </g>
        <g class="dove-tail" fill="url(#${id}-far)">
          <path d="M121 135c-33 15-66 27-93 29-6 1-7 4-1 5 10 2 25 1 37-1-14 5-22 7-30 8-5 1-5 5 2 5 11 1 23-1 35-5l-20 10c-5 3 0 6 6 5 24-4 51-19 75-35Z"/>
          <path class="dove-detail" d="M66 167c16-2 30-7 43-13m-38 22c13-4 26-10 39-17"/>
        </g>
        <path class="dove-breast" fill="url(#${id}-plumage)" d="M75 153c22-8 38-23 56-35 19-12 36-17 51-17 13 0 24 0 29-8 5-8 5-16 11-24 6-8 14-12 24-9 9 2 14 9 15 17l-3 13c-5 16-12 31-28 43-15 11-33 16-56 16-19 0-32 4-49 10-19 6-34 9-50 10-5 0-8-3-5-6Z"/>
        <path class="dove-detail dove-contour" d="M131 154c18-7 32-9 48-9 19 0 39-8 52-20m-2 7c-10 8-23 12-38 14"/>
        <g class="dove-head">
          <path fill="url(#${id}-plumage)" d="M208 100c9-10 7-23 14-31 6-8 14-12 24-9 10 2 15 11 15 19s-4 17-9 23c-8 10-22 16-32 18 4-5 6-9 7-14-7 1-13 0-19-6Z"/>
          <path class="dove-detail" d="M224 102c9 2 19-4 23-9"/>
          <path fill="url(#${id}-bill)" d="M256 77c5 0 8 1 10 3l9 7c.5 1 0 1.5-1.3 1.5l-15-3.8-3-3.3Z"/>
          <path class="dove-detail" d="m260 81 13 6"/>
          <circle cx="247" cy="75.2" r="3.1" fill="#bdac94" opacity=".7"/>
          <circle cx="247" cy="75.2" r="2.05" fill="#48525a"/>
          <circle cx="247.6" cy="74.6" r=".56" fill="#fffdf6"/>
        </g>
        <g class="dove-wing wing-near">
          <g class="wing-primaries" fill="url(#${id}-near)">
            <path d="M156 132C138 108 114 86 88 67 67 52 42 37 16 23c-7-4-10-2-6 3 8 10 26 26 43 37L12 43c-9-4-11-2-6 4 13 16 32 31 52 42L15 73c-7-3-9 0-4 5 17 16 35 27 56 35l-39-10c-6-1-8 2-2 6 17 13 36 22 59 28l-32-4c-6-1-6 2-1 5 23 14 52 20 81 20 11 0 25-5 26-12 1-5 0-9-3-14Z"/>
            <path class="dove-detail" d="M35 37c26 20 46 33 78 54M53 63c19 14 44 28 69 43M58 89c23 12 47 22 75 31m-67-7c23 10 47 16 71 19m-52 5c14 4 32 6 49 6"/>
          </g>
          <g class="wing-secondaries" fill="url(#${id}-secondary)">
            <path d="M160 131c-20-30-54-50-85-69-12-8-20-11-26-14 3 10 13 21 24 28l-15-6c3 9 16 21 29 28l-14-4c5 12 18 21 31 27l-13-2c6 13 30 25 52 25 10 0 18-4 17-13Z"/>
            <path class="dove-detail" d="M73 75c13 12 31 20 50 34M86 98c13 10 28 16 44 23m-26 1c11 6 21 9 31 10"/>
          </g>
          <g class="wing-coverts" fill="url(#${id}-coverts)">
            <path d="M170 130c-10-21-35-36-59-47-8-4-16-7-23-8 5 8 13 15 24 21l-10-3c7 12 20 20 33 25l-7-1c7 11 22 16 37 18 4 0 6-2 5-5Z"/>
            <path class="dove-detail" d="M111 96c10 7 19 10 27 14m-10 1c7 6 16 9 23 10"/>
          </g>
        </g>
      </g>`;
    return svg;
  }

  // Bake the curve and its tangent into compositor-friendly transform keyframes.
  function fly(node, points, duration, { arrive = false } = {}) {
    const frames = Array.from({ length: 61 }, (_, step) => {
      const progress = step / 60;
      const t = arrive ? 1 - (1 - progress) ** 2.3 : progress ** 1.25;
      const u = 1 - t;
      const coordinate = axis => u ** 3 * points[0][axis] + 3 * u * u * t * points[1][axis] +
        3 * u * t * t * points[2][axis] + t ** 3 * points[3][axis];
      const tangent = axis => u * u * (points[1][axis] - points[0][axis]) +
        2 * u * t * (points[2][axis] - points[1][axis]) + t * t * (points[3][axis] - points[2][axis]);
      const angle = Math.atan2(tangent(1), tangent(0)) * 180 / Math.PI;
      const tilt = Math.max(-22, Math.min(15, angle * .58)) *
        (arrive ? Math.sin(Math.PI * progress) ** .74 : Math.min(1, progress * 4.5));
      const scale = arrive ? .69 + .31 * t : 1 - .74 * t;
      const opacity = arrive ? Math.min(1, .38 + progress * 3) : Math.max(0, 1 - Math.max(0, progress - .41) / .59);
      return { transform: `translate3d(${coordinate(0)}px,${coordinate(1)}px,0) rotate(${tilt}deg) scale(${scale})`, opacity };
    });
    return node.animate(frames, { duration, fill: "both" });
  }

  function build(root, invitation, main, startMusic, observe) {
    const { el, button, icon, namePair, languageToggle, wave } = Wedding;
    root.className = "intro";
    root.append(el("div", "intro-clouds clouds-far"), el("div", "intro-clouds clouds-near"),
      el("div", "intro-horizon"), el("div", "intro-frame"));
    const top = el("div", "intro-top");
    top.append(languageToggle());
    const stage = el("div", "intro-stage");
    const art = el("div", "intro-art");
    const carrier = el("div", "dove-carrier");
    const bird = el("div", "bird-flight");
    const birdArtwork = dove();
    bird.append(birdArtwork);
    const parcel = el("div", "parcel-drop");
    const sway = el("div", "parcel-sway");
    const ribbon = el("span", "envelope-ribbon");
    ribbon.setAttribute("aria-hidden", "true");
    const open = el("div", "parcel-target");
    const envelope = el("span", "envelope");
    envelope.setAttribute("aria-hidden", "true");
    const card = el("span", "envelope-card");
    const cardPaper = el("span", "envelope-card-paper");
    cardPaper.append(wave(), el("span", "card-mark", CONFIG.monogram));
    card.append(cardPaper);
    const seal = el("span", "wax-seal");
    const fracture = icon(["M0 15.84 4.56 13.44 7.92 15.12 11.04 12 13.2 13.44 15.6 10.08 18.72 10.8 24 8.64"], "wax-fracture");
    const flap = el("span", "envelope-flap");
    const attachedWax = el("span", "wax-seal wax-seal-on-flap");
    attachedWax.append(el("span", "wax-face wax-piece wax-upper", CONFIG.monogram));
    flap.append(attachedWax);
    seal.append(el("span", "wax-face wax-intact", CONFIG.monogram),
      fracture,
      el("span", "wax-face wax-piece wax-lower", CONFIG.monogram),
      el("span", "wax-chip"), el("span", "wax-chip wax-chip-small"));
    envelope.append(card, el("span", "envelope-fold"), flap, seal);
    open.append(envelope);
    sway.append(ribbon, open);
    parcel.append(sway);
    carrier.append(bird, parcel);
    const feathers = el("div", "intro-feathers");
    feathers.setAttribute("aria-hidden", "true");
    for (let index = 0; index < 4; index++) feathers.append(el("i", "drifting-feather"));
    const prompt = button(CONFIG.ui.open, "open-prompt eyebrow");
    art.append(carrier, feathers, prompt);
    const caption = el("div", "intro-caption");
    caption.append(el("p", "eyebrow", CONFIG.ui.wedding), namePair("h1", "intro-names"));
    stage.append(caption, art);
    const skip = button(CONFIG.ui.skip, "skip-link");
    const transition = el("div", "intro-transition");
    transition.setAttribute("aria-hidden", "true");
    root.append(skip, top, stage, transition);
    root.hidden = false;
    document.body.classList.add("sealed");

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let opening = false;
    let arrival;
    const animated = typeof root.animate === "function";
    if (!motion.matches && animated) {
      const width = window.innerWidth;
      const height = window.innerHeight;
      root.classList.add("is-arriving");
      arrival = fly(carrier, [
        [-width * .79 - 90, -height * .54], [-width * .36, -height * .59],
        [-width * .13, 32], [0, 0]
      ], 3050, { arrive: true });
      arrival.onfinish = () => root.classList.remove("is-arriving");
      motion.addEventListener("change", () => {
        if (motion.matches && arrival.playState === "running") arrival.finish();
      });
    }

    function exposeCover() {
      if (location.hash) history.replaceState(history.state, "", location.href.split("#", 1)[0]);
      invitation.inert = true;
      invitation.hidden = false;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    function finish() {
      root.hidden = true;
      invitation.hidden = false;
      invitation.inert = false;
      document.body.classList.remove("sealed");
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      observe();
      main.focus({ preventScroll: true });
    }

    function fadeToCover(duration) {
      exposeCover();
      if (!animated || !duration) {
        finish();
        return;
      }
      root.animate([{ opacity: 1 }, { opacity: 0 }], { duration, easing: "ease-in-out", fill: "both" }).onfinish = finish;
    }

    function release() {
      root.classList.add("is-releasing");
      const width = window.innerWidth;
      const height = window.innerHeight;
      fly(bird, [[0, 0], [-width * .045, height * .055], [width * .32, -height * .34],
        [width * .73, -height * .48]], 1580);
      setTimeout(() => fadeToCover(880), 1820);
    }

    function openInvitation(skipMotion = false) {
      if (opening) return;
      opening = true;
      startMusic();
      top.inert = true;
      prompt.disabled = skip.disabled = true;
      if (skipMotion || motion.matches || !animated) {
        fadeToCover(skipMotion ? 0 : 300);
        return;
      }
      if (arrival?.playState === "running") {
        arrival.finished.then(release);
      } else {
        release();
      }
    }

    open.addEventListener("click", () => openInvitation());
    birdArtwork.addEventListener("click", () => openInvitation());
    prompt.addEventListener("click", () => openInvitation());
    skip.addEventListener("click", () => openInvitation(true));
  }

  return { build, dove };
})();
