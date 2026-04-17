import { Router } from "express";
import { createAttempt, getSessionByCode, listLeaderboardForSession } from "../data/mockData.js";

export const attemptsRouter = Router();

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isNonNegativeNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

attemptsRouter.post("/", (request, response) => {
  const { sessionCode, studentName, score, correctAnswers } = request.body;

  if (!isNonEmptyString(sessionCode)) {
    response.status(400).json({ error: "sessionCode is required" });
    return;
  }

  const session = getSessionByCode(sessionCode);
  if (!session) {
    response.status(404).json({ error: "Session not found" });
    return;
  }

  if (!isNonEmptyString(studentName)) {
    response.status(400).json({ error: "studentName is required" });
    return;
  }

  if (!isNonNegativeNumber(score)) {
    response.status(400).json({ error: "score must be a non-negative number" });
    return;
  }

  if (!isNonNegativeNumber(correctAnswers)) {
    response.status(400).json({ error: "correctAnswers must be a non-negative number" });
    return;
  }

  const attempt = createAttempt({
    sessionCode,
    studentName: studentName.trim(),
    score,
    correctAnswers
  });

  response.status(201).json({
    attempt,
    leaderboard: listLeaderboardForSession(session.code)
  });
});
