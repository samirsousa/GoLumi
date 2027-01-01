import { choicesOf } from './item.ts'

const multi = choicesOf('auditoria', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const auditoria2Multi = [
  multi('aud2-m-001', 'Conceitos e objetivos', 'C', 'O auditor tem ações da empresa que audita. O princípio comprometido é o da:', [
    'documentação.',
    'oportunidade.',
    'independência.',
    'materialidade.',
    'competência técnica.',
  ], 'O interesse financeiro direto no cliente compromete a independência real e a aparente.', 'Interesse no cliente: sem independência.'),
  multi('aud2-m-002', 'Risco e materialidade', 'E', 'Um item é complexo e sujeito a erro, mesmo antes de considerar os controles. Trata-se do risco:', [
    'de amostragem.',
    'residual.',
    'de controle.',
    'de detecção.',
    'inerente.',
  ], 'O risco de controle é o de os controles da entidade não evitarem nem corrigirem a distorção.', 'Da natureza do item: inerente.'),
  multi('aud2-m-003', 'Evidências e procedimentos', 'D', 'O auditor calcula de novo a depreciação registrada pela empresa. O procedimento é o de:', [
    'indagação.',
    'circularização.',
    'confirmação externa.',
    'recálculo.',
    'observação.',
  ], 'Ele verifica a exatidão matemática dos registros.', 'Refez a conta: recálculo.'),
  multi('aud2-m-004', 'Evidências e procedimentos', 'A', 'Verificar se as vendas registradas realmente ocorreram é testar a afirmação de:', [
    'ocorrência.',
    'classificação.',
    'apresentação.',
    'integridade.',
    'corte.',
  ], 'A integridade verifica o contrário: se tudo o que ocorreu foi registrado.', 'Registrado aconteceu? Ocorrência.'),
  multi('aud2-m-005', 'Evidências e procedimentos', 'A', 'Para achar passivos omitidos, o auditor parte dos pagamentos feitos após o balanço. Ele testa:', [
    'a integridade.',
    'a propriedade dos bens.',
    'a existência.',
    'a independência.',
    'a avaliação dos estoques.',
  ], 'O foco é encontrar obrigação que deveria estar registrada e não está.', 'Falta algo? Integridade.'),
  multi('aud2-m-006', 'Amostragem', 'B', 'Dividir os clientes por faixa de valor e retirar amostra de cada faixa é a técnica de:', [
    'inspeção física.',
    'estratificação.',
    'contagem cíclica.',
    'circularização.',
    'revisão analítica.',
  ], 'Ela reduz a variação dentro de cada grupo e melhora a eficiência da amostra.', 'Separa em faixas: estratos.'),
]
