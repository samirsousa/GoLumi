import { choicesOf } from './item.ts'

const multi = choicesOf('civil', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const civil2Multi = [
  multi('civ2-m-001', 'Lei de Introdução e pessoas', 'B', 'Uma lei nova revoga a anterior quando:', [
    'trata de assunto diferente.',
    'regula inteiramente a mesma matéria.',
    'cita a lei antiga como exemplo.',
    'é publicada no mesmo ano.',
    'cria regra especial ao lado da geral.',
  ], 'A revogação também ocorre de forma expressa ou por incompatibilidade.', 'Cobriu tudo: revogou.', 'Decreto-Lei nº 4.657/1942, art. 2º, § 1º'),
  multi('civ2-m-002', 'Lei de Introdução e pessoas', 'E', 'A lei revogadora perde a vigência. A lei que ela havia revogado:', [
    'volta a valer de imediato.',
    'volta a valer após 45 dias.',
    'volta a valer se for mais benéfica.',
    'volta a valer por decreto.',
    'não volta a valer, salvo disposição expressa.',
  ], 'A repristinação não é automática no direito brasileiro.', 'Morta não ressuscita sozinha.', 'Decreto-Lei nº 4.657/1942, art. 2º, § 3º'),
  multi('civ2-m-003', 'Lei de Introdução e pessoas', 'D', 'Deixar de cumprir a lei alegando que não a conhecia:', [
    'é aceito uma única vez.',
    'é aceito em contratos.',
    'é aceito para estrangeiros.',
    'não é aceito.',
    'depende do juiz.',
  ], 'A lei é de conhecimento presumido depois de publicada.', 'Não saber não livra.', 'Decreto-Lei nº 4.657/1942, art. 3º'),
  multi('civ2-m-004', 'Lei de Introdução e pessoas', 'A', 'Em regra, a personalidade civil da pessoa começa:', [
    'do nascimento com vida.',
    'aos 16 anos.',
    'aos 18 anos.',
    'do registro em cartório.',
    'da concepção, sem ressalva.',
  ], 'A lei protege, desde a concepção, os direitos do nascituro.', 'Nasceu vivo: pessoa.', 'Código Civil, art. 2º'),
  multi('civ2-m-005', 'Lei de Introdução e pessoas', 'D', 'Aos 16 e 17 anos, a pessoa é, em regra:', [
    'absolutamente incapaz.',
    'impedida de ter bens.',
    'plenamente capaz.',
    'relativamente incapaz.',
    'sem personalidade.',
  ], 'Ela pratica os atos da vida civil com assistência. Antes dos 16, é representada.', '16 e 17: assistido.', 'Código Civil, art. 4º, I'),
  multi('civ2-m-006', 'Negócio jurídico e obrigações', 'B', 'A parte que, por inexperiência, aceita prestação muito desproporcional sofre:', [
    'simulação.',
    'lesão.',
    'fraude contra credores.',
    'coação.',
    'dolo.',
  ], 'Na lesão, há necessidade ou inexperiência e desproporção. No estado de perigo, há ameaça de dano grave à pessoa.', 'Inexperiente e desproporcional: lesão.', 'Código Civil, art. 157'),
  multi('civ2-m-007', 'Negócio jurídico e obrigações', 'D', 'O negócio jurídico simulado é:', [
    'ineficaz por dois anos.',
    'válido entre as partes.',
    'anulável.',
    'nulo.',
    'inexistente só se escrito.',
  ], 'Subsiste o que se dissimulou, se válido na substância e na forma.', 'Simulou: nulo.', 'Código Civil, art. 167'),
  multi('civ2-m-008', 'Negócio jurídico e obrigações', 'B', 'O contrato feito sob ameaça de mal grave à família é anulável por:', [
    'erro.',
    'coação.',
    'lesão.',
    'reserva mental.',
    'simulação.',
  ], 'A ameaça precisa causar temor de dano iminente e considerável.', 'Ameaça: coação.', 'Código Civil, art. 151'),
  multi('civ2-m-009', 'Negócio jurídico e obrigações', 'A', 'Quem causa dano por ação culposa fica obrigado a:', [
    'reparar o dano.',
    'pedir desculpas em público.',
    'perder os direitos civis.',
    'cumprir pena de prisão.',
    'mudar de endereço.',
  ], 'O ato ilícito gera o dever de indenizar, mesmo que o dano seja só moral.', 'Causou, repara.', 'Código Civil, art. 927'),
  multi('civ2-m-010', 'Negócio jurídico e obrigações', 'A', 'O empregador responde pelo dano que o empregado causa a terceiro no trabalho:', [
    'ainda que não tenha culpa.',
    'só se demitir o empregado.',
    'só se tiver dado a ordem.',
    'só se houver seguro.',
    'nunca.',
  ], 'A responsabilidade do empregador por ato do empregado, no exercício do trabalho, é objetiva.', 'Empregador responde.', 'Código Civil, art. 933'),
  multi('civ2-m-011', 'Negócio jurídico e obrigações', 'C', 'A pretensão de reparação civil prescreve, pelo Código Civil, em:', [
    '1 ano',
    '2 anos',
    '3 anos',
    '5 anos',
    '10 anos',
  ], 'O prazo geral de 10 anos vale apenas quando a lei não fixa outro menor.', 'Reparar: três.', 'Código Civil, art. 206, § 3º, V'),
  multi('civ2-m-012', 'Consumidor', 'E', 'O fornecedor responde pelos danos causados por defeito do produto:', [
    'somente após 1 ano.',
    'somente se confessar.',
    'somente se houver garantia escrita.',
    'somente se agir com dolo.',
    'independentemente de culpa.',
  ], 'A responsabilidade pelo fato do produto é, em regra, objetiva.', 'Defeito: sem discutir culpa.', 'Lei nº 8.078/1990, art. 12'),
  multi('civ2-m-013', 'Consumidor', 'E', 'O profissional liberal responde por dano ao consumidor:', [
    'independentemente de culpa.',
    'apenas perante o conselho.',
    'nunca.',
    'somente com dolo.',
    'mediante verificação de culpa.',
  ], 'É a exceção à regra da responsabilidade objetiva do fornecedor.', 'Liberal: tem de provar culpa.', 'Lei nº 8.078/1990, art. 14, § 4º'),
  multi('civ2-m-014', 'Consumidor', 'C', 'A publicidade capaz de induzir o consumidor a erro é chamada de:', [
    'institucional.',
    'comparativa.',
    'enganosa.',
    'abusiva.',
    'subliminar.',
  ], 'A abusiva é a discriminatória ou que explora medo e superstição, por exemplo.', 'Induz a erro: enganosa.', 'Lei nº 8.078/1990, art. 37, § 1º'),
  multi('civ2-m-015', 'Consumidor', 'C', 'O vício do produto não foi resolvido em 30 dias. O consumidor pode escolher:', [
    'apenas um vale-compra.',
    'apenas novo conserto.',
    'a troca, a devolução do valor ou o abatimento.',
    'apenas a troca.',
    'apenas reclamar ao fabricante.',
  ], 'A escolha entre as três opções é do consumidor.', 'Passou de 30: ele escolhe.', 'Lei nº 8.078/1990, art. 18, § 1º'),
]
