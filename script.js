const STORAGE_KEYS = {
  candidate: "apicet_candidate",
  exam: "apicet_exam_state",
  analysis: "apicet_analysis"
};

const STATE_CITY_MAP = {
  "Andhra Pradesh": ["Amaravati", "Visakhapatnam", "Vijayawada", "Guntur", "Kurnool", "Tirupati"],
  Arunachal_Pradesh: ["Itanagar", "Tawang", "Ziro", "Pasighat"],
  Assam: ["Guwahati", "Dibrugarh", "Silchar", "Jorhat"],
  Bihar: ["Patna", "Gaya", "Muzaffarpur", "Bhagalpur"],
  Chhattisgarh: ["Raipur", "Bilaspur", "Durg", "Korba"],
  Goa: ["Panaji", "Margao", "Vasco da Gama", "Mapusa"],
  Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
  Haryana: ["Gurugram", "Faridabad", "Panipat", "Ambala"],
  Himachal_Pradesh: ["Shimla", "Mandi", "Dharamshala", "Solan"],
  Jharkhand: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro"],
  Karnataka: ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Belagavi", "Shivamogga"],
  Kerala: ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur"],
  Madhya_Pradesh: ["Bhopal", "Indore", "Jabalpur", "Gwalior"],
  Maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad"],
  Odisha: ["Bhubaneswar", "Cuttack", "Rourkela", "Sambalpur"],
  Punjab: ["Chandigarh", "Ludhiana", "Amritsar", "Jalandhar"],
  Rajasthan: ["Jaipur", "Jodhpur", "Udaipur", "Kota"],
  Tamil_Nadu: ["Chennai", "Coimbatore", "Madurai", "Salem", "Tiruchirappalli"],
  Telangana: ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar", "Khammam"],
  Uttar_Pradesh: ["Lucknow", "Kanpur", "Noida", "Varanasi", "Prayagraj"],
  Uttarakhand: ["Dehradun", "Haridwar", "Haldwani", "Roorkee"],
  West_Bengal: ["Kolkata", "Howrah", "Durgapur", "Siliguri"]
};

const EXAM_DURATION_SECONDS = 150 * 60;

