const CONTACT_EMAIL = "";

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const bookingForm = document.querySelector("#booking-form");
const formResult = document.querySelector("#form-result");

document.querySelector("#current-year").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
  mainNav.classList.toggle("is-open", !isOpen);
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
    mainNav.classList.remove("is-open");
  });
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const data = new FormData(bookingForm);
  const date = data.get("date") || "À convenir";
  const request = [
    "Bonjour Deodat Photographie,",
    "",
    "Je souhaite faire une demande de réservation.",
    `Nom : ${data.get("name")}`,
    `E-mail : ${data.get("email")}`,
    `Prestation : ${data.get("service")}`,
    `Date souhaitée : ${date}`,
    "",
    "Mon projet :",
    data.get("message"),
  ].join("\n");

  formResult.hidden = false;
  if (CONTACT_EMAIL.trim()) {
    const subject = `Demande de réservation - ${data.get("service")}`;
    formResult.textContent = "Votre application e-mail va s'ouvrir avec votre demande préremplie. Il vous restera à l'envoyer.";
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(request)}`;
    return;
  }

  formResult.replaceChildren();
  const message = document.createElement("p");
  message.textContent = "Votre demande est prête, mais l'adresse e-mail de Deodat Photographie n'est pas encore configurée sur ce site. Copiez le message ci-dessous pour nous le transmettre.";
  const copyButton = document.createElement("button");
  copyButton.className = "copy-request";
  copyButton.type = "button";
  copyButton.textContent = "Copier ma demande";
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(request);
      copyButton.textContent = "Demande copiée";
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = request;
      textArea.setAttribute("readonly", "");
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.append(textArea);
      textArea.select();
      const copied = document.execCommand("copy");
      textArea.remove();
      copyButton.textContent = copied ? "Demande copiée" : "Copie impossible — sélectionnez le formulaire pour copier";
    }
  });
  formResult.append(message, copyButton);
});
