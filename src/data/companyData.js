/**
 * Repositório central de conteúdos institucionais da MAGALT – Logística e Tecnologia.
 * Todos os textos corporativos, slides, imagens dos serviços, programas da Academia e contactos
 * encontram-se separados neste ficheiro para facilitar actualizações futuras
 * sem alterar a estrutura visual dos componentes.
 */

export const COMPANY_INFO = {
  nomeCurto: 'MAGALT',
  nomeCompleto: 'MAGALT – Logística e Tecnologia',
  localizacao: 'Luanda, Angola',
  nif: '5002663163',
  telefoneExibicao: '+244 972 308 005',
  telefoneLimpo: '244972308005',
  whatsappUrl: 'https://wa.me/244972308005',
  email: 'geral@magalt.com',
  handleRedes: '@empresa.magalt',
  logos: {
    horizontal: '/src/assets/images/magalt_logo_transparent.png',
    vertical: '/assets/aistudio/Logo__big__MAGALT_c877ebb8.jpg',
  },
  redesSociais: [
    {
      id: 'linkedin',
      nome: 'LinkedIn',
      handle: '@empresa.magalt',
      url: 'https://www.linkedin.com/company/empresa.magalt',
    },
    {
      id: 'instagram',
      nome: 'Instagram',
      handle: '@empresa.magalt',
      url: 'https://www.instagram.com/empresa.magalt',
    },
    {
      id: 'facebook',
      nome: 'Facebook',
      handle: '@empresa.magalt',
      url: 'https://www.facebook.com/empresa.magalt',
    },
    {
      id: 'tiktok',
      nome: 'TikTok',
      handle: '@empresa.magalt',
      url: 'https://www.tiktok.com/@empresa.magalt',
    },
  ],
};

export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre Nós', href: '#sobre' },
  {
    label: 'Produtos & Serviços',
    href: '#areas',
    children: [
      {
        label: 'Serviços',
        href: '#areas',
        description: 'Logística, Procurement, Transporte e TI',
      },
      {
        label: 'Academias',
        href: '#academia',
        description: 'Formação Profissional e In-Company',
      },
      {
        label: 'Produtos Comerciais',
        href: '#produtos',
        description: 'EPIs, Marítimo, Oil & Gas e Mineração',
      },
    ],
  },
  { label: 'Emprego & Estágio', href: '#carreiras' },
  { label: 'Contactos', href: '#contactos' },
];

export const HERO_CONTENT = {
  contexto: 'Luanda, Angola · Logística Integrada e Tecnologia Empresarial',
  titulo: 'Eficiência operacional e inovação tecnológica para empresas em Angola.',
  subtitulo:
    'A MAGALT integra soluções de procurement, transporte e gestão de estoque com engenharia de software, infraestrutura de TI e formação profissional orientada para resultados.',
  ctaPrimario: 'Conhecer Soluções',
  ctaSecundario: 'Falar no WhatsApp',
  slides: [
    {
      id: 'slide-logistica',
      indice: '01',
      categoria: 'Serviços Logísticos',
      titulo: 'Procurement, Transporte e Gestão de Estoque',
      resumo:
        'Cadeias de abastecimento fiáveis, entregas pontuais e controlo rigoroso de inventário para operações em Angola.',
      ancora: '#areas',
      acaoLabel: 'Explorar Logística',
      imagem: '/src/assets/images/hero_logistica_angola_1794915031493.jpg',
      imagemAlt:
        'Terminal logístico e operações portuárias de carga em Luanda, Angola ao pôr-do-sol',
    },
    {
      id: 'slide-tecnologia',
      indice: '02',
      categoria: 'Tecnologia da Informação',
      resumo:
        'Software empresarial à medida, manutenção contínua de infraestruturas de TI e posicionamento digital corporativo.',
      titulo: 'Engenharia de Software e Sistemas Empresariais',
      ancora: '#areas',
      acaoLabel: 'Explorar Tecnologia',
      imagem: '/src/assets/images/hero_tecnologia_angola_1794915032403.jpg',
      imagemAlt:
        'Equipa de engenharia de software e operações de TI em centro tecnológico moderno em Luanda',
    },
    {
      id: 'slide-academia',
      indice: '03',
      categoria: 'Academia Profissional',
      titulo: 'Capacitação Técnica e Comportamental',
      resumo:
        'Programas práticos de formação desenhados para preparar quadros e equipas corporativas para o mercado de trabalho.',
      ancora: '#academia',
      acaoLabel: 'Ver Formações',
      imagem: '/src/assets/images/hero_academia_angola_1794915033221.jpg',
      imagemAlt:
        'Sessão executiva de formação profissional na Academia MAGALT em Luanda',
    },
  ],
  indicadoresBase: [
    { valor: '03', rotulo: 'Unidades de Negócio' },
    { valor: '06+', rotulo: 'Soluções Especializadas' },
    { valor: 'Luanda', rotulo: 'Base Operacional' },
    { valor: '5002663163', rotulo: 'NIF Registado' },
  ],
};

