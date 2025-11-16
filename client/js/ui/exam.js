// client/js/ui/exam.js
import { elements } from "./dom.js";
import { appState } from "../state.js";

// --- Dashboard & Exam Selection UI (Unchanged) ---
export function renderDashboard(examTree) {
  if (elements.dashboardExamGrid) {
    elements.dashboardExamGrid.innerHTML = Object.keys(examTree)
      .map((key) => {
        const exam = examTree[key];
        return `<div class="dashboard-exam-card" data-action="select-exam-category" data-key="${key}"><h3>${exam.title}</h3><p>${exam.description}</p></div>`;
      })
      .join("");
  }
}
export function renderExamSelection(title, categories) {
  if (elements.selectionTitle) {
    elements.selectionTitle.textContent = title;
  }
  if (elements.selectionGrid) {
    elements.selectionGrid.innerHTML = Object.keys(categories)
      .map((key) => {
        const category = categories[key];
        return `<div class="exam-category-item" data-action="select-exam-category" data-key="${key}"><h3>${category.title}</h3></div>`;
      })
      .join("");
  }
  if (elements.examSelectionContainer) {
    elements.examSelectionContainer.classList.remove("hidden");
  }
  if (elements.examInProgressSection) {
    elements.examInProgressSection.classList.add("hidden");
  }
  if (elements.resultsSection) {
    elements.resultsSection.classList.add("hidden");
  }
}
export function showExamInProgress() {
  if (elements.examSelectionContainer) {
    elements.examSelectionContainer.classList.add("hidden");
  }
  if (elements.examInProgressSection) {
    elements.examInProgressSection.classList.remove("hidden");
  }
  if (elements.resultsSection) {
    elements.resultsSection.classList.add("hidden");
  }
}
export function resetExamUI() {
  if (elements.examSelectionContainer) {
    elements.examSelectionContainer.classList.remove("hidden");
  }
  if (elements.examInProgressSection) {
    elements.examInProgressSection.classList.add("hidden");
  }
  if (elements.resultsSection) {
    elements.resultsSection.classList.add("hidden");
  }

  if (elements.examSelectionContainer) {
    const subjectSelect =
      elements.examSelectionContainer.querySelector("#subject-select");
    if (subjectSelect) {
      subjectSelect.value = "";
    }
  }

  const startButton = document.getElementById("start-exam-button");
  if (startButton) {
    startButton.disabled = true;
  }
}

// --- Exam In-Progress UI ---

// UPDATED: Option text is 'text-base', radio is 'w-4 h-4'
export function renderQuestion() {
  const { questions, currentQuestionIndex, userAnswers } = appState.exam;
  if (questions.length === 0) return;

  const question = questions[currentQuestionIndex];
  elements.questionText.textContent = question.question;
  elements.currentQuestionNumberSpan.textContent = currentQuestionIndex + 1;
  elements.totalQuestionsSpan.textContent = questions.length;

  elements.optionsContainer.innerHTML = question.options
    .map((option, index) => {
      const optionId = `q${currentQuestionIndex}-option${index}`;
      const isChecked = userAnswers[currentQuestionIndex] === option;

      const baseClasses =
        "flex items-center w-full p-4 rounded-lg border-2 cursor-pointer transition-colors";
      const stateClasses = isChecked
        ? "bg-blue-50 dark:bg-blue-900 border-blue-500" // Selected state
        : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"; // Default state

      return `
            <div class="${baseClasses} ${stateClasses}" onclick="document.getElementById('${optionId}').click()">
                <input 
                    type="radio" 
                    id="${optionId}" 
                    name="question-${currentQuestionIndex}" 
                    value="${option.replace(/"/g, "&quot;")}" 
                    class="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:focus:ring-blue-600 mr-4"
                    ${isChecked ? "checked" : ""} 
                    onchange="window.examApp.saveCurrentAnswer()">
                <label 
                    for="${optionId}" 
                    class="text-base text-gray-700 dark:text-gray-200 flex-grow cursor-pointer">
                    ${String.fromCharCode(65 + index)}. ${option}
                </label>
            </div>`;
    })
    .join("");

  updateNavigationButtons();
  updateQuestionNavGrid();
}

// UPDATED: Now updates *both* sets of buttons
export function updateNavigationButtons() {
  const { currentQuestionIndex, questions } = appState.exam;

  // Find all previous and next buttons
  const prevButtons = document.querySelectorAll(
    '[data-action="prev-question"]'
  );
  const nextButtons = document.querySelectorAll(
    '[data-action="next-question"]'
  );

  prevButtons.forEach((button) => {
    button.disabled = currentQuestionIndex === 0;
  });

  nextButtons.forEach((button) => {
    const isLastQuestion = currentQuestionIndex === questions.length - 1;
    button.textContent = isLastQuestion ? "Submit Exam" : "Next";
    button.classList.toggle("bg-blue-600", !isLastQuestion);
    button.classList.toggle("hover:bg-blue-700", !isLastQuestion);
    button.classList.toggle("bg-purple-600", isLastQuestion);
    button.classList.toggle("hover:bg-purple-700", isLastQuestion);
  });
}

