const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");
const enquiryForm = document.querySelector("#enquiry-form");
const formStatus = document.querySelector(".form-status");
const quoteForm = document.querySelector("#quote-form");
const quoteStatus = document.querySelector(".quote-status");
const gstinCopyButton = document.querySelector(".copy-gstin-button");
const gstinCopyStatus = document.querySelector(".gstin-copy-status");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute(
    "aria-label",
    isExpanded ? "Open navigation menu" : "Close navigation menu"
  );
  primaryNavigation.classList.toggle("is-open", !isExpanded);
});

primaryNavigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    primaryNavigation.classList.remove("is-open");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    primaryNavigation.classList.remove("is-open");
    menuToggle.focus();
  }
});

gstinCopyButton.addEventListener("click", async () => {
  const gstin = document.querySelector(".contact-gstin strong").textContent;

  if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
    gstinCopyStatus.textContent =
      "Clipboard access is unavailable. Select and copy the GSTIN manually.";
    return;
  }

  try {
    await navigator.clipboard.writeText(gstin);
    gstinCopyStatus.textContent = "GSTIN copied to clipboard.";
  } catch {
    gstinCopyStatus.textContent =
      "Could not copy GSTIN. Select and copy the number manually.";
  }
});

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const enquiryDetails = new FormData(enquiryForm);
  const message = [
    "Hello Dhanlaxmi Cargo, I would like to enquire about a shipment.",
    "",
    `Name: ${enquiryDetails.get("name")}`,
    `Mobile: ${enquiryDetails.get("phone")}`,
    `Pickup: ${enquiryDetails.get("pickup")}`,
    `Delivery: ${enquiryDetails.get("delivery")}`,
    `Cargo: ${enquiryDetails.get("cargo")}`
  ].join("\n");
  const whatsappUrl = `https://wa.me/917757008610?text=${encodeURIComponent(message)}`;

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  formStatus.textContent =
    "Your enquiry is ready in WhatsApp. Review the details and tap Send to submit it.";
});

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const quoteDetails = new FormData(quoteForm);
  const cargoDetails = `${quoteDetails.get("cargoType")}, approx. ${quoteDetails.get("weight")} tonnes`;

  enquiryForm.querySelector('[name="pickup"]').value = quoteDetails.get("pickup");
  enquiryForm.querySelector('[name="delivery"]').value = quoteDetails.get("delivery");
  enquiryForm.querySelector('[name="cargo"]').value = cargoDetails;
  quoteStatus.textContent =
    "Route and cargo added below. Add your name and mobile number to continue your enquiry.";

  document.querySelector(".contact-section").scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth"
  });
  enquiryForm.querySelector('[name="name"]').focus({ preventScroll: true });
});

const routeButtons = document.querySelectorAll(".route-button");
const routePaths = document.querySelectorAll(".route-path");

routeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedRoute = button.dataset.routeId;

    routeButtons.forEach((routeButton) => {
      const isSelected = routeButton === button;
      routeButton.classList.toggle("is-active", isSelected);
      routeButton.setAttribute("aria-pressed", String(isSelected));
    });

    routePaths.forEach((routePath) => {
      routePath.classList.toggle(
        "is-active",
        routePath.dataset.mapRoute === selectedRoute
      );
    });
  });
});

const revealElements = document.querySelectorAll(
  ".section-heading, .section-copy, .service-card, .capacity-copy, .capacity-image, .process-step, .faq-item, .contact-intro, .enquiry-form, .stat, .quote-card, .routes-copy, .route-map, .route-button"
);

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element, index) => {
    element.classList.add("js-reveal");
    if (element.classList.contains("service-card") || element.classList.contains("process-step")) {
      element.style.transitionDelay = `${(index % 3) * 80}ms`;
    }
    revealObserver.observe(element);
  });
}
