const RELEASES_URL = "https://github.com/tazlyapp/tazlyapp.github.io/releases/latest";
const RELEASE_API = "https://api.github.com/repos/tazlyapp/tazlyapp.github.io/releases/latest";

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  nav.classList.toggle("is-open", !isOpen);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
  }
});

document.addEventListener("click", (event) => {
  if (!nav.contains(event.target) && !menuButton.contains(event.target)) {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
  }
});

async function connectLatestApk() {
  const buttons = [...document.querySelectorAll(".apk-link")];
  const labels = document.querySelectorAll(".apk-label");
  const statuses = document.querySelectorAll(".apk-status");
  const note = document.querySelector("[data-release-note]");

  try {
    const response = await fetch(RELEASE_API, {
      headers: { Accept: "application/vnd.github+json" },
      cache: "no-store",
    });
    if (!response.ok) throw new Error("No public latest release is available.");
    const release = await response.json();
    const apk = (release.assets || []).find((asset) => asset.name.toLowerCase().endsWith(".apk"));
    if (!apk) throw new Error("The latest release does not contain an APK.");

    buttons.forEach((button) => {
      button.href = apk.browser_download_url;
      button.setAttribute("aria-label", `Download ${apk.name} for Android`);
    });
    labels.forEach((label) => { label.textContent = "Download Android APK"; });
    statuses.forEach((status) => { status.textContent = `${release.name || release.tag_name} · ${apk.name}`; });
    if (note) note.textContent = `Ready to download: ${apk.name}`;
  } catch {
    buttons.forEach((button) => {
      button.href = RELEASES_URL;
      button.setAttribute("aria-label", "Open the latest Tazly GitHub release");
    });
    labels.forEach((label) => { label.textContent = "View Android release"; });
    statuses.forEach((status) => { status.textContent = "See available downloads on GitHub"; });
    if (note) note.textContent = "Open GitHub Releases to see available Android downloads.";
  }
}

connectLatestApk();

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("[data-tilt]").forEach((stage) => {
    stage.addEventListener("pointermove", (event) => {
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      stage.style.setProperty("--pointer-x", `${x * 8}deg`);
      stage.style.setProperty("--pointer-y", `${y * -8}deg`);
      stage.classList.add("is-tilting");
    });
    stage.addEventListener("pointerleave", () => {
      stage.style.removeProperty("--pointer-x");
      stage.style.removeProperty("--pointer-y");
      stage.classList.remove("is-tilting");
    });
  });
}
