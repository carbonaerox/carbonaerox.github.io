(function () {
  const WA_NUMBER = "8615323196875";
  const EMAIL = "info@carbonaerox.com";

  // Theme Toggle (Dark Default, Light Optional)
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("carbonaerox-theme");
  if (savedTheme === "light") {
    root.setAttribute("data-theme", "light");
  }

  const themeBtn = document.getElementById("themeToggle");
  function syncThemeIcon() {
    if (!themeBtn) return;
    const isLight = root.getAttribute("data-theme") === "light";
    themeBtn.textContent = isLight ? "🌙" : "☀️";
    themeBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  }
  syncThemeIcon();

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isLight = root.getAttribute("data-theme") === "light";
      if (isLight) {
        root.removeAttribute("data-theme");
        localStorage.setItem("carbonaerox-theme", "dark");
      } else {
        root.setAttribute("data-theme", "light");
        localStorage.setItem("carbonaerox-theme", "light");
      }
      syncThemeIcon();
    });
  }

  // Interactive 1-Min B2B Quote Builder
  const platformEl = document.getElementById("qbPlatform");
  const modelEl = document.getElementById("qbBusinessModel");
  const noteEl = document.getElementById("qbNote");
  const previewEl = document.getElementById("qbPreview");
  const waBtnEl = document.getElementById("qbWaBtn");
  const emailBtnEl = document.getElementById("qbEmailBtn");
  const chips = Array.from(document.querySelectorAll(".qb-chip"));

  if (platformEl && modelEl && previewEl && waBtnEl) {
    function buildQuote() {
      const platform = platformEl.value;
      const businessModel = modelEl.value;
      const note = (noteEl && noteEl.value.trim()) || "Standard 2x2 twill prepreg / glossy UV clear coat";
      const selectedParts = chips
        .filter((c) => c.classList.contains("active"))
        .map((c) => c.dataset.part || c.textContent.trim());

      const partsText = selectedParts.length ? selectedParts.join(", ") : "Full Carbon Catalog / Custom Inquiry";
      const msg =
        `Hi CarbonAeroX Team, I'm inquiring about [${businessModel}] supply for ${platform}.\n` +
        `Interested parts: ${partsText}.\n` +
        `Specs / Notes: ${note}.\n` +
        `Please share factory-direct pricing, MOQ, and lead time.`;

      previewEl.innerHTML =
        `<strong>Live Quote Message:</strong> Hi CarbonAeroX Team, inquiring about <strong>${businessModel}</strong> for <strong>${platform}</strong> — Parts: <strong>${partsText}</strong>. Notes: ${note}.`;

      waBtnEl.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
      if (emailBtnEl) {
        const subject = `[CarbonAeroX B2B Inquiry] ${businessModel} - ${platform}`;
        emailBtnEl.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
      }
    }

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chip.classList.toggle("active");
        buildQuote();
      });
    });

    platformEl.addEventListener("change", buildQuote);
    modelEl.addEventListener("change", buildQuote);
    if (noteEl) noteEl.addEventListener("input", buildQuote);

    buildQuote();
  }
})();
