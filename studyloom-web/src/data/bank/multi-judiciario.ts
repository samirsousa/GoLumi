import { choicesOf } from './item.ts'

const multi = choicesOf('judiciario', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const judiciarioMulti = [
  multi('jud-m-001', 'Sustentabilidade no Judiciário', 'C', 'O Plano de Logística Sustentável (PLS) é instrumento que:', [
    'substitui o orçamento anual do tribunal.',
    'define a pauta de julgamento de cada sessão.',
    'reúne objetivos, indicadores, metas e ações de sustentabilidade.',
    'regula o concurso para juiz substituto.',
    'fixa os vencimentos dos servidores do órgão.',
  ], 'O PLS alinha-se à Estratégia Nacional do Judiciário e permite acompanhar práticas de sustentabilidade e racionalização.', 'PLS: plano com meta e indicador.', 'Resolução CNJ nº 400/2021, art. 5º'),
  multi('jud-m-002', 'Sustentabilidade no Judiciário', 'B', 'As ações de sustentabilidade do Judiciário devem ser ambientalmente corretas, economicamente viáveis e:', [
    'juridicamente sigilosas.',
    'socialmente justas e inclusivas.',
    'restritas aos magistrados.',
    'executadas só por empresas privadas.',
    'limitadas ao consumo de papel.',
  ], 'A resolução acrescenta que elas devem ser culturalmente diversas e pautadas na integridade.', 'Ambiental, econômico e social juntos.', 'Resolução CNJ nº 400/2021, art. 2º'),
  multi('jud-m-003', 'Sustentabilidade no Judiciário', 'A', 'A Comissão Gestora do PLS é presidida por:', [
    'um magistrado.',
    'um servidor da limpeza.',
    'um representante da OAB.',
    'um fornecedor contratado.',
    'um membro do Ministério Público.',
  ], 'A comissão tem, no mínimo, cinco servidores titulares de unidade, com as áreas exigidas pela norma.', 'Comissão do PLS: juiz preside.', 'Resolução CNJ nº 400/2021, art. 18'),
  multi('jud-m-004', 'Sustentabilidade no Judiciário', 'B', 'Com as medidas de redução e compensação de gases de efeito estufa, os órgãos do Judiciário buscam a neutralidade de carbono até:', [
    '2027',
    '2030',
    '2035',
    '2040',
    '2050',
  ], 'A meta coincide com o prazo da Agenda 2030 da ONU.', 'Carbono zero: 2030.', 'Resolução CNJ nº 400/2021, art. 24'),
  multi('jud-m-005', 'Assédio e discriminação', 'D', 'Para a Resolução CNJ nº 351/2020, o assédio moral:', [
    'depende de lesão física.',
    'só ocorre de chefe para subordinado.',
    'exige prova de intenção de prejudicar.',
    'independe da intenção de quem o pratica.',
    'só existe em conduta presencial.',
  ], 'A norma define a conduta abusiva pela violação da dignidade, sem exigir intencionalidade, e alcança meios virtuais.', 'Intenção não é requisito.', 'Resolução CNJ nº 351/2020, art. 2º, I'),
  multi('jud-m-006', 'Assédio e discriminação', 'D', 'A política contra assédio e discriminação do Judiciário alcança:', [
    'apenas condutas entre pessoas do mesmo cargo.',
    'apenas magistrados e servidores efetivos.',
    'apenas fatos ocorridos dentro do prédio.',
    'também estagiários, aprendizes e prestadores de serviços.',
    'apenas servidores em estágio probatório.',
  ], 'A resolução inclui ainda voluntários e outros colaboradores.', 'Protege todos que trabalham ali.', 'Resolução CNJ nº 351/2020, art. 1º, parágrafo único'),
  multi('jud-m-007', 'Assédio e discriminação', 'A', 'Pode noticiar assédio ou discriminação:', [
    'a vítima ou qualquer pessoa que saiba dos fatos.',
    'somente a vítima, por escrito.',
    'somente quem tiver advogado.',
    'somente o sindicato da categoria.',
    'somente o chefe imediato.',
  ], 'Exigir que só a vítima noticie dificultaria a prevenção.', 'Viu ou sofreu: pode noticiar.', 'Resolução CNJ nº 351/2020, art. 12'),
  multi('jud-m-008', 'Assédio e discriminação', 'E', 'O acolhimento da pessoa afetada por assédio, segundo a resolução:', [
    'é público, para servir de exemplo.',
    'depende de sentença judicial.',
    'só começa após a punição do agressor.',
    'substitui a apuração dos fatos.',
    'é distinto e autônomo em relação ao processo disciplinar.',
  ], 'O acolhimento segue a lógica do cuidado, com sigilo profissional, e não depende de procedimento formal.', 'Acolher não é punir.', 'Resolução CNJ nº 351/2020, art. 8º'),
  multi('jud-m-009', 'Assédio e discriminação', 'B', 'Excluir de reuniões, sem motivo, uma servidora por causa da sua religião configura:', [
    'mera descortesia sem relevância.',
    'discriminação.',
    'gestão participativa.',
    'assédio sexual.',
    'exercício regular da chefia.',
  ], 'É exclusão fundada em religião que atenta contra a igualdade de direitos no trabalho.', 'Excluir por religião é discriminar.', 'Resolução CNJ nº 351/2020, art. 2º, IV'),
]
