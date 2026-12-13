document.querySelectorAll(".commission-option").forEach((option) => {
  option.addEventListener("click", () => {
    document.querySelector("#commission-type").value = option.dataset.commission;
  });
});

document.querySelectorAll(".artist-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector("#commission-artist").value = link.dataset.artist;
  });
});

const commissionForm = document.querySelector(".commission-form");
const messagePanel = document.querySelector(".prepared-message");
const messageOutput = document.querySelector("#message-output");
const feedback = document.querySelector(".form-feedback");

commissionForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const artist = commissionForm.elements.artist.value;
  const type = commissionForm.elements.type.value;
  const details = commissionForm.elements.details.value.trim();

  messageOutput.value = [
    `¡Hola, ${artist}! Me gustaría consultar una comisión.`,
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
