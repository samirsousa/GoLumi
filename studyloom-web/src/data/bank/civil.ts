import { itemsOf } from './item.ts'

const item = itemsOf('civil')

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const civil = [
  item('civ-ce-001', 'Pessoas e bens', 'E', 'a pessoa com deficiência é absolutamente incapaz para os atos da vida civil.', 'Só os menores de 16 anos são absolutamente incapazes.', 'Deficiência não retira capacidade.', 'Código Civil, art. 3º'),
  item('civ-ce-002', 'Pessoas e bens', 'C', 'a menoridade cessa aos 18 anos completos.', 'Há casos em que a incapacidade cessa antes, como a emancipação e o casamento.', 'Dezoito: capaz.', 'Código Civil, art. 5º'),
  item('civ-ce-003', 'Pessoas e bens', 'C', 'as autarquias são pessoas jurídicas de direito público interno.', 'Também são a União, os estados, o Distrito Federal, os municípios e outras entidades públicas criadas por lei.', 'Autarquia é pública.', 'Código Civil, art. 41'),
  item('civ-ce-004', 'Pessoas e bens', 'E', 'os rios e as ruas são bens públicos dominicais.', 'São bens de uso comum do povo.', 'Rua é de uso comum.', 'Código Civil, art. 99, I'),
  item('civ-ce-005', 'Pessoas e bens', 'E', 'o mero inadimplemento de dívida autoriza, no Código Civil, a desconsideração da personalidade jurídica.', 'É preciso haver abuso, por desvio de finalidade ou confusão patrimonial.', 'Dever não é abusar.', 'Código Civil, art. 50'),
  item('civ-ce-006', 'Negócio jurídico', 'C', 'o negócio jurídico viciado por dolo é anulável.', 'O mesmo vale para erro, coação, estado de perigo, lesão e fraude contra credores.', 'Vício de vontade: anulável.', 'Código Civil, art. 171, II'),
  item('civ-ce-007', 'Negócio jurídico', 'E', 'o negócio jurídico nulo pode ser confirmado pelas partes e convalesce com o tempo.', 'O nulo não admite confirmação nem convalesce. O anulável admite.', 'Nulo não se cura.', 'Código Civil, art. 169'),
  item('civ-ce-008', 'Negócio jurídico', 'C', 'a doação feita por devedor já insolvente pode ser anulada pelos credores prejudicados, como fraude contra credores.', 'Na transmissão gratuita, a lei não exige que o devedor saiba da própria insolvência.', 'Deu o que devia: fraude.', 'Código Civil, art. 158'),
  item('civ-ce-009', 'Negócio jurídico', 'C', 'quem causa dano por ato ilícito, ainda que apenas moral, fica obrigado a repará-lo.', 'O dever de reparar alcança o dano material e o moral.', 'Causou dano, repara.', 'Código Civil, art. 186 e 927'),
  item('civ-ce-010', 'Direito empresarial', 'E', 'a inscrição do empresário no registro público pode ser feita até um ano depois do início da atividade.', 'A inscrição é obrigatória antes do início da atividade.', 'Registra antes de abrir.', 'Código Civil, art. 967'),
  item('civ-ce-011', 'Direito empresarial', 'C', 'na sociedade limitada, a responsabilidade do sócio é restrita ao valor de suas quotas, mas todos respondem pela integralização do capital.', 'A responsabilidade pela integralização é solidária.', 'Limitada à quota, solidária no que falta.', 'Código Civil, art. 1.052'),
  item('civ-ce-012', 'Direito empresarial', 'E', 'a sociedade limitada precisa ter pelo menos dois sócios.', 'A lei admite a sociedade limitada com uma única pessoa.', 'Limitada pode ser de um só.', 'Código Civil, art. 1.052, § 1º'),
  item('civ-ce-013', 'Direito empresarial', 'C', 'quem adquire o estabelecimento responde pelos débitos anteriores regularmente contabilizados.', 'O devedor primitivo continua solidariamente obrigado por um ano.', 'Comprou a loja, veio a dívida.', 'Código Civil, art. 1.146'),
  item('civ-ce-014', 'Direito empresarial', 'E', 'o vendedor do estabelecimento pode abrir negócio concorrente no mês seguinte, ainda que o contrato não trate do assunto.', 'Sem autorização expressa, ele não pode fazer concorrência ao adquirente nos cinco anos seguintes.', 'Vendeu: cinco anos sem concorrer.', 'Código Civil, art. 1.147'),
  item('civ-ce-015', 'Direito empresarial', 'E', 'a empresa pública pode pedir recuperação judicial.', 'A lei não se aplica a empresa pública nem a sociedade de economia mista.', 'Estatal fica fora.', 'Lei nº 11.101/2005, art. 2º, I'),
  item('civ-ce-016', 'Direito empresarial', 'C', 'a recuperação judicial exige que o devedor exerça regularmente suas atividades há mais de dois anos.', 'Há ainda outros requisitos, como não ser falido.', 'Dois anos de vida regular.', 'Lei nº 11.101/2005, art. 48'),
]
