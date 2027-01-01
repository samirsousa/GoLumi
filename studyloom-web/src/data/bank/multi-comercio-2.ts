import { choicesOf } from './item.ts'

const multi = choicesOf('comercio', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const comercio2Multi = [
  multi('cin2-m-001', 'Política comercial', 'B', 'Exigir que alimento importado siga regra de rotulagem e segurança do país é exemplo de barreira:', [
    'de transporte.',
    'técnica ou sanitária.',
    'salarial.',
    'tarifária específica.',
    'cambial.',
  ], 'Ela é não tarifária. É legítima quando protege a saúde e não serve de disfarce para proteção comercial.', 'Regra de produto: barreira técnica.'),
  multi('cin2-m-002', 'Política comercial', 'A', 'Proteger por tempo limitado um setor novo, até que ele possa competir, é o argumento da:', [
    'indústria nascente.',
    'vantagem absoluta.',
    'nação mais favorecida.',
    'paridade de poder de compra.',
    'livre circulação.',
  ], 'O argumento é associado a Friedrich List.', 'Setor novo: nascente.'),
  multi('cin2-m-003', 'OMC', 'E', 'Um aumento súbito de importações causa prejuízo grave à indústria do país. A medida cabível é a:', [
    'moratória.',
    'compensatória.',
    'retaliação automática.',
    'antidumping.',
    'salvaguarda.',
  ], 'Ela não depende de prática desleal do exportador e deve ser temporária.', 'Surto de importação: salvaguarda.'),
  multi('cin2-m-004', 'OMC', 'D', 'A OMC foi criada em 1995, como resultado da rodada de negociações:', [
    'de Tóquio.',
    'de Doha.',
    'Kennedy.',
    'do Uruguai.',
    'de Genebra.',
  ], 'A Rodada Uruguai durou de 1986 a 1994. A de Doha começou em 2001.', 'Uruguai criou a OMC.'),
  multi('cin2-m-005', 'Integração e contratos', 'C', 'A eliminação de tarifas entre os membros, com cada um livre para definir a tarifa aos de fora, caracteriza a:', [
    'união aduaneira.',
    'união política.',
    'área de livre comércio.',
    'união monetária.',
    'união econômica.',
  ], 'Na união aduaneira, a tarifa para terceiros é comum.', 'Sem tarifa externa comum: área livre.'),
  multi('cin2-m-006', 'Integração e contratos', 'B', 'O Incoterm em que o vendedor entrega no destino, com os tributos de importação pagos, é o:', [
    'FCA.',
    'DDP.',
    'EXW.',
    'CFR.',
    'FOB.',
  ], 'É o termo de maior obrigação para o vendedor, o oposto do EXW.', 'DDP: tudo com o vendedor.'),
  multi('cin2-m-007', 'Integração e contratos', 'A', 'Na carta de crédito, o pagamento ao exportador é garantido:', [
    'pelo banco emissor.',
    'pela Receita Federal.',
    'pela seguradora da carga.',
    'pelo despachante.',
    'pelo transportador.',
  ], 'O banco paga se os documentos estiverem de acordo com as condições da carta.', 'Carta: banco garante.'),
]
