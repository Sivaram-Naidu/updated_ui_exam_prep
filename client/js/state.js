// client/js/state.js
export const appState = {
  isLoggedIn: false,
  currentUserEmail: "",
  exam: {
    questions: [],
    currentQuestionIndex: 0,
    userAnswers: [],
    timerInterval: null,
    timeLeft: 1800,
    isExamSubmitted: false,
    selectedSubjectFile: "",
    examDuration: 1800,
  },
};
export function setUser(email) {
  appState.isLoggedIn = true;
  appState.currentUserEmail = email;
}
export function clearUser() {
  appState.isLoggedIn = false;
  appState.currentUserEmail = "";
}
export function resetExamState() {
  clearInterval(appState.exam.timerInterval);
  appState.exam = {
    questions: [],
    currentQuestionIndex: 0,
    userAnswers: [],
    timerInterval: null,
    timeLeft: 1800,
    isExamSubmitted: false,
    selectedSubjectFile: "",
    examDuration: 1800,
  };
  // --- ADD THIS LINE ---
  // Clear the saved exam from session storage
  sessionStorage.removeItem("examInProgress");
}

// --- ADD THIS NEW FUNCTION ---
export function saveExamState() {
  // We stringify the exam state and save it
  sessionStorage.setItem("examInProgress", JSON.stringify(appState.exam));
}

// --- ADD THIS NEW FUNCTION ---
export function loadExamState() {
  const savedExam = sessionStorage.getItem("examInProgress");
  if (savedExam) {
    appState.exam = JSON.parse(savedExam);
    // We must reset the timerInterval, as it can't be saved in JSON
    appState.exam.timerInterval = null;
    return true; // Found and loaded an exam
  }
  return false; // No exam in progress
}