export const ABOUT_CONTENT = {
  secaoTitulo: 'Sobre a MAGALT',
  apresentacao:
    'A MAGALT é uma empresa angolana dedicada a oferecer soluções integradas nas áreas de logística, tecnologia da informação, consultoria e formação profissional. Com uma abordagem centrada no cliente, buscamos promover a eficiência operacional e o desenvolvimento de competências, contribuindo para o crescimento sustentável dos nossos parceiros e da economia nacional.',
  missao:
    'Oferecer serviços de alta qualidade, adaptados às necessidades específicas de cada cliente, promovendo a eficiência, a inovação e o desenvolvimento de competências no mercado angolano.',
  visao:
    'Ser reconhecida como referência nacional na prestação de serviços logísticos, soluções tecnológicas, formação e qualificação profissional, destacando-se pela excelência, inovação e impacto positivo no desenvolvimento socioeconômico do mundo.',
  valores: [
    {
      id: 'comprometimento',
      indice: '01',
      titulo: 'Comprometimento',
      descricao:
        'Dedicação total aos objetivos dos nossos clientes, garantindo soluções eficazes e personalizadas.',
      aplicacaoPratica:
        'Acompanhamento dedicado em cada contrato, com metas operacionais claras e cumprimento rigoroso de prazos em Luanda e noutras províncias.',
    },
    {
      id: 'inovacao',
      indice: '02',
      titulo: 'Inovação',
      descricao:
        'Busca constante por melhorias e adoção de tecnologias avançadas para otimizar processos e serviços.',
      aplicacaoPratica:
        'Automação de fluxos logísticos, rastreabilidade digital de inventários e desenvolvimento de ferramentas adaptadas à realidade empresarial local.',
    },
    {
      id: 'transparencia',
      indice: '03',
      titulo: 'Transparência',
      descricao:
        'Manutenção de uma comunicação clara e honesta com clientes, parceiros e colaboradores.',
      aplicacaoPratica:
        'Relatórios periódicos de desempenho, orçamentação objectiva sem custos ocultos e interlocução directa com os decisores.',
    },
    {
      id: 'excelencia',
      indice: '04',
      titulo: 'Excelência',
      descricao:
        'Compromisso com a qualidade em todas as áreas de atuação, visando superar as expectativas dos clientes.',
      aplicacaoPratica:
        'Padronização de processos técnicos em TI, controlo de qualidade no procurement e formadores com experiência comprovada de terreno.',
    },
    {
      id: 'sustentabilidade',
      indice: '05',
      titulo: 'Desenvolvimento Sustentável',
      descricao:
        'Promoção de práticas que contribuem para o crescimento econômico e social de forma responsável e duradoura.',
      aplicacaoPratica:
        'Capacitação contínua de quadros nacionais através da Academia Profissional e optimização de rotas e recursos operacionais.',
    },
  ],
};

