// client/js/events.js
import { appState } from "./state.js";
import {
  showView,
  showAuthModal,
  hideAuthModal,
  showLoginForm,
  showRegisterForm,
  toggleDarkMode,
  toggleFullScreen,
  updateFullScreenIcon,
  toggleMobileMenu,
  closeMobileMenu,
} from "./ui/core.js";
import { handleLogin, handleLogout, handleRegistration } from "./auth.js";
import {
  startExam,
  handleNext,
  handlePrevious,
  navigateToQuestion,
  retakeExam,
} from "./exam.js";

export function initializeEventListeners() {
  // This listener handles all button clicks
  document.body.addEventListener("click", (e) => {
    const target = e.target.closest("[data-action]");
    if (!target) return;

    const action = target.dataset.action;

    // Close mobile menu if any link inside it is clicked
    if (target.closest('[data-action-group="mobile-menu-links"]')) {
      setTimeout(closeMobileMenu, 100);
    }

    // Don't prevent default for scrolling links
    if (action === "scroll-link") {
      return;
    }

    // Prevent default for all other actions
    if (action !== "toggle-faq") {
      e.preventDefault();
    }

    switch (action) {
      case "toggle-mobile-menu":
        toggleMobileMenu();
        break;
      case "go-to-landing":
        showView("landing-page-view");
        break;
      case "get-started":
        showView("dashboard-view");
        break;
      case "show-auth-modal":
        showAuthModal();
        break;
      case "close-auth-modal":
        hideAuthModal();
        break;
      case "show-register":
        showRegisterForm();
        break;
      case "show-login":
        showLoginForm();
        break;
      case "logout":
        handleLogout();
        break;
      case "start-exam-page":
        appState.exam.selectedSubjectFile = "";
        showView("exam-view");
        const subjectSelect = document.getElementById("subject-select");
        if (subjectSelect) {
          subjectSelect.value = "";
          document.getElementById("start-exam-button").disabled = true;
        }
        break;
      case "go-to-dashboard":
        showView("dashboard-view");
        retakeExam();
        break;
      case "toggle-dark-mode":
        toggleDarkMode();
        break;
      case "toggle-fullscreen":
        toggleFullScreen();
        break;
      case "start-exam":
        startExam();
        break;
      case "next-question":
        handleNext();
        break;
      case "prev-question":
        handlePrevious();
        break;
      case "retake-exam":
        retakeExam();
        break;
      case "nav-to-question":
        navigateToQuestion(parseInt(target.dataset.index, 10));
        break;
      case "toggle-faq":
        toggleFaq(target);
        break;
      case "start-specific-exam":
        const subject = target.dataset.subject;
        if (subject) {
          appState.exam.selectedSubjectFile = subject;
          showView("exam-view");
          const subjectSelectDropdown =
            document.getElementById("subject-select");
          if (subjectSelectDropdown) {
            subjectSelectDropdown.value = subject;
            document.getElementById("start-exam-button").disabled = false;
          }
        }
        break;
    }
  });

  // These listeners are now safely inside the function,
  // so they only run *after* initDomElements() is called.

  const subjectSelect = document.getElementById("subject-select");
  if (subjectSelect) {
    subjectSelect.addEventListener("change", (e) => {
      appState.exam.selectedSubjectFile = e.target.value;
      document.getElementById("start-exam-button").disabled = !e.target.value;
    });
  }

  const timerSelect = document.getElementById("timer-select");
  if (timerSelect) {
    timerSelect.addEventListener("change", (e) => {
      appState.exam.examDuration = parseInt(e.target.value, 10);
    });
  }

  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleLogin(
        e.target.querySelector('input[type="email"]').value,
        e.target.querySelector('input[type="password"]').value
      );
    });
  }

  const registerForm = document.getElementById("register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleRegistration(
        e.target.querySelector('input[type="email"]').value,
        e.target.querySelector('input[type="password"]').value
      );
    });
  }

  document.addEventListener("fullscreenchange", updateFullScreenIcon);
}

function toggleFaq(questionButton) {
  const faqItem = questionButton.closest(".faq-item");
  if (!faqItem) return;
  const isOpen = faqItem.classList.contains("open");
  document.querySelectorAll(".faq-item.open").forEach((openItem) => {
    if (openItem !== faqItem) {
      openItem.classList.remove("open");
      openItem.querySelector(".faq-answer").style.maxHeight = null;
      openItem.querySelector(".faq-icon").style.transform = "rotate(0deg)";
    }
  });
  if (!isOpen) {
    faqItem.classList.add("open");
    const answer = faqItem.querySelector(".faq-answer");
    answer.style.maxHeight = answer.scrollHeight + "px";
    faqItem.querySelector(".faq-icon").style.transform = "rotate(45deg)";
  } else {
    faqItem.classList.remove("open");
    const answer = faqItem.querySelector(".faq-answer");
    answer.style.maxHeight = null;
    faqItem.querySelector(".faq-icon").style.transform = "rotate(0deg)";
  }
}
