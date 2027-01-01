import { choicesOf } from './item.ts'

const multi = choicesOf('ingles', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const ingles2Multi = [
  multi('ing2-m-001', 'Compreensão de texto', 'C', 'Read: "The new system flags suspicious transactions, which are then reviewed by analysts." What happens after a transaction is flagged?', [
    'It is sent abroad.',
    'It is ignored by the staff.',
    'It is examined by analysts.',
    'It is automatically approved.',
    'It is deleted from the system.',
  ], '"Reviewed by analysts" indica que analistas examinam as transações sinalizadas.', 'Flag: sinalizar. Review: examinar.'),
  multi('ing2-m-002', 'Compreensão de texto', 'E', 'Read: "Taxpayers may submit the form online or by mail." The text says that taxpayers:', [
    'cannot use the internet.',
    'have to pay for the form.',
    'must use the mail.',
    'must go to the office.',
    'can choose how to send the form.',
  ], '"May" indica permissão, e "or" apresenta duas opções.', 'May: pode.'),
  multi('ing2-m-003', 'Compreensão de texto', 'B', 'Read: "Unless the invoice is corrected, the shipment will be held." The shipment will be released if the invoice:', [
    'remains wrong.',
    'is corrected.',
    'is lost.',
    'is ignored.',
    'is duplicated.',
  ], '"Unless" significa "a menos que". A correção evita a retenção.', 'Unless: a menos que.'),
  multi('ing2-m-004', 'Compreensão de texto', 'E', 'Read: "The audit revealed that several receipts were missing." The audit found that:', [
    'the receipts were in English.',
    'the receipts were forged.',
    'no receipts were required.',
    'all receipts were correct.',
    'some receipts could not be found.',
  ], '"Missing" quer dizer ausente ou faltando, e não falso.', 'Missing: faltando.'),
  multi('ing2-m-005', 'Compreensão de texto', 'C', 'Read: "Due to heavy rain, the border post closed early." The post closed early because of:', [
    'a strike.',
    'a lack of staff.',
    'the weather.',
    'an inspection.',
    'a holiday.',
  ], '"Due to" introduz a causa. "Heavy rain" é chuva forte.', 'Due to: por causa de.'),
  multi('ing2-m-006', 'Compreensão de texto', 'E', 'Read: "The agency used to process requests by hand, but now it relies on software." Today, the agency:', [
    'does not process requests.',
    'works only by hand.',
    'hires more typists.',
    'has closed its offices.',
    'uses software for the requests.',
  ], '"Used to" indica hábito do passado, que não ocorre mais.', 'Used to: costumava.'),
  multi('ing2-m-007', 'Compreensão de texto', 'D', 'Read: "Both companies denied the allegations." The sentence means that:', [
    'one company admitted guilt.',
    'the companies sued each other.',
    'the accusations were proved.',
    'the two companies rejected the accusations.',
    'neither company answered.',
  ], '"Both" significa "ambas", e "deny" significa "negar".', 'Deny: negar.'),
  multi('ing2-m-008', 'Vocabulário', 'A', 'In "The budget was cut by ten percent", "budget" refers to:', [
    'a plan of income and spending.',
    'a court decision.',
    'a type of bag.',
    'a foreign currency.',
    'a public building.',
  ], '"Budget" é orçamento.', 'Budget: orçamento.'),
  multi('ing2-m-009', 'Vocabulário', 'C', 'In "Importers must pay the duties", "duties" means:', [
    'safety rules.',
    'working hours.',
    'taxes on goods.',
    'travel expenses.',
    'moral obligations.',
  ], 'No comércio exterior, "duties" são tributos sobre mercadorias. Em outro contexto, pode significar deveres.', 'Duty na alfândega: imposto.'),
  multi('ing2-m-010', 'Vocabulário', 'D', 'In "The data are reliable", the word "reliable" is closest to:', [
    'expensive.',
    'incomplete.',
    'recent.',
    'trustworthy.',
    'secret.',
  ], '"Reliable" quer dizer confiável.', 'Rely: confiar.'),
  multi('ing2-m-011', 'Vocabulário', 'B', 'In "He actually works at customs", "actually" means:', [
    'quickly.',
    'in fact.',
    'nowadays.',
    'probably.',
    'sometimes.',
  ], 'É falso cognato: "actually" significa "na verdade", e não "atualmente".', 'Actually não é atualmente.'),
  multi('ing2-m-012', 'Vocabulário', 'A', 'In "Authorities are seeking new ways to reduce fraud", "seeking" means:', [
    'looking for.',
    'paying for.',
    'hiding.',
    'forgetting.',
    'refusing.',
  ], '"Seek" significa procurar ou buscar.', 'Seek: buscar.'),
  multi('ing2-m-013', 'Gramática', 'A', 'Choose the correct option: "Neither the importer nor the agents ___ present yesterday."', [
    'were',
    'was',
    'is',
    'be',
    'has been',
  ], 'Com "neither... nor", o verbo concorda com o sujeito mais próximo, "agents", que está no plural. "Yesterday" pede passado.', 'Concorda com o mais próximo.'),
  multi('ing2-m-014', 'Gramática', 'B', 'Choose the correct option: "She has worked here ___ 2015."', [
    'until',
    'since',
    'for',
    'from',
    'during',
  ], '"Since" marca o ponto de início. "For" indica a duração, como em "for ten years".', 'Since: desde. For: durante.'),
  multi('ing2-m-015', 'Gramática', 'A', 'Choose the correct option: "This report is ___ than the previous one."', [
    'clearer',
    'more clear as',
    'clear',
    'clearest',
    'the clearest',
  ], 'Comparativo de adjetivo curto leva "-er" antes de "than".', 'Than pede comparativo.'),
  multi('ing2-m-016', 'Gramática', 'D', 'In "If I were the manager, I would change the rule", the speaker:', [
    'refused to be the manager.',
    'was the manager before.',
    'is the manager.',
    'is not the manager.',
    'will be the manager soon.',
  ], 'A estrutura "if I were... would" expressa situação irreal no presente.', 'If I were: não sou.'),
]