export const SERVICES_CONTENT = {
  titulo: 'Áreas de Atuação',
  subtitulo:
    'Operamos de forma integrada em logística empresarial e tecnologia da informação, desenhando respostas concretas para reduzir custos operacionais e acelerar a execução.',
  divisoes: [
    {
      id: 'logistica',
      nome: 'Serviços Logísticos',
      resumo: 'Oferecemos soluções completas em: Procurement, Transporte e Gestão de Estoque.',
    },
    {
      id: 'ti',
      nome: 'Tecnologia da Informação',
      resumo:
        'Nossos serviços incluem: Gestão de Redes Sociais, Manutenção de Sistemas e Desenvolvimento de Software.',
    },
  ],
  servicos: [
    {
      id: 'procurement',
      indice: '01',
      area: 'Serviços Logísticos',
      titulo: 'Procurement',
      resumo:
        'Gestão eficiente de compras e suprimentos, assegurando a melhor relação custo-benefício.',
      imagem: '/src/assets/images/service_procurement_1794915032820.jpg',
      imagemAlt:
        'Especialistas em procurement analisando contratos e especificações de fornecedores',
      entregaveis: [
        'Prospecção e homologação de fornecedores nacionais e internacionais',
        'Negociação técnica de prazos, garantias e condições comerciais',
        'Controlo documental e acompanhamento completo até à recepção',
      ],
      destaque: true,
    },
    {
      id: 'transporte',
      indice: '02',
      area: 'Serviços Logísticos',
      titulo: 'Transporte',
      resumo:
        'Soluções de transporte seguras e pontuais, adaptadas às necessidades dos clientes.',
      imagem: '/src/assets/images/service_transporte_1794915034003.jpg',
      imagemAlt:
        'Frota comercial de transporte rodoviário de mercadorias em autoestrada costeira angolana',
      entregaveis: [
        'Planeamento de rotas urbanas e interprovinciais em Angola',
        'Acompanhamento operacional com foco em integridade da carga',
        'Janelas de entrega programadas para cadeias B2B',
      ],
      destaque: false,
    },
    {
      id: 'gestao-estoque',
      indice: '03',
      area: 'Serviços Logísticos',
      titulo: 'Gestão de Estoque',
      resumo:
        'Controle e organização de inventários para maximizar a eficiência operacional.',
      imagem: '/src/assets/images/service_estoque_angola_1794933705460.jpg',
      imagemAlt:
        'Supervisora logística angolana realizando controlo digital de inventário num armazém industrial moderno',
      entregaveis: [
        'Auditoria física e conciliação periódica de armazéns',
        'Implementação de critérios de rotação e níveis mínimos de reposição',
        'Relatórios de giro de mercadoria para redução de perdas',
      ],
      destaque: false,
    },
    {
      id: 'desenvolvimento-software',
      indice: '04',
      area: 'Tecnologia da Informação',
      titulo: 'Desenvolvimento de Software',
      resumo:
        'Criação de soluções personalizadas para atender às demandas específicas de cada cliente.',
      imagem: '/src/assets/images/service_software_1794915035817.jpg',
      imagemAlt:
        'Engenheiro de software desenvolvendo sistemas web corporativos e painéis analíticos',
      entregaveis: [
        'Portais corporativos, sistemas de gestão interna e APIs escaláveis',
        'Integração entre fluxos administrativos, armazéns e facturação',
        'Arquitectura moderna com foco em segurança e manutenibilidade',
      ],
      destaque: true,
    },
    {
      id: 'manutencao-sistemas',
      indice: '05',
      area: 'Tecnologia da Informação',
      titulo: 'Manutenção de Sistemas',
      resumo:
        'Suporte técnico para garantir o funcionamento contínuo e eficiente das infraestruturas de TI.',
      imagem: '/src/assets/images/service_manutencao_angola_1794933706243.jpg',
      imagemAlt:
        'Engenheira de sistemas realizando manutenção estruturada em bastidores e servidores de rede',
      entregaveis: [
        'Manutenção preventiva e correctiva de estações e servidores',
        'Cópias de segurança, actualizações de segurança e redes locais',
        'Assistência técnica estruturada para continuidade operacional',
      ],
      destaque: false,
    },
    {
      id: 'gestao-redes-sociais',
      indice: '06',
      area: 'Tecnologia da Informação',
      titulo: 'Gestão de Redes Sociais',
      resumo:
        'Desenvolvimento de estratégias digitais para fortalecer a presença online das empresas.',
      imagem: '/src/assets/images/service_redes_angola_1794933706959.jpg',
      imagemAlt:
        'Equipa angolana de estratégia digital analisando métricas e posicionamento corporativo em redes sociais',
      entregaveis: [
        'Planeamento editorial alinhado ao posicionamento institucional',
        'Produção de conteúdo corporativo para LinkedIn, Instagram e Facebook',
        'Análise de desempenho e consistência visual da marca',
      ],
      destaque: false,
    },
  ],
};

export const ACADEMY_CONTENT = {
  titulo: 'Academia Profissional MAGALT',
  descricao:
    'Programas de formação voltados para o desenvolvimento de competências técnicas e comportamentais, preparando profissionais para os desafios do mercado de trabalho.',
  cursos: [
    {
      id: 'curso-procurement',
      codigo: 'ACA-01',
      categoria: 'Logística & Supply Chain',
      titulo: 'Gestão Estratégica de Procurement e Compras Empresariais',
      cargaHoraria: '32 Horas',
      modalidade: 'Presencial em Luanda / Híbrido',
      publicoAlvo: 'Compradores, analistas de suprimentos e gestores operacionais',
      imagem: '/src/assets/images/academy_procurement_1794915035953.jpg',
      imagemAlt:
        'Formação presencial de Gestão Estratégica de Procurement e Compras Empresariais em Luanda',
      descricao:
        'Metodologias práticas de selecção de fornecedores, mapas comparativos de cotação, contratos e redução de custos na cadeia de abastecimento.',
    },
    {
      id: 'curso-inventarios',
      codigo: 'ACA-02',
      categoria: 'Logística & Supply Chain',
      titulo: 'Controlo de Estoques, Armazenagem e Inventário',
      cargaHoraria: '24 Horas',
      modalidade: 'Presencial em Luanda / In-Company',
      publicoAlvo: 'Fiel de armazém, supervisores logísticos e operadores',
      imagem: '/src/assets/images/academy_estoque_angola_1794933706730.jpg',
      imagemAlt:
        'Formação prática em armazém com instrutor e formandos angolanos em controlo de estoques e inventário digital',
      descricao:
        'Organização física de armazéns, codificação de artigos, contagem cíclica, prevenção de rupturas e indicadores de desempenho logístico.',
    },
    {
      id: 'curso-infra-ti',
      codigo: 'ACA-03',
      categoria: 'Tecnologia & Sistemas',
      titulo: 'Administração de Redes, Suporte e Manutenção de Sistemas',
      cargaHoraria: '40 Horas',
      modalidade: 'Presencial em Laboratório',
      publicoAlvo: 'Técnicos de informática e equipas de suporte interno',
      imagem: '/src/assets/images/academy_infra_ti_angola_1794933707523.jpg',
      imagemAlt:
        'Aula prática em laboratório de redes e manutenção de sistemas com formandos e instrutor angolanos',
      descricao:
        'Diagnóstico de hardware, configuração de redes corporativas, políticas de backup e continuidade operacional de ambientes empresariais.',
    },
    {
      id: 'curso-dev-web',
      codigo: 'ACA-04',
      categoria: 'Tecnologia & Sistemas',
      titulo: 'Fundamentos de Desenvolvimento de Software Corporativo',
      cargaHoraria: '48 Horas',
      modalidade: 'Híbrido (Luanda + Prática)',
      publicoAlvo: 'Estudantes finalistas e profissionais em transição para TI',
      imagem: '/src/assets/images/academy_dev_software_1794915036650.jpg',
      imagemAlt:
        'Oficina de desenvolvimento de software corporativo com programadores em ambiente de treino',
      descricao:
        'Construção de aplicações web modernas, modelação de dados relacionais e boas práticas de engenharia de software.',
    },
    {
      id: 'curso-soft-skills',
      codigo: 'ACA-05',
      categoria: 'Competências Corporativas',
      titulo: 'Comunicação Executiva, Ética e Liderança Operacional',
      cargaHoraria: '20 Horas',
      modalidade: 'Presencial / Formação para Equipas',
      publicoAlvo: 'Coordenadores, assistentes administrativos e líderes de equipa',
      imagem: '/src/assets/images/academy_lideranca_1794915037318.jpg',
      imagemAlt:
        'Sessão executiva de comunicação empresarial e liderança operacional para equipas',
      descricao:
        'Competências comportamentais essenciais para atendimento corporativo de excelência, gestão do tempo e alinhamento entre áreas.',
    },
  ],
};

