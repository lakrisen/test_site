import "./style.css";
import { fetchLeaderboard, fetchSession, fetchSessionQuestions } from "./services/api.js";

const app = document.querySelector("#app");

async function loadDashboard(sessionCode) {
  const [session, questionPayload, leaderboardPayload] = await Promise.all([
    fetchSession(sessionCode),
    fetchSessionQuestions(sessionCode),
    fetchLeaderboard(sessionCode)
  ]);

  renderDashboard({
    session,
    questions: questionPayload.questions,
    leaderboard: leaderboardPayload.leaderboard
  });
}

function renderLookup({ initialCode = "ABC123", message = "", isError = false } = {}) {
  const panel = document.createElement("section");
  panel.className = "panel";
  panel.innerHTML = `
    <p class="eyebrow">Teacher Dashboard</p>
    <h1>Session Monitor</h1>
    <p class="muted">Look up a session code to inspect quiz content and student results.</p>
    <form class="stack">
      <div class="field">
        <label for="session-code">Session code</label>
        <input id="session-code" name="sessionCode" value="${initialCode}" maxlength="12" required />
      </div>
      <p class="message ${isError ? "error" : ""}">${message}</p>
      <button class="primary-button" type="submit">Open dashboard</button>
    </form>
  `;

  const form = panel.querySelector("form");
  const button = panel.querySelector("button");
  const messageNode = panel.querySelector(".message");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const code = String(new FormData(form).get("sessionCode") || "").trim().toUpperCase();
    button.disabled = true;
    messageNode.textContent = "Loading session...";
    messageNode.classList.remove("error");

    try {
      await loadDashboard(code);
    } catch (error) {
      button.disabled = false;
      messageNode.textContent = error.message || "Unable to load session.";
      messageNode.classList.add("error");
    }
  });

  app.replaceChildren(panel);
}

function renderQuestions(questions) {
  return questions
    .map(
      (question, index) => `
        <article class="question-card">
          <div class="question-card__header">
            <span class="pill">Question ${index + 1}</span>
            <span class="pill pill--accent">Correct: ${question.correct}</span>
          </div>
          <h3>${question.question}</h3>
          <ol>
            <li>${question.answer1}</li>
            <li>${question.answer2}</li>
            <li>${question.answer3}</li>
            <li>${question.answer4}</li>
          </ol>
        </article>
      `
    )
    .join("");
}

function renderLeaderboard(leaderboard) {
  if (!leaderboard.length) {
    return `<p class="muted">No students have submitted attempts yet.</p>`;
  }

  return leaderboard
    .map(
      (row) => `
        <div class="table-row">
          <strong>#${row.rank}</strong>
          <span>${row.studentName}</span>
          <span>${row.correctAnswers} correct</span>
          <strong>${row.score}</strong>
        </div>
      `
    )
    .join("");
}

function renderDashboard({ session, questions, leaderboard }) {
  const wrapper = document.createElement("div");
  wrapper.className = "dashboard";
  wrapper.innerHTML = `
    <header class="dashboard__header">
      <div>
        <p class="eyebrow">Teacher Dashboard</p>
        <h1>${session.title}</h1>
        <p class="muted">Code ${session.code} · ${session.quizTitle} · ${session.questionCount} questions</p>
      </div>
      <div class="stack-inline">
        <button class="secondary-button" type="button" data-action="refresh">Refresh</button>
        <button class="secondary-button" type="button" data-action="change">Change session</button>
      </div>
    </header>
    <section class="stats-grid">
      <article class="stat-card">
        <span class="muted">Status</span>
        <strong>${session.status}</strong>
      </article>
      <article class="stat-card">
        <span class="muted">Questions</span>
        <strong>${questions.length}</strong>
      </article>
      <article class="stat-card">
        <span class="muted">Attempts</span>
        <strong>${leaderboard.length}</strong>
      </article>
    </section>
    <section class="content-grid">
      <div class="content-card">
        <div class="content-card__header">
          <h2>Questions</h2>
          <p class="muted">Current quiz content served to students.</p>
        </div>
        <div class="question-list">${renderQuestions(questions)}</div>
      </div>
      <div class="content-card">
        <div class="content-card__header">
          <h2>Leaderboard</h2>
          <p class="muted">Latest submitted student attempts.</p>
        </div>
        <div class="table">${renderLeaderboard(leaderboard)}</div>
      </div>
    </section>
  `;

  wrapper.querySelector('[data-action="refresh"]').addEventListener("click", async () => {
    await loadDashboard(session.code);
  });

  wrapper.querySelector('[data-action="change"]').addEventListener("click", () => {
    renderLookup({ initialCode: session.code });
  });

  app.replaceChildren(wrapper);
}

renderLookup();