const SECTION_BLUEPRINTS = [
  {
    section: "Analytical Ability",
    total: 75,
    templates: [

{
  text: (n) => `Question ${n}: What is the value of the integer x? (I) x is a prime number between 20 and 30. (II) When x is divided by 3, the remainder is 2.`,
  options: () => [
    "Statements (I) and (II) together are sufficient, but neither statement alone is sufficient.",
    "Statements (I) and (II) together are not sufficient.",
    "Statement (I) alone is sufficient.",
    "Statement (II) alone is sufficient."
  ],
  answer: 1
},

{
  text: (n) => `Question ${n}: Is the average of a, b, and c equal to b?`,
  options: () => [
    "Each statement alone is sufficient.",
    "Statement (I) alone is sufficient, but (II) is not.",
    "Statement (II) alone is sufficient, but (I) is not.",
    "Statements (I) and (II) together are not sufficient."
  ],
  answer: 0
},

{
  text: (n) => `Question ${n}: What is the area of the rectangle ABCD?`,
  options: () => [
    "Statements (I) and (II) together are not sufficient.",
    "Statement (I) alone is sufficient.",
    "Statement (II) alone is sufficient.",
    "Statements (I) and (II) together are not sufficient."
  ],
  answer: 3
},

{
  text: (n) => `Question ${n}: Is xy > 0? (I) x + y > 0 (II) x − y < 0`,
  options: () => [
    "Statement (II) alone is sufficient.",
    "Statements (I) and (II) together are sufficient.",
    "Statements (I) and (II) together are not sufficient.",
    "Statement (I) alone is sufficient."
  ],
  answer: 2
},

{
  text: (n) => `Question ${n}: How many students passed the exam?`,
  options: () => [
    "Statement (II) alone is sufficient.",
    "Statement (I) alone is sufficient.",
    "Statements (I) and (II) together are sufficient.",
    "Each statement alone is sufficient."
  ],
  answer: 2
},

{
  text: (n) => `Question ${n}: Is n an even integer?`,
  options: () => [
    "Statement (I) alone is sufficient, but (II) is not.",
    "Each statement alone is sufficient.",
    "Statements (I) and (II) together are not sufficient.",
    "Statement (II) alone is sufficient, but (I) is not."
  ],
  answer: 1
},

{
  text: (n) => `Question ${n}: Find the next number in the series: 4, 9, 16, 25, 36, ?`,
  options: () => ["64", "50", "48", "49"],
  answer: 3
},

{
  text: (n) => `Question ${n}: What is the next term in the series: 10, 18, 28, 40, 54, ?`,
  options: () => ["70", "64", "72", "68"],
  answer: 0
},

{
  text: (n) => `Question ${n}: Complete the letter series: BDF, HJL, NPR, ?`,
  options: () => ["TUV", "UWZ", "TVX", "TVW"],
  answer: 2
},

{
  text: (n) => `Question ${n}: Find the next term: 2, 5, 11, 23, 47, ?`,
  options: () => ["93", "95", "94", "91"],
  answer: 1
},

{
  text: (n) => `Question ${n}: What is the next number in the series: 1, 3, 7, 15, 31, 63, ?`,
  options: () => ["127", "126", "129", "125"],
  answer: 0
},

{
  text: (n) => `Question ${n}: A company's profits (table based question)`,
  options: () => ["55 million", "60 million", "65 million", "62 million"],
  answer: 3
},

{
  text: (n) => `Question ${n}: In a school, ratio of boys to girls is 5:3, total girls = 240. Total students?`,
  options: () => ["480", "800", "640", "400"],
  answer: 2
},

{
  text: (n) => `Question ${n}: Coding: 'TRAIN' → 'WUDLQ'. What is 'BUSES'?`,
  options: () => ["EXVGU", "EXVHV", "FYWJW", "DWUHT"],
  answer: 1
},

{
  text: (n) => `Question ${n}: If today is Wednesday, what day after 63 days?`,
  options: () => ["Thursday", "Friday", "Wednesday", "Tuesday"],
  answer: 2
}

]
  },
  {
    section: "Mathematical Ability",
    total: 75,
    templates: [
      {
        text: (n) => `Question ${n}: A train can travel 50 percent faster than a car. Both cover the same distance and arrive together. Find the speed of the car.`,
        options: () => ["90 kmph", "100 kmph", "110 kmph", "120 kmph"],
        answer: 3
      },
      {
        text: (n) => `Question ${n}: If the ratio of boys to girls is 3:2 and there are 40 students, how many girls are there?`,
        options: () => ["12", "16", "20", "24"],
        answer: 1
      },
      {
        text: (n) => `Question ${n}: The average of five numbers is 30. If four numbers are 24, 26, 28 and 32, find the fifth number.`,
        options: () => ["36", "38", "40", "42"],
        answer: 2
      }
    ]
  },
  {
    section: "Communication Ability",
    total: 50,
    templates: [
      {
        text: (n) => `Question ${n}: Choose the option that is closest in meaning to the underlined word in the sentence.`,
        options: () => [
          "A long explanation with no summary",
          "A short and clear description",
          "A technical error in writing",
          "A strict official punishment"
        ],
        answer: 1
      },
      {
        text: (n) => `Question ${n}: Pick the correctly written sentence.`,
        options: () => [
          "The team have completed it's work.",
          "The team has completed its work.",
          "The team has completed it's work.",
          "The team have completed its work."
        ],
        answer: 1
      },
      {
        text: (n) => `Question ${n}: Fill in the blank with the most suitable word: The speaker's ideas were clear, concise and _____.`,
        options: () => ["confused", "coherent", "hesitant", "silent"],
        answer: 1
      }
    ]
  }
];

function buildQuestionBank() {
  const questions = [];
  let id = 1;

  SECTION_BLUEPRINTS.forEach((blueprint) => {
    for (let i = 0; i < blueprint.total; i += 1) {
      const template = blueprint.templates[i % blueprint.templates.length];
      questions.push({
        id,
        section: blueprint.section,
        text: template.text(id, i + 1),
        options: template.options(id, i + 1),
        answer: template.answer
      });
      id += 1;
    }
  });

  return questions;
}

