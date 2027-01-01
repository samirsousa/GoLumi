import { choicesOf } from './item.ts'

const multi = choicesOf('direitos-humanos', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const direitosHumanosMulti = [
  multi('dih-m-001', 'Declaração Universal', 'D', 'Segundo a Declaração Universal, os seres humanos nascem:', [
    'livres, com direitos definidos pela nacionalidade.',
    'iguais, desde que registrados no país de origem.',
    'sujeitos aos deveres do Estado em que nascem.',
    'livres e iguais em dignidade e em direitos.',
    'com direitos proporcionais à sua condição social.',
  ], 'O artigo de abertura afirma a liberdade, a igualdade e o dever de agir com espírito de fraternidade.', 'Livres e iguais, sem condição.', 'Declaração Universal dos Direitos Humanos, art. 1º'),
  multi('dih-m-002', 'Declaração Universal', 'C', 'Sobre a tortura, a Declaração Universal estabelece que:', [
    'depende de autorização judicial.',
    'é tolerada contra condenados.',
    'ninguém será submetido a ela.',
    'pode ser usada em caso de guerra.',
    'é vedada apenas contra nacionais.',
  ], 'A proibição não traz exceção.', 'Tortura: nunca.', 'Declaração Universal dos Direitos Humanos, art. 5º'),
  multi('dih-m-003', 'Declaração Universal', 'A', 'Toda pessoa acusada de ato delituoso, na Declaração Universal, tem direito a ser:', [
    'presumida inocente até prova da culpa em julgamento.',
    'presa até o fim do processo.',
    'defendida apenas por familiar.',
    'considerada culpada se não falar.',
    'julgada em segredo, sem defesa pública.',
  ], 'A culpa precisa ser provada conforme a lei, em julgamento público e com garantias de defesa.', 'Inocente até a prova.', 'Declaração Universal dos Direitos Humanos, art. 11'),
  multi('dih-m-004', 'Características', 'E', 'A ideia de que os direitos humanos pertencem a todas as pessoas, sem distinção, corresponde à:', [
    'territorialidade.',
    'relatividade.',
    'transitoriedade.',
    'reciprocidade.',
    'universalidade.',
  ], 'Para titularizar esses direitos, basta a condição humana.', 'Universal: vale para todos.'),
  multi('dih-m-005', 'Características', 'A', 'Afirmar que direitos civis e direitos sociais se reforçam e não devem ser separados refere-se à:', [
    'indivisibilidade.',
    'exclusividade.',
    'prescritibilidade.',
    'hierarquia fixa.',
    'alienabilidade.',
  ], 'Sem educação e saúde, por exemplo, a liberdade perde parte do seu conteúdo.', 'Direitos andam juntos.'),
  multi('dih-m-006', 'Convenção Americana', 'B', 'Pela Convenção Americana, toda pessoa detida deve ser:', [
    'solta somente após pagar indenização.',
    'conduzida, sem demora, à presença de um juiz.',
    'transferida ao país de origem.',
    'julgada pela autoridade policial.',
    'mantida incomunicável por 10 dias.',
  ], 'É o fundamento convencional da audiência de custódia.', 'Preso vai logo ao juiz.', 'Convenção Americana sobre Direitos Humanos (Decreto nº 678/1992), art. 7º, item 5'),
  multi('dih-m-007', 'Convenção Americana', 'B', 'Sobre a pena de morte, a Convenção Americana prevê que os Estados que a aboliram:', [
    'podem aplicá-la a crimes políticos.',
    'não podem restabelecê-la.',
    'devem consultar a Corte antes de aplicá-la.',
    'podem adotá-la em caso de reincidência.',
    'podem restabelecê-la por lei.',
  ], 'A Convenção também veda estendê-la a delitos aos quais não se aplicava.', 'Aboliu, não volta.', 'Convenção Americana sobre Direitos Humanos (Decreto nº 678/1992), art. 4º, item 3'),
  multi('dih-m-008', 'Convenção Americana', 'C', 'O direito de recorrer da sentença a juiz ou tribunal superior é, na Convenção Americana:', [
    'benefício só dos réus primários.',
    'faculdade do Estado acusador.',
    'garantia judicial mínima da pessoa acusada.',
    'vedado nos crimes graves.',
    'condicionado ao pagamento de caução.',
  ], 'É o chamado duplo grau de jurisdição em matéria penal.', 'Condenado pode recorrer.', 'Convenção Americana sobre Direitos Humanos (Decreto nº 678/1992), art. 8º, item 2, h'),
]
