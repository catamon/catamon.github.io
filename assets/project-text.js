document.querySelectorAll("[data-text-source]").forEach(async (container) => {
  const fallback = container.querySelector(".text-source");

  try {
    const response = await fetch(container.dataset.textSource);
    if (!response.ok) throw new Error("Project text could not be loaded");

    const text = (await response.text()).trim();
    if (!text) return;

    if (container.dataset.textFormat === "inline") {
      container.textContent = text.replace(/\s+/g, " ");
      return;
    }

    const paragraphs = text.split(/\r?\n\s*\r?\n/).map((block) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = block.replace(/\r?\n/g, " ");
      return paragraph;
    });
    container.replaceChildren(...paragraphs);
    if (fallback) container.append(fallback);
  } catch {
    // The link still opens the full text when fetch is unavailable.
  }
});
