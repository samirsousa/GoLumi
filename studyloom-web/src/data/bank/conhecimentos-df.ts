import { itemsOf } from './item.ts'

const item = itemsOf('conhecimentos-df')

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const conhecimentosDf = [
  item('cdf-ce-001', 'Distrito Federal', 'E', 'o Distrito Federal pode dividir-se em municípios, se a população aprovar em plebiscito.', 'A Constituição veda a divisão do Distrito Federal em municípios.', 'DF não tem município.', 'CF, art. 32'),
  item('cdf-ce-002', 'Distrito Federal', 'C', 'ao Distrito Federal são atribuídas as competências legislativas dos estados e dos municípios.', 'Por isso o Distrito Federal institui, por exemplo, tanto o ICMS quanto o ISS.', 'DF soma estado e município.', 'CF, art. 32, § 1º'),
  item('cdf-ce-003', 'Distrito Federal', 'C', 'o Distrito Federal organiza-se em Regiões Administrativas.', 'A divisão visa à descentralização administrativa e ao melhor uso dos recursos.', 'No lugar de cidade, região administrativa.', 'Lei Orgânica do Distrito Federal, art. 10'),
  item('cdf-ce-004', 'Distrito Federal', 'E', 'o Poder Legislativo do Distrito Federal é exercido pela Assembleia Legislativa.', 'É exercido pela Câmara Legislativa, composta de deputados distritais.', 'DF: Câmara Legislativa.', 'Lei Orgânica do Distrito Federal, art. 60'),
  item('cdf-ce-005', 'Distrito Federal', 'C', 'o Poder Executivo do Distrito Federal é exercido pelo Governador, auxiliado pelos Secretários de Estado.', 'A Lei Orgânica trata também das atribuições privativas do Governador.', 'Governador e secretários.', 'Lei Orgânica do Distrito Federal, art. 87'),
  item('cdf-ce-006', 'Distrito Federal', 'E', 'a sede do governo do Distrito Federal fica fora de Brasília, por ser esta a Capital da República.', 'Brasília é ao mesmo tempo Capital da República e sede do governo do Distrito Federal.', 'Capital e sede do governo local.', 'Lei Orgânica do Distrito Federal, art. 6º'),
  item('cdf-ce-007', 'Entorno', 'C', 'a Região Integrada de Desenvolvimento do Distrito Federal e Entorno inclui municípios de Goiás e de Minas Gerais.', 'A RIDE articula a ação administrativa da União, dos dois estados e do Distrito Federal.', 'RIDE: DF, GO e MG.', 'Lei Complementar nº 94/1998, art. 1º'),
  item('cdf-ce-008', 'Entorno', 'E', 'a RIDE é um estado da Federação criado para administrar o entorno de Brasília.', 'É uma região de articulação administrativa, sem autonomia política.', 'RIDE articula, não governa.', 'Lei Complementar nº 94/1998, art. 1º'),
  item('cdf-ce-009', 'Entorno', 'C', 'os serviços públicos comuns ao Distrito Federal e aos municípios da RIDE são de interesse da região.', 'A lei destaca as áreas de infraestrutura e de geração de empregos.', 'Serviço comum, interesse comum.', 'Lei Complementar nº 94/1998, art. 3º'),
]
