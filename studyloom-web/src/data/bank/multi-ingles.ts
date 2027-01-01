import { choicesOf } from './item.ts'

const multi = choicesOf('ingles', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const inglesMulti = [
  multi('ing-m-001', 'Compreensão de texto', 'B', 'Read: "The agency has streamlined its procedures, so taxpayers now spend less time filing returns." According to the text, the procedures became:', [
    'slower.',
    'simpler.',
    'more expensive.',
    'secret.',
    'optional.',
  ], '"Streamlined" quer dizer simplificado, mais ágil. O resultado citado é gastar menos tempo.', 'Streamline: enxugar etapas.'),
  multi('ing-m-002', 'Compreensão de texto', 'E', 'Read: "Although revenue rose, the deficit widened because spending grew even faster." It can be inferred that:', [
    'the deficit was eliminated.',
    'revenue and spending grew equally.',
    'revenue fell during the period.',
    'spending was cut to balance the budget.',
    'spending increased more than revenue.',
  ], '"Although" introduz a concessão: a receita subiu, mas a despesa subiu mais.', 'Although: apesar de.'),
  multi('ing-m-003', 'Compreensão de texto', 'C', 'Read: "Smuggled goods were seized at the port last week." The sentence states that the goods were:', [
    'taxed.',
    'insured.',
    'confiscated.',
    'donated.',
    'exported.',
  ], '"Seized" significa apreendidas. "Smuggled goods" são mercadorias contrabandeadas.', 'Seize: apreender.'),
  multi('ing-m-004', 'Compreensão de texto', 'D', 'Read: "Customs officers must verify the documents before releasing the cargo." The cargo is released:', [
    'only if it is empty.',
    'while officers are on strike.',
    'before any verification.',
    'after the documents are checked.',
    'without documents.',
  ], '"Before releasing" indica que a verificação vem primeiro.', 'Before: a outra ação vem antes.'),
  multi('ing-m-005', 'Compreensão de texto', 'A', 'Read: "Few companies complied with the new rule, which led to several fines." The text says that:', [
    'most companies did not follow the rule.',
    'companies wrote the rule.',
    'fines were not applied.',
    'the rule was cancelled.',
    'all companies obeyed the rule.',
  ], '"Few", sem artigo, tem sentido negativo: poucas cumpriram.', 'Few: poucos. A few: alguns.'),
  multi('ing-m-006', 'Vocabulário', 'B', 'In "The company tried to evade taxes", the word "evade" means to:', [
    'publicly support.',
    'illegally avoid paying.',
    'calculate precisely.',
    'legally postpone.',
    'pay in advance.',
  ], '"Tax evasion" é a sonegação. "Tax avoidance" costuma indicar planejamento lícito.', 'Evasion é ilegal, avoidance é planejar.'),
  multi('ing-m-007', 'Vocabulário', 'C', 'In "The law was enacted in 2020", the verb "enacted" is closest in meaning to:', [
    'translated.',
    'repealed.',
    'passed.',
    'forgotten.',
    'suspended.',
  ], '"Enact" é aprovar, transformar em lei. "Repeal" é revogar.', 'Enact cria, repeal revoga.'),
  multi('ing-m-008', 'Vocabulário', 'E', 'In "She is currently in charge of the audit", "currently" means:', [
    'quickly.',
    'with water flow.',
    'in fact.',
    'in the past.',
    'at present.',
  ], '"Currently" é atualmente. "Actually", falso cognato comum, significa na verdade.', 'Currently: agora. Actually: na verdade.'),
  multi('ing-m-009', 'Vocabulário', 'C', 'In "They intend to improve compliance", the word "intend" corresponds to:', [
    'pretend.',
    'refuse.',
    'plan.',
    'remember.',
    'understand.',
  ], '"Intend" é pretender. O falso cognato "pretend" significa fingir.', 'Intend pretende, pretend finge.'),
  multi('ing-m-010', 'Conectivos e gramática', 'D', 'In "The report was late; however, it was accurate", "however" expresses:', [
    'condition.',
    'time.',
    'cause.',
    'contrast.',
    'addition.',
  ], '"However" equivale a "no entanto".', 'However: porém.'),
  multi('ing-m-011', 'Conectivos e gramática', 'B', 'Choose the option that correctly completes the sentence: "If the importer ___ the tax, the goods will be released."', [
    'would pay',
    'pays',
    'will pay',
    'paid',
    'had paid',
  ], 'Na primeira condicional, usa-se presente simples depois de "if" e futuro na outra oração.', 'If + presente, will + verbo.'),
  multi('ing-m-012', 'Conectivos e gramática', 'D', 'The passive form of "The committee approved the budget" is:', [
    'The budget has approved the committee.',
    'The budget approved the committee.',
    'The committee was approved by the budget.',
    'The budget was approved by the committee.',
    'The budget is approved by the committee.',
  ], 'O verbo está no passado simples, então a passiva usa "was" e particípio.', 'Passado ativo: was/were na passiva.'),
  multi('ing-m-013', 'Conectivos e gramática', 'A', 'In "Tax authorities should share data", the modal "should" expresses:', [
    'a recommendation.',
    'an absolute prohibition.',
    'a completed action.',
    'a certain fact.',
    'a past ability.',
  ], '"Should" indica conselho ou recomendação. Proibição seria "must not".', 'Should: deveria.'),
  multi('ing-m-014', 'Conectivos e gramática', 'A', 'In "The auditors who found the error were praised", the pronoun "who" refers to:', [
    'the auditors.',
    'the reader.',
    'the company.',
    'the praise.',
    'the error.',
  ], '"Who" retoma pessoas citadas logo antes.', 'Who retoma gente.'),
]
