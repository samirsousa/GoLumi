import { choicesOf } from './item.ts'

const multi = choicesOf('processo-trabalho', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const processoTrabalhoMulti = [
  multi('prt-m-001', 'Princípios e fontes', 'B', 'Se a CLT for omissa sobre um tema processual, aplica-se o direito processual comum:', [
    'sempre, ainda que incompatível.',
    'como fonte subsidiária, se houver compatibilidade.',
    'somente com a concordância das partes.',
    'apenas nos dissídios coletivos.',
    'nunca, por falta de previsão.',
  ], 'São dois requisitos: omissão da CLT e compatibilidade com as normas trabalhistas.', 'Omissão mais compatibilidade.', 'CLT, art. 769'),
  multi('prt-m-002', 'Princípios e fontes', 'B', 'Os dissídios individuais e coletivos levados à Justiça do Trabalho são:', [
    'conciliáveis só em segunda instância.',
    'sempre sujeitos à conciliação.',
    'conciliáveis apenas até a defesa.',
    'conciliáveis só com assistência do sindicato.',
    'proibidos de terminar em acordo.',
  ], 'Os juízes devem buscar a solução conciliatória, e o acordo é possível mesmo após o fim do juízo conciliatório.', 'Trabalho: conciliar sempre.', 'CLT, art. 764'),
  multi('prt-m-003', 'Competência', 'E', 'A reclamação deve ser proposta, em regra, na localidade em que o empregado:', [
    'nasceu.',
    'tem parentes.',
    'foi contratado.',
    'escolher livremente.',
    'prestou serviços.',
  ], 'Vale o local da prestação, ainda que a contratação tenha ocorrido em outro lugar ou no estrangeiro.', 'Onde trabalhou, ali reclama.', 'CLT, art. 651'),
  multi('prt-m-004', 'Prazos, custas e honorários', 'D', 'Os prazos processuais trabalhistas são contados em:', [
    'dias corridos, com o dia do começo.',
    'dias corridos, sem o dia do vencimento.',
    'horas, desde a publicação.',
    'dias úteis, sem o dia do começo e com o do vencimento.',
    'semanas, a partir da audiência.',
  ], 'A contagem em dias úteis foi incluída pela reforma de 2017.', 'Trabalho conta dia útil.', 'CLT, art. 775'),
  multi('prt-m-005', 'Prazos, custas e honorários', 'B', 'No processo de conhecimento, as custas incidem à base de:', [
    '1%',
    '2%',
    '5%',
    '10%',
    '15%',
  ], 'O valor tem mínimo e máximo previstos na CLT.', 'Custas: 2%.', 'CLT, art. 789'),
  multi('prt-m-006', 'Prazos, custas e honorários', 'C', 'Os honorários de sucumbência do advogado são fixados entre:', [
    '10% e 20%.',
    '2% e 5%.',
    '5% e 15%.',
    '10% e 30%.',
    '5% e 20%.',
  ], 'A faixa de 10% a 20% é a regra geral do Código de Processo Civil.', 'CLT: 5 a 15. CPC: 10 a 20.', 'CLT, art. 791-A'),
  multi('prt-m-007', 'Provas', 'B', 'Na reclamação comum, cada parte pode indicar até:', [
    '2 testemunhas.',
    '3 testemunhas.',
    '5 testemunhas.',
    '6 testemunhas.',
    '8 testemunhas.',
  ], 'O limite é de 2 no procedimento sumaríssimo e de 6 no inquérito para apuração de falta grave.', 'Duas, três, seis.', 'CLT, art. 821'),
  multi('prt-m-008', 'Provas', 'A', 'O ônus de provar o fato constitutivo do direito é, em regra, do:', [
    'reclamante.',
    'juiz.',
    'perito.',
    'sindicato.',
    'reclamado.',
  ], 'Ao reclamado cabe o fato impeditivo, modificativo ou extintivo.', 'Quem alega o direito prova.', 'CLT, art. 818, I'),
  multi('prt-m-009', 'Audiência', 'C', 'Se o reclamante falta à audiência sem motivo, a consequência é:', [
    'a improcedência do pedido.',
    'a condenação do reclamado.',
    'o arquivamento da reclamação.',
    'a revelia do reclamante.',
    'a prisão do reclamante.',
  ], 'A revelia e a confissão quanto à matéria de fato são consequências da ausência do reclamado.', 'Reclamante falta: arquiva. Reclamado falta: revelia.', 'CLT, art. 844'),
  multi('prt-m-010', 'Audiência', 'E', 'Aberta a audiência, a primeira providência do juiz é:', [
    'nomear o perito.',
    'proferir a sentença.',
    'ouvir as testemunhas.',
    'ler os recursos.',
    'propor a conciliação.',
  ], 'Só se não houver acordo o reclamado apresenta a defesa.', 'Primeiro, o acordo.', 'CLT, art. 846'),
  multi('prt-m-011', 'Audiência', 'C', 'O procedimento sumaríssimo aplica-se aos dissídios individuais de valor até:', [
    '2 salários mínimos.',
    '20 salários mínimos.',
    '40 salários mínimos.',
    '60 salários mínimos.',
    '100 salários mínimos.',
  ], 'Estão fora dele as causas em que é parte a Administração direta, autárquica e fundacional.', 'Sumaríssimo: até 40, sem Fazenda.', 'CLT, art. 852-A'),
  multi('prt-m-012', 'Recursos', 'B', 'O prazo do recurso ordinário é de:', [
    '5 dias.',
    '8 dias.',
    '10 dias.',
    '15 dias.',
    '30 dias.',
  ], 'O prazo de 5 dias é dos embargos de declaração, e o de 15 é a regra do processo civil.', 'Recurso trabalhista: 8. Declaração: 5.', 'CLT, art. 895'),
  multi('prt-m-013', 'Recursos', 'A', 'Das decisões do juiz do trabalho na execução cabe:', [
    'agravo de petição.',
    'agravo de instrumento.',
    'recurso de revista.',
    'recurso ordinário.',
    'embargos infringentes.',
  ], 'O agravo de instrumento serve para destrancar recurso denegado.', 'Execução: petição. Trancou: instrumento.', 'CLT, art. 897, a'),
  multi('prt-m-014', 'Recursos', 'B', 'Os recursos trabalhistas têm, em regra, efeito:', [
    'regressivo.',
    'devolutivo.',
    'interruptivo do contrato.',
    'suspensivo.',
    'translativo apenas.',
  ], 'Como não há efeito suspensivo, cabe execução provisória até a penhora.', 'Recorrer não para a execução.', 'CLT, art. 899'),
  multi('prt-m-015', 'Execução', 'D', 'Citado para pagar em dinheiro, o executado tem o prazo de:', [
    '5 dias.',
    '15 dias.',
    '24 horas.',
    '48 horas.',
    '72 horas.',
  ], 'Ele deve pagar ou garantir a execução nesse prazo, sob pena de penhora.', 'Pagar em 48 horas.', 'CLT, art. 880'),
  multi('prt-m-016', 'Execução', 'B', 'Garantida a execução, o prazo para o executado apresentar embargos é de:', [
    '2 dias.',
    '5 dias.',
    '8 dias.',
    '10 dias.',
    '15 dias.',
  ], 'O exequente tem prazo igual para impugnar.', 'Embargos à execução: 5 dias.', 'CLT, art. 884'),
]
