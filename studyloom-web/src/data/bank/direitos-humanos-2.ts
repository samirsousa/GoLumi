import { itemsOf } from './item.ts'

const item = itemsOf('direitos-humanos')

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const direitosHumanos2 = [
  item('dih-ce-001', 'Declaração e Convenção', 'C', 'a Declaração Universal protege a vida privada, a família, o lar e a correspondência contra interferências.', 'Ela também protege a honra e a reputação.', 'Casa, carta e honra.', 'Declaração Universal dos Direitos Humanos, art. 12'),
  item('dih-ce-002', 'Declaração e Convenção', 'E', 'a Declaração Universal permite a prisão arbitrária em nome da ordem pública.', 'Ninguém será arbitrariamente preso, detido ou exilado.', 'Arbitrária, nunca.', 'Declaração Universal dos Direitos Humanos, art. 9º'),
  item('dih-ce-003', 'Declaração e Convenção', 'C', 'todo ser humano tem direito à propriedade, só ou em sociedade com outros.', 'Ninguém pode ser arbitrariamente privado dela.', 'Só ou com outros.', 'Declaração Universal dos Direitos Humanos, art. 17'),
  item('dih-ce-004', 'Declaração e Convenção', 'C', 'o acusado tem direito de não ser obrigado a depor contra si mesmo.', 'Ele também não é obrigado a declarar-se culpado.', 'Não produz prova contra si.', 'Convenção Americana sobre Direitos Humanos, art. 8º, item 2'),
  item('dih-ce-005', 'Declaração e Convenção', 'E', 'o direito de contestar a legalidade da prisão só pode ser exercido pelo próprio preso.', 'O recurso pode ser apresentado também por outra pessoa.', 'Outro pode pedir por ele.', 'Convenção Americana sobre Direitos Humanos, art. 7º, item 6'),
  item('dih-ce-006', 'Declaração e Convenção', 'E', 'o preso deve aguardar o fim do processo para conhecer a acusação.', 'Ele deve ser notificado, sem demora, da acusação formulada.', 'Preso sabe logo.', 'Convenção Americana sobre Direitos Humanos, art. 7º, item 4'),
  item('dih-ce-007', 'Declaração e Convenção', 'C', 'os direitos humanos são considerados irrenunciáveis.', 'A pessoa pode deixar de exercer um direito em certo momento, mas não abrir mão dele de forma definitiva.', 'Não se abre mão.'),
  item('dih-ce-008', 'Declaração e Convenção', 'E', 'a primeira dimensão dos direitos humanos reúne os direitos sociais, como saúde e educação.', 'Ela reúne direitos civis e políticos. Os sociais são da segunda.', 'Primeira: liberdade.'),
]
