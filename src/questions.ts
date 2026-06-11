interface Question {
  id: number;
  expression: string;
  displayExpression: string;
  correctAnswer: number;
  options: number[];
  isDark: boolean;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = randInt(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateQuestion(id: number): Question {
  const op = Math.random() < 0.5 ? '+' : '-';
  let a: number, b: number, answer: number;

  if (op === '+') {
    a = randInt(1, 50);
    b = randInt(1, 50);
    answer = a + b;
  } else {
    a = randInt(10, 99);
    b = randInt(1, a);
    answer = a - b;
  }

  const expression = `${a} ${op} ${b}`;

  const isDark = Math.random() < 0.3;
  let displayExpression = expression;

  if (isDark) {
    const hideTarget = randInt(0, 2);
    if (hideTarget === 0) {
      displayExpression = `? ${op} ${b}`;
    } else if (hideTarget === 1) {
      displayExpression = `${a} ${op} ?`;
    } else {
      displayExpression = expression;
    }
  }

  const optionSet = new Set<number>([answer]);
  while (optionSet.size < 3) {
    const offset = randInt(1, 5) * (Math.random() < 0.5 ? 1 : -1);
    const fake = answer + offset;
    if (fake >= 0 && fake !== answer) {
      optionSet.add(fake);
    }
  }

  return {
    id,
    expression,
    displayExpression,
    correctAnswer: answer,
    options: shuffle([...optionSet]),
    isDark,
  };
}

export function generateQuestions(count: number = 50): Question[] {
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    questions.push(generateQuestion(i + 1));
  }
  return questions;
}

export type { Question };
