
import { StorySection } from './types';

// Lista de tópicos para os 50 capítulos
const TOPICS = [
  // INTRODUÇÃO E A VISÃO (1-5)
  { title: "O Chamado à Grandeza", ref: "Gênesis 37:1-4", theme: "A importância de ter uma visão clara para o futuro e o propósito divino." },
  { title: "A Túnica de Cores", ref: "Gênesis 37:3", theme: "Favor imerecido e a distinção que gera oportunidades (e inveja)." },
  { title: "Sonhando Grande Demais?", ref: "Gênesis 37:5-8", theme: "A audácia de sonhar alto e como comunicar (ou guardar) seus projetos." },
  { title: "Lidando com a Crítica Familiar", ref: "Gênesis 37:10-11", theme: "Como persistir quando aqueles próximos a você não acreditam no seu potencial." },
  { title: "A Realidade do Poço", ref: "Gênesis 37:23-24", theme: "Quando a vida nos joga para baixo: lidando com o fundo do poço emocional e financeiro." },
  
  // O PROCESSO DE FORMAÇÃO (6-15)
  { title: "Traição e Resiliência", ref: "Gênesis 37:28", theme: "Superando a traição nos negócios e na vida pessoal sem perder a alma." },
  { title: "O Valor do Trabalho no Egito", ref: "Gênesis 39:1", theme: "Começando de baixo: a dignidade de qualquer trabalho quando feito com excelência." },
  { title: "Deus Está Contigo na Crise", ref: "Gênesis 39:2", theme: "A presença de Deus prospera o trabalho de nossas mãos, mesmo na escravidão." },
  { title: "Gestão na Casa de Potifar", ref: "Gênesis 39:4", theme: "Tornando-se indispensável: como a competência administrativa atrai promoção." },
  { title: "Confiança Absoluta", ref: "Gênesis 39:6", theme: "A construção de uma reputação de integridade financeira inabalável." },
  { title: "A Tentação do Atalho", ref: "Gênesis 39:7-9", theme: "Resistindo a propostas antiéticas e prazeres momentâneos que destroem o futuro." },
  { title: "O Preço da Integridade", ref: "Gênesis 39:19-20", theme: "Quando fazer a coisa certa traz consequências ruins a curto prazo." },
  { title: "Liderança na Prisão", ref: "Gênesis 39:21-23", theme: "Florescendo no deserto: exercendo liderança mesmo em ambientes restritos." },
  { title: "A Inteligência Emocional", ref: "Gênesis 40:6-7", theme: "Percebendo a tristeza do outro: a empatia como ferramenta de conexão e networking." },
  { title: "Servindo sem Esperar Retorno", ref: "Gênesis 40:8", theme: "Usando seus dons para ajudar outros a subirem, mesmo quando você está preso." },

  // A PREPARAÇÃO E A OPORTUNIDADE (16-25)
  { title: "O Esquecimento Humano", ref: "Gênesis 40:23", theme: "Lidando com a frustração de ser esquecido após fazer o bem." },
  { title: "O Tempo de Deus (Kairós)", ref: "Gênesis 41:1", theme: "A paciência ativa: preparando-se enquanto espera sua grande oportunidade." },
  { title: "A Oportunidade Diante do Rei", ref: "Gênesis 41:14", theme: "Apresentação pessoal e preparação rápida para momentos decisivos." },
  { title: "Não é Sobre Mim", ref: "Gênesis 41:16", theme: "Humildade confiante: reconhecendo Deus como a fonte de sua sabedoria profissional." },
  { title: "Decifrando o Enigma do Mercado", ref: "Gênesis 41:25-32", theme: "Capacidade analítica: interpretando tendências econômicas e cenários futuros." },
  { title: "O Plano de Ação Imediato", ref: "Gênesis 41:33", theme: "Não basta apontar o problema, apresente a solução: a transição de consultor para executor." },
  { title: "O Perfil do Gestor Ideal", ref: "Gênesis 41:33", theme: "Sabedoria e discernimento: as soft skills mais valorizadas em altos cargos." },
  { title: "A Promoção Meteórica", ref: "Gênesis 41:39-41", theme: "De prisioneiro a governador: como Deus exalta no tempo certo." },
  { title: "Mudança de Identidade", ref: "Gênesis 41:42-45", theme: "Assumindo a nova posição: vestes, autoridade e a adaptação cultural sem perder a essência." },
  { title: "Fecundidade na Terra da Aflição", ref: "Gênesis 41:50-52", theme: "Efraim e Manassés: prosperando e esquecendo as dores do passado no lugar da provação." },

  // SABEDORIA FINANCEIRA E A REGRA DOS 20% (26-35)
  { title: "A Lei dos Ciclos Econômicos", ref: "Gênesis 41:53-54", theme: "Entendendo que a economia é cíclica: vacas gordas sempre são seguidas por vacas magras." },
  { title: "A Regra dos 20% (Poupança)", ref: "Gênesis 41:34", theme: "O princípio da acumulação: vivendo com menos do que se ganha para investir no futuro." },
  { title: "Armazenamento Estratégico", ref: "Gênesis 41:48", theme: "Construindo reservas de emergência e fundos de oportunidade." },
  { title: "Gestão Logística", ref: "Gênesis 41:49", theme: "Organização e controle: a importância de sistemas eficientes para gerir riqueza." },
  { title: "Quando a Crise Chega", ref: "Gênesis 41:55", theme: "Tornando-se a fonte de recursos quando todos estão desesperados." },
  { title: "Monetizando a Solução", ref: "Gênesis 41:56", theme: "Venda e distribuição ética: como gerar receita resolvendo problemas vitais." },
  { title: "Diversificação Internacional", ref: "Gênesis 41:57", theme: "Expandindo influência: quando seu produto/serviço atrai o mercado global." },
  { title: "A Gestão da Dívida Alheia", ref: "Gênesis 47:15-17", theme: "Troca de valor: adquirindo ativos (gado, terras) em tempos de baixa liquidez." },
  { title: "Estatização e Arrendamento", ref: "Gênesis 47:20-26", theme: "Criando sistemas de renda passiva sustentáveis para o Estado ou empresa." },
  { title: "Fidelidade na Abundância", ref: "Gênesis 47:14", theme: "Não desviando recursos: levando o lucro ao 'Faraó' (investidor/patrão) com honestidade." },

  // RECONCILIAÇÃO E LEGADO (36-50)
  { title: "O Retorno do Passado", ref: "Gênesis 42:6-8", theme: "Quando aqueles que te feriram precisam de você: poder e misericórdia." },
  { title: "Testando o Caráter", ref: "Gênesis 42:15", theme: "Discernimento nas relações: verificando se houve mudança verdadeira nas pessoas." },
  { title: "A Dor Oculta do Líder", ref: "Gênesis 42:24", theme: "Solidão no topo: o peso emocional de liderar e a necessidade de chorar em secreto." },
  { title: "Jantar com os Inimigos", ref: "Gênesis 43:31-34", theme: "Hospitalidade estratégica e controle emocional sob forte pressão." },
  { title: "A Prova Final de Judá", ref: "Gênesis 44:33", theme: "Reconhecendo a verdadeira transformação e arrependimento nos outros." },
  { title: "Eu sou José!", ref: "Gênesis 45:1-3", theme: "O poder da vulnerabilidade e da revelação da identidade." },
  { title: "A Teologia da Soberania", ref: "Gênesis 45:5-8", theme: "Não foram vocês, foi Deus: reessignificando o trauma através da lente da soberania divina." },
  { title: "Provisão para a Família", ref: "Gênesis 45:10-11", theme: "A responsabilidade do líder próspero de cuidar dos seus e planejar sucessão." },
  { title: "O Melhor da Terra", ref: "Gênesis 47:6", theme: "Negociação de alto nível: garantindo a terra de Gósen para o crescimento do povo." },
  { title: "A Bênção de Jacó", ref: "Gênesis 48:15-16", theme: "Honrando as raízes e transferindo a bênção espiritual para a próxima geração." },
  { title: "Ramo Frutífero", ref: "Gênesis 49:22", theme: "A profecia sobre José: fecundidade junto à fonte e ramos que ultrapassam muros." },
  { title: "O Arco e a Flecha", ref: "Gênesis 49:23-24", theme: "Resistência sob ataque: como as mãos do Poderoso fortaleceram os braços de José." },
  { title: "Perdão Definitivo", ref: "Gênesis 50:15-19", theme: "Quebrando o ciclo de vingança: 'Acaso estou eu no lugar de Deus?'" },
  { title: "O Mal Transformado em Bem", ref: "Gênesis 50:20", theme: "A síntese da vida de José: Deus converte intenções malignas em salvação para muitos." },
  { title: "Um Juramento de Esperança", ref: "Gênesis 50:24-25", theme: "Visão além da vida: 'Deus certamente vos visitará'. A fé no futuro." }
];

