import { questions } from '@/data/questions';

type AnswerValue = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

export function calculateType(answers: Record<number, AnswerValue>): string {
  const counts: Record<string, number> = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

  for (const question of questions) {
    const answer = answers[question.id];
    if (answer) {
      counts[answer]++;
    }
  }

  const ei = counts.E >= counts.I ? 'E' : 'I';
  const sn = counts.S >= counts.N ? 'S' : 'N';
  const tf = counts.T >= counts.F ? 'T' : 'F';
  const jp = counts.J >= counts.P ? 'J' : 'P';

  return `${ei}${sn}${tf}${jp}`;
}

export function getScores(answers: Record<number, AnswerValue>) {
  const counts: Record<string, number> = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

  for (const question of questions) {
    const answer = answers[question.id];
    if (answer) {
      counts[answer]++;
    }
  }

  return [
    { left: 'E', right: 'I', leftCount: counts.E, rightCount: counts.I },
    { left: 'S', right: 'N', leftCount: counts.S, rightCount: counts.N },
    { left: 'T', right: 'F', leftCount: counts.T, rightCount: counts.F },
    { left: 'J', right: 'P', leftCount: counts.J, rightCount: counts.P },
  ];
}
