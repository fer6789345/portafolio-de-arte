const filterButtons = document.querySelectorAll(".filter-chip");
const artCards = document.querySelectorAll(".art-card");
const resultsCount = document.querySelector(".results-count");
const emptyState = document.querySelector(".empty-state");
const activeFilters = {
  format: "all",
  subject: "all",
};

function updateGallery() {
  let visibleCount = 0;

  artCards.forEach((card) => {
    const matchesFormat =
      activeFilters.format === "all" || card.dataset.format === activeFilters.format;
    const matchesSubject =
      activeFilters.subject === "all" || card.dataset.subject === activeFilters.subject;
    const isVisible = matchesFormat && matchesSubject;

    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  resultsCount.textContent = `${visibleCount} ${visibleCount === 1 ? "ilustración" : "ilustraciones"}`;
  emptyState.hidden = visibleCount > 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const { filterGroup, filter } = button.dataset;
    activeFilters[filterGroup] = filter;

    document.querySelectorAll(`[data-filter-group="${filterGroup}"]`).forEach((groupButton) => {
      const isActive = groupButton === button;
      groupButton.classList.toggle("is-active", isActive);
      groupButton.setAttribute("aria-pressed", String(isActive));
    });

    updateGallery();
  });
});

document.querySelectorAll(".commission-option").forEach((option) => {
  option.addEventListener("click", () => {
    document.querySelector("#commission-type").value = option.dataset.commission;
  });
});

const commissionForm = document.querySelector(".commission-form");
const messagePanel = document.querySelector(".prepared-message");
const messageOutput = document.querySelector("#message-output");
const feedback = document.querySelector(".form-feedback");

commissionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const type = commissionForm.elements.type.value;
  const details = commissionForm.elements.details.value.trim();

  if (!type) {
    commissionForm.elements.type.focus();
    commissionForm.elements.type.setCustomValidity("Elige el tipo de comisión que te interesa.");
    commissionForm.reportValidity();
    commissionForm.elements.type.setCustomValidity("");
    return;
  }

  messageOutput.value = [
    "¡Hola! Me gustaría consultar una comisión.",
    `Tipo: ${type}.`,
    details ? `Mi idea: ${details}` : "Todavía estoy definiendo los detalles de mi idea.",
  ].join("\n");
  messagePanel.hidden = false;
  feedback.textContent = "";
});

document.querySelector(".copy-button").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(messageOutput.value);
    feedback.textContent = "Mensaje copiado. Ya puedes pegarlo donde quieras.";
  } catch {
    messageOutput.focus();
    messageOutput.select();
    feedback.textContent = "No se pudo copiar automáticamente. Selecciona y copia el texto.";
  }
});

updateGallery();
