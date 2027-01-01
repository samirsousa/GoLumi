import { itemsOf } from './item.ts'

const item = itemsOf('etica')

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const etica2 = [
  item('eti-ce-001', 'Integridade e conflito de interesses', 'E', 'o ato de improbidade administrativa pode ser culposo.', 'Desde 2021, a lei exige dolo.', 'Sem dolo, sem improbidade.', 'Lei nº 8.429/1992, art. 1º, § 1º'),
  item('eti-ce-002', 'Integridade e conflito de interesses', 'C', 'a ação de improbidade prescreve em oito anos, em regra contados do fato.', 'Na infração permanente, conta-se do fim da permanência.', 'Oito do fato.', 'Lei nº 8.429/1992, art. 23'),
  item('eti-ce-003', 'Integridade e conflito de interesses', 'C', 'o uso de informação privilegiada é vedado mesmo depois que o agente deixa o cargo federal.', 'Essa vedação vale a qualquer tempo. Outras restrições duram seis meses.', 'Segredo não vence.', 'Lei nº 12.813/2013, art. 6º, I'),
  item('eti-ce-004', 'Integridade e conflito de interesses', 'E', 'prestar consultoria a empresa com interesse em decisão do próprio agente é permitido fora do expediente.', 'O horário não afasta o conflito de interesses.', 'Horário não resolve conflito.', 'Lei nº 12.813/2013, art. 5º, II'),
  item('eti-ce-005', 'Integridade e conflito de interesses', 'C', 'a empresa pode ser responsabilizada por oferecer vantagem indevida a agente público, mesmo que ele recuse.', 'Prometer, oferecer ou dar já configura o ato lesivo.', 'Ofereceu, respondeu.', 'Lei nº 12.846/2013, art. 5º, I'),
  item('eti-ce-006', 'Integridade e conflito de interesses', 'E', 'o acordo de leniência livra a empresa de reparar o dano causado.', 'A reparação integral continua obrigatória.', 'Dano sempre se paga.', 'Lei nº 12.846/2013, art. 16, § 3º'),
]
