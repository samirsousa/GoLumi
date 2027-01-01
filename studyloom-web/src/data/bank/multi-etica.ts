import { choicesOf } from './item.ts'

const multi = choicesOf('etica', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const eticaMulti = [
  multi('eti-m-001', 'Improbidade administrativa', 'D', 'Após a reforma de 2021, a configuração do ato de improbidade exige:', [
    'reincidência.',
    'condenação penal prévia.',
    'culpa leve.',
    'dolo.',
    'culpa grave.',
  ], 'Só condutas dolosas são improbidade. O erro culposo pode gerar outras responsabilidades.', 'Improbidade: só com dolo.', 'Lei nº 8.429/1992, art. 1º, § 1º'),
  multi('eti-m-002', 'Improbidade administrativa', 'E', 'O servidor que recebe dinheiro para favorecer empresa em contrato pratica ato de improbidade que importa:', [
    'prejuízo ao erário por culpa.',
    'mera irregularidade formal.',
    'infração de trânsito funcional.',
    'violação apenas de decoro.',
    'enriquecimento ilícito.',
  ], 'Auferir vantagem patrimonial indevida em razão do cargo é o núcleo do enriquecimento ilícito.', 'Pôs no bolso: enriquecimento.', 'Lei nº 8.429/1992, art. 9º, I'),
  multi('eti-m-003', 'Improbidade administrativa', 'A', 'O particular que induz dolosamente o agente público a praticar improbidade:', [
    'também se sujeita à lei, no que couber.',
    'fica isento, se devolver o valor.',
    'responde apenas perante o PROCON.',
    'nunca responde, por não ser agente público.',
    'responde somente se for servidor aposentado.',
  ], 'A lei alcança quem induz ou concorre dolosamente para o ato.', 'Quem ajuda também responde.', 'Lei nº 8.429/1992, art. 3º'),
  multi('eti-m-004', 'Improbidade administrativa', 'A', 'Qualquer pessoa pode representar para que se investigue ato de improbidade:', [
    'à autoridade administrativa competente.',
    'somente por meio de advogado.',
    'somente ao Presidente da República.',
    'apenas se for servidora do órgão.',
    'apenas depois de ação penal.',
  ], 'A representação é escrita ou reduzida a termo e assinada, com informações sobre o fato e as provas.', 'Representar é direito de todos.', 'Lei nº 8.429/1992, art. 14'),
  multi('eti-m-005', 'Lei Anticorrupção', 'B', 'A responsabilidade da empresa por ato lesivo à administração, na Lei Anticorrupção, é:', [
    'restrita às empresas públicas.',
    'objetiva, nas esferas administrativa e civil.',
    'subsidiária à do servidor envolvido.',
    'penal, com prisão da pessoa jurídica.',
    'subjetiva, com prova de culpa do dono.',
  ], 'Não se exige culpa da empresa. Os dirigentes respondem na medida da sua culpabilidade.', 'Empresa: objetiva. Dirigente: conforme a culpa.', 'Lei nº 12.846/2013, art. 2º'),
  multi('eti-m-006', 'Lei Anticorrupção', 'C', 'O acordo com a empresa que colabora efetivamente com a investigação chama-se:', [
    'transação penal.',
    'termo de fomento.',
    'acordo de leniência.',
    'consórcio público.',
    'termo de colaboração cultural.',
  ], 'Da colaboração devem resultar a identificação dos envolvidos, quando couber, e a obtenção célere de provas.', 'Leniência: colabora e reduz a pena.', 'Lei nº 12.846/2013, art. 16'),
  multi('eti-m-007', 'Conflito de interesses', 'E', 'Situação de confronto entre interesse público e privado que possa comprometer o interesse coletivo é:', [
    'nepotismo cruzado.',
    'desvio de função.',
    'abuso de autoridade.',
    'acumulação de cargos.',
    'conflito de interesses.',
  ], 'Não é preciso haver lesão ao patrimônio nem ganho do agente para o conflito existir.', 'Basta o risco ao interesse coletivo.', 'Lei nº 12.813/2013, art. 3º, I'),
  multi('eti-m-008', 'Conflito de interesses', 'B', 'Usar em proveito próprio informação privilegiada obtida no cargo federal, depois de deixá-lo:', [
    'é permitido após 6 meses.',
    'configura conflito de interesses a qualquer tempo.',
    'só é vedado durante a licença.',
    'é permitido após 1 ano.',
    'só é vedado aos ministros de Estado.',
  ], 'O prazo de 6 meses vale para outras situações, como certos vínculos profissionais.', 'Segredo do cargo não vence.', 'Lei nº 12.813/2013, art. 6º, I'),
  multi('eti-m-009', 'Integridade no serviço público', 'D', 'O conjunto de mecanismos de prevenção, detecção e correção de desvios em uma organização é o programa de:', [
    'modernização predial.',
    'demissão voluntária.',
    'progressão funcional.',
    'integridade.',
    'estágio.',
  ], 'Inclui código de ética, treinamento, canal de denúncia e apuração de irregularidades.', 'Integridade: prevenir, detectar, corrigir.'),
  multi('eti-m-010', 'Integridade no serviço público', 'C', 'Um servidor percebe que julgará pedido feito por seu irmão. A conduta ética é:', [
    'pedir que o irmão retire o parentesco do processo.',
    'decidir a favor, por conhecer bem o pedido.',
    'declarar o impedimento e afastar-se da decisão.',
    'decidir contra, para afastar suspeitas.',
    'decidir e avisar o chefe só se houver recurso.',
  ], 'A imparcialidade exige afastamento, qualquer que seja o sentido da decisão.', 'Parente no processo: fique fora.'),
]
