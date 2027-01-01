import type { Question, TopicId } from '../questions'

// Item de Certo ou Errado, no formato das provas que descontam erro
export function itemsOf(topicId: TopicId) {
  return (
    id: string,
    assunto: string,
    answer: 'C' | 'E',
    statement: string,
    explanation: string,
    tip: string,
    source?: string,
  ): Question => ({
    id,
    topicId,
    type: 'true_false',
    assunto,
    timeLimit: 55,
    question: `Julgue o item: ${statement}`,
    options: [
      { key: 'C', text: 'Certo' },
      { key: 'E', text: 'Errado' },
    ],
    answer,
    explanation,
    tip,
    source,
  })
}

// Questão de cinco alternativas. O comentário não cita letras, só o conteúdo das opções.
export function choicesOf(topicId: TopicId, timeLimit: number) {
  return (
    id: string,
    assunto: string,
    answer: 'A' | 'B' | 'C' | 'D' | 'E',
    question: string,
    options: [string, string, string, string, string],
    explanation: string,
    tip: string,
    source?: string,
  ): Question => ({
    id,
    topicId,
    type: 'multiple_choice',
    assunto,
    timeLimit,
    question,
    options: options.map((text, i) => ({ key: 'ABCDE'[i], text })),
    answer,
    explanation,
    tip,
    source,
  })
}
