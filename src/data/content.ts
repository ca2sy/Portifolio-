// Eu edito aq pra atualizar

export const profile = {
  name: 'Rafaela Sousa Costa',
  handle: 'ca2sy_',
  badge: 'ESTAGIÁRIA NA SEPLAN',
  lede: 'Estudante do 6º período de Engenharia de Software no iCEV, em Teresina, desenvolvo sistemas com Java, Next.js e Django. Busco criar soluções tecnológicas úteis, que acompanhem os avanços da área e atendam a necessidades reais.',
  about:
    'Já possuo experiência em desenvolvimento de sistemas e sites. Trabalho atualmente como estagiária de desenvolvimento para o setor público. Lidero projetos de extensão e de pesquisa e participo em maratonas de programação. Gosto de unir técnica, liderança e trabalho em equipe.',
  education: 'Bacharelado em Engenharia de Software, 6º período, IRA 9,50.',
  photo: '/foto.jpg',
};

export const nav = [
  { href: '#trajetoria', label: 'Trajetória' },
  { href: '#conquistas', label: 'Conquistas' },
  { href: '#certificados', label: 'Certificados' },
  { href: '#projetos', label: 'Projeto' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
];

export const marquee = ['Full stack', 'Java e Spring Boot', 'Next.js e Django', 'IA e pesquisa', 'Algoritmos'];

export const experience = [
  {
    date: 'AGORA',
    title: 'Estagiária extracurricular · SEPLAN',
    text: 'Desenvolvimento de software na Secretaria de Planejamento: um toolkit web que ajuda servidores públicos a entender processos de aquisições e um sistema de monitoramento do andamento dessas aquisições.',
    tags: ['Next.js', 'Django'],
    highlight: true,
  },
  {
    date: '2025 – AGORA',
    title: 'Liga Acadêmica de Engenharia de Software Aplicada',
    text: 'Em 2025, responsável pela mesa diretora de pesquisa, orientando colegas em estudos de IA aplicada a esportes e saúde. Em 2026, membro ativo em pesquisa sobre IA na adaptação de provas.',
    tags: ['IA', 'Pesquisa'],
  },
  {
    date: '2024 – AGORA',
    title: 'Fundadora · Organização Binatti',
    text: 'Cocriação de uma organização pela inclusão de mulheres na tecnologia: coordenação de sprints de escrita de artigos, site de conteúdos e cursos gratuitos de tecnologia.',
    tags: ['Inclusão', 'Liderança', 'Web'],
  },
  {
    date: '2025',
    title: 'Líder de turma',
    text: 'Representação e organização da turma ao longo do ano.',
    tags: [],
  },
  {
    date: 'MONITORIA',
    title: 'Monitora acadêmica',
    text: 'Ministrei aulas para calouros em Engenharia de Software e Programação Orientada a Objetos, com conteúdo de arquitetura de software, conceitos de POO e outros temas da disciplina. Certificada pela instituição pelo desempenho.',
    tags: ['Arquitetura', 'POO', 'Ensino'],
  },
];

export const achievements = [
  {
    num: '★ 2025 E 2026',
    tag: '3º LUGAR EM 2026',
    title: 'Maratona de Programação ICPC',
    text: 'Representante do iCEV nas maratonas de 2025 e 2026. Em 2026, 3º lugar na etapa de Teresina com a equipe Clube da Luta, resolvendo desafios de algoritmos e estruturas de dados em C++.',
    tags: ['C++', 'Algoritmos', 'Beecrowd'],
    tone: 'pink',
  },
  {
    num: '★ 2026',
    tag: 'V DNT',
    title: 'Artigo publicado e apresentado',
    text: '“Explorando Soluções de Comunicação Aumentativa e Alternativa para o TEA”, publicado no livro do congresso e apresentado em sessão técnica, com feedback de outros participantes.',
    tags: ['Pesquisa', 'CAA e TEA', 'Coautoria'],
    tone: 'vanilla',
  },
];

export const certificates = [
  {
    category: 'CURSO · ORACLE',
    title: 'Java Fundamentals',
    detail: 'Conclusão em maio de 2026',
    href: '/certificados/oracle-java-fundamentals.pdf',
  },
  {
    category: 'CURSO · ORACLE',
    title: 'Database Programming with SQL',
    detail: 'Conclusão em outubro de 2026',
    href: '/certificados/oracle-database-programming-sql.pdf',
  },
  {
    category: 'CURSO · RED HAT',
    title: 'Getting Started with Linux Fundamentals',
    detail: 'RH104 · 2025',
    href: '/certificados/red-hat-linux-fundamentals.pdf',
  },
  {
    category: 'FORMAÇÃO COMPLEMENTAR',
    title: 'Git e GitHub',
    detail: 'Curso de versionamento de código',
    href: '/certificados/git-e-github.pdf',
  },
  {
    category: 'PARTICIPAÇÃO · LAESA',
    title: 'Membro da Liga Acadêmica de Engenharia de Software Aplicada',
    detail: '2026.1 · 45 horas',
    href: '/certificados/laesa-membro-2026.pdf',
  },
  {
    category: 'LIDERANÇA · LAESA',
    title: 'Diretora de Comunicação',
    detail: 'Setembro de 2024 a setembro de 2025 · 20 horas',
    href: '/certificados/laesa-diretora-comunicacao.pdf',
  },
  {
    category: 'LIDERANÇA · LAESA',
    title: 'Diretora de Pesquisa',
    detail: 'Setembro de 2024 a setembro de 2025 · 72 horas',
    href: '/certificados/laesa-diretora-pesquisa.pdf',
  },
  {
    category: 'MONITORIA · iCEV',
    title: 'Monitoria em Programação Orientada a Objetos (POO)',
    detail: '2025.2 · 72 horas',
    href: '/certificados/monitoria-programacao-orientada-a-objetos.pdf',
  },
  {
    category: 'PESQUISA · iCEV',
    title: 'Apresentação de artigo na V DNT',
    detail: 'Congresso de Direito, Negócios e Tecnologia · agosto de 2026',
    href: '/certificados/apresentacao-artigo-v-dnt.pdf',
  },
  {
    category: 'EVENTO · iCEV',
    title: 'I Mostra Científica',
    detail: 'Certificado de participação',
    href: '/certificados/i-mostra-cientifica-icev.pdf',
  },
  {
    category: 'VIDA ACADÊMICA · iCEV',
    title: 'Líder de turma em Engenharia de Software',
    detail: 'Certificado de liderança de turma',
    href: '/certificados/lider-de-turma.pdf',
  },
  {
    category: 'MONITORIA · iCEV',
    title: 'Monitoria em Engenharia de Software',
    detail: 'Monitoria da disciplina',
    href: '/certificados/engenharia-de-software.pdf',
  },
];

export const projects = [
  {
    num: '01',
    tag: '2025 – AGORA',
    title: 'Papagaiando',
    text: 'Aplicativo de comunicação para pessoas autistas, criado em um projeto de extensão universitária. Front-end em React, backend em Spring Boot e dados no Supabase. Do projeto saiu o artigo apresentado no V DNT.',
    tags: ['React', 'Spring Boot', 'Supabase', 'CAA'],
    href: 'https://github.com/ca2sy/papagaiando-backend-java',
    linkLabel: 'Ver o código →',
  },
];

export const skills = [
  ['Linguagens', 'Java, JavaScript, Python, C++'],
  ['Frameworks', 'Next.js, Django, React, Spring Boot'],
  ['Bancos de dados', 'MySQL, PostgreSQL, Supabase'],
  ['Ferramentas', 'Linux, Docker, Git e GitHub, DBeaver'],
  ['Fundamentos', 'Estruturas de dados, algoritmos, POO, sistemas operacionais, redes'],
  ['Práticas', 'Metodologias ágeis, testes e qualidade de software, engenharia de requisitos, modelagem de software, padrões de projeto, prototipagem, gestão de projetos'],
  ['Idiomas', 'Inglês intermediário'],
];

export const contact = [
  { href: 'https://rafaela-sousa.vercel.app', label: 'Portfólio' },
  { href: 'https://github.com/ca2sy', label: 'github.com/ca2sy' },
  { href: 'https://linkedin.com/in/rafaela-sousa-costa', label: 'linkedin.com/in/rafaela-sousa-costa' },
  { href: 'mailto:rafaelaengsousa@gmail.com', label: 'rafaelaengsousa@gmail.com' },
];