export const INITIAL_SECTIONS: StorySection[] = TOPICS.map((t, index) => ({
  id: index,
  chapterNumber: index + 1,
  title: t.title,
  reference: t.ref,
  topic: t.theme,
  status: 'pending',
  content: null,
  imageUrl: null,
  applicationContent: null,
  textPrompt: `Escreva um capítulo profundo para um livro sobre a vida de José do Egito.
  
  TÍTULO: "${t.title}"
  REFERÊNCIA: ${t.ref}
  TEMA: ${t.theme}
  
  DIRETRIZES DE FORMATAÇÃO (IMPORTANTE):
  1. NÃO use markdown como '#' para títulos ou '*' para negrito. 
  2. Use EMOJIS (ex: 🌿, 💎, 📜, 🛡️) para iniciar listas ou destacar pontos importantes.
  3. Separe bem os parágrafos.
  4. O texto deve ser fluído e narrativo, sem cara de "topicos de IA".
  
  CONTEÚDO:
  1. Narrativa: Reconte o evento com emoção.
  2. Estudo Espiritual: A soberania de Deus.
  3. Lições de Sucesso/Finanças: Princípios práticos para hoje.
  
  Tom: Sábio, inspirador e rico em detalhes.`,
  
  imagePrompt: `Arte digital estilo pintura a óleo renascentista ou cinematográfica de alta qualidade. Cena bíblica de José do Egito: ${t.title}. Contexto: ${t.theme}. Iluminação dramática, cores quentes de deserto e ouro, ou frias de prisão e palácios. Sem texto na imagem.`,
  
  applicationPrompt: `Baseado em "${t.theme}" da vida de José:
  1. Liste "3 Ações Práticas para Hoje" (Use emojis 💰, 🤝, 🎯 como bullet points).
  2. Uma curta "Oração do Líder" (Use emoji 🙏).
  Sem markdown complexo, apenas texto limpo e emojis.`
}));
