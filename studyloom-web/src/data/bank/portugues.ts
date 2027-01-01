import { itemsOf } from './item.ts'

const item = itemsOf('portugues')

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const portugues = [
  item('por-001', 'Crase', 'C', 'está correto o emprego do acento grave em "A viatura chegou às 14 horas".', 'Usa-se crase na indicação de hora determinada.', 'Troque por "ao meio-dia": se der "ao", há crase.'),
  item('por-002', 'Crase', 'E', 'está correto o emprego do acento grave em "O agente entregou o documento à ela".', 'Não há crase antes de pronome pessoal.', 'Antes de "ela", não há artigo.'),
  item('por-003', 'Crase', 'C', 'em "Refiro-me àquele condutor", o acento grave resulta da união da preposição "a" com o "a" inicial de "aquele".', 'O verbo "referir-se" pede a preposição "a".', 'A + aquele = àquele.'),
  item('por-004', 'Crase', 'E', 'em "O policial ficou frente à frente com o suspeito", o acento grave está correto.', 'Em expressões com palavras repetidas, como "frente a frente" e "cara a cara", não há crase.', 'Palavra repetida: sem crase.'),
  item('por-005', 'Concordância', 'E', 'está correta a concordância em "Houveram muitos acidentes no feriado".', '"Haver" no sentido de existir é impessoal e fica no singular.', 'Haver = existir: singular.'),
  item('por-006', 'Concordância', 'E', 'está correta a concordância em "Existe muitas curvas nesse trecho".', '"Existir" concorda com o sujeito: existem muitas curvas.', 'Existir concorda. Haver, não.'),
  item('por-007', 'Concordância', 'C', 'está correta a concordância em "É proibida a entrada de veículos pesados".', 'Com o artigo "a", o adjetivo concorda: é proibida a entrada. Sem artigo, fica "é proibido entrada".', 'Tem artigo? Concorde.'),
  item('por-008', 'Concordância', 'E', 'está correta a concordância em "Seguem anexo os relatórios da operação".', '"Anexo" é adjetivo e concorda com o substantivo: seguem anexos os relatórios.', 'Anexo varia. "Em anexo", não.'),
  item('por-009', 'Concordância', 'C', 'em "Mais de um condutor foi multado", o verbo no singular está correto.', 'A expressão "mais de um" leva o verbo ao singular, em regra.', 'Mais de um: singular.'),
  item('por-010', 'Regência', 'C', 'está correta a regência em "O motorista obedeceu à sinalização".', '"Obedecer" pede a preposição "a".', 'Quem obedece, obedece a.'),
  item('por-011', 'Regência', 'E', 'está de acordo com a norma-padrão a regência em "Prefiro estudar do que descansar".', '"Preferir" pede a preposição "a": prefiro estudar a descansar.', 'Prefere-se isto a aquilo.'),
  item('por-012', 'Regência', 'C', 'em "O perito assistiu ao vídeo da colisão", o verbo está empregado no sentido de ver.', 'Nesse sentido, "assistir" pede a preposição "a".', 'Assistir a = ver.'),
  item('por-013', 'Regência', 'E', 'está correta a regência em "O prazo que dispomos é curto".', '"Dispor" pede a preposição "de": o prazo de que dispomos.', 'A preposição vem antes do "que".'),
  item('por-014', 'Colocação pronominal', 'E', 'segundo a norma-padrão, está correta a colocação do pronome em "Não informaram-me o local da prova".', 'A palavra negativa atrai o pronome para antes do verbo.', 'Negação puxa o pronome.'),
  item('por-015', 'Colocação pronominal', 'E', 'segundo a norma-padrão, está correta a colocação do pronome em "Me informaram o local da prova".', 'Não se inicia período com pronome átono: informaram-me o local.', 'Frase não começa com pronome átono.'),
  item('por-016', 'Colocação pronominal', 'C', 'em "Entregar-lhe-ei o documento amanhã", ocorre mesóclise, possível com o futuro do presente.', 'A mesóclise ocorre com os futuros do presente e do pretérito, quando não há palavra atrativa.', 'Futuro no início: pronome no meio.'),
  item('por-017', 'Conectores e coesão', 'C', 'em "Estudou muito, porém não foi aprovado", a troca de "porém" por "contudo" manteria o sentido.', 'Os dois conectores são adversativos.', 'Porém, contudo, todavia, entretanto.'),
  item('por-018', 'Conectores e coesão', 'E', 'em "Embora chovesse, a operação foi mantida", o conector expressa causa.', '"Embora" expressa concessão: um obstáculo que não impede o fato principal.', 'Embora = apesar de.'),
  item('por-019', 'Conectores e coesão', 'C', 'em "Como a pista estava molhada, o motorista reduziu a velocidade", "como" expressa causa.', 'Equivale a "já que" ou "porque".', 'Como no início da frase: teste "já que".'),
  item('por-020', 'Conectores e coesão', 'E', '"mas" e "mais" são intercambiáveis em "Queria viajar, mas estava cansado".', '"Mas" é conjunção adversativa. "Mais" indica quantidade ou intensidade.', 'Mas = porém. Mais = contrário de menos.'),
  item('por-021', 'Conectores e coesão', 'C', 'em "O condutor que bebeu foi preso", a oração "que bebeu" restringe o sentido de "condutor".', 'Sem vírgulas, a oração adjetiva é restritiva.', 'Sem vírgula restringe. Com vírgula explica.'),
  item('por-022', 'Pontuação', 'E', 'em "Os motoristas, reduziram a velocidade", a vírgula está correta porque marca uma pausa.', 'Não se separa o sujeito do verbo por vírgula.', 'Sujeito e verbo não se separam.'),
  item('por-023', 'Pontuação', 'C', 'em "Ontem à noite, a equipe interditou a rodovia", a vírgula isola um adjunto adverbial deslocado.', 'O adjunto de tempo veio antes do sujeito.', 'Adjunto na frente: vírgula.'),
  item('por-024', 'Pontuação', 'C', 'a retirada das duas vírgulas em "Os agentes, que estavam cansados, encerraram o turno" alteraria o sentido.', 'Com vírgulas, todos os agentes estavam cansados. Sem elas, só parte deles.', 'A vírgula muda quem entra na conta.'),
  item('por-025', 'Ortografia e classes de palavras', 'C', 'está correta a grafia em "Ele não veio porque estava doente".', '"Porque" junto e sem acento introduz causa ou explicação.', 'Resposta e causa: porque junto.'),
  item('por-026', 'Ortografia e classes de palavras', 'E', 'está correta a grafia em "O evento foi cancelado; não sei o por quê".', 'Substantivado pelo artigo, grafa-se "porquê": junto e com acento.', 'Com artigo: o porquê.'),
  item('por-027', 'Ortografia e classes de palavras', 'E', 'em "Havia bastante candidatos na sala", a palavra "bastante" está corretamente empregada.', 'Antes de substantivo, ela varia: bastantes candidatos.', 'Troque por "muitos": se variar, varia.'),
  item('por-028', 'Ortografia e classes de palavras', 'C', 'em "O policial agiu rápido", a palavra "rápido" tem valor de advérbio.', 'Ela modifica o verbo e equivale a "rapidamente".', 'Modifica o verbo: advérbio.'),
  item('por-029', 'Redação oficial', 'C', 'segundo o Manual de Redação da Presidência da República, a redação oficial deve ter clareza, concisão e impessoalidade.', 'O Manual inclui também objetividade, coesão, coerência, formalidade e uso da norma-padrão.', 'Claro, curto e impessoal.'),
  item('por-030', 'Redação oficial', 'E', 'na redação oficial, recomenda-se o fecho "Atenciosamente" para autoridades de hierarquia superior à do remetente.', 'Para autoridade superior, usa-se "Respeitosamente". "Atenciosamente" vale para mesma hierarquia, inferior ou demais casos.', 'Para cima: respeitosamente.'),
]
