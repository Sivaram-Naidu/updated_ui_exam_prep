// client/js/main.js
import { loadAppShell } from "./loader.js";
import { initDomElements } from "./ui/dom.js";
import { initializeEventListeners } from "./events.js";
import { applyThemePreference, showView } from "./ui/core.js";
import { setupScrollAnimations, loadDynamicContent } from "./ui/landing.js";
import { loadExamState } from "./state.js"; // <-- 1. Import loadExamState
import { resumeExam } from "./exam.js"; // <-- 2. Import resumeExam

/**
 * Main application entry point
 */
async function main() {
  // 1. Wait for all HTML components to be fetched and injected
  await loadAppShell();

  // 2. NOW that HTML exists, find all the elements
  initDomElements();

  // 3. Apply theme *before* showing anything
  applyThemePreference();

  // 4. Try to load an exam from the session
  const isExamResumed = loadExamState();

  // 5. Initialize all event listeners
  initializeEventListeners();

  // 6. Decide which view to show
  if (isExamResumed) {
    // An exam is in progress! Show the exam view and resume.
    showView("exam-view");
    resumeExam();
  } else {
    // No exam, show the normal landing page.
    showView("landing-page-view");
    setupScrollAnimations();
    loadDynamicContent();
  }
}

// Start the application once the DOM (the initial empty page) is ready.
document.addEventListener("DOMContentLoaded", main);
