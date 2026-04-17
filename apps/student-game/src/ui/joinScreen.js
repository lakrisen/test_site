export function createJoinScreen(root, { initialCode = "", initialName = "", message = "", onJoin }) {
  const panel = document.createElement("section");
  panel.className = "panel";
  panel.innerHTML = `
    <p class="eyebrow">Student Join</p>
    <h1>Quiz Arena</h1>
    <p class="muted">Enter a session code and name, then load the quiz from the backend.</p>
    <form class="stack">
      <div class="field">
        <label for="session-code">Session code</label>
        <input id="session-code" name="sessionCode" value="${initialCode}" maxlength="12" required />
      </div>
      <div class="field">
        <label for="student-name">Student name</label>
        <input id="student-name" name="studentName" value="${initialName}" maxlength="40" required />
      </div>
      <p class="message">${message}</p>
      <button class="primary-button" type="submit">Join session</button>
    </form>
  `;

  const form = panel.querySelector("form");
  const messageNode = panel.querySelector(".message");
  const submitButton = panel.querySelector("button");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    submitButton.disabled = true;
    messageNode.textContent = "Joining session...";
    messageNode.classList.remove("error");

    const formData = new FormData(form);
    const sessionCode = String(formData.get("sessionCode") || "").trim().toUpperCase();
    const studentName = String(formData.get("studentName") || "").trim();

    try {
      await onJoin({ sessionCode, studentName });
    } catch (error) {
      messageNode.textContent = error.message || "Unable to join session.";
      messageNode.classList.add("error");
      submitButton.disabled = false;
    }
  });

  root.replaceChildren(panel);
}
