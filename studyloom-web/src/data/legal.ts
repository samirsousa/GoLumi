// Textos de /termos e /privacidade. Descrevem o app como ele é hoje: sem conta, sem cobrança
// e com o progresso só no aparelho. Atualize antes de ligar login, pagamento ou qualquer coleta.
export const LEGAL_OWNER = '70.644.509 SAMIR FIRMINO MARTINS DE SOUSA'
export const LEGAL_EMAIL = 'samir.sfmss@gmail.com'
export const LEGAL_UPDATED = '1º de janeiro de 2027'

export type LegalSection = { title: string; text?: string[]; items?: string[] }
export type LegalDoc = { title: string; summary: string; sections: LegalSection[] }

export const terms: LegalDoc = {
  title: 'Termos de uso',
  summary:
    'O GoLumi é um app de estudo para concursos públicos, em fase de teste, sem cadastro e sem cobrança. Ele ajuda a treinar, mas não garante aprovação e não substitui o edital.',
  sections: [
    {
      title: '1. Quem oferece o app',
      text: [
        'O GoLumi é oferecido por {owner}, chamado aqui de "nós". Ao usar o app, você concorda com estes termos. Se não concordar, não use o app.',
      ],
    },
    {
      title: '2. O que o app faz',
      text: [
        'O app oferece trilhas de estudo, questões comentadas, simulados, revisão de erros e correção de provas oficiais pelo gabarito definitivo da banca.',
        'Não temos vínculo com bancas, órgãos públicos ou qualquer concurso. Nomes de concursos, órgãos e bancas aparecem só para identificar o que você está estudando.',
      ],
    },
    {
      title: '3. Limites do conteúdo',
      items: [
        'As questões são originais, escritas com apoio de inteligência artificial a partir de editais e leis oficiais. Elas não passaram pela revisão de um professor e podem conter erros.',
        'Leis e editais mudam. Em caso de diferença, valem o edital e a lei publicados pelos órgãos oficiais.',
        'Simulados, notas e relatórios são estimativas de treino. Eles não indicam classificação e não garantem aprovação.',
        'Encontrou um erro? Use "Reportar erro" na questão e nos envie o aviso pelo e-mail no fim desta página.',
      ],
    },
    {
      title: '4. Fase de teste e plano Pro',
      text: [
        'O app está em teste, e funções podem mudar, falhar ou sair do ar. O plano Pro que aparece nele é uma simulação: nenhum valor é cobrado, nenhum dado de pagamento é pedido e a ativação não cria uma assinatura.',
        'Se passarmos a cobrar, publicaremos antes as regras de preço, cancelamento, arrependimento e reembolso. Nada será cobrado sem a sua contratação.',
      ],
    },
    {
      title: '5. Seu progresso',
      text: [
        'O progresso fica salvo só no navegador do seu aparelho. Limpar os dados do navegador, usar aba anônima ou trocar de aparelho pode apagá-lo, e nós não temos uma cópia para recuperar. Use o backup em arquivo, no Perfil.',
      ],
    },
    {
      title: '6. Idade',
      text: ['O app é para maiores de 18 anos. Quem tem menos de 18 precisa da autorização do responsável.'],
    },
    {
      title: '7. Uso permitido',
      text: ['Você pode usar o app para o seu estudo pessoal. Não é permitido:'],
      items: [
        'copiar, vender ou republicar em massa as questões, os comentários ou as imagens;',
        'usar programas para extrair o conteúdo;',
        'tentar invadir o app, prejudicar o funcionamento dele ou usá-lo para algo ilegal.',
      ],
    },
    {
      title: '8. Responsabilidade',
      text: [
        'Trabalhamos para manter o app correto e no ar, mas não prometemos funcionamento sem falhas. Nada nestes termos reduz os direitos que a lei garante a você, inclusive os do Código de Defesa do Consumidor.',
      ],
    },
    {
      title: '9. Mudanças e lei aplicável',
      text: [
        'Podemos atualizar estes termos, e a data no topo mostra a última versão. Mudanças importantes serão avisadas no app. Vale a lei brasileira, e você pode recorrer à Justiça da cidade onde mora.',
      ],
    },
  ],
}

export const privacy: LegalDoc = {
  title: 'Política de privacidade',
  summary:
    'Hoje o GoLumi não tem cadastro e não envia a nós o seu nome, as suas respostas nem o seu progresso. Tudo isso fica no seu aparelho.',
  sections: [
    {
      title: '1. Responsável pelos dados',
      text: [
        'O responsável (controlador, na Lei Geral de Proteção de Dados, a LGPD) é {owner}. O contato para assuntos de privacidade está no fim desta página.',
      ],
    },
    {
      title: '2. O que fica só no seu aparelho',
      items: [
        'O nome ou apelido que você digitar na abertura.',
        'O concurso escolhido, as respostas, os simulados, o XP, a ofensiva e as escolhas da Lumi.',
        'Os avisos de erro em questões, até você copiar e enviar.',
        'Preferências de tema e som, e cópias de arquivos do app para ele abrir sem internet.',
      ],
      text: ['Os dados abaixo ficam no armazenamento do navegador, e nós não temos acesso a eles:'],
    },
    {
      title: '3. O que chega a terceiros',
      items: [
        'Hospedagem: o site fica no GitHub Pages, da GitHub, Inc., que registra dados técnicos de acesso, como o endereço IP, por segurança. Esses dados podem ser tratados fora do Brasil, conforme a política de privacidade do GitHub.',
        'Google Agenda: só se você tocar no botão de lembrete. O Google recebe o título, o horário e o link do app, nunca o seu progresso.',
        'Sites das bancas: ao abrir o link de uma prova, você passa a usar o site da banca, com as regras dela.',
        'Compartilhar resultado: o texto vai só para o aplicativo ou a pessoa que você escolher.',
      ],
    },
    {
      title: '4. O que não fazemos',
      text: [
        'Não vendemos dados, não exibimos anúncios, não usamos cookies de rastreamento nem ferramentas de análise de uso. Não pedimos CPF, senha, cartão ou localização.',
      ],
    },
    {
      title: '5. Quando você nos escreve',
      text: [
        'Se você enviar um e-mail, usamos o seu endereço e a mensagem só para responder e corrigir o que foi apontado, com base no legítimo interesse (art. 7º, IX, da LGPD). Guardamos a conversa pelo tempo necessário para isso, e você pode pedir a exclusão.',
      ],
    },
    {
      title: '6. Como apagar ou levar os seus dados',
      items: [
        'Apagar: no Perfil, toque em "Apagar meu progresso". Para remover também as preferências e as cópias de arquivos, limpe os dados do site no navegador.',
        'Levar: no Perfil, salve o backup em arquivo. Guarde-o com cuidado, porque ele contém o seu nome e o seu progresso.',
      ],
    },
    {
      title: '7. Seus direitos',
      text: [
        'A LGPD garante a você confirmar se tratamos seus dados, acessar, corrigir, pedir a exclusão, saber com quem foram compartilhados e se opor ao uso. Basta escrever para o contato abaixo. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).',
      ],
    },
    {
      title: '8. Menores de 18 anos',
      text: [
        'O app é para maiores de 18 anos ou para quem tem autorização do responsável. Não pedimos idade nem coletamos dados de crianças e adolescentes de propósito.',
      ],
    },
    {
      title: '9. Mudanças',
      text: [
        'Se o app passar a ter conta, pagamento ou qualquer nova coleta, esta política será atualizada antes, com aviso no app.',
      ],
    },
  ],
}
