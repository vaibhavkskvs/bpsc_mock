const BASE_STORAGE_KEY = "bpsc-prelims-mock-test";
const LANGUAGE_STORAGE_KEY = "bpsc-prelims-language";
const TEST_DURATION_SECONDS = 120 * 60;

const $ = (id) => document.getElementById(id);
const letters = ["A", "B", "C", "D"];

const app = {
  language: localStorage.getItem(LANGUAGE_STORAGE_KEY) || "both",
  testIndex: 0,
  current: 0,
  answers: [],
  marked: [],
  endAt: null,
  submitted: false,
  timerId: null
};

function getTests() {
  return window.BPSC_TESTS || [window.BPSC_TEST];
}

function getTest(index = app.testIndex) {
  return getTests()[index] || getTests()[0];
}

function getStorageKey(index = app.testIndex) {
  return `${BASE_STORAGE_KEY}-${index + 1}`;
}

function init() {
  buildOmrVisual();
  $("languageSelect").value = app.language;
  bindEvents();
  loadAttempt(0);
  renderSeries();
  syncHeroButtons();
}

function buildOmrVisual() {
  const grid = document.querySelector(".bubble-grid");
  for (let i = 0; i < 50; i += 1) {
    grid.appendChild(document.createElement("span"));
  }
}

function bindEvents() {
  $("languageSelect").addEventListener("change", (event) => {
    app.language = event.target.value;
    localStorage.setItem(LANGUAGE_STORAGE_KEY, app.language);
    if ($("examView").classList.contains("active")) renderQuestion();
    if ($("resultView").classList.contains("active")) renderResults();
    renderSeries();
  });

  $("startBtn").addEventListener("click", () => startAttempt(0, false));
  $("resumeBtn").addEventListener("click", () => startAttempt(0, true));
  $("prevBtn").addEventListener("click", previousQuestion);
  $("nextBtn").addEventListener("click", nextQuestion);
  $("clearBtn").addEventListener("click", clearResponse);
  $("markBtn").addEventListener("click", toggleMark);
  $("submitBtn").addEventListener("click", () => submitAttempt(false));
  $("exitBtn").addEventListener("click", () => showView("dashboardView"));
  $("retakeBtn").addEventListener("click", resetAttempt);
  $("printBtn").addEventListener("click", () => window.print());

  document.addEventListener("keydown", (event) => {
    if (!$("examView").classList.contains("active")) return;
    if (["1", "2", "3", "4"].includes(event.key)) selectOption(Number(event.key) - 1);
    if (event.key === "ArrowRight") nextQuestion();
    if (event.key === "ArrowLeft") previousQuestion();
  });
}

function renderSeries() {
  const tests = getTests();
  const grid = $("seriesGrid");
  grid.innerHTML = "";

  for (let i = 1; i <= 25; i += 1) {
    const test = tests[i - 1];
    const card = document.createElement("article");
    card.className = `test-card ${test ? "active" : "locked"}`;

    if (test) {
      const saved = readSavedAttempt(i - 1);
      const status = saved?.submitted ? "Result ready" : saved?.endAt ? "Resume available" : "Available now";
      const action = saved?.submitted ? "View Result" : saved?.endAt ? "Resume" : "Start";
      card.innerHTML = `
        <div>
          <strong>${escapeHtml(test.title)}</strong>
          <p>${test.questions.length} questions | 120 min | ${escapeHtml(test.level || "Hard")}</p>
        </div>
        <button class="mini-action" type="button">${action}</button>
        <span>${status}</span>
      `;
      card.tabIndex = 0;
      card.addEventListener("click", () => startAttempt(i - 1, Boolean(saved?.endAt || saved?.submitted)));
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter") startAttempt(i - 1, Boolean(saved?.endAt || saved?.submitted));
      });
    } else {
      card.innerHTML = `
        <div>
          <strong>Mock Test ${i}</strong>
          <p>Coming soon</p>
        </div>
        <span>Slot reserved</span>
      `;
    }

    grid.appendChild(card);
  }
}

function startAttempt(testIndex, resume) {
  app.testIndex = testIndex;
  loadAttempt(testIndex);
  const test = getTest();

  if (!resume || !app.endAt || app.submitted) {
    if (resume && app.submitted) {
      showView("resultView");
      renderResults();
      return;
    }
    app.current = 0;
    app.answers = Array(test.questions.length).fill(null);
    app.marked = Array(test.questions.length).fill(false);
    app.endAt = Date.now() + TEST_DURATION_SECONDS * 1000;
    app.submitted = false;
  }

  normalizeAttemptArrays();
  saveAttempt();
  showView("examView");
  renderQuestion();
  startTimer();
}

function showView(id) {
  document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
  $(id).classList.add("active");
  if (id !== "examView") stopTimer();
  window.scrollTo({ top: 0, behavior: "smooth" });
  syncHeroButtons();
  if (id === "dashboardView") renderSeries();
}

