// client/js/exam.js
import { appState, resetExamState, saveExamState } from "./state.js";
// --- UPDATED IMPORT ---
import { showView, enterFullScreen } from "./ui/core.js";
import {
  renderQuestion,
  generateQuestionNavGrid,
  updateTimerDisplay,
  renderResults,
  resetExamUI,
  renderExamSelection,
  showExamInProgress,
} from "./ui/exam.js";

const API_BASE_URL = "/api";

async function fetchQuestions(subject) {
  try {
    const response = await fetch(`${API_BASE_URL}/questions/${subject}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Could not fetch questions:", error);
    return null;
  }
}

export async function startExam() {
  const { selectedSubjectFile, examDuration } = appState.exam;
  if (!selectedSubjectFile) return;
  await fetchAndBegin(selectedSubjectFile, examDuration);
}

async function fetchAndBegin(subject, duration) {
  // --- ADD THIS LINE ---
  enterFullScreen(); // Request fullscreen when exam starts
  // --- END OF ADDITION ---

  const questions = await fetchQuestions(subject);
  if (!questions || questions.length === 0) {
    alert(
      "Failed to load exam questions or subject is empty. Please try another."
    );
    return;
  }
  appState.exam.questions = questions;
  appState.exam.userAnswers = Array(questions.length).fill(null);
  appState.exam.timeLeft = duration;

  showExamInProgress();
  generateQuestionNavGrid();
  renderQuestion();
  startTimer();

  saveExamState();
}

export function resumeExam() {
  showExamInProgress();
  generateQuestionNavGrid();
  renderQuestion();
  startTimer();
}

function startTimer() {
  clearInterval(appState.exam.timerInterval);
  updateTimerDisplay();

  appState.exam.timerInterval = setInterval(() => {
    appState.exam.timeLeft--;
    updateTimerDisplay();
    saveExamState();

    if (appState.exam.timeLeft <= 0) {
      submitExam();
    }
  }, 1000);
}

export function submitExam() {
  if (appState.exam.isExamSubmitted) return;

  clearInterval(appState.exam.timerInterval);
  sessionStorage.removeItem("examInProgress");
  appState.exam.isExamSubmitted = true;

  renderResults();
}

export function handleNext() {
  if (appState.exam.currentQuestionIndex < appState.exam.questions.length - 1) {
    appState.exam.currentQuestionIndex++;
    renderQuestion();
    saveExamState();
  } else {
    submitExam();
  }
}

export function handlePrevious() {
  if (appState.exam.currentQuestionIndex > 0) {
    appState.exam.currentQuestionIndex--;
    renderQuestion();
    saveExamState();
  }
}

export function navigateToQuestion(index) {
  appState.exam.currentQuestionIndex = index;
  renderQuestion();
  saveExamState();
}

export function saveCurrentAnswer() {
  const selectedOption = document.querySelector(
    `input[name="question-${appState.exam.currentQuestionIndex}"]:checked`
  );
  appState.exam.userAnswers[appState.exam.currentQuestionIndex] = selectedOption
    ? selectedOption.value
    : null;

  renderQuestion();
  saveExamState();
}

window.examApp = { saveCurrentAnswer };

export function retakeExam() {
  resetExamState();
  resetExamUI();
}
