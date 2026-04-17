import { Router } from "express";
import {
  getQuizById,
  getSessionByCode,
  listLeaderboardForSession,
  listQuestionsForSession
} from "../data/mockData.js";

export const sessionsRouter = Router();

sessionsRouter.get("/:code", (request, response) => {
  const session = getSessionByCode(request.params.code);
  if (!session) {
    response.status(404).json({ error: "Session not found" });
    return;
  }

  const quiz = getQuizById(session.quizId);
  response.json({
    code: session.code,
    title: session.title,
    status: session.status,
    quizTitle: quiz?.title || null,
    questionCount: quiz?.questions.length || 0
  });
});

sessionsRouter.get("/:code/questions", (request, response) => {
  const questions = listQuestionsForSession(request.params.code);
  if (!questions) {
    response.status(404).json({ error: "Session not found" });
    return;
  }

  response.json({
    sessionCode: request.params.code.toUpperCase(),
    questions
  });
});

sessionsRouter.get("/:code/leaderboard", (request, response) => {
  const session = getSessionByCode(request.params.code);
  if (!session) {
    response.status(404).json({ error: "Session not found" });
    return;
  }

  response.json({
    sessionCode: session.code,
    leaderboard: listLeaderboardForSession(session.code)
  });
});
