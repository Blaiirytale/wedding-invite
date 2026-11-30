window.WeddingCountdown = (() => {
  function icsEscape(value) {
    return String(value).replace(/\\/g, "\\\\").replace(/\r\n|\n|\r/g, "\\n")
      .replace(/;/g, "\\;").replace(/,/g, "\\,");
  }

  function fold(line) {
    const encoder = new TextEncoder();
    let result = "";
    let bytes = 0;
    for (const character of line) {
      const size = encoder.encode(character).length;
      if (bytes + size > 75) {
        result += "\r\n ";
        bytes = 1;
      }
      result += character;
      bytes += size;
    }
    return result;
  }

  function download() {
    const { start, t, names, ui, lang } = Wedding;
    const format = date => date.toISOString().replace(/[-:]|\.\d{3}/g, "");
    const finish = new Date(start.getTime() + (CONFIG.durationMinutes || 180) * 60000);
    const venue = CONFIG.venue ?? {};
    const seed = [CONFIG.metadata.url, CONFIG.monogram, CONFIG.weddingDateISO].join("|");
    const uid = [...seed].reduce((hash, character) => Math.imul(hash, 31) + character.codePointAt(0) | 0, 0) >>> 0;
    const lines = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invitation//EN", "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT", "UID:" + format(start) + "-" + uid.toString(36) + "@wedding-invitation",
      "DTSTAMP:" + format(new Date()), "DTSTART:" + format(start), "DTEND:" + format(finish),
      "SUMMARY:" + icsEscape(ui("calendarTitle", { couple: names(lang).join(" & ") })),
      "LOCATION:" + icsEscape([t(venue.name), t(venue.address)].filter(Boolean).join(", ")),
      "DESCRIPTION:" + icsEscape(t(CONFIG.inviteLine)), "END:VEVENT", "END:VCALENDAR", ""
    ];
    const url = URL.createObjectURL(new Blob([lines.map(fold).join("\r\n")], { type: "text/calendar;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "wedding.ics";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function build() {
    const { start, el, button, section } = Wedding;
    if (!Number.isFinite(start.getTime())) return null;
    const { node, inner } = section("countdown", CONFIG.ui.countdown, "countdown");
    const clock = el("div", "clock reveal");
    const units = ["days", "hours", "minutes", "seconds"];
    const values = units.map(unit => {
      const cell = el("div", "clock-cell");
      const digits = el("span", "clock-value");
      cell.append(digits, el("span", "eyebrow", CONFIG.ui[unit]));
      clock.append(cell);
      return digits;
    });
    function tick() {
      const remaining = Math.max(0, Math.ceil((start.getTime() - Date.now()) / 1000));
      const parts = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24,
        Math.floor(remaining / 60) % 60, remaining % 60];
      parts.forEach((number, index) => {
        const value = String(number).padStart(2, "0");
        if (values[index].textContent !== value) values[index].textContent = value;
      });
      if (!remaining) clearInterval(timer);
    }
    const timer = setInterval(tick, 1000);
    tick();
    const action = button(CONFIG.ui.calendar);
    action.addEventListener("click", download);
    inner.append(clock, action);
    return node;
  }

  return { build };
})();
