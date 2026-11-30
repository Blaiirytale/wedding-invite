window.WeddingStory = {
  build() {
    if (!CONFIG.story?.length) return null;
    const { el, image, section } = Wedding;
    const { node, inner } = section("story", CONFIG.ui.story, "story");
    const timeline = el("ol", "timeline");
    for (const event of CONFIG.story) {
      const item = el("li", "timeline-entry");
      const copy = el("div", "timeline-copy reveal");
      copy.append(el("p", "eyebrow", event.date), el("h3", "", event.title), el("p", "", event.text));
      item.append(copy);
      if (event.photo) {
        const photo = el("div", "timeline-photo reveal");
        photo.append(image(event.photo, event.alt ?? event.title, { onError: () => { photo.hidden = true; } }));
        item.append(photo);
      }
      timeline.append(item);
    }
    inner.append(timeline, ...Wedding.placedVerses("story"));
    return node;
  }
};
