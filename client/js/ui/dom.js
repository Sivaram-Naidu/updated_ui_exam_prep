// client/js/ui/dom.js

export const elements = {};

export function initDomElements() {
  elements.html = document.documentElement;
  elements.landingPageView = document.getElementById("landing-page-view");
  elements.dashboardView = document.getElementById("dashboard-view");
  elements.examView = document.getElementById("exam-view");
  elements.authModal = document.getElementById("auth-modal");
  elements.loginForm = document.getElementById("login-form");
  elements.registerForm = document.getElementById("register-form");
  elements.userEmailDisplay = document.getElementById("user-email-display");
  elements.featuresContainer = document.getElementById("features-container");
  elements.testimonialsContainer = document.getElementById(
    "testimonials-container"
  );
  elements.faqAccordion = document.getElementById("faq-accordion");
  elements.visitorStats = document.getElementById("visitor-stats");
  elements.totalVisits = document.getElementById("total-visits");
  elements.uniqueUsers = document.getElementById("unique-users");
  elements.dashboardExamGrid = document.getElementById("dashboard-exam-grid");
  elements.examSelectionContainer = document.getElementById(
    "subject-selection-section"
  );
  elements.selectionTitle = document.getElementById("selection-title");
  elements.selectionGrid = document.getElementById("selection-grid");
  elements.examInProgressSection = document.getElementById(
    "exam-in-progress-section"
  );
  elements.resultsSection = document.getElementById("results-section");
  elements.questionText = document.getElementById("question-text");
  elements.optionsContainer = document.getElementById("options-container");
  elements.timerDisplay = document.getElementById("timer");
  elements.currentQuestionNumberSpan = document.getElementById(
    "current-question-number"
  );
  elements.totalQuestionsSpan = document.getElementById("total-questions");
  elements.questionNavGrid = document.getElementById("question-nav-grid");
  elements.nextButton = document.getElementById("next-button");
  elements.prevButton = document.querySelector('[data-action="prev-question"]');
  elements.scoreDisplay = document.getElementById("score-display");

  // --- ADD THIS LINE ---
  elements.scoreMessage = document.getElementById("score-message");
  // --- END OF ADDITION ---

  elements.answersBreakdown = document.getElementById("answers-breakdown");
  elements.sunIcon = document.getElementById("sun-icon");
  elements.moonIcon = document.getElementById("moon-icon");
  elements.expandIcon = document.getElementById("expand-icon");
  elements.compressIcon = document.getElementById("compress-icon");
  elements.mobileMenu = document.getElementById("mobile-menu");
  elements.hamburgerIcon = document.getElementById("hamburger-icon");
  elements.closeIcon = document.getElementById("close-icon");
}