function renderQuestion() {
  const test = getTest();
  const question = test.questions[app.current];
  $("questionCounter").textContent = `Question ${question.id} of ${test.questions.length}`;
  document.querySelector("#examView .eyebrow").textContent = test.title;
  $("sectionTag").textContent = getSectionLabel(question.section);
  $("difficultyTag").textContent = question.difficulty === "H" ? "Hard" : "Medium";
  $("questionText").innerHTML = renderBilingual(question.question);

  const list = $("optionsList");
  list.innerHTML = "";
  question.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = `option-btn ${app.answers[app.current] === index ? "selected" : ""}`;
    btn.type = "button";
    btn.innerHTML = `
      <span class="option-letter">${letters[index]}</span>
      <span class="option-text">${renderBilingual(option)}</span>
    `;
    btn.addEventListener("click", () => selectOption(index));
    list.appendChild(btn);
  });

  $("prevBtn").disabled = app.current === 0;
  $("nextBtn").textContent = app.current === test.questions.length - 1 ? "Last Question" : "Next";
  $("markBtn").textContent = app.marked[app.current] ? "Unmark Review" : "Mark Review";
  renderPalette();
  updateCounts();
  saveAttempt();
}

function renderBilingual(value) {
  if (app.language === "en") return `<span class="lang-block en">${escapeHtml(value.en)}</span>`;
  if (app.language === "hi") return `<span class="lang-block hi">${escapeHtml(value.hi)}</span>`;
  return `
    <span class="lang-block en">${escapeHtml(value.en)}</span>
    <span class="lang-block hi">${escapeHtml(value.hi)}</span>
  `;
}

function getSectionLabel(sectionKey) {
  const section = getTest().sections[sectionKey];
  if (!section) return sectionKey;
  if (app.language === "hi") return section.hi;
  if (app.language === "both") return `${section.en} / ${section.hi}`;
  return section.en;
}

function selectOption(index) {
  app.answers[app.current] = index;
  renderQuestion();
}

function clearResponse() {
  app.answers[app.current] = null;
  renderQuestion();
}

function toggleMark() {
  app.marked[app.current] = !app.marked[app.current];
  renderQuestion();
}

function previousQuestion() {
  if (app.current > 0) {
    app.current -= 1;
    renderQuestion();
  }
}

function nextQuestion() {
  if (app.current < getTest().questions.length - 1) {
    app.current += 1;
    renderQuestion();
  }
}

function renderPalette() {
  const palette = $("questionPalette");
  palette.innerHTML = "";
  getTest().questions.forEach((question, index) => {
    const btn = document.createElement("button");
    btn.className = "palette-btn";
    if (index === app.current) btn.classList.add("current");
    if (app.answers[index] !== null) btn.classList.add("answered");
    if (app.marked[index]) btn.classList.add("marked");
    btn.type = "button";
    btn.textContent = question.id;
    btn.addEventListener("click", () => {
      app.current = index;
      renderQuestion();
    });
    palette.appendChild(btn);
  });
}

function updateCounts() {
  const total = getTest().questions.length;
  const answered = app.answers.filter((answer) => answer !== null).length;
  const marked = app.marked.filter(Boolean).length;
  $("answeredCount").textContent = answered;
  $("markedCount").textContent = marked;
  $("unansweredCount").textContent = total - answered;
}

function startTimer() {
  stopTimer();
  tickTimer();
  app.timerId = window.setInterval(tickTimer, 1000);
}

function stopTimer() {
  if (app.timerId) {
    window.clearInterval(app.timerId);
    app.timerId = null;
  }
}

function tickTimer() {
  const seconds = Math.max(0, Math.ceil((app.endAt - Date.now()) / 1000));
  $("timer").textContent = formatTime(seconds);
  if (seconds <= 0) {
    stopTimer();
    submitAttempt(true);
  }
}

function formatTime(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((part) => String(part).padStart(2, "0")).join(":");
}

function submitAttempt(autoSubmit) {
  const unanswered = app.answers.filter((answer) => answer === null).length;
  if (!autoSubmit) {
    const message = unanswered
      ? `Submit now? ${unanswered} questions are unanswered.`
      : "Submit test now?";
    if (!window.confirm(message)) return;
  }
  app.submitted = true;
  saveAttempt();
  stopTimer();
  showView("resultView");
  renderResults();
}

function calculateResults() {
  const totals = { correct: 0, wrong: 0, blank: 0, sections: {} };
  getTest().questions.forEach((question, index) => {
    const selected = app.answers[index];
    const bucket = totals.sections[question.section] || { total: 0, correct: 0, wrong: 0, blank: 0 };
    bucket.total += 1;

    if (selected === null) {
      totals.blank += 1;
      bucket.blank += 1;
    } else if (selected === question.answer) {
      totals.correct += 1;
      bucket.correct += 1;
    } else {
      totals.wrong += 1;
      bucket.wrong += 1;
    }
    totals.sections[question.section] = bucket;
  });
  return totals;
}