const QUESTION_BANK = buildQuestionBank();

const SECTIONS = [...new Set(QUESTION_BANK.map((question) => question.section))];

function $(selector) {
  return document.querySelector(selector);
}

const API_BASE =
  window.location.protocol === "file:"
    ? "http://127.0.0.1:3000"
    : "";

async function apiFetch(url, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE}${url}`, {
      credentials: API_BASE ? "include" : "same-origin",
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {})
      },
      ...options
    });
  } catch (_error) {
    throw new Error("Unable to connect to the backend. Start the server and open the project from http://127.0.0.1:3000.");
  }

  let data = null;
  try {
    data = await response.json();
  } catch (_error) {
    data = null;
  }

  if (!response.ok) {
    throw new Error(data?.message || "Request failed.");
  }

  return data;
}

function getCandidate() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.candidate) || "null");
}

function setCandidate(candidate) {
  localStorage.setItem(STORAGE_KEYS.candidate, JSON.stringify(candidate));
}

function getDefaultExamState() {
  return {
    currentQuestionId: QUESTION_BANK[0].id,
    currentSection: SECTIONS[0],
    remainingSeconds: EXAM_DURATION_SECONDS,
    startedAt: Date.now(),
    answers: QUESTION_BANK.reduce((acc, question) => {
      acc[question.id] = {
        selectedOption: null,
        status: "not-visited",
        visited: false
      };
      return acc;
    }, {})
  };
}

function getExamState() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.exam) || "null");
}

function setExamState(state) {
  localStorage.setItem(STORAGE_KEYS.exam, JSON.stringify(state));
}

function getAnalysis() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.analysis) || "null");
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function populateStates() {
  const stateSelect = $("#state");
  const citySelect = $("#city");
  if (!stateSelect || !citySelect) return;

  citySelect.disabled = true;

  Object.keys(STATE_CITY_MAP).forEach((state) => {
    const option = document.createElement("option");
    option.value = state;
    option.textContent = state.replaceAll("_", " ");
    stateSelect.appendChild(option);
  });

  stateSelect.addEventListener("change", () => {
    citySelect.innerHTML = '<option value="">Select City</option>';
    const cities = STATE_CITY_MAP[stateSelect.value] || [];
    citySelect.disabled = cities.length === 0;
    cities.forEach((city) => {
      const option = document.createElement("option");
      option.value = city;
      option.textContent = city;
      citySelect.appendChild(option);
    });
  });
}

function setAuthMode(mode) {
  const subtitle = $("#authSubtitle");
  const submitButton = $("#submitAuthBtn");
  const registerOnlyFields = document.querySelectorAll(".register-only");
  const authTabs = document.querySelectorAll(".auth-tab");

  document.body.dataset.authMode = mode;

  authTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.authMode === mode);
  });

  registerOnlyFields.forEach((field) => {
    field.classList.toggle("hidden", mode === "login");
    field.querySelectorAll("input, select").forEach((input) => {
      if (mode === "login") {
        input.dataset.wasRequired = input.required ? "true" : "false";
        input.required = false;
      } else if (input.dataset.wasRequired === "true" || input.hasAttribute("required")) {
        input.required = true;
      }
    });
  });

  if (subtitle) {
    subtitle.textContent =
      mode === "login"
        ? "Login with your registered email and password."
        : "Create your account to start the mock test.";
  }

  if (submitButton) {
    submitButton.textContent = mode === "login" ? "Login to Continue" : "Start Test Now";
  }
}

function showFormMessage(message, type = "error") {
  const formMessage = $("#formMessage");
  if (!formMessage) return;
  formMessage.textContent = message;
  formMessage.classList.toggle("success", type === "success");
}

async function syncSessionCandidate() {
  try {
    const data = await apiFetch("/api/auth/session", { method: "GET" });
    setCandidate(data.user);
    return data.user;
  } catch (_error) {
    return null;
  }
}

function handleLoginPage() {
  const form = $("#loginForm");
  if (!form) return;

  populateStates();
  setAuthMode("register");

  if (window.location.protocol === "file:") {
    showFormMessage("Open this project from http://127.0.0.1:3000 after starting the server, otherwise registration will not work.");
  }

  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      showFormMessage("");
      setAuthMode(tab.dataset.authMode);
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    const mode = document.body.dataset.authMode || "register";

    showFormMessage("");

    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const requestBody =
        mode === "login"
          ? { email: payload.email, password: payload.password }
          : payload;
      const data = await apiFetch(endpoint, {
        method: "POST",
        body: JSON.stringify(requestBody)
      });

      setCandidate(data.user);
      setExamState(getDefaultExamState());
      localStorage.removeItem(STORAGE_KEYS.analysis);
      window.location.href = "instructions.html";
    } catch (error) {
      showFormMessage(error.message);
    }
  });
}

function handleInstructionsPage() {
  const button = $("#proceedToTest");
  if (!button) return;

  button.addEventListener("click", async () => {
    const candidate = (await syncSessionCandidate()) || getCandidate();
    if (!candidate) {
      window.location.href = "index.html";
      return;
    }
    window.location.href = "test.html";
  });
}

function getQuestionsBySection(section) {
  return QUESTION_BANK.filter((question) => question.section === section);
}

function updateQuestionStatus(answerState) {
  if (!answerState.visited) return "not-visited";

  if (answerState.status === "review") {
    return answerState.selectedOption !== null
      ? "reviewed-answered"
      : "review";
  }

  if (answerState.selectedOption !== null) return "answered";

  return "not-answered";
}

function goToQuestion(questionId, forceSectionSync = true) {
  const examState = getExamState();
  if (!examState) return;
  const question = QUESTION_BANK.find((item) => item.id === questionId);
  if (!question) return;

  examState.currentQuestionId = questionId;
  if (forceSectionSync) {
    examState.currentSection = question.section;
  }
  examState.answers[questionId].visited = true;
  examState.answers[questionId].status = updateQuestionStatus(examState.answers[questionId]);
  setExamState(examState);
  renderExam();
}

function renderSectionTabs(examState) {
  const tabs = $("#sectionTabs");
  tabs.innerHTML = "";

  SECTIONS.forEach((section) => {
    const button = document.createElement("button");
    button.className = `tab-btn ${section === examState.currentSection ? "active" : ""}`;
    button.textContent = section;
    button.addEventListener("click", () => {
      examState.currentSection = section;
      const firstQuestion = getQuestionsBySection(section)[0];
      examState.currentQuestionId = firstQuestion.id;
      examState.answers[firstQuestion.id].visited = true;
      examState.answers[firstQuestion.id].status = updateQuestionStatus(examState.answers[firstQuestion.id]);
      setExamState(examState);
      renderExam();
    });
    tabs.appendChild(button);
  });
}

function renderQuestion(examState) {
  const question = QUESTION_BANK.find((item) => item.id === examState.currentQuestionId);
  const answerState = examState.answers[question.id];
  const questionNumber = QUESTION_BANK.findIndex((item) => item.id === question.id) + 1;

  $("#questionHeading").textContent = `Question ${questionNumber}`;
  $("#questionSectionName").textContent = question.section;
  $("#questionText").textContent = question.text;

  const optionsList = $("#optionsList");
  optionsList.innerHTML = "";

  question.options.forEach((optionText, index) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = `option-card ${answerState.selectedOption === index ? "selected" : ""}`;
    option.innerHTML = `
      <span class="option-index">${index + 1}</span>
      <span>${optionText}</span>
    `;
    option.addEventListener("click", () => {
  const latestState = getExamState();

  latestState.answers[question.id].visited = true;
  latestState.answers[question.id].selectedOption = index;
  latestState.answers[question.id].status = updateQuestionStatus(
    latestState.answers[question.id]
  );

  setExamState(latestState);
  renderExam();
});
    optionsList.appendChild(option);
  });
}

function renderPalette(examState) {
  $("#paletteSectionTitle").textContent = `Section : ${examState.currentSection.toUpperCase()}`;
  const palette = $("#questionPalette");
  palette.innerHTML = "";

  const currentSectionQuestions = getQuestionsBySection(examState.currentSection);
  currentSectionQuestions.forEach((question, index) => {
    const answerState = examState.answers[question.id];
    const statusClass = updateQuestionStatus(answerState);
    const button = document.createElement("button");
    button.className = `palette-btn ${statusClass} ${question.id === examState.currentQuestionId ? "current" : ""}`;
    button.textContent = index + 1;
    button.addEventListener("click", () => goToQuestion(question.id));
    palette.appendChild(button);
  });
}

function renderCounts(examState) {
  const counts = {
    answered: 0,
    review: 0,
    "not-visited": 0,
    "not-answered": 0,
    "reviewed-answered": 0
  };

  QUESTION_BANK.forEach((question) => {
    const status = updateQuestionStatus(examState.answers[question.id]);
    counts[status] += 1;
  });

  $("#answeredCount").textContent = counts.answered;
  $("#reviewCount").textContent = counts.review;
  $("#notVisitedCount").textContent = counts["not-visited"];
  $("#notAnsweredCount").textContent = counts["not-answered"];
  $("#reviewedAnsweredCount").textContent = counts["reviewed-answered"];
}

function syncCandidateInfo() {
  const candidate = getCandidate();
  if (!candidate) return;

  const initials = candidate.name
    .split(" ")
    .map((item) => item[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const nameNode = $("#candidateName");
  const emailNode = $("#candidateEmail");
  const initialsNode = $("#profileInitials");

  if (nameNode) nameNode.textContent = candidate.name;
  if (emailNode) emailNode.textContent = candidate.email;
  if (initialsNode) initialsNode.textContent = initials || "A";
}

function getCurrentQuestionIndex() {
  const examState = getExamState();
  return QUESTION_BANK.findIndex((question) => question.id === examState.currentQuestionId);
}

function moveToNextQuestion() {
  const examState = getExamState();
  const currentIndex = getCurrentQuestionIndex();
  const nextQuestion = QUESTION_BANK[currentIndex + 1];

  if (nextQuestion) {
    examState.currentQuestionId = nextQuestion.id;
    examState.currentSection = nextQuestion.section;
    examState.answers[nextQuestion.id].visited = true;
    examState.answers[nextQuestion.id].status = updateQuestionStatus(examState.answers[nextQuestion.id]);
    setExamState(examState);
    renderExam();
  } else {
    openSubmitModal();
  }
}

function updateCurrentQuestionState(mode) {
  const examState = getExamState();
  const q = examState.answers[examState.currentQuestionId];

  q.visited = true;

  if (mode === "save-next") {
    q.status = q.selectedOption !== null ? "answered" : "not-answered";
  }

  if (mode === "review-next") {
    q.status = "review";
  }



  if (mode === "clear") {
    q.selectedOption = null;
    q.status = "not-answered";
  }


  setExamState(examState);
  renderExam();
}

function attachExamActions() {
  $("#saveNextBtn")?.addEventListener("click", () => {
    updateCurrentQuestionState("save-next");
    moveToNextQuestion();
  });

  $("#markReviewBtn")?.addEventListener("click", () => {
    updateCurrentQuestionState("review-next");
    moveToNextQuestion();
  });


  $("#clearBtn")?.addEventListener("click", () => {
    updateCurrentQuestionState("clear");
    renderExam();
  });

  $("#jumpTopBtn")?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  $("#submitTestBtn")?.addEventListener("click", openSubmitModal);
  $("#closeModalBtn")?.addEventListener("click", closeSubmitModal);
  $("#cancelSubmitBtn")?.addEventListener("click", closeSubmitModal);
  $("#confirmSubmitBtn")?.addEventListener("click", finishExam);
}

function openSubmitModal() {
  buildSummaryTable();
  $("#submitModal").classList.remove("hidden");
}

function closeSubmitModal() {
  $("#submitModal").classList.add("hidden");
}

function buildSummaryTable() {
  const examState = getExamState();
  const tbody = $("#summaryTableBody");
  tbody.innerHTML = "";
  const overallCounts = {
    answered: 0,
    "not-answered": 0,
    review: 0,
    "reviewed-answered": 0,
    "not-visited": 0
  };

  QUESTION_BANK.forEach((question) => {
    const status = updateQuestionStatus(examState.answers[question.id]);
    overallCounts[status] += 1;
  });

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>Paper I</td>
    <td>${QUESTION_BANK.length}</td>
    <td>${overallCounts.answered}</td>
    <td>${overallCounts["not-answered"]}</td>
    <td>${overallCounts.review}</td>
    <td>${overallCounts["reviewed-answered"]}</td>
    <td>${overallCounts["not-visited"]}</td>
  `;
  tbody.appendChild(row);
}

