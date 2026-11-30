window.WeddingRSVP = {
  build() {
    const { el, ui, button, link, section } = Wedding;
    const { node, inner } = section("rsvp", CONFIG.ui.rsvp, "rsvp");
    const options = CONFIG.rsvp;
    if (options.deadline) inner.append(el("p", "section-copy reveal", options.deadline));
    const fallback = options.fallbackLink ? link(options.fallbackLink, CONFIG.ui.fallback) : null;
    if (!options.endpoint) {
      inner.append(fallback ?? el("p", "section-copy", CONFIG.ui.rsvpUnavailable));
      return node;
    }

    const form = el("form", "rsvp-form reveal");
    form.noValidate = true;
    const status = el("p", "form-status");
    status.id = "rsvp-feedback";
    status.setAttribute("role", "status");
    status.tabIndex = -1;
    let feedback = "";

    function setStatus(key) {
      feedback = key;
      status.textContent = key ? ui(key) : "";
      status.dataset.state = key;
    }

    function field(key, input, optional = false) {
      input.name = key;
      input.id = "rsvp-" + key;
      const label = el("label", "", language => ui(key, {}, language) +
        (optional ? " (" + ui("optional", {}, language) + ")" : ""));
      label.htmlFor = input.id;
      const wrapper = el("div", "field");
      wrapper.append(label, input);
      input.addEventListener("input", () => {
        input.removeAttribute("aria-invalid");
        input.removeAttribute("aria-describedby");
        if (feedback === "invalid") setStatus("");
      });
      return wrapper;
    }

    function select(items, placeholder = true) {
      const control = el("select");
      if (placeholder) items = [["", CONFIG.ui.choose], ...items];
      for (const [value, label] of items) {
        const option = el("option", "", label);
        option.value = value;
        control.append(option);
      }
      return control;
    }

    const name = el("input");
    name.type = "text";
    name.autocomplete = "name";
    name.maxLength = 100;
    name.required = true;
    const attending = select([["yes", CONFIG.ui.accepts], ["no", CONFIG.ui.declines]]);
    attending.required = true;
    const maximum = Number.isInteger(options.maxGuests) && options.maxGuests > 0 ? options.maxGuests : 1;
    const guests = select(Array.from({ length: maximum }, (_, index) => {
      const value = String(index + 1);
      return [value, value];
    }), false);
    const guestField = field("guests", guests);
    const mealOptions = options.askMeal ? options.mealOptions ?? [] : [];
    const meal = mealOptions.length ? select(mealOptions.map((label, index) => [String(index), label])) : null;
    const mealField = meal ? field("meal", meal) : null;
    const party = el("div", "party-fields");
    party.append(guestField);
    if (mealField) party.append(mealField);
    const message = el("textarea");
    message.rows = 4;
    message.maxLength = 1200;
    const send = button(CONFIG.ui.send);
    send.type = "submit";

    function updateAttendance() {
      const accepted = attending.value === "yes";
      party.hidden = !accepted;
      guests.disabled = !accepted;
      guests.required = accepted;
      if (meal) {
        meal.disabled = !accepted;
        meal.required = accepted;
        meal.removeAttribute("aria-invalid");
        meal.removeAttribute("aria-describedby");
      }
    }

    form.append(field("name", name), field("attending", attending), party, field("message", message, true), send);
    inner.append(form, status);
    if (fallback) {
      fallback.hidden = true;
      inner.append(fallback);
    }
    updateAttendance();
    attending.addEventListener("change", updateAttendance);
    document.addEventListener("wedding:language", () => {
      if (feedback) status.textContent = ui(feedback);
      if (send.disabled) send.textContent = ui("sending");
    });

    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (send.disabled) return;
      const firstEmpty = [name, attending, guests, meal].find(control => control && control.required && !control.value.trim());
      if (firstEmpty) {
        firstEmpty.setAttribute("aria-invalid", "true");
        firstEmpty.setAttribute("aria-describedby", status.id);
        setStatus("invalid");
        firstEmpty.focus();
        return;
      }

      const accepts = attending.value === "yes";
      const payload = {
        name: name.value.trim(),
        attending: attending.value,
        guests: accepts ? Number(guests.value) : 0,
        meal: accepts && meal ? Wedding.t(mealOptions[Number(meal.value)]) : "",
        message: message.value.trim(),
        language: Wedding.lang
      };
      send.disabled = true;
      setStatus("sending");
      send.textContent = ui("sending");
      if (fallback) fallback.hidden = true;
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 20000);
      try {
        const response = await fetch(options.endpoint, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=UTF-8" },
          body: JSON.stringify(payload),
          signal: controller.signal,
          credentials: "omit"
        });
        if (!response.ok || (await response.json()).ok !== true) throw new Error("RSVP unconfirmed");
        form.hidden = true;
        setStatus("success");
        status.focus();
      } catch {
        setStatus(fallback ? "failure" : "failureNoLink");
        if (fallback) fallback.hidden = false;
      } finally {
        clearTimeout(timeout);
        send.disabled = false;
        send.textContent = ui("send");
      }
    });
    return node;
  }
};
