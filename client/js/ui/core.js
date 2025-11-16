// client/js/ui/core.js
import { elements } from "./dom.js";

// --- View Switching ---
// (No change in this function)
export function showView(viewId) {
  [elements.landingPageView, elements.dashboardView, elements.examView].forEach(
    (view) => {
      if (view) {
        view.classList.toggle("hidden", view.id !== viewId);
      }
    }
  );
  window.scrollTo(0, 0);
}

// --- Auth Modal UI ---
// (No change in these functions)
export function showAuthModal() {
  if (elements.authModal) {
    elements.authModal.classList.remove("hidden");
    setTimeout(() => elements.authModal.classList.add("visible"), 10);
  }
}
export function hideAuthModal() {
  if (elements.authModal) {
    elements.authModal.classList.remove("visible");
    setTimeout(() => {
      elements.authModal.classList.add("hidden");
      showLoginForm();
    }, 300);
  }
}
export function showLoginForm() {
  if (elements.registerForm && elements.loginForm) {
    elements.registerForm.classList.add("hidden");
    elements.loginForm.classList.remove("hidden");
  }
}
export function showRegisterForm() {
  if (elements.loginForm && elements.registerForm) {
    elements.loginForm.classList.add("hidden");
    elements.registerForm.classList.remove("hidden");
  }
}
export function updateUserDisplay(email) {
  if (elements.userEmailDisplay) elements.userEmailDisplay.textContent = email;
}

// --- Theme and Fullscreen UI ---
// (No change in theme functions)
export function applyThemePreference() {
  const savedTheme = localStorage.getItem("theme");
  const isDarkMode = savedTheme === "dark";

  if (isDarkMode) {
    elements.html.classList.add("dark");
  } else {
    elements.html.classList.remove("dark");
  }
  updateThemeIcons(isDarkMode);
}
function updateThemeIcons(isDarkMode) {
  if (elements.sunIcon) elements.sunIcon.classList.toggle("hidden", isDarkMode);
  if (elements.moonIcon)
    elements.moonIcon.classList.toggle("hidden", !isDarkMode);
}
export function toggleDarkMode() {
  elements.html.classList.toggle("dark");
  const isDarkMode = elements.html.classList.contains("dark");
  localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  updateThemeIcons(isDarkMode);
}

// --- ADD THIS NEW FUNCTION ---
export function enterFullScreen() {
  if (!document.fullscreenElement && elements.html.requestFullscreen) {
    elements.html.requestFullscreen().catch((err) => {
      console.error(
        `Error attempting to enable full-screen mode: ${err.message} (${err.name})`
      );
    });
  }
}
// --- END OF ADDITION ---

export function toggleFullScreen() {
  if (!document.fullscreenElement) {
    enterFullScreen(); // Use the new function
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  }
}
export function updateFullScreenIcon() {
  const isFullscreen = !!document.fullscreenElement;
  if (elements.expandIcon)
    elements.expandIcon.classList.toggle("hidden", isFullscreen);
  if (elements.compressIcon)
    elements.compressIcon.classList.toggle("hidden", !isFullscreen);
}

// --- Mobile Menu ---
// (No change in mobile functions)
export function toggleMobileMenu() {
  if (elements.mobileMenu && elements.hamburgerIcon && elements.closeIcon) {
    const isOpen = !elements.mobileMenu.classList.contains("hidden");
    elements.mobileMenu.classList.toggle("hidden");
    elements.hamburgerIcon.classList.toggle("hidden", !isOpen);
    elements.closeIcon.classList.toggle("hidden", isOpen);
  }
}
export function closeMobileMenu() {
  if (elements.mobileMenu && elements.hamburgerIcon && elements.closeIcon) {
    elements.mobileMenu.classList.add("hidden");
    elements.hamburgerIcon.classList.remove("hidden");
    elements.closeIcon.classList.add("hidden");
  }
}