function calculateAnalysis() {
  const examState = getExamState();
  const timeTaken = EXAM_DURATION_SECONDS - examState.remainingSeconds;
  const sectionStats = {};
  let correct = 0;
  let incorrect = 0;
  let unattempted = 0;
  let marksScored = 0;

  SECTIONS.forEach((section) => {
    sectionStats[section] = {
      correct: 0,
      incorrect: 0,
      unattempted: 0,
      total: getQuestionsBySection(section).length
    };
  });

  QUESTION_BANK.forEach((question) => {
    const answerState = examState.answers[question.id];
    const section = sectionStats[question.section];

    if (answerState.selectedOption === null) {
      unattempted += 1;
      section.unattempted += 1;
      return;
    }

    if (answerState.selectedOption === question.answer) {
      correct += 1;
      marksScored += 1;
      section.correct += 1;
    } else {
      incorrect += 1;
      section.incorrect += 1;
    }
  });

  const attempted = correct + incorrect;
  const accuracy = attempted === 0 ? 0 : Math.round((correct / attempted) * 100);
  const pace = attempted === 0 ? 0 : Math.round(timeTaken / attempted);

  return {
    candidate: getCandidate(),
    marksScored,
    totalMarks: QUESTION_BANK.length,
    attempted,
    unattempted,
    correct,
    incorrect,
    accuracy,
    pace,
    timeTaken,
    sectionStats
  };
}

