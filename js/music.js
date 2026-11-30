window.WeddingMusic = {
  build() {
    if (!CONFIG.music) return { start() {} };
    const { button, icon, ui } = Wedding;
    const control = button(null, "music-button");
    const audio = new Audio();
    audio.preload = "none";
    audio.loop = true;
    audio.volume = 0.4;
    audio.src = CONFIG.music;
    const note = icon(["M10 18V5l9-2v12", "M10 18c0 1.5-1.5 2.5-3 2.5S4 20 4 18.5 5.5 16 7 16s3 .5 3 2",
      "M19 15c0 1.5-1.5 2.5-3 2.5s-3-.5-3-2 1.5-2.5 3-2.5 3 .5 3 2"]);
    const muted = icon(["M3 21 21 3"], "icon music-muted");
    control.append(note, muted);

    function reflect() {
      const playing = !audio.paused;
      const label = ui(playing ? "pause" : "play");
      control.setAttribute("aria-label", label);
      control.title = label;
      control.setAttribute("aria-pressed", String(playing));
      muted.hidden = playing;
    }

    function start() {
      audio.play().catch(reflect);
    }

    control.addEventListener("click", () => {
      if (audio.paused) start();
      else {
        audio.pause();
        reflect();
      }
    });
    audio.addEventListener("play", reflect);
    audio.addEventListener("pause", reflect);
    audio.addEventListener("error", () => { control.hidden = true; });
    document.addEventListener("wedding:language", reflect);
    reflect();
    return { control, start };
  }
};