// UPDATED: Button size is 'w-8 h-8', text is 'text-sm'
export function generateQuestionNavGrid() {
  if (!elements.questionNavGrid) return;
  elements.questionNavGrid.innerHTML = appState.exam.questions
    .map(
      (_, index) =>
        `<button class="w-8 h-8 flex items-center justify-center rounded-lg font-medium text-sm transition duration-200 shadow-sm" data-action="nav-to-question" data-index="${index}">${
          index + 1
        }</button>`
    )
    .join("");
}

// UPDATED: Button size is 'w-8 h-8', text is 'text-sm'
export function updateQuestionNavGrid() {
  if (!elements.questionNavGrid) return;
  const { currentQuestionIndex, userAnswers } = appState.exam;
  Array.from(elements.questionNavGrid.children).forEach((button, i) => {
    button.className =
      "w-8 h-8 flex items-center justify-center rounded-lg font-medium text-sm transition duration-200 shadow-sm";
    if (i === currentQuestionIndex) {
      button.classList.add(
        "bg-blue-600",
        "text-white",
        "ring-2",
        "ring-blue-800"
      );
    } else if (userAnswers[i] !== null) {
      button.classList.add("bg-gray-400", "text-white", "dark:bg-gray-500");
    } else {
      button.classList.add(
        "bg-gray-100",
        "text-gray-700",
        "dark:bg-gray-700",
        "dark:text-gray-200",
        "border",
        "border-gray-300",
        "dark:border-gray-600"
      );
    }
  });
}
export function updateTimerDisplay() {
  if (!elements.timerDisplay) return;
  const minutes = Math.floor(appState.exam.timeLeft / 60);
  const seconds = appState.exam.timeLeft % 60;
  elements.timerDisplay.textContent = `${String(minutes).padStart(
    2,
    "0"
  )}:${String(seconds).padStart(2, "0")}`;
}

// --- Results UI (Unchanged) ---
export function renderResults() {
  if (
    !elements.scoreDisplay ||
    !elements.answersBreakdown ||
    !elements.examInProgressSection ||
    !elements.resultsSection
  )
    return;

  if (elements.scoreMessage) {
    elements.scoreMessage.textContent = "";
  }

  const { questions, userAnswers } = appState.exam;
  let score = 0;

  const breakdownHTML = questions
    .map((q, i) => {
      const isCorrect = userAnswers[i] === q.correctAnswer;
      if (isCorrect) score++;

      const baseClasses = "p-4 rounded-lg shadow-sm border-l-4";
      const lightClasses = isCorrect
        ? "bg-green-50 border-green-500"
        : "bg-red-50 border-red-500";
      const darkClasses = isCorrect
        ? "dark:bg-gray-700 dark:border-green-600"
        : "dark:bg-gray-700 dark:border-red-600";
      const yourAnswerClasses = isCorrect
        ? "text-gray-700 dark:text-gray-300"
        : "text-red-600 dark:text-red-400";

      return `
            <div class="${baseClasses} ${lightClasses} ${darkClasses}">
                <p class="font-semibold text-gray-900 dark:text-white text-lg mb-1">Q${
                  i + 1
                }: ${q.question}</p>
                <p class="text-gray-600 dark:text-gray-400">Your Answer: 
                    <span class="${yourAnswerClasses} font-medium">${
        userAnswers[i] || "Not Answered"
      }</span>
                </p>
                <p class="text-gray-600 dark:text-gray-400">Correct Answer: 
                    <span class="text-green-600 dark:text-green-400 font-medium">${
                      q.correctAnswer
                    }</span>
                </p>
            </div>`;
    })
    .join("");

  const percentage = (score / questions.length) * 100;
  if (percentage > 40 && elements.scoreMessage) {
    elements.scoreMessage.textContent = "Great job! Keep up the good work.";
  } else if (elements.scoreMessage) {
    elements.scoreMessage.textContent = "Keep practicing!";
  }

  elements.scoreDisplay.innerHTML = `You scored <span class="font-bold text-gray-900 dark:text-white">${score}</span> out of <span class="font-bold text-gray-900 dark:text-white">${questions.length}</span>!`;

  elements.answersBreakdown.innerHTML = breakdownHTML;
  elements.examInProgressSection.classList.add("hidden");
  elements.resultsSection.classList.remove("hidden");
}