function finishExam() {
  const analysis = calculateAnalysis();
  localStorage.setItem(STORAGE_KEYS.analysis, JSON.stringify(analysis));
  apiFetch("/api/attempts", {
    method: "POST",
    body: JSON.stringify(analysis)
  }).catch(() => null).finally(() => {
    closeSubmitModal();
    window.location.href = "analysis.html";
  });
}

function renderExam() {
  const examState = getExamState();
  if (!examState) {
    window.location.href = "index.html";
    return;
  }

  renderSectionTabs(examState);
  renderQuestion(examState);
  renderPalette(examState);
  renderCounts(examState);
  $("#timer").textContent = formatTime(examState.remainingSeconds);
}

function startTimer() {
  const timerElement = $("#timer");
  if (!timerElement) return;

  setInterval(() => {
    const examState = getExamState();
    if (!examState) return;

    if (examState.remainingSeconds <= 0) {
      finishExam();
      return;
    }

    examState.remainingSeconds -= 1;
    setExamState(examState);
    timerElement.textContent = formatTime(examState.remainingSeconds);
  }, 1000);
}

function handleTestPage() {
  if (!$(".test-page")) return;
  syncSessionCandidate().then((candidate) => {
    if (!candidate || !getExamState()) {
      window.location.href = "index.html";
      return;
    }

    syncCandidateInfo();
    const examState = getExamState();
    examState.answers[examState.currentQuestionId].visited = true;
    examState.answers[examState.currentQuestionId].status = updateQuestionStatus(examState.answers[examState.currentQuestionId]);
    setExamState(examState);

    attachExamActions();
    renderExam();
    startTimer();
  });
}

