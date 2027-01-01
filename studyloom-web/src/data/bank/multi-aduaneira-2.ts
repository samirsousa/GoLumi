import { choicesOf } from './item.ts'

const multi = choicesOf('aduaneira', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const aduaneira2Multi = [
  multi('adu2-m-001', 'Imposto de Importação', 'A', 'A mercadoria brasileira exportada que volta ao país por defeito técnico, para reparo:', [
    'não é considerada estrangeira.',
    'paga o imposto em dobro.',
    'é sempre apreendida.',
    'paga imposto de exportação.',
    'é considerada abandonada.',
  ], 'Em regra, a mercadoria exportada que retorna é tratada como estrangeira. O defeito técnico é uma das exceções.', 'Voltou com defeito: sem imposto.', 'Decreto nº 6.759/2009, art. 70, II'),
  multi('adu2-m-002', 'Imposto de Importação', 'B', 'Quem guarda em depósito mercadoria sob controle aduaneiro é, quanto ao imposto de importação:', [
    'credor.',
    'responsável.',
    'fiscal.',
    'isento.',
    'contribuinte.',
  ], 'O contribuinte é o importador. O depositário e o transportador são responsáveis, nos termos da lei.', 'Guarda e transporta: responsável.', 'Decreto nº 6.759/2009, art. 105'),
  multi('adu2-m-003', 'Despacho aduaneiro', 'C', 'O ato que registra a conclusão da conferência aduaneira é:', [
    'o conhecimento de carga.',
    'a licença de importação.',
    'o desembaraço.',
    'o manifesto.',
    'a vistoria prévia.',
  ], 'Depois dele, a mercadoria pode ser entregue ao importador.', 'Conferiu e concluiu: desembaraço.', 'Decreto nº 6.759/2009, art. 571'),
  multi('adu2-m-004', 'Despacho aduaneiro', 'C', 'A bagagem que chega do exterior e não tem o despacho iniciado é considerada abandonada após:', [
    '15 dias',
    '30 dias',
    '45 dias',
    '90 dias',
    '120 dias',
  ], 'O prazo de 90 dias é o da carga comum descarregada em zona primária.', 'Bagagem: 45.', 'Decreto nº 6.759/2009, art. 642, II'),
  multi('adu2-m-005', 'Regimes aduaneiros especiais', 'D', 'Armazenar mercadoria estrangeira em recinto alfandegado, com os tributos suspensos, é o regime de:', [
    'loja franca.',
    'exportação temporária.',
    'drawback isenção.',
    'entreposto aduaneiro.',
    'trânsito aduaneiro.',
  ], 'A mercadoria fica guardada até ser despachada, reexportada ou ter outro destino autorizado.', 'Guardar: entreposto.', 'Decreto nº 6.759/2009, art. 404'),
  multi('adu2-m-006', 'Regimes aduaneiros especiais', 'A', 'Uma empresa importa insumos sob controle informatizado, para industrializar e exportar. O regime é o:', [
    'Recof.',
    'entreposto comum.',
    'Reporto.',
    'trânsito aduaneiro.',
    'Repetro.',
  ], 'Parte da mercadoria pode ser vendida no mercado interno, com pagamento dos tributos.', 'Indústria informatizada: Recof.', 'Decreto nº 6.759/2009, art. 420'),
]
