function renderLeaderboardRows(leaderboard) {
  if (!leaderboard.length) {
    return `<p class="muted">No leaderboard entries yet.</p>`;
  }

  return leaderboard
    .map(
      (row) => `
        <div class="leaderboard-row">
          <strong>#${row.rank}</strong>
          <span>${row.studentName}</span>
          <strong>${row.score}</strong>
        </div>
      `
    )
    .join("");
}

export function createResultsScreen(
  root,
  { score, correctAnswers, totalQuestions, leaderboard, sessionTitle, onPlayAgain, onChangeSession }
) {
  const panel = document.createElement("section");
  panel.className = "panel stack";
  panel.innerHTML = `
    <p class="eyebrow">Results</p>
    <h1>${sessionTitle}</h1>
    <div class="results-summary">
      <div class="stat-card">
        <span class="muted">Score</span>
        <strong>${score}</strong>
      </div>
      <div class="stat-card">
        <span class="muted">Correct</span>
        <strong>${correctAnswers}/${totalQuestions}</strong>
      </div>
    </div>
    <div>
      <p class="eyebrow">Leaderboard</p>
      <div class="leaderboard">${renderLeaderboardRows(leaderboard)}</div>
    </div>
    <div class="stack">
      <button class="primary-button" type="button" data-action="replay">Play again</button>
      <button class="secondary-button" type="button" data-action="change-session">Change session</button>
    </div>
  `;

  panel.querySelector('[data-action="replay"]').addEventListener("click", onPlayAgain);
  panel.querySelector('[data-action="change-session"]').addEventListener("click", onChangeSession);

  root.replaceChildren(panel);
}
