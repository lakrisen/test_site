const quizzes = [
  {
    id: "quiz_rainforest_1",
    title: "Rainforest Basics",
    topic: "Rainforests",
    questions: [
      {
        question: "Where are rainforests found?",
        answer1: "Cold deserts",
        answer2: "Near the equator",
        answer3: "High mountains",
        answer4: "Deep oceans",
        correct: 2
      },
      {
        question: "What is the weather like there?",
        answer1: "Very dry",
        answer2: "Very cold",
        answer3: "Hot and rainy",
        answer4: "Windy and snowy",
        correct: 3
      },
      {
        question: "Why are rainforests important?",
        answer1: "They reduce oxygen",
        answer2: "They support biodiversity",
        answer3: "They remove all insects",
        answer4: "They stop all rainfall",
        correct: 2
      }
    ]
  }
];

const sessions = [
  {
    code: "ABC123",
    quizId: "quiz_rainforest_1",
    title: "Year 7 Geography Demo",
    status: "live"
  }
];

const attempts = [];

export function getSessionByCode(code) {
  return sessions.find((session) => session.code === code.toUpperCase()) || null;
}

export function getQuizById(quizId) {
  return quizzes.find((quiz) => quiz.id === quizId) || null;
}

export function listQuestionsForSession(code) {
  const session = getSessionByCode(code);
  if (!session) {
    return null;
  }

  const quiz = getQuizById(session.quizId);
  if (!quiz) {
    return null;
  }

  return quiz.questions;
}

export function listLeaderboardForSession(code) {
  return attempts
    .filter((attempt) => attempt.sessionCode === code.toUpperCase())
    .sort((left, right) => {
      if (right.score !== left.score) {
        return right.score - left.score;
      }

      return left.completedAt.localeCompare(right.completedAt);
    })
    .map((attempt, index) => ({
      rank: index + 1,
      studentName: attempt.studentName,
      score: attempt.score,
      correctAnswers: attempt.correctAnswers,
      completedAt: attempt.completedAt
    }));
}

export function createAttempt(input) {
  const attempt = {
    id: `attempt_${attempts.length + 1}`,
    sessionCode: input.sessionCode.toUpperCase(),
    studentName: input.studentName,
    score: input.score,
    correctAnswers: input.correctAnswers,
    completedAt: new Date().toISOString()
  };

  attempts.push(attempt);
  return attempt;
}
