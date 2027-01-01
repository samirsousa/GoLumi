import { choicesOf } from './item.ts'

const multi = choicesOf('lgpd', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const lgpdMulti = [
  multi('lgp-m-001', 'Conceitos da LGPD', 'A', 'Para a LGPD, dado pessoal é a informação relacionada a:', [
    'pessoa natural identificada ou identificável.',
    'qualquer empresa com cadastro no país.',
    'pessoa natural falecida ou desconhecida.',
    'órgão público da União.',
    'pessoa jurídica de direito privado.',
  ], 'A lei protege a pessoa natural. Informações de empresas não são dados pessoais.', 'Dado pessoal é de gente.', 'Lei nº 13.709/2018, art. 5º, I'),
  multi('lgp-m-002', 'Conceitos da LGPD', 'D', 'É dado pessoal sensível, conforme a LGPD:', [
    'o número do telefone.',
    'o endereço residencial.',
    'a data de nascimento.',
    'a filiação a sindicato.',
    'o número do CPF.',
  ], 'Também são sensíveis os dados sobre origem racial, religião, opinião política, saúde, vida sexual, genética e biometria.', 'Sensível: o que pode discriminar.', 'Lei nº 13.709/2018, art. 5º, II'),
  multi('lgp-m-003', 'Conceitos da LGPD', 'E', 'Quem toma as decisões sobre o tratamento de dados pessoais é o:', [
    'encarregado.',
    'analista de sistemas.',
    'operador.',
    'titular.',
    'controlador.',
  ], 'O operador trata os dados em nome do controlador. O encarregado é o canal de comunicação.', 'Controlador decide, operador executa.', 'Lei nº 13.709/2018, art. 5º, VI'),
  multi('lgp-m-004', 'Conceitos da LGPD', 'B', 'O dado relativo a titular que não pode ser identificado, com uso de meios técnicos razoáveis, chama-se:', [
    'biométrico.',
    'anonimizado.',
    'público.',
    'sensível.',
    'compartilhado.',
  ], 'A anonimização retira a possibilidade de associar o dado, direta ou indiretamente, a alguém.', 'Sem dono possível: anonimizado.', 'Lei nº 13.709/2018, art. 5º, III'),
  multi('lgp-m-005', 'Princípios e bases legais', 'A', 'Pedir a religião do usuário para emitir uma certidão que não depende dela contraria o princípio da:', [
    'necessidade.',
    'responsabilização.',
    'transparência.',
    'qualidade dos dados.',
    'segurança.',
  ], 'O tratamento deve limitar-se ao mínimo necessário para a finalidade.', 'Necessidade: só o mínimo.', 'Lei nº 13.709/2018, art. 6º, III'),
  multi('lgp-m-006', 'Princípios e bases legais', 'C', 'Um tribunal trata dados para cumprir obrigação prevista em lei. O consentimento do titular:', [
    'pode ser dado pelo próprio tribunal.',
    'é exigido apenas se o titular for advogado.',
    'não é necessário, pois há outra base legal.',
    'deve ser renovado a cada mês.',
    'é sempre obrigatório e por escrito.',
  ], 'O consentimento é uma das hipóteses de tratamento. O cumprimento de obrigação legal é outra.', 'Consentimento é uma base, não a única.', 'Lei nº 13.709/2018, art. 7º, II'),
  multi('lgp-m-007', 'Princípios e bases legais', 'D', 'Sobre o consentimento, cabe provar que ele foi obtido conforme a lei:', [
    'ao operador terceirizado.',
    'à autoridade nacional.',
    'ao Ministério Público.',
    'ao controlador.',
    'ao titular dos dados.',
  ], 'O ônus da prova é do controlador, e o titular pode revogar o consentimento.', 'Quem usa o dado prova o consentimento.', 'Lei nº 13.709/2018, art. 8º, § 2º'),
  multi('lgp-m-008', 'Direitos do titular e segurança', 'C', 'Entre os direitos do titular dos dados está:', [
    'a dispensa de qualquer obrigação legal.',
    'a escolha do sistema usado pelo órgão.',
    'a correção de dados incompletos ou inexatos.',
    'a venda dos dados ao controlador.',
    'o acesso aos dados de outros titulares.',
  ], 'O titular também pode pedir confirmação do tratamento, acesso e portabilidade, entre outros.', 'Dado errado: peça a correção.', 'Lei nº 13.709/2018, art. 18, III'),
  multi('lgp-m-009', 'Direitos do titular e segurança', 'B', 'Ocorrido incidente de segurança que possa causar risco relevante aos titulares, o controlador deve comunicar:', [
    'a ninguém, até o fim da investigação.',
    'à autoridade nacional e aos titulares.',
    'apenas ao fornecedor do sistema.',
    'somente ao operador.',
    'somente à imprensa.',
  ], 'A comunicação menciona, no mínimo, os dados afetados, os titulares envolvidos e as medidas adotadas.', 'Vazou: avise a ANPD e o dono.', 'Lei nº 13.709/2018, art. 48'),
  multi('lgp-m-010', 'Direitos do titular e segurança', 'E', 'No tratamento de dados pessoais de crianças com base em consentimento, ele deve ser dado:', [
    'pela própria criança, de forma verbal.',
    'pelo conselho tutelar do município.',
    'pela escola em que ela está matriculada.',
    'pelos dois pais, em cartório.',
    'por pelo menos um dos pais ou pelo responsável legal.',
  ], 'O consentimento é específico e em destaque. O tratamento deve atender ao melhor interesse da criança.', 'Criança: um dos pais basta.', 'Lei nº 13.709/2018, art. 14, § 1º'),
]
