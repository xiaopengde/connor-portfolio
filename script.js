const body = document.body;
const navToggle = document.querySelector(".nav-toggle");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const resumeDialog = document.querySelector("#resume-dialog");
const resumeOpeners = [...document.querySelectorAll("[data-open-resume]")];
const resumeCloser = document.querySelector("[data-close-resume]");
const toast = document.querySelector(".toast");

function closeNavigation() {
  body.classList.remove("nav-open");
  navToggle?.setAttribute("aria-expanded", "false");
}

navToggle?.addEventListener("click", () => {
  const willOpen = !body.classList.contains("nav-open");
  body.classList.toggle("nav-open", willOpen);
  navToggle.setAttribute("aria-expanded", String(willOpen));
});

navLinks.forEach((link) => link.addEventListener("click", closeNavigation));

function openResume() {
  closeNavigation();
  if (!resumeDialog?.open) {
    resumeDialog?.showModal();
    body.classList.add("modal-open");
  }
}

function closeResume() {
  resumeDialog?.close();
}

resumeOpeners.forEach((button) => button.addEventListener("click", openResume));
resumeCloser?.addEventListener("click", closeResume);

resumeDialog?.addEventListener("close", () => {
  body.classList.remove("modal-open");
});

resumeDialog?.addEventListener("click", (event) => {
  const bounds = resumeDialog.getBoundingClientRect();
  const isBackdrop =
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom;

  if (isBackdrop) closeResume();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && body.classList.contains("nav-open")) {
    closeNavigation();
  }
});

const experienceToggles = [...document.querySelectorAll("[data-experience-toggle]")];

experienceToggles.forEach((button) => {
  button.addEventListener("click", () => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    if (!panel) return;

    const willOpen = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(willOpen));
    panel.hidden = !willOpen;

    const label = button.querySelector("span");
    const icon = button.querySelector("i");
    if (label) label.textContent = willOpen ? "收起完整经历" : "展开完整经历";
    if (icon) icon.textContent = willOpen ? "−" : "+";
  });
});

const demoButtons = [...document.querySelectorAll("[data-demo-src]")];
const demoImage = document.querySelector("#notes-demo-image");
const demoCaption = document.querySelector("#notes-demo-caption");

demoButtons.forEach((button) => {
  button.addEventListener("click", () => {
    demoButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    if (demoImage) {
      demoImage.src = button.dataset.demoSrc;
      demoImage.alt = button.dataset.demoAlt;
    }

    if (demoCaption) demoCaption.textContent = button.dataset.demoCaption;
  });
});

let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 1800);
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async (event) => {
    const value = event.currentTarget.dataset.copy;
    if (event.currentTarget.closest(".site-nav")) closeNavigation();
    try {
      await navigator.clipboard.writeText(value);
      showToast(`已复制微信号：${value}`);
    } catch {
      showToast(`微信号：${value}`);
    }
  });
});

if ("IntersectionObserver" in window) {
  const sections = [...document.querySelectorAll("main section[id]")];
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;
      navLinks.forEach((link) => {
        link.toggleAttribute(
          "aria-current",
          link.getAttribute("href") === `#${visible.target.id}`
        );
      });
    },
    { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.2, 0.5] }
  );

  sections.forEach((section) => observer.observe(section));
}