export const TESTIMONIALS_CONTENT = {
  etiqueta: 'Resultados Comprovados',
  titulo: 'Empresas que confiam na execução da MAGALT',
  subtitulo:
    'Parceiros em Luanda e noutras províncias que transformaram as suas cadeias logísticas, sistemas e equipas operacionais connosco.',
  itens: [
    {
      id: 'depoimento-kwanza',
      indice: '01',
      areaRelacionada: 'Serviços Logísticos',
      servicoRelacionado: 'Procurement',
      nome: 'Mateus Domingos',
      cargo: 'Director de Operações',
      empresa: 'Kwanza Distribuição Industrial',
      localizacao: 'Luanda, Angola',
      resultado: '−34% no tempo de reposição de stock em 4 meses',
      depoimento:
        'Enfrentávamos atrasos recorrentes na importação de peças e falta de visibilidade no armazém central. Após a MAGALT assumir a homologação de fornecedores em procurement e reorganizar o inventário por rotação, reduzimos o tempo médio de reposição em 34% em quatro meses.',
      avatar: '/src/assets/images/client_mateus_angola_1795001050788.jpg',
      avatarAlt: 'Retrato corporativo de Mateus Domingos, Director de Operações',
    },
    {
      id: 'depoimento-bengo',
      indice: '02',
      areaRelacionada: 'Academia Profissional',
      servicoRelacionado: 'Gestão Estratégica de Procurement e Compras Empresariais',
      nome: 'Catarina Sebastião',
      cargo: 'Directora de Recursos Humanos',
      empresa: 'Grupo Bengo Construções',
      localizacao: 'Luanda, Angola',
      resultado: '28 profissionais certificados em 4 semanas',
      depoimento:
        'As nossas equipas de compras e armazém operavam sem processos uniformes de cotação e recepção. Com a formação in-company da Academia Profissional MAGALT, capacitámos 28 colaboradores em quatro semanas, eliminando falhas documentais nos concursos internos.',
      avatar: '/src/assets/images/client_catarina_angola_1795001051629.jpg',
      avatarAlt: 'Retrato corporativo de Catarina Sebastião, Directora de Recursos Humanos',
    },
    {
      id: 'depoimento-atlantico',
      indice: '03',
      areaRelacionada: 'Serviços Logísticos',
      servicoRelacionado: 'Transporte',
      nome: 'Manuel Costa',
      cargo: 'Gestor de Cadeia de Suprimentos',
      empresa: 'Atlântico Agro-Comercial',
      localizacao: 'Luanda · Benguela',
      resultado: '98% de entregas dentro da janela acordada em 6 meses',
      depoimento:
        'Antes da parceria com a MAGALT, o transporte interprovincial sofria desvios frequentes de cronograma. A coordenação de rotas programadas e o acompanhamento contínuo das cargas elevaram a pontualidade das entregas para 98% ao longo de seis meses.',
      avatar: '/src/assets/images/client_paulo_angola_1795001052315.jpg',
      avatarAlt: 'Retrato corporativo de Manuel Costa, Gestor de Cadeia de Suprimentos',
    },
    {
      id: 'depoimento-financas',
      indice: '04',
      areaRelacionada: 'Academia Profissional',
      servicoRelacionado: 'Administração de Redes, Suporte e Manutenção de Sistemas',
      nome: 'Beatriz Kiala',
      cargo: 'Coordenadora de Sistemas',
      empresa: 'Soluções Finanças Angola',
      localizacao: 'Luanda, Angola',
      resultado: 'Zero interrupções não programadas no trimestre seguinte',
      depoimento:
        'Precisávamos de autonomizar a nossa equipa interna para gerir servidores e redes locais com segurança. Depois do módulo prático de manutenção de infraestruturas na Academia MAGALT e da auditoria técnica inicial, passámos um trimestre inteiro sem paragens não programadas.',
      avatar: '/src/assets/images/client_beatriz_angola_1795001052078.jpg',
      avatarAlt: 'Retrato corporativo de Beatriz Kiala, Coordenadora de Sistemas',
    },
  ],
};

