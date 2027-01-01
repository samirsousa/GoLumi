export const reportReasons = ['Gabarito errado', 'Lei desatualizada', 'Enunciado confuso', 'Erro de escrita']

export interface QuestionReport {
  questionId: string
  reason: string
  note: string
  day: string
}
