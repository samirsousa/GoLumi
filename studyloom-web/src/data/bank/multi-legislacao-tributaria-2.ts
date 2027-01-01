import { choicesOf } from './item.ts'

const multi = choicesOf('legislacao-tributaria', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const legislacaoTributaria2Multi = [
  multi('ltr2-m-001', 'Imposto de Renda', 'A', 'O imposto de renda das empresas é apurado, em regra, por períodos:', [
    'trimestrais.',
    'mensais.',
    'bienais.',
    'semanais.',
    'semestrais.',
  ], 'Os períodos encerram-se em março, junho, setembro e dezembro. No lucro real, há a opção pelo ajuste anual.', 'Regra: por trimestre.', 'Decreto nº 9.580/2018, art. 217'),
  multi('ltr2-m-002', 'Imposto de Renda', 'B', 'Uma loja paga imposto pelo lucro presumido. O percentual geral de presunção sobre a receita bruta é de:', [
    '1,6%',
    '8%',
    '15%',
    '25%',
    '32%',
  ], 'O percentual de 32% é usado para serviços em geral, e o de 1,6%, na revenda de combustíveis.', 'Comércio: 8.', 'Decreto nº 9.580/2018, art. 591'),
  multi('ltr2-m-003', 'ITR', 'C', 'O valor do ITR é calculado pela aplicação da alíquota sobre:', [
    'a renda do proprietário.',
    'o preço do último aluguel.',
    'o valor da terra nua tributável.',
    'o valor da colheita do ano.',
    'o valor das construções.',
  ], 'Construções, culturas e pastagens plantadas não compõem o valor da terra nua.', 'ITR: terra nua.', 'Lei nº 9.393/1996, art. 11'),
  multi('ltr2-m-004', 'Simples Nacional', 'D', 'O microempreendedor individual pode recolher os tributos do Simples Nacional:', [
    'em parcela única anual.',
    'em percentual da folha.',
    'em valor definido pelo município.',
    'em valores fixos mensais.',
    'em alíquota sobre o lucro.',
  ], 'O valor não depende da receita obtida no mês.', 'MEI: valor fixo.', 'Lei Complementar nº 123/2006, art. 18-A'),
  multi('ltr2-m-005', 'Simples Nacional', 'A', 'Uma pequena empresa tem sócio que mora no exterior. Quanto ao Simples Nacional, ela:', [
    'não pode recolher por ele.',
    'pode optar, sem restrição.',
    'paga em dobro.',
    'pode optar após um ano.',
    'é obrigada a aderir.',
  ], 'A lei lista situações que impedem o recolhimento pelo Simples, e essa é uma delas.', 'Sócio fora do país: fora do Simples.', 'Lei Complementar nº 123/2006, art. 17, II'),
  multi('ltr2-m-006', 'IBS e CBS', 'B', 'A devolução personalizada de IBS e CBS, conhecida como cashback, destina-se a:', [
    'produtores rurais.',
    'famílias de baixa renda.',
    'servidores públicos.',
    'turistas estrangeiros.',
    'empresas exportadoras.',
  ], 'A família deve estar inscrita no CadÚnico e atender aos requisitos da lei.', 'Cashback: baixa renda.', 'Lei Complementar nº 214/2025, art. 112'),
]