export const FAQ_CONTENT = {
  etiqueta: 'Esclarecimentos Operacionais',
  titulo: 'Perguntas Frequentes',
  subtitulo:
    'Respostas directas sobre como estruturamos os nossos contratos de logística, compras empresariais e soluções de tecnologia da informação em Angola.',
  itens: [
    {
      id: 'faq-procurement-fornecedores',
      indice: '01',
      categoria: 'Serviços Logísticos',
      pergunta: 'Como funciona o serviço de Procurement e homologação de fornecedores?',
      resposta:
        'A MAGALT gere todo o ciclo de aquisição: levantamento de especificações técnicas, prospecção e verificação documental de fornecedores nacionais e internacionais, mapas comparativos de cotação, negociação de prazos e acompanhamento até à entrega final com transparência de custos.',
    },
    {
      id: 'faq-transporte-cobertura',
      indice: '02',
      categoria: 'Serviços Logísticos',
      pergunta: 'O transporte de cargas cobre apenas Luanda ou também outras províncias?',
      resposta:
        'Realizamos operações de distribuição urbana em Luanda e rotas interprovinciais programadas conforme a necessidade de cada cliente, assegurando planeamento de janelas de entrega, integridade documental e comunicação contínua durante o trajecto.',
    },
    {
      id: 'faq-gestao-estoque',
      indice: '03',
      categoria: 'Serviços Logísticos',
      pergunta: 'De que forma a MAGALT optimiza a gestão de estoque da nossa empresa?',
      resposta:
        'Efectuamos auditorias físicas iniciais, organizamos a codificação e arrumação por critérios de rotação (como FIFO/FEFO), definimos pontos mínimos de reposição e implementamos relatórios periódicos de giro para reduzir perdas e rupturas de armazém.',
    },
    {
      id: 'faq-software-medida',
      indice: '04',
      categoria: 'Tecnologia da Informação',
      pergunta: 'Que tipos de software personalizado a MAGALT desenvolve?',
      resposta:
        'Desenvolvemos sistemas web de gestão interna, portais corporativos, painéis de controlo de inventário e compras, além de integrações via API adaptadas aos fluxos reais da sua empresa, com foco em segurança, desempenho e facilidade de manutenção.',
    },
    {
      id: 'faq-manutencao-sla',
      indice: '05',
      categoria: 'Tecnologia da Informação',
      pergunta: 'A manutenção de sistemas inclui suporte preventivo e atendimento contínuo?',
      resposta:
        'Sim. Estruturamos planos de manutenção preventiva e correctiva para estações de trabalho, redes locais e servidores, contemplando rotinas de cópias de segurança (backups), actualizações de segurança e assistência técnica dedicada para evitar paragens operacionais.',
    },
    {
      id: 'faq-redes-sociais',
      indice: '06',
      categoria: 'Tecnologia da Informação',
      pergunta: 'Como é conduzida a gestão de redes sociais para empresas B2B e comerciais?',
      resposta:
        'Construímos uma estratégia editorial alinhada ao posicionamento da marca no mercado angolano, abrangendo calendário de publicações, direcção visual corporativa para LinkedIn, Instagram, Facebook e TikTok, e relatórios periódicos de alcance e resultados.',
    },
  ],
};

export const CONTACT_AREAS = {
  'Serviços Logísticos': [
    'Procurement',
    'Transporte',
    'Gestão de Estoque',
    'Consultoria Logística Integrada',
  ],
  'Tecnologia da Informação': [
    'Desenvolvimento de Software',
    'Manutenção de Sistemas',
    'Gestão de Redes Sociais',
    'Consultoria em Infraestrutura de TI',
  ],
  'Academia Profissional': [
    'Pré-inscrição em Curso Aberto',
    'Formação In-Company para Equipas',
    'Gestão Estratégica de Procurement e Compras Empresariais',
    'Controlo de Estoques, Armazenagem e Inventário',
    'Administração de Redes, Suporte e Manutenção de Sistemas',
    'Fundamentos de Desenvolvimento de Software Corporativo',
    'Comunicação Executiva, Ética e Liderança Operacional',
  ],
  'Produtos Comerciais': [
    'Segurança no Trabalho & EPI',
    'Produtos Marítimos & Offshore',
    'Fittings Industriais & Oil & Gas',
    'Construção Civil & Indústria Mineira',
    'Fornecimento Industrial Personalizado',
  ],
};

