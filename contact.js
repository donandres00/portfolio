/*
 * Contact form → EmailJS (optional)
 * ------------------------------------------------------------
 * The form works with plain HTML validation ("required" fields).
 * To receive the messages in your inbox, create a free account on
 * https://www.emailjs.com and paste your three keys below.
 * The steps are explained in README.md.
 */
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const status = document.getElementById("form-status");
  const button = form.querySelector("button[type='submit']");
  const texts = {
    sending: form.dataset.sending,
    success: form.dataset.success,
    error: form.dataset.error,
    notReady: form.dataset.notReady,
  };
  const isConfigured = !EMAILJS_PUBLIC_KEY.startsWith("YOUR_") && window.emailjs;

  if (isConfigured) {
    window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  const showStatus = (message, type) => {
    status.textContent = message;
    status.className = "form-status " + (type ? "is-" + type : "");
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    // Anti-spam: bots fill in the hidden field, people don't
    if (form.elements.website && form.elements.website.value) return;

    if (!isConfigured) {
      showStatus(texts.notReady, "error");
      return;
    }

    button.disabled = true;
    showStatus(texts.sending);

    try {
      await window.emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form);
      form.reset();
      showStatus(texts.success, "success");
    } catch (error) {
      showStatus(texts.error, "error");
    } finally {
      button.disabled = false;
    }
  });
});
