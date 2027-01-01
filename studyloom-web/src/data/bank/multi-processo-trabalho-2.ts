import { choicesOf } from './item.ts'

const multi = choicesOf('processo-trabalho', 80)

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const processoTrabalho2Multi = [
  multi('prt2-m-001', 'Partes e audiência', 'B', 'A reclamação trabalhista pode ser apresentada:', [
    'apenas pelo sindicato.',
    'por escrito ou verbalmente.',
    'apenas por advogado.',
    'apenas em cartório.',
    'apenas por escrito.',
  ], 'Se for verbal, é reduzida a termo por servidor.', 'Falou ou escreveu, vale.', 'CLT, art. 840'),
  multi('prt2-m-002', 'Partes e audiência', 'B', 'Na reclamação escrita, o pedido deve ser certo, determinado e:', [
    'assinado por testemunhas.',
    'com indicação do valor.',
    'aprovado pelo sindicato.',
    'registrado em cartório.',
    'limitado a 10 salários.',
  ], 'O pedido que não atende a esses requisitos é extinto sem resolução do mérito.', 'Pediu, deu valor.', 'CLT, art. 840, § 1º'),
  multi('prt2-m-003', 'Partes e audiência', 'D', 'O direito de empregado e empregador atuarem sem advogado, previsto na CLT, é conhecido como:', [
    'sucumbência.',
    'habeas data.',
    'litisconsórcio.',
    'jus postulandi.',
    'preclusão.',
  ], 'O TST limita esse direito: ele não vale, por exemplo, para recursos ao próprio TST.', 'Parte fala por si.', 'CLT, art. 791'),
  multi('prt2-m-004', 'Partes e audiência', 'C', 'Se o reclamado falta à audiência sem motivo, ocorre:', [
    'extinção da dívida.',
    'adiamento automático.',
    'revelia e confissão quanto aos fatos.',
    'arquivamento do processo.',
    'absolvição do reclamado.',
  ], 'Arquivamento é o efeito da falta do reclamante.', 'Réu faltou: revel.', 'CLT, art. 844'),
  multi('prt2-m-005', 'Partes e audiência', 'B', 'O preposto que representa a empresa na audiência:', [
    'deve ser sócio.',
    'não precisa ser empregado dela.',
    'deve ser gerente.',
    'deve ter 10 anos de casa.',
    'deve ser advogado.',
  ], 'A regra foi incluída em 2017. Ele precisa conhecer os fatos.', 'Preposto sabe do fato.', 'CLT, art. 843, § 3º'),
  multi('prt2-m-006', 'Partes e audiência', 'C', 'Sem acordo, o reclamado apresenta a defesa oral em até:', [
    '5 minutos',
    '10 minutos',
    '20 minutos',
    '30 minutos',
    '60 minutos',
  ], 'Ele também pode apresentar defesa escrita pelo processo eletrônico até a audiência.', 'Defesa: 20 minutos.', 'CLT, art. 847'),
  multi('prt2-m-007', 'Partes e audiência', 'C', 'O fato que extingue o direito do empregado, como o pagamento, deve ser provado pelo:', [
    'perito.',
    'sindicato.',
    'reclamado.',
    'juiz.',
    'reclamante.',
  ], 'Ao reclamante cabe o fato constitutivo. Ao reclamado, o impeditivo, modificativo ou extintivo.', 'Pagou? Prove.', 'CLT, art. 818, II'),
  multi('prt2-m-008', 'Partes e audiência', 'E', 'A parte que altera a verdade dos fatos age como litigante de má-fé e está sujeita a:', [
    'prisão por 24 horas.',
    'proibição de recorrer.',
    'perda do emprego.',
    'suspensão dos direitos políticos.',
    'multa sobre o valor da causa.',
  ], 'A multa é superior a 1% e inferior a 10% do valor corrigido da causa, além da indenização à outra parte.', 'Mentiu no processo: multa.', 'CLT, art. 793-C'),
  multi('prt2-m-009', 'Procedimento sumaríssimo', 'D', 'No procedimento sumaríssimo, a citação por edital:', [
    'depende do sindicato.',
    'é feita após 15 dias.',
    'é feita só no interior.',
    'não é feita.',
    'é a regra.',
  ], 'O autor deve indicar corretamente o nome e o endereço do reclamado.', 'Sumaríssimo sem edital.', 'CLT, art. 852-B, II'),
  multi('prt2-m-010', 'Procedimento sumaríssimo', 'D', 'As causas do rito sumaríssimo são instruídas e julgadas em audiência:', [
    'dupla.',
    'secreta.',
    'coletiva.',
    'única.',
    'itinerante.',
  ], 'A concentração dos atos torna o processo mais rápido.', 'Uma só.', 'CLT, art. 852-C'),
  multi('prt2-m-011', 'Procedimento sumaríssimo', 'B', 'No sumaríssimo, cada parte pode levar até:', [
    '1 testemunha',
    '2 testemunhas',
    '3 testemunhas',
    '5 testemunhas',
    '6 testemunhas',
  ], 'No rito comum são 3, e no inquérito para apuração de falta grave, 6.', 'Sumaríssimo: 2.', 'CLT, art. 852-H, § 2º'),
  multi('prt2-m-012', 'Recursos e execução', 'B', 'Os embargos de declaração na Justiça do Trabalho têm prazo de:', [
    '2 dias',
    '5 dias',
    '8 dias',
    '10 dias',
    '15 dias',
  ], 'É exceção à regra de 8 dias dos recursos trabalhistas.', 'Declaração: cinco.', 'CLT, art. 897-A'),
  multi('prt2-m-013', 'Recursos e execução', 'A', 'Contra decisão interlocutória, no processo do trabalho, em regra:', [
    'não cabe recurso imediato.',
    'cabe apelação.',
    'cabe recurso de revista.',
    'cabe agravo de petição.',
    'cabe recurso ordinário imediato.',
  ], 'A questão é apreciada no recurso contra a decisão definitiva.', 'Espera a decisão final.', 'CLT, art. 893, § 1º'),
  multi('prt2-m-014', 'Recursos e execução', 'A', 'Contra acórdão de TRT em recurso ordinário que viola lei federal, em dissídio individual, cabe:', [
    'recurso de revista.',
    'apelação.',
    'embargos à execução.',
    'recurso ordinário.',
    'agravo de petição.',
  ], 'O recurso de revista é julgado por turma do TST.', 'Do TRT ao TST: revista.', 'CLT, art. 896'),
  multi('prt2-m-015', 'Recursos e execução', 'E', 'A sentença reconhece horas extras, mas não diz o valor. Antes de executar, é preciso:', [
    'a citação por edital.',
    'a homologação sindical.',
    'o arquivamento.',
    'novo dissídio.',
    'a liquidação.',
  ], 'A liquidação pode ser feita por cálculo, arbitramento ou artigos.', 'Achar o valor: liquidar.', 'CLT, art. 879'),
]