export const COMMERCIAL_PRODUCTS_CONTENT = {
  etiqueta: 'Fornecimento Industrial & B2B',
  titulo: 'Produtos Comerciais & Equipamentos Industriais',
  subtitulo:
    'Comercialização directa e fornecimento técnico certificado para operações de segurança ocupacional, marinha, petróleo e gás, construção civil e indústria mineira em Angola.',
  itens: [
    {
      id: 'prod-epi-vestuario',
      sku: 'MGL-EPI-101',
      categoria: 'Segurança no Trabalho (EPI)',
      titulo: 'Conjunto Integrado de Segurança Industrial & Fatos Ignífugos',
      canonicalCategoryService: 'Segurança no Trabalho & EPI',
      norma: 'EN 397 · EN ISO 11612 · EN ISO 20345 S3',
      especificacao:
        'Capacetes dieléctricos, botas de segurança com biqueira em aço e sola anti-perfuração, fatos ignífugos anti-estáticos e detectores portáteis multigás.',
      unidadeFornecimento: 'Fornecimento por unidade ou lotes corporativos',
      imagem: '/src/assets/images/product_epi_safety_angola_1796197588112.jpg',
      imagemAlt:
        'Equipamentos de protecção individual certificados incluindo capacetes, botas, fato ignífugo, arnês e luvas',
      destaques: [
        'Protecção craniana, ocular, respiratória e anti-queda em altura',
        'Vestuário de alta visibilidade e resistência térmica para zonas ATEX',
        'Certificação internacional com reposição programada para estaleiros',
      ],
    },
    {
      id: 'prod-epi-altura',
      sku: 'MGL-EPI-204',
      categoria: 'Segurança no Trabalho (EPI)',
      titulo: 'Sistemas Anti-Queda, Luvas Anti-Corte & Detecção de Gases',
      canonicalCategoryService: 'Segurança no Trabalho & EPI',
      norma: 'EN 361 · EN 388 · ATEX Zone 1',
      especificacao:
        'Arneses ergonómicos de ancoragem dupla, talabartes com absorvedor de energia, luvas industriais de alto grip e monitores de gases H2S/CO/O2.',
      unidadeFornecimento: 'Kits técnicos prontos para equipas de campo',
      imagem: '/src/assets/images/product_epi_safety_angola_1796197588112.jpg',
      imagemAlt: 'Sistemas de segurança para trabalho em altura e protecção de mãos',
      destaques: [
        'Inspecção documental e certificados de conformidade incluídos',
        'Calibração e suporte técnico para equipamentos de detecção',
        'Disponibilidade imediata de tamanhos e acessórios em Luanda',
      ],
    },
    {
      id: 'prod-maritimo-amarração',
      sku: 'MGL-MAR-301',
      categoria: 'Produtos Marítimos & Offshore',
      titulo: 'Cabos de Amarração, Manilhas & Ferragens de Convés',
      canonicalCategoryService: 'Produtos Marítimos & Offshore',
      norma: 'OCIMF · EN 13889 · AISI 316L',
      especificacao:
        'Cabos náuticos de alta tenacidade resistentes a raios UV e água salgada, manilhas galvanizadas certificadas, ganchos de carga e cunhos em aço inox.',
      unidadeFornecimento: 'Bobines certificadas e conjuntos de lingagem',
      imagem: '/src/assets/images/product_maritime_offshore_1796197584397.jpg',
      imagemAlt: 'Cabos de amarração marítimos, manilhas galvanizadas e ferragens de convés',
      destaques: [
        'Elevada resistência à ruptura e abrasão em ambiente marinho',
        'Certificados de teste de carga (Load Test) por lote fornecido',
        'Aplicação em embarcações de apoio, portos e plataformas offshore',
      ],
    },
    {
      id: 'prod-maritimo-solas',
      sku: 'MGL-MAR-308',
      categoria: 'Produtos Marítimos & Offshore',
      titulo: 'Equipamentos de Salvatagem SOLAS & Válvulas Marítimas em Bronze',
      canonicalCategoryService: 'Produtos Marítimos & Offshore',
      norma: 'IMO SOLAS · MED · ASTM B62',
      especificacao:
        'Coletes salva-vidas offshore aprovados SOLAS com fita reflectorizada, bóias circulares, iluminação estanque marítima e válvulas em bronze naval.',
      unidadeFornecimento: 'Entrega para navios e bases logísticas portuárias',
      imagem: '/src/assets/images/product_maritime_offshore_1796197584397.jpg',
      imagemAlt: 'Coletes salva-vidas SOLAS e válvulas marítimas em bronze em armazém portuário',
      destaques: [
        'Conformidade rigorosa com normas internacionais de segurança marítima',
        'Válvulas anti-corrosão para circuitos de água salgada e combustível',
        'Entregas rápidas nos terminais de Luanda, Lobito e Soyo',
      ],
    },
    {
      id: 'prod-oilgas-flanges',
      sku: 'MGL-OAG-401',
      categoria: 'Fittings Industriais & Oil & Gas',
      titulo: 'Flanges Forjados ASME, Válvulas de Alta Pressão & Juntas',
      canonicalCategoryService: 'Fittings Industriais & Oil & Gas',
      norma: 'ASME B16.5 · API 6D · ASTM A105 / 316L',
      especificacao:
        'Flanges Weld-Neck, Slip-On e Cegos (Classe 150 a 1500), válvulas de esfera trunnion/flutuantes e juntas espirometálicas para linhas de processo.',
      unidadeFornecimento: 'Fornecimento com rastreabilidade EN 10204 3.1',
      imagem: '/src/assets/images/product_fittings_oil_gas_1796197584947.jpg',
      imagemAlt: 'Flanges forjados ASME, válvulas de esfera e acessórios para Oil and Gas',
      destaques: [
        'Aço carbono ASTM A105 e aço inoxidável 316/316L de alta pureza',
        'Certificados de material (MTC) rastreáveis por número de corrida',
        'Soluções completas para refinarias, terminais e unidades FPSO',
      ],
    },
    {
      id: 'prod-oilgas-conexoes',
      sku: 'MGL-OAG-412',
      categoria: 'Fittings Industriais & Oil & Gas',
      titulo: 'Conexões Roscadas NPT/BSP, Cotovelos, Tês & Uniões de Instrumentação',
      canonicalCategoryService: 'Fittings Industriais & Oil & Gas',
      norma: 'ASME B16.11 · MSS SP-79 · ISO 9001',
      especificacao:
        'Cotovelos 90°/45°, tês iguais e de redução, niples sextavados, luvas e acessórios forjados série 3000# / 6000# para tubagens industriais.',
      unidadeFornecimento: 'Lotes industriais sob especificação técnica (MTO)',
      imagem: '/src/assets/images/product_fittings_oil_gas_1796197584947.jpg',
      imagemAlt: 'Conexões roscadas industriais, cotovelos, tês e niples de alta pressão',
      destaques: [
        'Estanquidade garantida sob pressão e vibração severa',
        'Compatibilidade total com linhas de vapor, gás, óleo e hidráulica',
        'Leitura directa de listas de materiais (BOM / MTO) de projecto',
      ],
    },
    {
      id: 'prod-mineracao-hidraulica',
      sku: 'MGL-MIN-501',
      categoria: 'Construção & Indústria Mineira',
      titulo: 'Mangueiras Hidráulicas Alta Pressão, Roletes & Brocas de Perfuração',
      canonicalCategoryService: 'Construção Civil & Indústria Mineira',
      norma: 'SAE 100R13 · DIN EN 856 · ISO 21920',
      especificacao:
        'Mangueiras hidráulicas multi-espiral cravadas, coroas e brocas em carboneto de tungsténio para rocha dura e roletes para tapetes transportadores.',
      unidadeFornecimento: 'Peças de desgaste e kits para frotas pesadas',
      imagem: '/src/assets/images/product_construction_mining_1796197585644.jpg',
      imagemAlt: 'Mangueiras hidráulicas reforçadas, brocas mineiras e roletes industriais',
      destaques: [
        'Redução de paragens de máquinas pesadas em frente de obra e mina',
        'Componentes resistentes ao impacto, poeira e abrasão severa',
        'Abastecimento programado para projectos nas Lundas, Huíla e Luanda',
      ],
    },
    {
      id: 'prod-construcao-fixacao',
      sku: 'MGL-CON-509',
      categoria: 'Construção & Indústria Mineira',
      titulo: 'Fixação Estrutural Pesada & Iluminação Industrial LED IP66',
      canonicalCategoryService: 'Construção Civil & Indústria Mineira',
      norma: 'DIN 931 / 933 · Classe 8.8 / 10.9 · IP66 / IK08',
      especificacao:
        'Parafusos estruturais galvanizados a quente, chumbadouros mecânicos e projectores LED industriais de alta potência para estaleiros e naves.',
      unidadeFornecimento: 'Caixas industriais e paletes de obra',
      imagem: '/src/assets/images/product_construction_mining_1796197585644.jpg',
      imagemAlt: 'Parafusos estruturais de aço galvanizado e projectores industriais LED',
      destaques: [
        'Tratamento anticorrosivo para estruturas metálicas e betão',
        'Eficiência luminosa superior com protecção contra poeiras e chuva',
        'Acompanhamento técnico para compras de grandes empreitadas',
      ],
    },
  ],
};

