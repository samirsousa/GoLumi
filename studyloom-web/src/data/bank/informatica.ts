import { itemsOf } from './item.ts'

const item = itemsOf('informatica')

// Ao incluir questões, acrescente no fim com um id novo. O progresso do aluno é salvo por id.
export const informatica = [
  item('inf-001', 'Internet e navegação', 'C', 'a navegação anônima do navegador não impede que o provedor de Internet identifique os sites acessados.', 'Ela evita salvar histórico, cookies e dados de formulário no aparelho, mas não oculta a conexão.', 'Anônima no aparelho, não na rede.'),
  item('inf-002', 'Internet e navegação', 'E', 'os cookies são vírus instalados pelos sites no computador do usuário.', 'Cookies são pequenos arquivos de dados usados para guardar preferências e sessões.', 'Cookie guarda dados, não executa.'),
  item('inf-003', 'Internet e navegação', 'C', 'na busca do Google, colocar uma expressão entre aspas procura exatamente aquela expressão.', 'Sem aspas, as palavras podem aparecer separadas.', 'Aspas: frase exata.'),
  item('inf-004', 'Internet e navegação', 'E', 'no correio eletrônico, os endereços do campo Cco ficam visíveis para todos os destinatários.', 'Os do campo Cco ficam ocultos. Os do campo Cc é que são visíveis para todos.', 'Cco: cópia oculta.'),
  item('inf-005', 'Internet e navegação', 'C', 'o protocolo FTP é usado para transferir arquivos entre computadores.', 'Existem versões seguras, como SFTP e FTPS.', 'F de "file": arquivo.'),
  item('inf-006', 'Windows', 'E', 'no Windows, um arquivo excluído com Shift + Delete vai para a Lixeira.', 'A exclusão é direta. Só com Delete, ele costuma ir para a Lixeira.', 'Shift pula a Lixeira.'),
  item('inf-007', 'Windows', 'E', 'no Windows, o atalho Ctrl + X copia o item selecionado sem removê-lo do local de origem.', 'Ctrl + X recorta. Quem copia é o Ctrl + C.', 'X de tesoura: recorta.'),
  item('inf-008', 'Windows', 'C', 'no Windows, o atalho Windows + L bloqueia a tela.', 'É útil para proteger a sessão ao sair da mesa.', 'L de "lock": trancar.'),
  item('inf-009', 'Windows', 'E', 'no Windows, dois arquivos com o mesmo nome e a mesma extensão podem ficar na mesma pasta.', 'O nome completo precisa ser único dentro da pasta.', 'Mesma pasta, nome único.'),
  item('inf-010', 'Acesso remoto', 'C', 'a VPN cria um canal cifrado para acessar uma rede privada por meio da Internet.', 'Ela é usada, por exemplo, para acessar sistemas do trabalho a distância.', 'VPN: túnel cifrado.'),
  item('inf-011', 'Acesso remoto', 'E', 'a Área de Trabalho Remota permite apenas ver a tela do outro computador, sem controlá-lo.', 'Ela permite operar o computador remoto, com teclado e mouse.', 'Remota: vê e controla.'),
  item('inf-012', 'Transformação digital', 'C', 'a Internet das Coisas conecta à rede objetos físicos, como sensores e câmeras, que coletam e trocam dados.', 'Um semáforo que se ajusta por sensores é um exemplo.', 'IoT: objeto conectado.'),
  item('inf-013', 'Transformação digital', 'E', 'big data refere-se apenas ao grande volume de dados, sem relação com velocidade ou variedade.', 'O conceito costuma reunir volume, velocidade e variedade, entre outras características.', 'Os V: volume, velocidade, variedade.'),
  item('inf-014', 'Transformação digital', 'C', 'no aprendizado supervisionado, o modelo é treinado com exemplos que já trazem a resposta esperada.', 'No não supervisionado, ele busca padrões em dados sem rótulo.', 'Supervisionado: dado com gabarito.'),
  item('inf-015', 'Transformação digital', 'E', 'uma ferramenta de inteligência artificial generativa sempre fornece respostas corretas.', 'Ela pode produzir informação falsa com aparência de verdadeira. É preciso conferir.', 'IA pode errar com confiança.'),
  item('inf-016', 'Segurança da informação', 'C', 'o cavalo de Troia apresenta-se como programa legítimo, mas executa ações maliciosas sem o conhecimento do usuário.', 'O nome vem do presente que escondia o inimigo.', 'Parece útil, traz o ataque.'),
  item('inf-017', 'Segurança da informação', 'C', 'a assinatura digital permite verificar a autoria e a integridade de um documento.', 'Ela não torna o conteúdo secreto por si só.', 'Assina: quem fez e se mudou.'),
  item('inf-018', 'Segurança da informação', 'E', 'no backup diferencial, são copiados apenas os arquivos alterados desde o último backup incremental.', 'O diferencial copia o que mudou desde o último backup completo.', 'Diferencial olha o último completo.'),
  item('inf-019', 'Segurança da informação', 'C', 'o ataque de negação de serviço busca tornar um sistema indisponível, sobrecarregando-o.', 'Quando parte de muitas máquinas, é chamado de DDoS.', 'Derruba, não rouba.'),
  item('inf-020', 'Segurança da informação', 'E', 'o antivírus atualizado garante proteção total contra ameaças.', 'Ele reduz o risco, mas não elimina ameaças novas nem golpes que enganam o usuário.', 'Nenhuma ferramenta protege 100%.'),
  item('inf-021', 'Segurança da informação', 'C', 'a confidencialidade garante que a informação só seja acessada por quem tem autorização.', 'Integridade é não ser alterada. Disponibilidade é estar acessível quando necessário.', 'Confidencial, íntegra, disponível.'),
  item('inf-022', 'Computação em nuvem', 'C', 'na nuvem pública, os recursos do provedor são compartilhados entre vários clientes.', 'Na privada, a infraestrutura é de uso exclusivo de uma organização.', 'Pública: infraestrutura compartilhada.'),
  item('inf-023', 'Computação em nuvem', 'E', 'para usar um serviço de armazenamento em nuvem, os arquivos precisam ficar somente no computador do usuário.', 'Os arquivos ficam nos servidores do provedor e podem ser sincronizados com o aparelho.', 'Nuvem: servidor de outro.'),
]