function renderResults() {
  const test = getTest();
  const result = calculateResults();
  const total = test.questions.length;
  const percent = Math.round((result.correct / total) * 100);
  $("resultTitle").textContent = `${test.title} Analysis`;
  $("scoreValue").textContent = `${result.correct} / ${total}`;
  $("percentValue").textContent = `${percent}%`;
  $("correctValue").textContent = result.correct;
  $("wrongValue").textContent = result.wrong;
  $("blankValue").textContent = result.blank;

  const sectionAnalysis = $("sectionAnalysis");
  sectionAnalysis.innerHTML = "";
  Object.entries(result.sections).forEach(([sectionKey, data]) => {
    const pct = Math.round((data.correct / data.total) * 100);
    const row = document.createElement("article");
    row.className = "section-row";
    row.innerHTML = `
      <strong>${escapeHtml(getSectionLabel(sectionKey))}</strong>
      <p>${data.correct}/${data.total} correct | ${data.wrong} wrong | ${data.blank} blank</p>
      <div class="bar-track"><div class="bar-fill" style="width: ${pct}%"></div></div>
    `;
    sectionAnalysis.appendChild(row);
  });

  const answerKey = $("answerKey");
  answerKey.innerHTML = "";
  test.questions.forEach((question, index) => {
    const selected = app.answers[index];
    const status = selected === null ? "blank" : selected === question.answer ? "correct" : "wrong";
    const card = document.createElement("article");
    card.className = `review-card ${status}-card`;
    const selectedText = selected === null ? bilingualText({ en: "Not attempted", hi: "प्रयास नहीं किया" }) : optionText(question.options[selected]);
    const correctText = optionText(question.options[question.answer]);
    card.innerHTML = `
      <div class="review-top">
        <span class="pill">Q${question.id}</span>
        <span class="pill">${escapeHtml(getSectionLabel(question.section))}</span>
        <span class="pill ${status === "correct" ? "good" : status === "wrong" ? "bad" : "neutral"}">${statusLabel(status)}</span>
      </div>
      <div class="review-question">${renderBilingual(question.question)}</div>
      <div class="review-answers">
        <span><strong>Your answer:</strong> ${selectedText}</span>
        <span><strong>Correct answer:</strong> ${letters[question.answer]}. ${correctText}</span>
      </div>
      <div class="review-explanation">${renderBilingual(question.explanation)}</div>
    `;
    answerKey.appendChild(card);
  });
}

function statusLabel(status) {
  const labels = {
    correct: { en: "Correct", hi: "सही" },
    wrong: { en: "Wrong", hi: "गलत" },
    blank: { en: "Unanswered", hi: "अनुत्तरित" }
  };
  return bilingualText(labels[status]);
}

function optionText(option) {
  return bilingualText(option);
}

function bilingualText(value) {
  if (app.language === "en") return escapeHtml(value.en);
  if (app.language === "hi") return escapeHtml(value.hi);
  return `${escapeHtml(value.en)} / ${escapeHtml(value.hi)}`;
}

function saveAttempt() {
  const data = {
    current: app.current,
    answers: app.answers,
    marked: app.marked,
    endAt: app.endAt,
    submitted: app.submitted
  };
  localStorage.setItem(getStorageKey(), JSON.stringify(data));
}

function readSavedAttempt(index) {
  try {
    return JSON.parse(localStorage.getItem(getStorageKey(index)));
  } catch {
    localStorage.removeItem(getStorageKey(index));
    return null;
  }
}

function loadAttempt(index) {
  const saved = readSavedAttempt(index);
  app.testIndex = index;
  if (!saved) {
    app.current = 0;
    app.answers = [];
    app.marked = [];
    app.endAt = null;
    app.submitted = false;
    return;
  }
  app.current = saved.current || 0;
  app.answers = Array.isArray(saved.answers) ? saved.answers : [];
  app.marked = Array.isArray(saved.marked) ? saved.marked : [];
  app.endAt = saved.endAt || null;
  app.submitted = Boolean(saved.submitted);
  normalizeAttemptArrays();
}

function normalizeAttemptArrays() {
  const total = getTest().questions.length;
  app.current = Math.min(Math.max(app.current || 0, 0), total - 1);
  app.answers = Array.from({ length: total }, (_, index) => app.answers[index] ?? null);
  app.marked = Array.from({ length: total }, (_, index) => Boolean(app.marked[index]));
}

function syncHeroButtons() {
  const saved = readSavedAttempt(0);
  $("resumeBtn").classList.toggle("hidden", !saved);
  $("resumeBtn").textContent = saved?.submitted ? "View Test 1 Result" : "Resume Test 1";
}

function resetAttempt() {
  if (!window.confirm("Reset this attempt and start again?")) return;
  localStorage.removeItem(getStorageKey());
  app.current = 0;
  app.answers = [];
  app.marked = [];
  app.endAt = null;
  app.submitted = false;
  showView("dashboardView");
  syncHeroButtons();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

document.addEventListener("DOMContentLoaded", init);