function createStatCard(label, value, icon, accentClass = "") {
  const card = document.createElement("article");
  card.className = `stat-card ${accentClass}`;
  card.innerHTML = `
    <div>
      <strong>${value}</strong>
      <p>${label}</p>
    </div>
    <div class="card-icon">${icon}</div>
  `;
  return card;
}

function createMiniCard(label, value, colorClass) {
  const card = document.createElement("article");
  card.className = `mini-card ${colorClass}`;
  card.innerHTML = `
    <h3>${label}</h3>
    <strong>${value}</strong>
  `;
  return card;
}

function renderAnalysisPage() {
  if (!$(".analysis-page")) return;
  const analysis = getAnalysis();
  if (!analysis) {
    window.location.href = "index.html";
    return;
  }

  $("#analysisCandidate").textContent = `Performance report for ${analysis.candidate.name} (${analysis.candidate.email})`;

  const statsCards = $("#statsCards");
  statsCards.appendChild(createStatCard("Marks Scored", analysis.marksScored, "🎯"));
  statsCards.appendChild(createStatCard("Total Marks", analysis.totalMarks, "◎"));
  statsCards.appendChild(createStatCard("My Pace (Per Question)", `${analysis.pace || 0}s`, "⏱"));

  $("#timeTakenLabel").textContent = formatTime(analysis.timeTaken);
  $("#accuracyLabel").textContent = `${analysis.accuracy}%`;

  const miniCards = $("#miniCards");
  miniCards.appendChild(createMiniCard("Questions Attempted", analysis.attempted, "blue"));
  miniCards.appendChild(createMiniCard("Questions Skipped", analysis.unattempted, "orange"));
  miniCards.appendChild(createMiniCard("Correct Marked", analysis.correct, "green"));
  miniCards.appendChild(createMiniCard("Incorrect Marked", analysis.incorrect, "red"));

  const tbody = $("#subjectTableBody");
  Object.entries(analysis.sectionStats).forEach(([section, stats]) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${section}</td>
      <td>${stats.correct}</td>
      <td>${stats.incorrect}</td>
      <td>${stats.unattempted}</td>
      <td>${stats.total}</td>
    `;
    tbody.appendChild(row);
  });

  const totalRow = document.createElement("tr");
  totalRow.innerHTML = `
    <td>Total</td>
    <td>${analysis.correct}</td>
    <td>${analysis.incorrect}</td>
    <td>${analysis.unattempted}</td>
    <td>${analysis.totalMarks}</td>
  `;
  tbody.appendChild(totalRow);

  drawScoreChart(analysis.sectionStats);
}

function drawScoreChart(sectionStats) {
  const canvas = $("#scoreChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const padding = 60;
  const barWidth = 38;
  const groupGap = 90;
  const chartHeight = height - padding * 2;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "#d9e2ef";
  ctx.lineWidth = 1;

  for (let i = 0; i <= 5; i += 1) {
    const y = padding + (chartHeight / 5) * i;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }

  const sections = Object.entries(sectionStats);
  const maxValue = Math.max(...sections.map(([, stats]) => stats.total), 1);
  let x = padding + 40;

  sections.forEach(([label, stats]) => {
    const values = [
      { key: "correct", color: "#4a86e8", value: stats.correct },
      { key: "incorrect", color: "#e85c4a", value: stats.incorrect },
      { key: "unattempted", color: "#f5b400", value: stats.unattempted }
    ];

    values.forEach((item, index) => {
      const barHeight = (item.value / maxValue) * (chartHeight - 20);
      const barX = x + index * (barWidth + 12);
      const barY = height - padding - barHeight;

      ctx.fillStyle = item.color;
      ctx.fillRect(barX, barY, barWidth, barHeight);
    });

    ctx.fillStyle = "#3e4452";
    ctx.font = "16px Poppins";
    ctx.fillText(label, x - 6, height - padding + 28);
    x += groupGap + barWidth * 3;
  });

  const legend = [
    { label: "Correct", color: "#4a86e8" },
    { label: "Incorrect", color: "#e85c4a" },
    { label: "Unattempted", color: "#f5b400" }
  ];

  legend.forEach((item, index) => {
    const legendX = padding + index * 180;
    const legendY = 26;
    ctx.fillStyle = item.color;
    ctx.fillRect(legendX, legendY, 18, 18);
    ctx.fillStyle = "#2d3340";
    ctx.fillText(item.label, legendX + 28, legendY + 14);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  handleLoginPage();
  handleInstructionsPage();
  handleTestPage();
  renderAnalysisPage();
  syncSessionCandidate();
});