export const CAREERS_CONTENT = {
  etiqueta: 'Talento & Futuro Profissional',
  titulo: 'Carreiras, Emprego & Vagas de Estágio na MAGALT',
  subtitulo:
    'Procuramos profissionais comprometidos e jovens talentos em Angola para integrar as nossas equipas de logística, procurement, produtos industriais e tecnologia da informação.',
  imagem: '/src/assets/images/careers_team_angola_1796197586829.jpg',
  imagemAlt:
    'Equipa angolana de especialistas e estagiários da MAGALT em colaboração no escritório em Luanda',
  vagas: [
    {
      id: 'vaga-procurement',
      codigo: 'RH-EMP-01',
      tipo: 'Emprego',
      departamento: 'Logística & Procurement',
      titulo: 'Técnico de Procurement & Compras Industriais',
      localizacao: 'Luanda, Angola',
      modalidade: 'Tempo Integral · Presencial',
      resumo:
        'Condução de cotações B2B, qualificação de fornecedores industriais e acompanhamento de importações e entregas técnicas.',
      requisitos: [
        'Experiência de 2+ anos em compras técnicas ou supply chain',
        'Domínio de negociação comercial e leitura de especificações (EPI/Oil & Gas)',
        'Fluência em Português (Inglês técnico valorizado)',
      ],
    },
    {
      id: 'vaga-armazem',
      codigo: 'RH-EMP-02',
      tipo: 'Emprego',
      departamento: 'Operações & Estoque',
      titulo: 'Coordenador de Armazém & Controlo de Inventário',
      localizacao: 'Luanda, Angola',
      modalidade: 'Tempo Integral · Presencial',
      resumo:
        'Gestão física e digital de armazéns, auditorias cíclicas de stock, recepção de mercadorias e despacho interprovincial.',
      requisitos: [
        'Experiência comprovada em gestão de armazéns e sistemas FIFO/FEFO',
        'Conhecimento prático de ERPs ou folhas avançadas de controlo',
        'Carta de condução e rigor documental',
      ],
    },
    {
      id: 'vaga-comercial-b2b',
      codigo: 'RH-EMP-03',
      tipo: 'Emprego',
      departamento: 'Comercial & Fornecimento Industrial',
      titulo: 'Consultor Comercial B2B (Indústria, Marítimo & Oil & Gas)',
      localizacao: 'Luanda · Projectos Nacionais',
      modalidade: 'Tempo Integral · Híbrido / Terreno',
      resumo:
        'Prospecção e atendimento consultivo a empresas petrolíferas, construtoras e mineradoras no fornecimento de EPIs, fittings e serviços logísticos.',
      requisitos: [
        'Carteira activa ou experiência comercial no sector industrial/corporativo',
        'Capacidade de elaborar propostas técnicas e acompanhar concursos',
        'Orientação para metas e excelente comunicação executiva',
      ],
    },
    {
      id: 'vaga-suporte-ti',
      codigo: 'RH-EMP-04',
      tipo: 'Emprego',
      departamento: 'Tecnologia da Informação',
      titulo: 'Engenheiro de Sistemas & Infraestrutura de Redes',
      localizacao: 'Luanda, Angola',
      modalidade: 'Tempo Integral · Presencial',
      resumo:
        'Administração de servidores, redes locais corporativas, políticas de backup, cibersegurança básica e suporte técnico a clientes empresariais.',
      requisitos: [
        'Licenciatura ou formação técnica avançada em Engenharia Informática / Redes',
        'Experiência com Windows Server, Linux, firewalls e redes estruturadas',
        'Capacidade de documentar ocorrências e atender SLAs',
      ],
    },
    {
      id: 'vaga-estagio-logistica',
      codigo: 'RH-EST-01',
      tipo: 'Estágio',
      departamento: 'Programa Jovem Talento · Logística',
      titulo: 'Estágio Profissional em Logística & Procurement',
      localizacao: 'Luanda, Angola',
      modalidade: '6 Meses · Estágio Profissional / Curricular',
      resumo:
        'Integração assistida nos fluxos reais de compras empresariais, controlo de inventário, despacho documental e atendimento a fornecedores.',
      requisitos: [
        'Finalista ou recém-licenciado em Gestão, Logística, Engenharia ou Economia',
        'Disponibilidade imediata e forte vontade de aprender no terreno',
        'Boa capacidade analítica e domínio de ferramentas Office',
      ],
    },
    {
      id: 'vaga-estagio-ti',
      codigo: 'RH-EST-02',
      tipo: 'Estágio',
      departamento: 'Programa Jovem Talento · Tecnologia',
      titulo: 'Estágio Técnico em Desenvolvimento de Software & Suporte TI',
      localizacao: 'Luanda, Angola',
      modalidade: '6 Meses · Estágio Técnico / Curricular',
      resumo:
        'Acompanhamento prático de equipas seniores no desenvolvimento de sistemas web corporativos, APIs e manutenção de infraestruturas.',
      requisitos: [
        'Estudante finalista ou recém-formado em Informática, Engenharia ou Sistemas',
        'Conhecimentos base em TypeScript/JavaScript, Python ou redes locais',
        'Proactividade, trabalho em equipa e portfólio académico ou pessoal',
      ],
    },
  ],
};
