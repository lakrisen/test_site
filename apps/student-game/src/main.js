import "./style.css";
import { fetchSession, fetchSessionQuestions, submitAttempt } from "./services/api.js";
import { createJoinScreen } from "./ui/joinScreen.js";
import { createResultsScreen } from "./ui/resultsScreen.js";
import { createGameRuntime } from "./game/runtime.js";

const app = document.querySelector("#app");

const state = {
  session: null,
  questions: [],
  studentName: "",
  gameRuntime: null
};

function resetGame() {
  if (state.gameRuntime) {
    state.gameRuntime.destroy();
    state.gameRuntime = null;
  }
}

function showJoinScreen(message = "") {
  resetGame();

  createJoinScreen(app, {
    initialCode: state.session?.code || "ABC123",
    initialName: state.studentName,
    message,
    onJoin: async ({ sessionCode, studentName }) => {
      const [session, questionPayload] = await Promise.all([
        fetchSession(sessionCode),
        fetchSessionQuestions(sessionCode)
      ]);

      state.session = session;
      state.questions = questionPayload.questions;
      state.studentName = studentName;

      showGameScreen();
    }
  });
}

function showGameScreen() {
  resetGame();

  const gameContainer = document.createElement("div");
  gameContainer.className = "game-shell";

  const header = document.createElement("div");
  header.className = "game-shell__header";
  header.innerHTML = `
    <div>
      <p class="eyebrow">Session</p>
      <h1>${state.session.title}</h1>
      <p class="muted">${state.studentName} joined ${state.session.code}</p>
    </div>
    <button class="secondary-button" type="button">Leave session</button>
  `;

  header.querySelector("button").addEventListener("click", () => {
    showJoinScreen("Left session.");
  });

  const gameMount = document.createElement("div");
  gameMount.className = "game-shell__mount";

  app.replaceChildren(header, gameMount);

  state.gameRuntime = createGameRuntime({
    mountNode: gameMount,
    questions: state.questions,
    onExit: () => {
      showJoinScreen("Left session.");
    },
    onComplete: async (result) => {
      const response = await submitAttempt({
        sessionCode: state.session.code,
        studentName: state.studentName,
        score: result.score,
        correctAnswers: result.correctAnswers
      });

      showResultsScreen({
        score: result.score,
        correctAnswers: result.correctAnswers,
        totalQuestions: state.questions.length,
        leaderboard: response.leaderboard
      });
    }
  });
}

function showResultsScreen({ score, correctAnswers, totalQuestions, leaderboard }) {
  resetGame();

  createResultsScreen(app, {
    score,
    correctAnswers,
    totalQuestions,
    leaderboard,
    sessionTitle: state.session.title,
    onPlayAgain: () => {
      showGameScreen();
    },
    onChangeSession: () => {
      showJoinScreen("Ready for another session.");
    }
  });
}

showJoinScreen();
