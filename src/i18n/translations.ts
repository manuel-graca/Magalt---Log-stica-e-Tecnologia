/**
 * Dicionário completo de internacionalização da MAGALT – Logística e Tecnologia.
 * Ordem de idiomas configurada:
 * 1. Português (pt) — Idioma primário (predefinido)
 * 2. Inglês (en) — Idioma secundário
 * 3. Francês (fr) — Terceiro idioma
 */

import {
  ABOUT_CONTENT,
  ACADEMY_CONTENT,
  CAREERS_CONTENT,
  COMMERCIAL_PRODUCTS_CONTENT,
  CONTACT_AREAS,
  FAQ_CONTENT,
  HERO_CONTENT,
  NAV_LINKS,
  SERVICES_CONTENT,
  TESTIMONIALS_CONTENT,
} from '../data/companyData.js';
import type {
  ApplicationKind,
  AreaInteresse,
  CareerOpportunityType,
  ProductCategoryId,
} from '../types/magalt';

export type LanguageCode = 'pt' | 'en' | 'fr';

export const LANGUAGE_OPTIONS: {
  code: LanguageCode;
  shortLabel: string;
  fullLabel: string;
  htmlLang: string;
}[] = [
  { code: 'pt', shortLabel: 'PT', fullLabel: 'Português', htmlLang: 'pt-AO' },
  { code: 'en', shortLabel: 'EN', fullLabel: 'English', htmlLang: 'en' },
  { code: 'fr', shortLabel: 'FR', fullLabel: 'Français', htmlLang: 'fr' },
];

export interface TranslationBundle {
  metaTitle: string;
  languageLabel: string;
  nav: {
    links: {
      label: string;
      href: string;
      children?: { label: string; href: string; description?: string }[];
    }[];
    cta: string;
    openMenu: string;
    closeMenu: string;
    homeAria: string;
  };
  hero: {
    contexto: string;
    titulo: string;
    subtitulo: string;
    ctaPrimario: string;
    ctaSecundario: string;
    indicadoresBase: { valor: string; rotulo: string }[];
    slidePrev: string;
    slideNext: string;
    slideTablistAria: string;
    slides: {
      id: string;
      indice: string;
      categoria: string;
      titulo: string;
      resumo: string;
      ancora: string;
      acaoLabel: string;
      imagem: string;
      imagemAlt: string;
    }[];
  };
  about: {
    etiqueta: string;
    secaoTitulo: string;
    apresentacao: string;
    missaoTitulo: string;
    missao: string;
    visaoTitulo: string;
    visao: string;
    setoresEtiqueta: string;
    setoresTitulo: string;
    setoresSubtitulo: string;
    setores: {
      id: string;
      indice: string;
      titulo: string;
      descricao: string;
    }[];
    valoresTitulo: string;
    valoresSubtitulo: string;
    valorDestaque: string;
    valorVerAplicacao: string;
    principioPrefix: string;
    valores: {
      id: string;
      indice: string;
      titulo: string;
      descricao: string;
      aplicacaoPratica: string;
    }[];
  };
  services: {
    etiqueta: string;
    titulo: string;
    subtitulo: string;
    filtros: { id: 'Todas' | 'Serviços Logísticos' | 'Tecnologia da Informação'; label: string }[];
    divisaoPrefix: string;
    divisoes: { id: string; nome: string; resumo: string }[];
    processoEtiqueta: string;
    processoTitulo: string;
    processoSubtitulo: string;
    processoPassos: {
      indice: string;
      titulo: string;
      descricao: string;
    }[];
    ctaPrefix: string;
    servicos: {
      id: string;
      indice: string;
      area: 'Serviços Logísticos' | 'Tecnologia da Informação';
      areaLabel: string;
      titulo: string;
      canonicalService: string;
      resumo: string;
      imagem: string;
      imagemAlt: string;
      entregaveis: string[];
      destaque?: boolean;
    }[];
  };
  gallery: {
    etiqueta: string;
    titulo: string;
    subtitulo: string;
    filtros: {
      id: 'Todas' | 'Serviços Logísticos' | 'Tecnologia da Informação' | 'Academia Profissional';
      label: string;
    }[];
    ampliarAria: string;
    fecharAria: string;
    prevAria: string;
    nextAria: string;
    solicitarCta: string;
    itens: {
      id: string;
      indice: string;
      area: AreaInteresse;
      areaLabel: string;
      canonicalService: string;
      titulo: string;
      local: string;
      descricao: string;
      imagem: string;
      imagemAlt: string;
    }[];
  };
  products: {
    etiqueta: string;
    titulo: string;
    subtitulo: string;
    searchPlaceholder: string;
    searchLabel: string;
    emptySearch: string;
    resetSearch: string;
    normaLabel: string;
    fornecimentoLabel: string;
    addBasketBtn: string;
    addedBasketBtn: string;
    quoteNowBtn: string;
    basketTitle: string;
    basketEmpty: string;
    basketSubmitBtn: string;
    basketClearBtn: string;
    basketRemoveAria: string;
    filtros: { id: 'Todos' | ProductCategoryId; label: string }[];
    itens: {
      id: string;
      sku: string;
      categoria: ProductCategoryId;
      categoriaLabel: string;
      titulo: string;
      canonicalCategoryService: string;
      norma: string;
      especificacao: string;
      unidadeFornecimento: string;
      imagem: string;
      imagemAlt: string;
      destaques: string[];
    }[];
  };
  careers: {
    etiqueta: string;
    titulo: string;
    subtitulo: string;
    imagem: string;
    imagemAlt: string;
    beneficiosTitulo: string;
    beneficios: string[];
    filtros: { id: 'Todas' | CareerOpportunityType; label: string }[];
    candidatarBtn: string;
    espontaneaBtn: string;
    requisitosLabel: string;
    vagas: {
      id: string;
      codigo: string;
      tipo: CareerOpportunityType;
      tipoLabel: string;
      departamento: string;
      titulo: string;
      canonicalVaga: string;
      localizacao: string;
      modalidade: string;
      resumo: string;
      requisitos: string[];
    }[];
    form: {
      titulo: string;
      subtitulo: string;
      tipoLabel: string;
      tiposOpcoes: { value: ApplicationKind; label: string }[];
      vagaLabel: string;
      vagaEspontanea: string;
      nomeLabel: string;
      nomePlaceholder: string;
      telefoneLabel: string;
      telefonePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      nivelLabel: string;
      nivelOpcoes: string[];
      experienciaLabel: string;
      experienciaOpcoes: string[];
      cvLabel: string;
      cvPlaceholder: string;
      mensagemLabel: string;
      mensagemPlaceholder: string;
      enviarBtn: string;
      enviandoBtn: string;
      sucessoTitulo: string;
      protocoloLabel: string;
      whatsappRhBtn: string;
      novaCandidaturaBtn: string;
      errNome: string;
      errTelefone: string;
      errEmail: string;
      errCvUrl: string;
      errMensagem: string;
      errGenerico: string;
    };
  };
  academy: {
    etiqueta: string;
    titulo: string;
    descricao: string;
    inCompanyCta: string;
    inCompanyCanonicalService: string;
    todasLabel: string;
    categorias: {
      id:
        | 'Todas'
        | 'Logística & Supply Chain'
        | 'Tecnologia & Sistemas'
        | 'Competências Corporativas';
      label: string;
    }[];
    publicoAlvoPrefix: string;
    preInscricaoBtn: string;
    cursos: {
      id: string;
      codigo: string;
      categoria:
        | 'Logística & Supply Chain'
        | 'Tecnologia & Sistemas'
        | 'Competências Corporativas';
      categoriaLabel: string;
      titulo: string;
      canonicalService: string;
      cargaHoraria: string;
      modalidade: string;
      publicoAlvo: string;
      descricao: string;
      imagem: string;
      imagemAlt: string;
    }[];
  };
  testimonials: {
    etiqueta: string;
    titulo: string;
    subtitulo: string;
    prevAria: string;
    nextAria: string;
    resultadoLabel: string;
    ctaLabel: string;
    itens: {
      id: string;
      indice: string;
      areaRelacionada: AreaInteresse;
      areaLabel: string;
      servicoRelacionado: string;
      servicoLabel: string;
      nome: string;
      cargo: string;
      empresa: string;
      localizacao: string;
      resultado: string;
      depoimento: string;
      avatar: string;
      avatarAlt: string;
    }[];
  };
  faq: {
    etiqueta: string;
    titulo: string;
    subtitulo: string;
    filtros: { id: 'Todas' | 'Serviços Logísticos' | 'Tecnologia da Informação'; label: string }[];
    duvidaTexto: string;
    falarEquipa: string;
    itens: {
      id: string;
      indice: string;
      categoria: 'Serviços Logísticos' | 'Tecnologia da Informação';
      categoriaLabel: string;
      pergunta: string;
      resposta: string;
    }[];
  };
  contact: {
    etiqueta: string;
    titulo: string;
    subtitulo: string;
    telefoneLabel: string;
    emailLabel: string;
    sedeLabel: string;
    whatsappDirecto: string;
    adminToggle: string;
    formTitulo: string;
    formSubtitulo: string;
    adminTitulo: string;
    adminDesc: string;
    adminSetupDesc: string;
    adminPlaceholder: string;
    adminSetupConfirmPlaceholder: string;
    adminBtn: string;
    adminSetupBtn: string;
    adminLogoutBtn: string;
    adminTabLeads: string;
    adminTabCareers: string;
    adminEmpty: string;
    adminCareersEmpty: string;
    adminColProtocolo: string;
    adminColSolicitante: string;
    adminColArea: string;
    adminColContacto: string;
    adminColData: string;
    adminColCandidato: string;
    adminColVaga: string;
    adminKeyRequired: string;
    adminPasscodeLengthErr: string;
    adminPasscodeMismatchErr: string;
    modalEyebrow: string;
    modalTitulo: string;
    modalCloseAria: string;
    form: {
      areaLabel: string;
      servicoLabel: string;
      nomeLabel: string;
      nomePlaceholder: string;
      empresaLabel: string;
      empresaPlaceholder: string;
      telefoneLabel: string;
      telefonePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      descricaoLabel: string;
      descricaoPlaceholder: string;
      obrigatorioNota: string;
      enviarBtn: string;
      enviandoBtn: string;
      sucessoTitulo: string;
      protocoloLabel: string;
      continuarWhatsapp: string;
      novaSolicitacao: string;
      whatsappPreMsg: string;
      errNome: string;
      errTelefone: string;
      errEmail: string;
      errDescricao: string;
      errGenerico: string;
      areaNomes: Record<AreaInteresse, string>;
      servicosPorArea: Record<AreaInteresse, { value: string; label: string }[]>;
    };
  };
  whatsappFloating: {
    ariaLabel: string;
    buttonLabel: string;
    msgComContexto: (area: string, servico: string) => string;
    msgGeral: string;
  };
  footer: {
    resumo: string;
    navegacaoTitulo: string;
    extrasLinks: { label: string; href: string }[];
    contactosTitulo: string;
    whatsappLabel: string;
    redesTitulo: string;
    direitos: string;
  };
}

const ptCanonicalServices: Record<AreaInteresse, { value: string; label: string }[]> = {
  'Serviços Logísticos': CONTACT_AREAS['Serviços Logísticos'].map((s) => ({
    value: s,
    label: s,
  })),
  'Tecnologia da Informação': CONTACT_AREAS['Tecnologia da Informação'].map((s) => ({
    value: s,
    label: s,
  })),
  'Academia Profissional': CONTACT_AREAS['Academia Profissional'].map((s) => ({
    value: s,
    label: s,
  })),
  'Produtos Comerciais': CONTACT_AREAS['Produtos Comerciais'].map((s) => ({
    value: s,
    label: s,
  })),
};

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  pt: {
    metaTitle: 'Magalt - Logística & Tecnologia',
    languageLabel: 'Idioma',
    nav: {
      links: NAV_LINKS,
      cta: 'Solicitar Proposta',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      homeAria: 'MAGALT – Página inicial',
    },
    hero: {
      contexto: HERO_CONTENT.contexto,
      titulo: HERO_CONTENT.titulo,
      subtitulo: HERO_CONTENT.subtitulo,
      ctaPrimario: HERO_CONTENT.ctaPrimario,
      ctaSecundario: HERO_CONTENT.ctaSecundario,
      indicadoresBase: HERO_CONTENT.indicadoresBase,
      slidePrev: 'Slide anterior',
      slideNext: 'Próximo slide',
      slideTablistAria: 'Seleccionar destaque do slide',
      slides: HERO_CONTENT.slides,
    },
    about: {
      etiqueta: 'Identidade Corporativa',
      secaoTitulo: ABOUT_CONTENT.secaoTitulo,
      apresentacao: ABOUT_CONTENT.apresentacao,
      missaoTitulo: 'Missão',
      missao: ABOUT_CONTENT.missao,
      visaoTitulo: 'Visão',
      visao: ABOUT_CONTENT.visao,
      setoresEtiqueta: 'Âmbito de Actuação',
      setoresTitulo: 'Setores que Servimos em Angola',
      setoresSubtitulo:
        'Apoiamos operações estratégicas em cadeias críticas de abastecimento, infraestrutura e transformação digital.',
      setores: [
        {
          id: 'industria-energia',
          indice: '01',
          titulo: 'Indústria & Energia',
          descricao:
            'Procurement técnico, abastecimento contínuo e manutenção de infraestruturas operacionais.',
        },
        {
          id: 'comercio-distribuicao',
          indice: '02',
          titulo: 'Comércio & Distribuição',
          descricao:
            'Transporte programado em Luanda e províncias com controlo rigoroso de inventário e rotação.',
        },
        {
          id: 'construcao-infraestrutura',
          indice: '03',
          titulo: 'Construção & Obras',
          descricao:
            'Fornecimento de materiais, gestão de armazéns de estaleiro e capacitação técnica de equipas.',
        },
        {
          id: 'servicos-banca',
          indice: '04',
          titulo: 'Serviços & Corporativo',
          descricao:
            'Engenharia de software à medida, suporte contínuo de TI, posicionamento digital e formação.',
        },
      ],
      valoresTitulo: 'Os Nossos Valores',
      valoresSubtitulo:
        'Seleccione qualquer princípio para consultar a sua aplicação operacional na MAGALT.',
      valorDestaque: 'Em destaque',
      valorVerAplicacao: 'Ver aplicação',
      principioPrefix: 'Princípio',
      valores: ABOUT_CONTENT.valores,
    },
    services: {
      etiqueta: 'Capacidades Corporativas',
      titulo: SERVICES_CONTENT.titulo,
      subtitulo: SERVICES_CONTENT.subtitulo,
      filtros: [
        { id: 'Todas', label: 'Todas as Soluções' },
        { id: 'Serviços Logísticos', label: 'Serviços Logísticos' },
        { id: 'Tecnologia da Informação', label: 'Tecnologia da Informação' },
      ],
      divisaoPrefix: 'Divisão',
      divisoes: SERVICES_CONTENT.divisoes,
      processoEtiqueta: 'Metodologia de Execução',
      processoTitulo: 'Como estruturamos cada entrega',
      processoSubtitulo:
        'Um processo claro em quatro etapas que garante previsibilidade de custos, conformidade documental e controlo operacional.',
      processoPassos: [
        {
          indice: '01',
          titulo: 'Levantamento Técnico',
          descricao:
            'Análise objectiva dos requisitos operacionais, especificações técnicas, prazos e metas do cliente.',
        },
        {
          indice: '02',
          titulo: 'Proposta & Homologação',
          descricao:
            'Orçamentação transparente sem custos ocultos, selecção rigorosa de fornecedores e plano de trabalho.',
        },
        {
          indice: '03',
          titulo: 'Execução & Controlo',
          descricao:
            'Implementação logística ou tecnológica com interlocução directa e monitorização contínua no terreno.',
        },
        {
          indice: '04',
          titulo: 'Relatórios & Continuidade',
          descricao:
            'Avaliação periódica de desempenho, documentação organizada e suporte preventivo contínuo.',
        },
      ],
      ctaPrefix: 'Solicitar orçamento para',
      servicos: SERVICES_CONTENT.servicos.map((s) => ({
        ...s,
        area: s.area as 'Serviços Logísticos' | 'Tecnologia da Informação',
        areaLabel: s.area,
        canonicalService: s.titulo,
      })),
    },
    gallery: {
      etiqueta: 'Registo Operacional',
      titulo: 'Galeria de Operações & Infraestrutura',
      subtitulo:
        'Acompanhamento real das nossas frentes de trabalho em logística, tecnologia empresarial e formação técnica em Angola.',
      filtros: [
        { id: 'Todas', label: 'Todos os Registos' },
        { id: 'Serviços Logísticos', label: 'Logística' },
        { id: 'Tecnologia da Informação', label: 'Tecnologia' },
        { id: 'Academia Profissional', label: 'Academia' },
      ],
      ampliarAria: 'Ampliar fotografia operacional',
      fecharAria: 'Fechar visualização ampliada',
      prevAria: 'Imagem anterior',
      nextAria: 'Próxima imagem',
      solicitarCta: 'Solicitar solução nesta área',
      itens: [
        {
          id: 'gal-porto-luanda',
          indice: '01',
          area: 'Serviços Logísticos',
          areaLabel: 'Serviços Logísticos',
          canonicalService: 'Transporte',
          titulo: 'Operações Portuárias & Cadeia de Carga',
          local: 'Luanda, Angola',
          descricao:
            'Coordenação de fluxos de recepção, transporte e distribuição B2B em terminais e corredores logísticos.',
          imagem: '/src/assets/images/hero_logistica_angola_1794915031493.jpg',
          imagemAlt: 'Operações portuárias e transporte de carga em Luanda, Angola',
        },
        {
          id: 'gal-procurement',
          indice: '02',
          area: 'Serviços Logísticos',
          areaLabel: 'Serviços Logísticos',
          canonicalService: 'Procurement',
          titulo: 'Homologação de Fornecedores & Procurement',
          local: 'Luanda, Angola',
          descricao:
            'Análise técnica de propostas, comparação documental e negociação directa com fornecedores nacionais e internacionais.',
          imagem: '/src/assets/images/service_procurement_1794915032820.jpg',
          imagemAlt: 'Equipa de procurement a analisar contratos e especificações',
        },
        {
          id: 'gal-armazem',
          indice: '03',
          area: 'Serviços Logísticos',
          areaLabel: 'Serviços Logísticos',
          canonicalService: 'Gestão de Estoque',
          titulo: 'Controlo Digital & Auditoria de Armazéns',
          local: 'Luanda, Angola',
          descricao:
            'Codificação de stock, inventário cíclico e rastreabilidade contínua para reduzir rupturas operacionais.',
          imagem: '/src/assets/images/service_estoque_angola_1794933705460.jpg',
          imagemAlt: 'Supervisora logística em auditoria digital de inventário em armazém',
        },
        {
          id: 'gal-software',
          indice: '04',
          area: 'Tecnologia da Informação',
          areaLabel: 'Tecnologia da Informação',
          canonicalService: 'Desenvolvimento de Software',
          titulo: 'Engenharia de Software & Sistemas Internos',
          local: 'Luanda, Angola',
          descricao:
            'Desenvolvimento de plataformas corporativas, portais de gestão e integrações seguras à medida de cada empresa.',
          imagem: '/src/assets/images/service_software_1794915035817.jpg',
          imagemAlt: 'Engenheiro de software a desenvolver aplicações empresariais',
        },
        {
          id: 'gal-redes-servidores',
          indice: '05',
          area: 'Tecnologia da Informação',
          areaLabel: 'Tecnologia da Informação',
          canonicalService: 'Manutenção de Sistemas',
          titulo: 'Infraestrutura de Redes & Suporte a Servidores',
          local: 'Luanda, Angola',
          descricao:
            'Manutenção preventiva e correctiva de bastidores, redes estruturadas e rotinas de cópias de segurança.',
          imagem: '/src/assets/images/service_manutencao_angola_1794933706243.jpg',
          imagemAlt: 'Engenheira de sistemas em manutenção de bastidores e servidores',
        },
        {
          id: 'gal-academia-lab',
          indice: '06',
          area: 'Academia Profissional',
          areaLabel: 'Academia Profissional',
          canonicalService: 'Formação In-Company para Equipas',
          titulo: 'Laboratório Prático & Formação Corporativa',
          local: 'Luanda, Angola',
          descricao:
            'Capacitação presencial em compras estratégicas, gestão de armazéns, redes de TI e liderança operacional.',
          imagem: '/src/assets/images/academy_infra_ti_angola_1794933707523.jpg',
          imagemAlt: 'Sessão prática de formação técnica em laboratório na Academia MAGALT',
        },
      ],
    },
    products: {
      etiqueta: COMMERCIAL_PRODUCTS_CONTENT.etiqueta,
      titulo: COMMERCIAL_PRODUCTS_CONTENT.titulo,
      subtitulo: COMMERCIAL_PRODUCTS_CONTENT.subtitulo,
      searchPlaceholder: 'Pesquisar produto, código SKU ou norma (ex: ASME, SOLAS, EPI)...',
      searchLabel: 'Pesquisar produtos comerciais',
      emptySearch: 'Nenhum produto encontrado para os filtros seleccionados.',
      resetSearch: 'Limpar filtros',
      normaLabel: 'Norma Técnica',
      fornecimentoLabel: 'Fornecimento',
      addBasketBtn: 'Adicionar à Lista',
      addedBasketBtn: 'Adicionado',
      quoteNowBtn: 'Solicitar Cotação',
      basketTitle: 'Lista de Cotação Seleccionada',
      basketEmpty: 'Seleccione produtos para gerar um pedido de cotação consolidado.',
      basketSubmitBtn: 'Cotar Itens Seleccionados',
      basketClearBtn: 'Limpar lista',
      basketRemoveAria: 'Remover produto da lista',
      filtros: [
        { id: 'Todos', label: 'Todos os Produtos' },
        { id: 'Segurança no Trabalho (EPI)', label: 'Segurança no Trabalho (EPI)' },
        { id: 'Produtos Marítimos & Offshore', label: 'Marítimo & Offshore' },
        { id: 'Fittings Industriais & Oil & Gas', label: 'Fittings & Oil & Gas' },
        { id: 'Construção & Indústria Mineira', label: 'Construção & Mineração' },
      ],
      itens: COMMERCIAL_PRODUCTS_CONTENT.itens.map((p) => ({
        ...p,
        categoria: p.categoria as ProductCategoryId,
        categoriaLabel: p.categoria,
      })),
    },
    careers: {
      etiqueta: CAREERS_CONTENT.etiqueta,
      titulo: CAREERS_CONTENT.titulo,
      subtitulo: CAREERS_CONTENT.subtitulo,
      imagem: CAREERS_CONTENT.imagem,
      imagemAlt: CAREERS_CONTENT.imagemAlt,
      beneficiosTitulo: 'Porquê integrar a equipa MAGALT em Angola?',
      beneficios: [
        'Exposição prática a grandes projectos industriais, logísticos e tecnológicos',
        'Acompanhamento de mentores experientes nos programas de estágio',
        'Formação contínua certificada através da Academia Profissional MAGALT',
      ],
      filtros: [
        { id: 'Todas', label: 'Todas as Vagas' },
        { id: 'Emprego', label: 'Vagas de Emprego' },
        { id: 'Estágio', label: 'Estágios Profissionais' },
      ],
      candidatarBtn: 'Candidatar-se',
      espontaneaBtn: 'Candidatura Espontânea',
      requisitosLabel: 'Requisitos principais',
      vagas: CAREERS_CONTENT.vagas.map((v) => ({
        ...v,
        tipo: v.tipo as CareerOpportunityType,
        tipoLabel: v.tipo === 'Emprego' ? 'Emprego' : 'Estágio',
        canonicalVaga: v.titulo,
      })),
      form: {
        titulo: 'Formulário de Candidatura (Emprego & Estágio)',
        subtitulo: 'Envie o seu perfil directamente à equipa de Capital Humano em Luanda.',
        tipoLabel: 'Modalidade de Candidatura *',
        tiposOpcoes: [
          { value: 'Emprego', label: 'Emprego (Efectivo / Contrato)' },
          { value: 'Estágio Profissional', label: 'Estágio Profissional' },
          { value: 'Estágio Curricular', label: 'Estágio Curricular / Académico' },
        ],
        vagaLabel: 'Vaga ou Área Pretendida *',
        vagaEspontanea: 'Candidatura Espontânea (Outra Área)',
        nomeLabel: 'Nome Completo *',
        nomePlaceholder: 'Ex: Joana Domingos',
        telefoneLabel: 'Telefone / WhatsApp *',
        telefonePlaceholder: '+244 9XX XXX XXX',
        emailLabel: 'E-mail *',
        emailPlaceholder: 'candidato@email.co.ao',
        nivelLabel: 'Nível Académico / Curso *',
        nivelOpcoes: [
          'Ensino Médio Técnico',
          'Frequência Universitária (Finalista)',
          'Licenciatura Concluída',
          'Mestrado / Pós-Graduação',
        ],
        experienciaLabel: 'Experiência Profissional *',
        experienciaOpcoes: [
          'Primeiro Emprego / Estudante',
          'Menos de 1 ano',
          '1 a 3 anos',
          '3 a 5 anos',
          'Mais de 5 anos',
        ],
        cvLabel: 'Link do CV, LinkedIn ou Portfólio (opcional)',
        cvPlaceholder: 'https://linkedin.com/in/... ou link Drive/Dropbox do CV',
        mensagemLabel: 'Apresentação & Competências *',
        mensagemPlaceholder:
          'Resuma a sua formação, competências técnicas, disponibilidade e motivação para integrar a MAGALT...',
        enviarBtn: 'Submeter Candidatura',
        enviandoBtn: 'A registar candidatura...',
        sucessoTitulo: 'Candidatura recebida com sucesso',
        protocoloLabel: 'Protocolo de RH:',
        whatsappRhBtn: 'Confirmar envio via WhatsApp RH',
        novaCandidaturaBtn: 'Submeter outra candidatura',
        errNome: 'Indique o seu nome completo (mínimo de 3 caracteres).',
        errTelefone: 'Indique um número de telefone ou WhatsApp válido.',
        errEmail: 'Indique um endereço de e-mail válido.',
        errCvUrl: 'O link do CV ou portfólio deve iniciar por https:// ou http://.',
        errMensagem: 'Descreva brevemente o seu perfil e motivação (mínimo de 15 caracteres).',
        errGenerico: 'Não foi possível submeter a candidatura. Tente novamente.',
      },
    },
    academy: {
      etiqueta: 'Qualificação e Desenvolvimento',
      titulo: ACADEMY_CONTENT.titulo,
      descricao: ACADEMY_CONTENT.descricao,
      inCompanyCta: 'Solicitar Formação In-Company',
      inCompanyCanonicalService: 'Formação In-Company para Equipas',
      todasLabel: 'Todos os Programas',
      categorias: [
        { id: 'Todas', label: 'Todos os Programas' },
        { id: 'Logística & Supply Chain', label: 'Logística & Supply Chain' },
        { id: 'Tecnologia & Sistemas', label: 'Tecnologia & Sistemas' },
        { id: 'Competências Corporativas', label: 'Competências Corporativas' },
      ],
      publicoAlvoPrefix: 'Público-alvo:',
      preInscricaoBtn: 'Fazer Pré-inscrição',
      cursos: ACADEMY_CONTENT.cursos.map((c) => ({
        ...c,
        categoria: c.categoria as
          | 'Logística & Supply Chain'
          | 'Tecnologia & Sistemas'
          | 'Competências Corporativas',
        categoriaLabel: c.categoria,
        canonicalService: c.titulo,
      })),
    },
    testimonials: {
      etiqueta: TESTIMONIALS_CONTENT.etiqueta,
      titulo: TESTIMONIALS_CONTENT.titulo,
      subtitulo: TESTIMONIALS_CONTENT.subtitulo,
      prevAria: 'Depoimento anterior',
      nextAria: 'Próximo depoimento',
      resultadoLabel: 'Resultado observado',
      ctaLabel: 'Solicitar solução semelhante',
      itens: TESTIMONIALS_CONTENT.itens.map((t) => ({
        ...t,
        areaRelacionada: t.areaRelacionada as AreaInteresse,
        areaLabel: t.areaRelacionada,
        servicoLabel: t.servicoRelacionado,
      })),
    },
    faq: {
      etiqueta: FAQ_CONTENT.etiqueta,
      titulo: FAQ_CONTENT.titulo,
      subtitulo: FAQ_CONTENT.subtitulo,
      filtros: [
        { id: 'Todas', label: 'Todas as Dúvidas' },
        { id: 'Serviços Logísticos', label: 'Serviços Logísticos' },
        { id: 'Tecnologia da Informação', label: 'Tecnologia da Informação' },
      ],
      duvidaTexto: 'Precisa de esclarecimentos técnicos sobre o seu projecto?',
      falarEquipa: 'Falar com a nossa equipa',
      itens: FAQ_CONTENT.itens.map((f) => ({
        ...f,
        categoria: f.categoria as 'Serviços Logísticos' | 'Tecnologia da Informação',
        categoriaLabel: f.categoria,
      })),
    },
    contact: {
      etiqueta: 'Atendimento Comercial',
      titulo: 'Solicite uma proposta personalizada',
      subtitulo:
        'Indique a sua área de necessidade e os detalhes operacionais. A nossa equipa em Luanda analisa o pedido e responde com uma proposta objectiva.',
      telefoneLabel: 'Telefone / WhatsApp',
      emailLabel: 'Correio Electrónico',
      sedeLabel: 'Sede e Identificação Fiscal',
      whatsappDirecto: 'Atendimento Directo via WhatsApp',
      adminToggle: 'Consulta de Registos Recebidos (Equipa Interna)',
      formTitulo: 'Formulário de Cotação & Contacto',
      formSubtitulo: 'Registo imediato com número de protocolo para acompanhamento.',
      adminTitulo: 'Consulta Protegida de Solicitações & Candidaturas',
      adminDesc: 'Acesso restrito mediante credencial administrativa configurada no servidor.',
      adminSetupDesc: 'Primeiro acesso: defina uma chave administrativa segura (mín. 10 caracteres) para proteger os dados.',
      adminPlaceholder: 'Chave administrativa',
      adminSetupConfirmPlaceholder: 'Confirmar chave administrativa',
      adminBtn: 'Entrar e Consultar',
      adminSetupBtn: 'Configurar Acesso',
      adminLogoutBtn: 'Terminar Sessão',
      adminTabLeads: 'Cotações & Contactos',
      adminTabCareers: 'Emprego & Estágios',
      adminEmpty:
        'Nenhuma solicitação registada até ao momento. Envie um pedido no formulário acima para testar a persistência.',
      adminCareersEmpty: 'Nenhuma candidatura registada até ao momento.',
      adminColProtocolo: 'Protocolo',
      adminColSolicitante: 'Solicitante',
      adminColArea: 'Área / Serviço',
      adminColContacto: 'Contacto',
      adminColData: 'Data',
      adminColCandidato: 'Candidato',
      adminColVaga: 'Vaga / Modalidade',
      adminKeyRequired: 'Introduza a chave administrativa.',
      adminPasscodeLengthErr: 'A chave administrativa deve ter pelo menos 10 caracteres.',
      adminPasscodeMismatchErr: 'As chaves introduzidas não coincidem.',
      modalEyebrow: 'MAGALT – Atendimento Corporativo',
      modalTitulo: 'Solicitar Proposta Comercial',
      modalCloseAria: 'Fechar janela de proposta',
      form: {
        areaLabel: 'Área de Interesse *',
        servicoLabel: 'Serviço / Programa *',
        nomeLabel: 'Nome Completo *',
        nomePlaceholder: 'Ex: António Mateus',
        empresaLabel: 'Empresa / Organização',
        empresaPlaceholder: 'Opcional (para particulares)',
        telefoneLabel: 'Telefone / WhatsApp *',
        telefonePlaceholder: '+244 9XX XXX XXX',
        emailLabel: 'E-mail *',
        emailPlaceholder: 'nome@empresa.co.ao',
        descricaoLabel: 'Descrição da Necessidade *',
        descricaoPlaceholder:
          'Descreva o contexto, prazos estimados, volume ou requisitos específicos da sua empresa...',
        obrigatorioNota: 'Campos marcados com * são obrigatórios.',
        enviarBtn: 'Enviar Solicitação',
        enviandoBtn: 'A registar solicitação...',
        sucessoTitulo: 'Solicitação registada com sucesso',
        protocoloLabel: 'Referência de protocolo:',
        continuarWhatsapp: 'Continuar no WhatsApp',
        novaSolicitacao: 'Enviar nova solicitação',
        whatsappPreMsg: 'Olá MAGALT, acabei de submeter uma solicitação no site',
        errNome: 'Indique o seu nome completo (mínimo de 3 caracteres).',
        errTelefone: 'Indique um telefone ou WhatsApp válido (ex: +244 972 308 005).',
        errEmail: 'Indique um endereço de e-mail corporativo ou pessoal válido.',
        errDescricao: 'Descreva brevemente a sua necessidade (mínimo de 10 caracteres).',
        errGenerico: 'Ocorreu um erro ao enviar o pedido. Tente novamente.',
        areaNomes: {
          'Serviços Logísticos': 'Serviços Logísticos',
          'Tecnologia da Informação': 'Tecnologia da Informação',
          'Academia Profissional': 'Academia Profissional',
          'Produtos Comerciais': 'Produtos Comerciais',
        },
        servicosPorArea: ptCanonicalServices,
      },
    },
    whatsappFloating: {
      ariaLabel: 'Falar com representante comercial da MAGALT no WhatsApp',
      buttonLabel: 'Falar no WhatsApp',
      msgComContexto: (area, servico) =>
        `Olá equipa comercial da MAGALT, gostaria de falar sobre ${area} (${servico}).`,
      msgGeral:
        'Olá equipa comercial da MAGALT, gostaria de solicitar informações sobre os vossos serviços.',
    },
    footer: {
      resumo:
        'Soluções integradas em logística, tecnologia da informação, consultoria e formação profissional, promovendo eficiência operacional e crescimento sustentável em Angola.',
      navegacaoTitulo: 'Navegação Rápida',
      extrasLinks: [
        { label: 'Galeria Operacional', href: '#galeria' },
        { label: 'Perguntas Frequentes', href: '#faq' },
      ],
      contactosTitulo: 'Contactos Directos',
      whatsappLabel: 'WhatsApp Empresarial',
      redesTitulo: 'Redes Sociais',
      direitos: 'Todos os direitos reservados.',
    },
  },

  en: {
    metaTitle: 'Magalt - Logistics & Technology',
    languageLabel: 'Language',
    nav: {
      links: [
        { label: 'Home', href: '#inicio' },
        { label: 'About Us', href: '#sobre' },
        {
          label: 'Products & Services',
          href: '#areas',
          children: [
            {
              label: 'Services',
              href: '#areas',
              description: 'Logistics, Procurement, Transport & IT',
            },
            {
              label: 'Academy',
              href: '#academia',
              description: 'Professional & In-Company Training',
            },
            {
              label: 'Commercial Products',
              href: '#produtos',
              description: 'PPE, Maritime, Oil & Gas & Mining Gear',
            },
          ],
        },
        { label: 'Careers & Internships', href: '#carreiras' },
        { label: 'Contact', href: '#contactos' },
      ],
      cta: 'Request Proposal',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      homeAria: 'MAGALT – Home',
    },
    hero: {
      contexto: 'Luanda, Angola · Integrated Logistics & Enterprise Technology',
      titulo: 'Operational efficiency and technological innovation for businesses in Angola.',
      subtitulo:
        'MAGALT integrates procurement, freight transport, and inventory management with custom software engineering, IT infrastructure, and results-driven professional training.',
      ctaPrimario: 'Explore Solutions',
      ctaSecundario: 'Chat on WhatsApp',
      indicadoresBase: [
        { valor: '03', rotulo: 'Business Units' },
        { valor: '06+', rotulo: 'Specialized Solutions' },
        { valor: 'Luanda', rotulo: 'Operational Base' },
        { valor: '5002663163', rotulo: 'Registered Tax ID' },
      ],
      slidePrev: 'Previous slide',
      slideNext: 'Next slide',
      slideTablistAria: 'Select slide highlight',
      slides: [
        {
          id: 'slide-logistica',
          indice: '01',
          categoria: 'Logistics Services',
          titulo: 'Procurement, Transport & Inventory Management',
          resumo:
            'Reliable supply chains, punctual deliveries, and strict inventory control for operations across Angola.',
          ancora: '#areas',
          acaoLabel: 'Explore Logistics',
          imagem: HERO_CONTENT.slides[0].imagem,
          imagemAlt: 'Logistics terminal and port freight operations in Luanda, Angola at golden hour',
        },
        {
          id: 'slide-tecnologia',
          indice: '02',
          categoria: 'Information Technology',
          titulo: 'Software Engineering & Enterprise Systems',
          resumo:
            'Tailored enterprise software, continuous IT infrastructure maintenance, and corporate digital positioning.',
          ancora: '#areas',
          acaoLabel: 'Explore Technology',
          imagem: HERO_CONTENT.slides[1].imagem,
          imagemAlt: 'Software engineering and IT operations team in a modern Luanda tech center',
        },
        {
          id: 'slide-academia',
          indice: '03',
          categoria: 'Professional Academy',
          titulo: 'Technical & Behavioral Skills Training',
          resumo:
            'Hands-on training programs designed to equip professionals and corporate teams for market challenges.',
          ancora: '#academia',
          acaoLabel: 'View Courses',
          imagem: HERO_CONTENT.slides[2].imagem,
          imagemAlt: 'Executive corporate training session at MAGALT Academy in Luanda',
        },
      ],
    },
    about: {
      etiqueta: 'Corporate Identity',
      secaoTitulo: 'About MAGALT',
      apresentacao:
        'MAGALT is an Angolan company dedicated to delivering integrated solutions in logistics, information technology, consulting, and professional training. With a client-centered approach, we drive operational efficiency and skills development, contributing to the sustainable growth of our partners and the national economy.',
      missaoTitulo: 'Mission',
      missao:
        'Deliver high-quality services tailored to each client’s specific requirements, promoting efficiency, innovation, and skills development across the Angolan market.',
      visaoTitulo: 'Vision',
      visao:
        'Be recognized as a national benchmark in logistics services, technological solutions, training, and professional qualification, standing out for excellence, innovation, and positive socioeconomic impact.',
      setoresEtiqueta: 'Operational Scope',
      setoresTitulo: 'Industries We Serve in Angola',
      setoresSubtitulo:
        'Supporting mission-critical operations across supply chains, physical infrastructure, and enterprise digital transformation.',
      setores: [
        {
          id: 'industria-energia',
          indice: '01',
          titulo: 'Industry & Energy',
          descricao:
            'Technical procurement, reliable sourcing, and continuous operational infrastructure maintenance.',
        },
        {
          id: 'comercio-distribuicao',
          indice: '02',
          titulo: 'Trade & Distribution',
          descricao:
            'Scheduled cargo transport across Luanda and provinces with strict inventory rotation control.',
        },
        {
          id: 'construcao-infraestrutura',
          indice: '03',
          titulo: 'Construction & Works',
          descricao:
            'Material supply, site warehouse management, and practical technical team training.',
        },
        {
          id: 'servicos-banca',
          indice: '04',
          titulo: 'Corporate & Financial Services',
          descricao:
            'Bespoke enterprise software, continuous IT support, digital positioning, and executive training.',
        },
      ],
      valoresTitulo: 'Our Core Values',
      valoresSubtitulo:
        'Select any principle to view how we apply it across MAGALT operations.',
      valorDestaque: 'Active focus',
      valorVerAplicacao: 'View application',
      principioPrefix: 'Principle',
      valores: [
        {
          id: 'comprometimento',
          indice: '01',
          titulo: 'Commitment',
          descricao:
            'Full dedication to our clients’ objectives, ensuring effective and tailored solutions.',
          aplicacaoPratica:
            'Dedicated follow-up on every contract with clear operational targets and strict adherence to deadlines in Luanda and across provinces.',
        },
        {
          id: 'inovacao',
          indice: '02',
          titulo: 'Innovation',
          descricao:
            'Continuous improvement and adoption of advanced technologies to optimize processes and services.',
          aplicacaoPratica:
            'Workflow automation in logistics, digital inventory traceability, and custom tools built for local business realities.',
        },
        {
          id: 'transparencia',
          indice: '03',
          titulo: 'Transparency',
          descricao:
            'Clear and honest communication with clients, partners, and team members.',
          aplicacaoPratica:
            'Regular performance reporting, objective quotations with zero hidden fees, and direct dialogue with decision-makers.',
        },
        {
          id: 'excelencia',
          indice: '04',
          titulo: 'Excellence',
          descricao:
            'Unwavering commitment to quality across all business units to exceed client expectations.',
          aplicacaoPratica:
            'Standardized IT engineering practices, rigorous vendor qualification in procurement, and field-experienced instructors.',
        },
        {
          id: 'sustentabilidade',
          indice: '05',
          titulo: 'Sustainable Growth',
          descricao:
            'Promoting practices that contribute to responsible and lasting economic and social progress.',
          aplicacaoPratica:
            'Ongoing upskilling of national talent via our Professional Academy and route/resource optimization.',
        },
      ],
    },
    services: {
      etiqueta: 'Corporate Capabilities',
      titulo: 'Business Areas',
      subtitulo:
        'We operate seamlessly across corporate logistics and information technology, engineering concrete answers to reduce costs and accelerate execution.',
      filtros: [
        { id: 'Todas', label: 'All Solutions' },
        { id: 'Serviços Logísticos', label: 'Logistics Services' },
        { id: 'Tecnologia da Informação', label: 'Information Technology' },
      ],
      divisaoPrefix: 'Division',
      divisoes: [
        {
          id: 'logistica',
          nome: 'Logistics Services',
          resumo: 'End-to-end solutions across Procurement, Freight Transport, and Inventory Management.',
        },
        {
          id: 'ti',
          nome: 'Information Technology',
          resumo:
            'Our services cover Social Media Management, Systems Maintenance, and Custom Software Development.',
        },
      ],
      processoEtiqueta: 'Execution Methodology',
      processoTitulo: 'How we structure every engagement',
      processoSubtitulo:
        'A transparent four-stage workflow designed for cost predictability, documentary compliance, and operational control.',
      processoPassos: [
        {
          indice: '01',
          titulo: 'Technical Scoping',
          descricao:
            'Objective assessment of operational requirements, technical specifications, timelines, and target outcomes.',
        },
        {
          indice: '02',
          titulo: 'Proposal & Vetting',
          descricao:
            'Clear quotations with zero hidden charges, strict supplier qualification, and a structured delivery plan.',
        },
        {
          indice: '03',
          titulo: 'Execution & Tracking',
          descricao:
            'Logistics or IT deployment with a single point of contact and continuous field supervision.',
        },
        {
          indice: '04',
          titulo: 'Reporting & Continuity',
          descricao:
            'Periodic performance reviews, complete audit documentation, and ongoing preventive support.',
        },
      ],
      ctaPrefix: 'Request quote for',
      servicos: [
        {
          ...SERVICES_CONTENT.servicos[0],
          area: 'Serviços Logísticos',
          areaLabel: 'Logistics Services',
          titulo: 'Procurement',
          canonicalService: 'Procurement',
          resumo:
            'Efficient purchasing and supply management ensuring optimal cost-benefit performance.',
          imagemAlt: 'Procurement specialists reviewing supplier contracts and material specifications',
          entregaveis: [
            'Sourcing and vetting of national and international suppliers',
            'Technical negotiation of lead times, warranties, and commercial terms',
            'Documentary compliance and end-to-end delivery tracking',
          ],
        },
        {
          ...SERVICES_CONTENT.servicos[1],
          area: 'Serviços Logísticos',
          areaLabel: 'Logistics Services',
          titulo: 'Transport',
          canonicalService: 'Transporte',
          resumo: 'Safe and punctual cargo transport solutions adapted to client operations.',
          imagemAlt: 'Commercial freight trucks operating along an Angolan coastal highway',
          entregaveis: [
            'Urban and interprovincial route planning across Angola',
            'Operational tracking focused on cargo integrity',
            'Scheduled B2B delivery windows',
          ],
        },
        {
          ...SERVICES_CONTENT.servicos[2],
          area: 'Serviços Logísticos',
          areaLabel: 'Logistics Services',
          titulo: 'Inventory Management',
          canonicalService: 'Gestão de Estoque',
          resumo: 'Inventory control and warehouse organization to maximize operational efficiency.',
          imagemAlt: 'Angolan logistics supervisor conducting digital stock control in a modern warehouse',
          entregaveis: [
            'Physical warehouse audits and periodic stock reconciliation',
            'Rotation rules and minimum reorder threshold planning',
            'Stock turnover reporting to minimize shrinkage and stockouts',
          ],
        },
        {
          ...SERVICES_CONTENT.servicos[3],
          area: 'Tecnologia da Informação',
          areaLabel: 'Information Technology',
          titulo: 'Software Development',
          canonicalService: 'Desenvolvimento de Software',
          resumo: 'Bespoke software engineering built for each organization’s specific workflows.',
          imagemAlt: 'Software engineer developing enterprise web systems and analytics dashboards',
          entregaveis: [
            'Corporate portals, internal management platforms, and scalable APIs',
            'Integration across finance, warehouse, and administrative workflows',
            'Modern architecture focused on security and maintainability',
          ],
        },
        {
          ...SERVICES_CONTENT.servicos[4],
          area: 'Tecnologia da Informação',
          areaLabel: 'Information Technology',
          titulo: 'Systems Maintenance',
          canonicalService: 'Manutenção de Sistemas',
          resumo: 'Technical support ensuring continuous, reliable performance of IT infrastructures.',
          imagemAlt: 'Systems engineer inspecting structured server racks and network cabling',
          entregaveis: [
            'Preventive and corrective maintenance for workstations and servers',
            'Backup routines, security patching, and local area networks',
            'Structured technical support for business continuity',
          ],
        },
        {
          ...SERVICES_CONTENT.servicos[5],
          area: 'Tecnologia da Informação',
          areaLabel: 'Information Technology',
          titulo: 'Social Media Management',
          canonicalService: 'Gestão de Redes Sociais',
          resumo: 'Digital communication strategies designed to strengthen corporate brand presence.',
          imagemAlt: 'Angolan digital communications team reviewing brand campaign performance',
          entregaveis: [
            'Editorial planning aligned with corporate positioning',
            'Corporate content production for LinkedIn, Instagram, and Facebook',
            'Performance analytics and brand visual consistency',
          ],
        },
      ],
    },
    gallery: {
      etiqueta: 'Field Evidence',
      titulo: 'Operations & Infrastructure Gallery',
      subtitulo:
        'A visual overview of our active teams across freight logistics, enterprise technology, and hands-on training in Angola.',
      filtros: [
        { id: 'Todas', label: 'All Records' },
        { id: 'Serviços Logísticos', label: 'Logistics' },
        { id: 'Tecnologia da Informação', label: 'Technology' },
        { id: 'Academia Profissional', label: 'Academy' },
      ],
      ampliarAria: 'Expand operational photo',
      fecharAria: 'Close expanded view',
      prevAria: 'Previous photo',
      nextAria: 'Next photo',
      solicitarCta: 'Request solution in this area',
      itens: [
        {
          id: 'gal-porto-luanda',
          indice: '01',
          area: 'Serviços Logísticos',
          areaLabel: 'Logistics Services',
          canonicalService: 'Transporte',
          titulo: 'Port Operations & Cargo Corridors',
          local: 'Luanda, Angola',
          descricao:
            'Coordinated receiving, freight dispatch, and scheduled B2B distribution across terminals and highways.',
          imagem: '/src/assets/images/hero_logistica_angola_1794915031493.jpg',
          imagemAlt: 'Port terminal and freight cargo operations in Luanda, Angola',
        },
        {
          id: 'gal-procurement',
          indice: '02',
          area: 'Serviços Logísticos',
          areaLabel: 'Logistics Services',
          canonicalService: 'Procurement',
          titulo: 'Supplier Vetting & Strategic Procurement',
          local: 'Luanda, Angola',
          descricao:
            'Technical bid reviews, compliance audits, and direct commercial negotiation with local and global vendors.',
          imagem: '/src/assets/images/service_procurement_1794915032820.jpg',
          imagemAlt: 'Procurement specialists reviewing contracts and technical specs',
        },
        {
          id: 'gal-armazem',
          indice: '03',
          area: 'Serviços Logísticos',
          areaLabel: 'Logistics Services',
          canonicalService: 'Gestão de Estoque',
          titulo: 'Digital Stock Control & Warehouse Audits',
          local: 'Luanda, Angola',
          descricao:
            'SKU coding, cycle counting, and continuous stock traceability to eliminate operational stockouts.',
          imagem: '/src/assets/images/service_estoque_angola_1794933705460.jpg',
          imagemAlt: 'Logistics supervisor performing digital stock inspection in warehouse',
        },
        {
          id: 'gal-software',
          indice: '04',
          area: 'Tecnologia da Informação',
          areaLabel: 'Information Technology',
          canonicalService: 'Desenvolvimento de Software',
          titulo: 'Enterprise Software & Internal Platforms',
          local: 'Luanda, Angola',
          descricao:
            'Bespoke corporate portals, management dashboards, and secure API integrations built for local workflows.',
          imagem: '/src/assets/images/service_software_1794915035817.jpg',
          imagemAlt: 'Software engineer building enterprise web platforms',
        },
        {
          id: 'gal-redes-servidores',
          indice: '05',
          area: 'Tecnologia da Informação',
          areaLabel: 'Information Technology',
          canonicalService: 'Manutenção de Sistemas',
          titulo: 'Network Infrastructure & Server Support',
          local: 'Luanda, Angola',
          descricao:
            'Preventive and corrective rack maintenance, structured cabling, and automated backup routines.',
          imagem: '/src/assets/images/service_manutencao_angola_1794933706243.jpg',
          imagemAlt: 'Systems engineer inspecting server racks and network hardware',
        },
        {
          id: 'gal-academia-lab',
          indice: '06',
          area: 'Academia Profissional',
          areaLabel: 'Professional Academy',
          canonicalService: 'Formação In-Company para Equipas',
          titulo: 'Practical Lab & Corporate Upskilling',
          local: 'Luanda, Angola',
          descricao:
            'In-person hands-on training covering strategic purchasing, warehousing, IT networks, and leadership.',
          imagem: '/src/assets/images/academy_infra_ti_angola_1794933707523.jpg',
          imagemAlt: 'Practical IT and networking lab session at MAGALT Academy',
        },
      ],
    },
    products: {
      etiqueta: 'Industrial & B2B Supply',
      titulo: 'Commercial Products & Industrial Equipment',
      subtitulo:
        'Direct supply of certified equipment for workplace safety, maritime and offshore operations, oil & gas pipeline fittings, construction, and mining across Angola.',
      searchPlaceholder: 'Search product, SKU code, or standard (e.g., ASME, SOLAS, PPE)...',
      searchLabel: 'Search commercial products',
      emptySearch: 'No products match your selected filters.',
      resetSearch: 'Reset filters',
      normaLabel: 'Technical Standard',
      fornecimentoLabel: 'Supply Unit',
      addBasketBtn: 'Add to Quote List',
      addedBasketBtn: 'Added',
      quoteNowBtn: 'Request Quote',
      basketTitle: 'Selected Quote List',
      basketEmpty: 'Add products to request a consolidated B2B quotation.',
      basketSubmitBtn: 'Quote Selected Items',
      basketClearBtn: 'Clear list',
      basketRemoveAria: 'Remove product from quote list',
      filtros: [
        { id: 'Todos', label: 'All Products' },
        { id: 'Segurança no Trabalho (EPI)', label: 'Workplace Safety (PPE)' },
        { id: 'Produtos Marítimos & Offshore', label: 'Maritime & Offshore' },
        { id: 'Fittings Industriais & Oil & Gas', label: 'Fittings & Oil & Gas' },
        { id: 'Construção & Indústria Mineira', label: 'Construction & Mining' },
      ],
      itens: [
        {
          ...COMMERCIAL_PRODUCTS_CONTENT.itens[0],
          categoria: 'Segurança no Trabalho (EPI)',
          categoriaLabel: 'Workplace Safety (PPE)',
          titulo: 'Integrated Industrial Safety Kit & Flame-Resistant Coveralls',
          especificacao:
            'Dielectric hard hats, steel-toe puncture-resistant safety boots, anti-static FR coveralls, and portable multi-gas detectors.',
          unidadeFornecimento: 'Single units or corporate bulk lots',
          imagemAlt: 'Certified workplace PPE kit including helmets, boots, FR coveralls, harness, and gloves',
          destaques: [
            'Head, eye, respiratory, and fall-arrest protection',
            'High-visibility thermal protection rated for ATEX zones',
            'International certification with scheduled site replenishment',
          ],
        },
        {
          ...COMMERCIAL_PRODUCTS_CONTENT.itens[1],
          categoria: 'Segurança no Trabalho (EPI)',
          categoriaLabel: 'Workplace Safety (PPE)',
          titulo: 'Fall-Arrest Harnesses, Cut-Resistant Gloves & Gas Monitors',
          especificacao:
            'Ergonomic dual-anchor safety harnesses, energy-absorbing lanyards, high-grip industrial gloves, and H2S/CO/O2 gas detectors.',
          unidadeFornecimento: 'Field-ready technical PPE kits',
          imagemAlt: 'Working-at-height harnesses, safety gloves, and portable gas monitor',
          destaques: [
            'Compliance documentation and inspection certificates included',
            'Calibration and technical support for gas detection gear',
            'Fast sizing availability and stock replenishment in Luanda',
          ],
        },
        {
          ...COMMERCIAL_PRODUCTS_CONTENT.itens[2],
          categoria: 'Produtos Marítimos & Offshore',
          categoriaLabel: 'Maritime & Offshore',
          titulo: 'Marine Mooring Ropes, Galvanized Shackles & Deck Hardware',
          especificacao:
            'High-tenacity UV and saltwater resistant mooring lines, certified galvanized rigging shackles, cargo hooks, and 316L stainless bollards.',
          unidadeFornecimento: 'Certified coils and rigging assemblies',
          imagemAlt: 'Marine mooring ropes, galvanized shackles, and stainless steel deck hardware',
          destaques: [
            'High breaking load and abrasion endurance in marine environments',
            'Load test certificates issued per batch supplied',
            'Built for support vessels, port terminals, and offshore rigs',
          ],
        },
        {
          ...COMMERCIAL_PRODUCTS_CONTENT.itens[3],
          categoria: 'Produtos Marítimos & Offshore',
          categoriaLabel: 'Maritime & Offshore',
          titulo: 'SOLAS Life-Saving Gear & Naval Bronze Marine Valves',
          especificacao:
            'SOLAS-approved offshore life jackets with reflective strips, lifebuoys, waterproof marine deck lights, and naval bronze flanged valves.',
          unidadeFornecimento: 'Delivered to vessels and port logistics bases',
          imagemAlt: 'SOLAS offshore life jackets and naval bronze marine valves in port warehouse',
          destaques: [
            'Full compliance with international IMO SOLAS maritime standards',
            'Corrosion-resistant valves for seawater and fuel lines',
            'Fast dispatch across Luanda, Lobito, and Soyo ports',
          ],
        },
        {
          ...COMMERCIAL_PRODUCTS_CONTENT.itens[4],
          categoria: 'Fittings Industriais & Oil & Gas',
          categoriaLabel: 'Fittings & Oil & Gas',
          titulo: 'Forged ASME Flanges, High-Pressure Valves & Spiral Gaskets',
          especificacao:
            'Weld-Neck, Slip-On, and Blind flanges (Class 150–1500), trunnion/floating ball valves, and spiral-wound gaskets for process lines.',
          unidadeFornecimento: 'Full EN 10204 3.1 material traceability',
          imagemAlt: 'Forged ASME flanges, high-pressure ball valves, and spiral-wound gaskets',
          destaques: [
            'ASTM A105 carbon steel and 316/316L stainless steel grades',
            'Heat-number traceable Mill Test Certificates (MTC)',
            'Engineered for refineries, tank farms, and FPSO facilities',
          ],
        },
        {
          ...COMMERCIAL_PRODUCTS_CONTENT.itens[5],
          categoria: 'Fittings Industriais & Oil & Gas',
          categoriaLabel: 'Fittings & Oil & Gas',
          titulo: 'NPT/BSP Forged Fittings, Elbows, Tees & Instrumentation Unions',
          especificacao:
            '90°/45° forged elbows, equal/reducing tees, hex nipples, couplings, and 3000#/6000# pressure pipe fittings for industrial manifolds.',
          unidadeFornecimento: 'Project MTO / BOM industrial batches',
          imagemAlt: 'Forged industrial NPT/BSP elbows, tees, couplings, and high-pressure nipples',
          destaques: [
            'Leak-tight sealing under severe pressure and vibration',
            'Compatible with steam, gas, crude, and hydraulic circuits',
            'Direct bill-of-materials (MTO) sourcing for plant turnarounds',
          ],
        },
        {
          ...COMMERCIAL_PRODUCTS_CONTENT.itens[6],
          categoria: 'Construção & Indústria Mineira',
          categoriaLabel: 'Construction & Mining',
          titulo: 'High-Pressure Hydraulic Hoses, Conveyor Rollers & Drill Bits',
          especificacao:
            'Crimped multi-spiral hydraulic hoses, tungsten-carbide rock drilling bits, and heavy-duty idler rollers for mining conveyors.',
          unidadeFornecimento: 'Wear parts and heavy fleet maintenance kits',
          imagemAlt: 'High-pressure hydraulic hoses, mining drill bits, and heavy conveyor rollers',
          destaques: [
            'Minimizes heavy machinery downtime on civil and mining sites',
            'Engineered against severe impact, dust, and mineral abrasion',
            'Scheduled supply to mining operations across Angola',
          ],
        },
        {
          ...COMMERCIAL_PRODUCTS_CONTENT.itens[7],
          categoria: 'Construção & Indústria Mineira',
          categoriaLabel: 'Construction & Mining',
          titulo: 'Heavy Structural Fasteners & IP66 Industrial LED Floodlights',
          especificacao:
            'Hot-dip galvanized structural hex bolts, mechanical anchors, and high-output waterproof LED floodlights for construction sites and plants.',
          unidadeFornecimento: 'Industrial boxes and site pallets',
          imagemAlt: 'Hot-dip galvanized structural anchor bolts and industrial LED floodlights',
          destaques: [
            'Anti-corrosion coating for steel structures and heavy concrete',
            'High lumen efficiency sealed against dust and heavy rain',
            'Dedicated procurement support for large civil contractors',
          ],
        },
      ],
    },
    careers: {
      etiqueta: 'Talent & Career Growth',
      titulo: 'Careers, Job Openings & Internships at MAGALT',
      subtitulo:
        'We welcome experienced specialists and emerging Angolan graduates to join our logistics, industrial supply, and information technology teams.',
      imagem: CAREERS_CONTENT.imagem,
      imagemAlt: 'Angolan engineers, interns, and logistics specialists collaborating in Luanda',
      beneficiosTitulo: 'Why build your career with MAGALT?',
      beneficios: [
        'Hands-on exposure to high-impact logistics, industrial supply, and IT projects',
        'Structured mentorship from senior specialists across internship tracks',
        'Continuous technical certification via the MAGALT Professional Academy',
      ],
      filtros: [
        { id: 'Todas', label: 'All Opportunities' },
        { id: 'Emprego', label: 'Job Openings' },
        { id: 'Estágio', label: 'Internships' },
      ],
      candidatarBtn: 'Apply Now',
      espontaneaBtn: 'Spontaneous Application',
      requisitosLabel: 'Key requirements',
      vagas: [
        {
          ...CAREERS_CONTENT.vagas[0],
          tipo: 'Emprego',
          tipoLabel: 'Full-Time Job',
          canonicalVaga: CAREERS_CONTENT.vagas[0].titulo,
          departamento: 'Logistics & Procurement',
          titulo: 'Procurement & Industrial Purchasing Specialist',
          modalidade: 'Full-Time · On-site (Luanda)',
          resumo:
            'Manage B2B industrial quotations, supplier vetting, technical spec verification, and import/delivery tracking.',
          requisitos: [
            '2+ years of experience in technical purchasing or supply chain',
            'Strong commercial negotiation and PPE/Oil & Gas spec literacy',
            'Fluency in Portuguese (technical English is a strong plus)',
          ],
        },
        {
          ...CAREERS_CONTENT.vagas[1],
          tipo: 'Emprego',
          tipoLabel: 'Full-Time Job',
          canonicalVaga: CAREERS_CONTENT.vagas[1].titulo,
          departamento: 'Operations & Inventory',
          titulo: 'Warehouse & Inventory Control Coordinator',
          modalidade: 'Full-Time · On-site (Luanda)',
          resumo:
            'Lead physical and digital warehouse operations, cycle counts, incoming inspections, and interprovincial dispatch.',
          requisitos: [
            'Proven experience in warehousing and FIFO/FEFO inventory rotation',
            'Practical proficiency with ERP systems or structured stock tracking',
            'Valid driving license and strong documentary discipline',
          ],
        },
        {
          ...CAREERS_CONTENT.vagas[2],
          tipo: 'Emprego',
          tipoLabel: 'Full-Time Job',
          canonicalVaga: CAREERS_CONTENT.vagas[2].titulo,
          departamento: 'Commercial & Industrial Supply',
          titulo: 'B2B Industrial Account Executive (Maritime & Oil & Gas)',
          modalidade: 'Full-Time · Hybrid / Field',
          resumo:
            'Drive consultative B2B sales for PPE, industrial fittings, maritime gear, and integrated logistics across key accounts.',
          requisitos: [
            'Active B2B network or proven sales record in industrial/corporate sectors',
            'Ability to prepare technical bids and manage tender submissions',
            'Goal-oriented mindset and executive communication skills',
          ],
        },
        {
          ...CAREERS_CONTENT.vagas[3],
          tipo: 'Emprego',
          tipoLabel: 'Full-Time Job',
          canonicalVaga: CAREERS_CONTENT.vagas[3].titulo,
          departamento: 'Information Technology',
          titulo: 'Systems & Network Infrastructure Engineer',
          modalidade: 'Full-Time · On-site (Luanda)',
          resumo:
            'Administer enterprise servers, corporate LANs, automated backups, security hardening, and SLA technical support.',
          requisitos: [
            'Degree or advanced technical diploma in Computer Engineering / Networks',
            'Hands-on skills with Windows Server, Linux, firewalls, and cabling',
            'Structured incident documentation and SLA adherence',
          ],
        },
        {
          ...CAREERS_CONTENT.vagas[4],
          tipo: 'Estágio',
          tipoLabel: 'Internship',
          canonicalVaga: CAREERS_CONTENT.vagas[4].titulo,
          departamento: 'Young Talent Program · Logistics',
          titulo: 'Logistics & Procurement Internship',
          modalidade: '6 Months · Professional / Academic Internship',
          resumo:
            'Structured mentorship across real purchasing cycles, warehouse inventory audits, customs documentation, and vendor coordination.',
          requisitos: [
            'Final-year student or recent graduate in Logistics, Management, or Engineering',
            'Immediate availability and strong motivation for field learning',
            'Analytical mindset and solid Microsoft Office proficiency',
          ],
        },
        {
          ...CAREERS_CONTENT.vagas[5],
          tipo: 'Estágio',
          tipoLabel: 'Internship',
          canonicalVaga: CAREERS_CONTENT.vagas[5].titulo,
          departamento: 'Young Talent Program · Technology',
          titulo: 'Software Development & IT Support Internship',
          modalidade: '6 Months · Technical / Academic Internship',
          resumo:
            'Work alongside senior engineers building enterprise web apps, REST APIs, and supporting corporate IT infrastructures.',
          requisitos: [
            'Final-year student or graduate in Computer Science or Systems Engineering',
            'Foundational knowledge in TypeScript/JavaScript, Python, or networking',
            'Team spirit and academic or personal coding projects',
          ],
        },
      ],
      form: {
        titulo: 'Job & Internship Application Form',
        subtitulo: 'Submit your profile directly to MAGALT Human Capital in Luanda.',
        tipoLabel: 'Application Track *',
        tiposOpcoes: [
          { value: 'Emprego', label: 'Employment (Full-Time Role)' },
          { value: 'Estágio Profissional', label: 'Professional Internship' },
          { value: 'Estágio Curricular', label: 'Academic / Curricular Internship' },
        ],
        vagaLabel: 'Position or Area of Interest *',
        vagaEspontanea: 'Spontaneous Application (Other Area)',
        nomeLabel: 'Full Name *',
        nomePlaceholder: 'e.g., Joana Domingos',
        telefoneLabel: 'Phone / WhatsApp *',
        telefonePlaceholder: '+244 9XX XXX XXX',
        emailLabel: 'Email *',
        emailPlaceholder: 'applicant@email.co.ao',
        nivelLabel: 'Education Level *',
        nivelOpcoes: [
          'Technical High School',
          'University Student (Final Year)',
          'Bachelor’s Degree',
          'Master’s / Postgraduate',
        ],
        experienciaLabel: 'Experience Level *',
        experienciaOpcoes: [
          'First Job / Student',
          'Less than 1 year',
          '1 to 3 years',
          '3 to 5 years',
          '5+ years',
        ],
        cvLabel: 'CV Link, LinkedIn, or Portfolio (optional)',
        cvPlaceholder: 'https://linkedin.com/in/... or Google Drive/Dropbox CV link',
        mensagemLabel: 'Cover Note & Key Skills *',
        mensagemPlaceholder:
          'Summarize your academic background, technical skills, availability, and why you want to join MAGALT...',
        enviarBtn: 'Submit Application',
        enviandoBtn: 'Submitting application...',
        sucessoTitulo: 'Application received successfully',
        protocoloLabel: 'HR Reference Protocol:',
        whatsappRhBtn: 'Confirm via HR WhatsApp',
        novaCandidaturaBtn: 'Submit another application',
        errNome: 'Please enter your full name (minimum 3 characters).',
        errTelefone: 'Please enter a valid phone or WhatsApp number.',
        errEmail: 'Please enter a valid email address.',
        errCvUrl: 'CV or portfolio link must start with https:// or http://.',
        errMensagem: 'Please briefly describe your profile and motivation (minimum 15 characters).',
        errGenerico: 'Unable to submit your application. Please try again.',
      },
    },
    academy: {
      etiqueta: 'Qualification & Upskilling',
      titulo: 'MAGALT Professional Academy',
      descricao:
        'Training programs focused on developing technical and behavioral competencies, preparing professionals for real labor market challenges.',
      inCompanyCta: 'Request In-Company Training',
      inCompanyCanonicalService: 'Formação In-Company para Equipas',
      todasLabel: 'All Programs',
      categorias: [
        { id: 'Todas', label: 'All Programs' },
        { id: 'Logística & Supply Chain', label: 'Logistics & Supply Chain' },
        { id: 'Tecnologia & Sistemas', label: 'Technology & Systems' },
        { id: 'Competências Corporativas', label: 'Corporate Skills' },
      ],
      publicoAlvoPrefix: 'Target audience:',
      preInscricaoBtn: 'Pre-register Now',
      cursos: [
        {
          ...ACADEMY_CONTENT.cursos[0],
          categoria: 'Logística & Supply Chain',
          categoriaLabel: 'Logistics & Supply Chain',
          titulo: 'Strategic Procurement & Corporate Purchasing Management',
          canonicalService: 'Gestão Estratégica de Procurement e Compras Empresariais',
          cargaHoraria: '32 Hours',
          modalidade: 'In-Person (Luanda) / Hybrid',
          publicoAlvo: 'Buyers, supply analysts, and operations managers',
          imagemAlt: 'Strategic Procurement seminar in Luanda',
          descricao:
            'Practical methodologies for supplier evaluation, comparative bid analysis, contract management, and supply chain cost optimization.',
        },
        {
          ...ACADEMY_CONTENT.cursos[1],
          categoria: 'Logística & Supply Chain',
          categoriaLabel: 'Logistics & Supply Chain',
          titulo: 'Inventory Control, Warehousing & Stock Audits',
          canonicalService: 'Controlo de Estoques, Armazenagem e Inventário',
          cargaHoraria: '24 Hours',
          modalidade: 'In-Person (Luanda) / In-Company',
          publicoAlvo: 'Warehouse clerks, logistics supervisors, and operators',
          imagemAlt: 'Practical warehouse inventory control training session in Angola',
          descricao:
            'Physical warehouse layout, SKU coding, cycle counting, stockout prevention, and logistics performance KPIs.',
        },
        {
          ...ACADEMY_CONTENT.cursos[2],
          categoria: 'Tecnologia & Sistemas',
          categoriaLabel: 'Technology & Systems',
          titulo: 'Network Administration, Support & Systems Maintenance',
          canonicalService: 'Administração de Redes, Suporte e Manutenção de Sistemas',
          cargaHoraria: '40 Hours',
          modalidade: 'In-Person Lab',
          publicoAlvo: 'IT technicians and internal support teams',
          imagemAlt: 'Hands-on IT networking and systems maintenance lab in Luanda',
          descricao:
            'Hardware diagnostics, corporate network configuration, backup policies, and operational continuity in enterprise environments.',
        },
        {
          ...ACADEMY_CONTENT.cursos[3],
          categoria: 'Tecnologia & Sistemas',
          categoriaLabel: 'Technology & Systems',
          titulo: 'Enterprise Software Development Fundamentals',
          canonicalService: 'Fundamentos de Desenvolvimento de Software Corporativo',
          cargaHoraria: '48 Hours',
          modalidade: 'Hybrid (Luanda + Practical Lab)',
          publicoAlvo: 'Graduates and professionals transitioning into software engineering',
          imagemAlt: 'Corporate software development workshop with developers in Luanda',
          descricao:
            'Building modern web applications, relational data modeling, and software engineering best practices.',
        },
        {
          ...ACADEMY_CONTENT.cursos[4],
          categoria: 'Competências Corporativas',
          categoriaLabel: 'Corporate Skills',
          titulo: 'Executive Communication, Ethics & Operational Leadership',
          canonicalService: 'Comunicação Executiva, Ética e Liderança Operacional',
          cargaHoraria: '20 Hours',
          modalidade: 'In-Person / Corporate Teams',
          publicoAlvo: 'Coordinators, administrative assistants, and team leads',
          imagemAlt: 'Executive communication and operational leadership workshop',
          descricao:
            'Essential behavioral skills for corporate service excellence, time management, and cross-functional team alignment.',
        },
      ],
    },
    testimonials: {
      etiqueta: 'Proven Outcomes',
      titulo: 'Companies that trust MAGALT execution',
      subtitulo:
        'Partners in Luanda and across provinces who streamlined their supply chains, systems, and teams with us.',
      prevAria: 'Previous testimonial',
      nextAria: 'Next testimonial',
      resultadoLabel: 'Observed outcome',
      ctaLabel: 'Request similar solution',
      itens: [
        {
          ...TESTIMONIALS_CONTENT.itens[0],
          areaRelacionada: 'Serviços Logísticos',
          areaLabel: 'Logistics Services',
          servicoRelacionado: 'Procurement',
          servicoLabel: 'Procurement',
          cargo: 'Operations Director',
          resultado: '−34% stock replenishment lead time in 4 months',
          depoimento:
            'We faced recurring delays in spare parts sourcing and poor visibility across our central warehouse. After MAGALT took over supplier vetting in procurement and reorganized stock rotation, our average replenishment lead time dropped by 34% in four months.',
        },
        {
          ...TESTIMONIALS_CONTENT.itens[1],
          areaRelacionada: 'Academia Profissional',
          areaLabel: 'Professional Academy',
          servicoRelacionado: 'Gestão Estratégica de Procurement e Compras Empresariais',
          servicoLabel: 'Strategic Procurement Training',
          cargo: 'Human Resources Director',
          resultado: '28 professionals certified in 4 weeks',
          depoimento:
            'Our purchasing and warehouse teams previously lacked standardized quotation and receiving procedures. Through MAGALT Academy’s in-company program, we certified 28 staff members in four weeks and eliminated documentation errors in internal tenders.',
        },
        {
          ...TESTIMONIALS_CONTENT.itens[2],
          areaRelacionada: 'Serviços Logísticos',
          areaLabel: 'Logistics Services',
          servicoRelacionado: 'Transporte',
          servicoLabel: 'Transport',
          cargo: 'Supply Chain Manager',
          resultado: '98% on-time delivery rate over 6 months',
          depoimento:
            'Before partnering with MAGALT, our interprovincial freight routes suffered frequent schedule slips. Scheduled route coordination and active shipment monitoring raised our on-time delivery rate to 98% across six months.',
        },
        {
          ...TESTIMONIALS_CONTENT.itens[3],
          areaRelacionada: 'Academia Profissional',
          areaLabel: 'Professional Academy',
          servicoRelacionado: 'Administração de Redes, Suporte e Manutenção de Sistemas',
          servicoLabel: 'IT Systems & Network Training',
          cargo: 'Systems Coordinator',
          resultado: 'Zero unplanned downtime in the following quarter',
          depoimento:
            'We needed our internal IT staff to manage local networks and servers with full confidence. Following MAGALT Academy’s hands-on systems maintenance track and initial technical audit, we ran a full quarter with zero unplanned outages.',
        },
      ],
    },
    faq: {
      etiqueta: 'Operational Clarifications',
      titulo: 'Frequently Asked Questions',
      subtitulo:
        'Direct answers on how we structure logistics contracts, corporate procurement, and IT solutions across Angola.',
      filtros: [
        { id: 'Todas', label: 'All Questions' },
        { id: 'Serviços Logísticos', label: 'Logistics Services' },
        { id: 'Tecnologia da Informação', label: 'Information Technology' },
      ],
      duvidaTexto: 'Need specific technical clarification for your project?',
      falarEquipa: 'Speak with our team',
      itens: [
        {
          id: 'faq-procurement-fornecedores',
          indice: '01',
          categoria: 'Serviços Logísticos',
          categoriaLabel: 'Logistics Services',
          pergunta: 'How does MAGALT handle Procurement and supplier vetting?',
          resposta:
            'MAGALT manages the full purchasing lifecycle: technical specification review, sourcing and compliance checks for local and international suppliers, comparative bid matrices, lead-time negotiation, and transparent tracking through final delivery.',
        },
        {
          id: 'faq-transporte-cobertura',
          indice: '02',
          categoria: 'Serviços Logísticos',
          categoriaLabel: 'Logistics Services',
          pergunta: 'Does cargo transport cover only Luanda or other Angolan provinces as well?',
          resposta:
            'We operate both urban distribution within Luanda and scheduled interprovincial routes tailored to client needs, ensuring delivery window planning, cargo documentation integrity, and continuous transit updates.',
        },
        {
          id: 'faq-gestao-estoque',
          indice: '03',
          categoria: 'Serviços Logísticos',
          categoriaLabel: 'Logistics Services',
          pergunta: 'How does MAGALT optimize our company’s inventory management?',
          resposta:
            'We begin with physical warehouse audits, organize SKU coding and storage under rotation standards (such as FIFO/FEFO), set minimum reorder points, and deliver periodic turnover reports to reduce shrinkage and stockouts.',
        },
        {
          id: 'faq-software-medida',
          indice: '04',
          categoria: 'Tecnologia da Informação',
          categoriaLabel: 'Information Technology',
          pergunta: 'What kinds of custom software does MAGALT build?',
          resposta:
            'We engineer internal management web applications, corporate portals, inventory and procurement dashboards, and API integrations tailored to your company’s actual workflows—prioritizing security, performance, and maintainability.',
        },
        {
          id: 'faq-manutencao-sla',
          indice: '05',
          categoria: 'Tecnologia da Informação',
          categoriaLabel: 'Information Technology',
          pergunta: 'Does systems maintenance include preventive support and continuous coverage?',
          resposta:
            'Yes. We establish preventive and corrective maintenance plans for workstations, local networks, and servers, covering automated backups, security patching, and dedicated technical assistance to prevent downtime.',
        },
        {
          id: 'faq-redes-sociais',
          indice: '06',
          categoria: 'Tecnologia da Informação',
          categoriaLabel: 'Information Technology',
          pergunta: 'How is social media management structured for B2B and commercial brands?',
          resposta:
            'We build an editorial strategy aligned with your market positioning in Angola, covering publishing calendars, corporate visual direction across LinkedIn, Instagram, Facebook, and TikTok, and regular reach and impact reports.',
        },
      ],
    },
    contact: {
      etiqueta: 'Commercial Desk',
      titulo: 'Request a tailored proposal',
      subtitulo:
        'Select your area of interest and share your operational requirements. Our Luanda team reviews your request and responds with a concrete proposal.',
      telefoneLabel: 'Phone / WhatsApp',
      emailLabel: 'Email Address',
      sedeLabel: 'Headquarters & Tax ID',
      whatsappDirecto: 'Direct WhatsApp Assistance',
      adminToggle: 'View Received Inquiries (Internal Team)',
      formTitulo: 'Quotation & Contact Form',
      formSubtitulo: 'Instant registration with a tracking protocol reference.',
      adminTitulo: 'Protected Inquiries & Applications Lookup',
      adminDesc: 'Restricted access requiring your server-configured administrative credential.',
      adminSetupDesc: 'First-time setup: create a secure admin passcode (min. 10 characters) to protect records.',
      adminPlaceholder: 'Admin passcode',
      adminSetupConfirmPlaceholder: 'Confirm admin passcode',
      adminBtn: 'Sign In & Fetch',
      adminSetupBtn: 'Save Admin Access',
      adminLogoutBtn: 'Sign Out',
      adminTabLeads: 'Quotes & Inquiries',
      adminTabCareers: 'Jobs & Internships',
      adminEmpty: 'No inquiries recorded yet. Submit the form above to test database persistence.',
      adminCareersEmpty: 'No job or internship applications recorded yet.',
      adminColProtocolo: 'Protocol',
      adminColSolicitante: 'Requester',
      adminColArea: 'Area / Service',
      adminColContacto: 'Contact',
      adminColData: 'Date',
      adminColCandidato: 'Applicant',
      adminColVaga: 'Role / Track',
      adminKeyRequired: 'Please enter your administrative passcode.',
      adminPasscodeLengthErr: 'Passcode must be at least 10 characters.',
      adminPasscodeMismatchErr: 'Passcodes do not match.',
      modalEyebrow: 'MAGALT – Corporate Desk',
      modalTitulo: 'Request Commercial Proposal',
      modalCloseAria: 'Close proposal modal',
      form: {
        areaLabel: 'Area of Interest *',
        servicoLabel: 'Service / Program *',
        nomeLabel: 'Full Name *',
        nomePlaceholder: 'e.g., António Mateus',
        empresaLabel: 'Company / Organization',
        empresaPlaceholder: 'Optional (for individuals)',
        telefoneLabel: 'Phone / WhatsApp *',
        telefonePlaceholder: '+244 9XX XXX XXX',
        emailLabel: 'Email *',
        emailPlaceholder: 'name@company.co.ao',
        descricaoLabel: 'Project / Need Description *',
        descricaoPlaceholder:
          'Describe your context, estimated timeline, volume, or specific company requirements...',
        obrigatorioNota: 'Fields marked with * are required.',
        enviarBtn: 'Submit Request',
        enviandoBtn: 'Submitting request...',
        sucessoTitulo: 'Request registered successfully',
        protocoloLabel: 'Protocol reference:',
        continuarWhatsapp: 'Continue on WhatsApp',
        novaSolicitacao: 'Send another request',
        whatsappPreMsg: 'Hello MAGALT, I just submitted an inquiry on the website',
        errNome: 'Please enter your full name (minimum 3 characters).',
        errTelefone: 'Please enter a valid phone or WhatsApp number (e.g., +244 972 308 005).',
        errEmail: 'Please enter a valid corporate or personal email address.',
        errDescricao: 'Please describe your need briefly (minimum 10 characters).',
        errGenerico: 'Unable to submit your request. Please try again.',
        areaNomes: {
          'Serviços Logísticos': 'Logistics Services',
          'Tecnologia da Informação': 'Information Technology',
          'Academia Profissional': 'Professional Academy',
          'Produtos Comerciais': 'Commercial Products',
        },
        servicosPorArea: {
          'Serviços Logísticos': [
            { value: 'Procurement', label: 'Procurement' },
            { value: 'Transporte', label: 'Freight Transport' },
            { value: 'Gestão de Estoque', label: 'Inventory Management' },
            { value: 'Consultoria Logística Integrada', label: 'Integrated Logistics Consulting' },
          ],
          'Tecnologia da Informação': [
            { value: 'Desenvolvimento de Software', label: 'Software Development' },
            { value: 'Manutenção de Sistemas', label: 'Systems Maintenance' },
            { value: 'Gestão de Redes Sociais', label: 'Social Media Management' },
            { value: 'Consultoria em Infraestrutura de TI', label: 'IT Infrastructure Consulting' },
          ],
          'Academia Profissional': [
            { value: 'Pré-inscrição em Curso Aberto', label: 'Open Course Pre-registration' },
            { value: 'Formação In-Company para Equipas', label: 'In-Company Team Training' },
            {
              value: 'Gestão Estratégica de Procurement e Compras Empresariais',
              label: 'Strategic Procurement & Corporate Purchasing',
            },
            {
              value: 'Controlo de Estoques, Armazenagem e Inventário',
              label: 'Inventory Control & Warehousing',
            },
            {
              value: 'Administração de Redes, Suporte e Manutenção de Sistemas',
              label: 'Network Administration & Systems Maintenance',
            },
            {
              value: 'Fundamentos de Desenvolvimento de Software Corporativo',
              label: 'Enterprise Software Development Fundamentals',
            },
            {
              value: 'Comunicação Executiva, Ética e Liderança Operacional',
              label: 'Executive Communication & Operational Leadership',
            },
          ],
          'Produtos Comerciais': [
            { value: 'Segurança no Trabalho & EPI', label: 'Workplace Safety & PPE' },
            { value: 'Produtos Marítimos & Offshore', label: 'Maritime & Offshore Equipment' },
            { value: 'Fittings Industriais & Oil & Gas', label: 'Industrial & Oil & Gas Fittings' },
            { value: 'Construção Civil & Indústria Mineira', label: 'Construction & Mining Supplies' },
            { value: 'Fornecimento Industrial Personalizado', label: 'Custom Industrial Supply' },
          ],
        },
      },
    },
    whatsappFloating: {
      ariaLabel: 'Chat with a MAGALT sales representative on WhatsApp',
      buttonLabel: 'Chat on WhatsApp',
      msgComContexto: (area, servico) =>
        `Hello MAGALT sales team, I would like to discuss ${area} (${servico}).`,
      msgGeral:
        'Hello MAGALT sales team, I would like to request information about your services.',
    },
    footer: {
      resumo:
        'Integrated solutions in logistics, information technology, consulting, and professional training, driving operational efficiency and sustainable growth in Angola.',
      navegacaoTitulo: 'Quick Navigation',
      extrasLinks: [
        { label: 'Operations Gallery', href: '#galeria' },
        { label: 'FAQ', href: '#faq' },
      ],
      contactosTitulo: 'Direct Contacts',
      whatsappLabel: 'Corporate WhatsApp',
      redesTitulo: 'Social Media',
      direitos: 'All rights reserved.',
    },
  },

  fr: {
    metaTitle: 'Magalt - Logistique & Technologie',
    languageLabel: 'Langue',
    nav: {
      links: [
        { label: 'Accueil', href: '#inicio' },
        { label: 'À Propos', href: '#sobre' },
        {
          label: 'Produits & Services',
          href: '#areas',
          children: [
            {
              label: 'Services',
              href: '#areas',
              description: 'Logistique, Procurement, Transport & IT',
            },
            {
              label: 'Académies',
              href: '#academia',
              description: 'Formations Professionnelles & Entreprise',
            },
            {
              label: 'Produits Commerciaux',
              href: '#produtos',
              description: 'EPI, Maritime, Oil & Gas & Mines',
            },
          ],
        },
        { label: 'Emploi & Stages', href: '#carreiras' },
        { label: 'Contact', href: '#contactos' },
      ],
      cta: 'Demander un Devis',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      homeAria: 'MAGALT – Accueil',
    },
    hero: {
      contexto: 'Luanda, Angola · Logistique Intégrée et Technologie d’Entreprise',
      titulo: 'Efficacité opérationnelle et innovation technologique pour les entreprises en Angola.',
      subtitulo:
        'MAGALT associe approvisionnement, transport et gestion des stocks au développement logiciel sur mesure, à l’infrastructure informatique et à la formation professionnelle.',
      ctaPrimario: 'Découvrir nos Solutions',
      ctaSecundario: 'Discuter sur WhatsApp',
      indicadoresBase: [
        { valor: '03', rotulo: 'Pôles d’Activité' },
        { valor: '06+', rotulo: 'Solutions Dédiées' },
        { valor: 'Luanda', rotulo: 'Siège Opérationnel' },
        { valor: '5002663163', rotulo: 'NIF Enregistré' },
      ],
      slidePrev: 'Diapositive précédente',
      slideNext: 'Diapositive suivante',
      slideTablistAria: 'Sélectionner un pôle d’activité',
      slides: [
        {
          id: 'slide-logistica',
          indice: '01',
          categoria: 'Services Logistiques',
          titulo: 'Procurement, Transport et Gestion des Stocks',
          resumo:
            'Chaînes d’approvisionnement fiables, livraisons ponctuelles et contrôle rigoureux des inventaires en Angola.',
          ancora: '#areas',
          acaoLabel: 'Explorer la Logistique',
          imagem: HERO_CONTENT.slides[0].imagem,
          imagemAlt: 'Terminal logistique et opérations portuaires à Luanda, Angola',
        },
        {
          id: 'slide-tecnologia',
          indice: '02',
          categoria: 'Technologie de l’Information',
          titulo: 'Ingénierie Logicielle et Systèmes d’Entreprise',
          resumo:
            'Logiciels sur mesure, maintenance continue des infrastructures IT et positionnement numérique des marques.',
          ancora: '#areas',
          acaoLabel: 'Explorer la Technologie',
          imagem: HERO_CONTENT.slides[1].imagem,
          imagemAlt: 'Équipe d’ingénierie logicielle dans un centre technologique à Luanda',
        },
        {
          id: 'slide-academia',
          indice: '03',
          categoria: 'Académie Professionnelle',
          titulo: 'Formation Technique et Comportementale',
          resumo:
            'Programmes pratiques conçus pour préparer les professionnels et les équipes aux exigences du marché.',
          ancora: '#academia',
          acaoLabel: 'Voir les Formations',
          imagem: HERO_CONTENT.slides[2].imagem,
          imagemAlt: 'Séminaire de formation exécutive à l’Académie MAGALT à Luanda',
        },
      ],
    },
    about: {
      etiqueta: 'Identité d’Entreprise',
      secaoTitulo: 'À propos de MAGALT',
      apresentacao:
        'MAGALT est une entreprise angolaise dédiée aux solutions intégrées en logistique, technologies de l’information, conseil et formation professionnelle. Grâce à une approche centrée sur le client, nous favorisons l’efficacité opérationnelle et le développement des compétences pour une croissance durable.',
      missaoTitulo: 'Mission',
      missao:
        'Fournir des services de haute qualité adaptés aux besoins spécifiques de chaque client, en promouvant l’efficacité, l’innovation et la montée en compétences sur le marché angolais.',
      visaoTitulo: 'Vision',
      visao:
        'Être reconnue comme une référence nationale dans les services logistiques, les solutions technologiques et la qualification professionnelle, par notre excellence, notre innovation et notre impact socioéconomique.',
      setoresEtiqueta: 'Champs d’Action',
      setoresTitulo: 'Secteurs Servis en Angola',
      setoresSubtitulo:
        'Nous accompagnons les opérations critiques des chaînes d’approvisionnement, infrastructures et systèmes numériques.',
      setores: [
        {
          id: 'industria-energia',
          indice: '01',
          titulo: 'Industrie & Énergie',
          descricao:
            'Procurement technique, approvisionnement continu et maintenance d’infrastructures opérationnelles.',
        },
        {
          id: 'comercio-distribuicao',
          indice: '02',
          titulo: 'Commerce & Distribution',
          descricao:
            'Transport programmé à Luanda et en province avec contrôle rigoureux de la rotation des stocks.',
        },
        {
          id: 'construcao-infraestrutura',
          indice: '03',
          titulo: 'Construction & Infrastructures',
          descricao:
            'Fourniture de matériaux, gestion de magasins de chantier et formation technique des équipes.',
        },
        {
          id: 'servicos-banca',
          indice: '04',
          titulo: 'Services & Finance',
          descricao:
            'Développement logiciel sur mesure, support IT continu, présence digitale et formation exécutive.',
        },
      ],
      valoresTitulo: 'Nos Valeurs',
      valoresSubtitulo:
        'Sélectionnez un principe pour consulter son application opérationnelle au sein de MAGALT.',
      valorDestaque: 'En avant',
      valorVerAplicacao: 'Voir l’application',
      principioPrefix: 'Principe',
      valores: [
        {
          id: 'comprometimento',
          indice: '01',
          titulo: 'Engagement',
          descricao:
            'Dévouement total aux objectifs de nos clients pour garantir des solutions efficaces et personnalisées.',
          aplicacaoPratica:
            'Suivi dédié sur chaque contrat, objectifs mesurables et respect strict des délais à Luanda et en province.',
        },
        {
          id: 'inovacao',
          indice: '02',
          titulo: 'Innovation',
          descricao:
            'Recherche constante d’amélioration et adoption de technologies avancées pour optimiser les processus.',
          aplicacaoPratica:
            'Automatisation des flux logistiques, traçabilité numérique des stocks et outils adaptés au contexte local.',
        },
        {
          id: 'transparencia',
          indice: '03',
          titulo: 'Transparence',
          descricao:
            'Communication claire et honnête avec nos clients, partenaires et collaborateurs.',
          aplicacaoPratica:
            'Rapports de performance réguliers, devis détaillés sans frais cachés et échange direct avec les décideurs.',
        },
        {
          id: 'excelencia',
          indice: '04',
          titulo: 'Excellence',
          descricao:
            'Exigence de qualité dans tous nos domaines d’action afin de dépasser les attentes clients.',
          aplicacaoPratica:
            'Standardisation technique en IT, qualification rigoureuse des fournisseurs et formateurs expérimentés.',
        },
        {
          id: 'sustentabilidade',
          indice: '05',
          titulo: 'Développement Durable',
          descricao:
            'Promotion de pratiques contribuant à une croissance économique et sociale responsable et pérenne.',
          aplicacaoPratica:
            'Formation continue des talents nationaux via notre Académie Professionnelle et optimisation des ressources.',
        },
      ],
    },
    services: {
      etiqueta: 'Capacités d’Entreprise',
      titulo: 'Domaines d’Intervention',
      subtitulo:
        'Nous intervenons de manière intégrée en logistique d’entreprise et en technologies de l’information afin de réduire les coûts et d’accélérer l’exécution.',
      filtros: [
        { id: 'Todas', label: 'Toutes les Solutions' },
        { id: 'Serviços Logísticos', label: 'Services Logistiques' },
        { id: 'Tecnologia da Informação', label: 'Technologie (IT)' },
      ],
      divisaoPrefix: 'Division',
      divisoes: [
        {
          id: 'logistica',
          nome: 'Services Logistiques',
          resumo: 'Solutions complètes en Procurement, Transport et Gestion des Stocks.',
        },
        {
          id: 'ti',
          nome: 'Technologie de l’Information',
          resumo:
            'Nos services couvrent la Gestion des Réseaux Sociaux, la Maintenance des Systèmes et le Développement Logiciel.',
        },
      ],
      processoEtiqueta: 'Méthodologie d’Exécution',
      processoTitulo: 'Comment nous structurons chaque mission',
      processoSubtitulo:
        'Un processus transparent en quatre étapes garantissant prévisibilité des coûts, conformité et maîtrise opérationnelle.',
      processoPassos: [
        {
          indice: '01',
          titulo: 'Analyse Technique',
          descricao:
            'Évaluation objective des besoins opérationnels, spécifications techniques, délais et cibles.',
        },
        {
          indice: '02',
          titulo: 'Proposition & Homologation',
          descricao:
            'Devis clair sans frais cachés, sélection rigoureuse des fournisseurs et plan de déploiement.',
        },
        {
          indice: '03',
          titulo: 'Exécution & Suivi',
          descricao:
            'Mise en œuvre logistique ou IT avec interlocuteur unique et supervision continue sur le terrain.',
        },
        {
          indice: '04',
          titulo: 'Rapports & Continuité',
          descricao:
            'Bilans de performance réguliers, documentation conforme et assistance préventive continue.',
        },
      ],
      ctaPrefix: 'Demander un devis pour',
      servicos: [
        {
          ...SERVICES_CONTENT.servicos[0],
          area: 'Serviços Logísticos',
          areaLabel: 'Services Logistiques',
          titulo: 'Procurement',
          canonicalService: 'Procurement',
          resumo:
            'Gestion efficace des achats et approvisionnements garantissant le meilleur rapport coût-efficacité.',
          imagemAlt: 'Spécialistes en procurement analysant les contrats fournisseurs',
          entregaveis: [
            'Prospection et homologation de fournisseurs nationaux et internationaux',
            'Négociation technique des délais, garanties et conditions commerciales',
            'Suivi documentaire et contrôle complet jusqu’à la réception',
          ],
        },
        {
          ...SERVICES_CONTENT.servicos[1],
          area: 'Serviços Logísticos',
          areaLabel: 'Services Logistiques',
          titulo: 'Transport',
          canonicalService: 'Transporte',
          resumo:
            'Solutions de transport sûres et ponctuelles adaptées aux besoins de chaque entreprise.',
          imagemAlt: 'Flotte commerciale de transport de marchandises sur route côtière en Angola',
          entregaveis: [
            'Planification d’itinéraires urbains et interprovinciaux en Angola',
            'Suivi opérationnel centré sur l’intégrité des marchandises',
            'Créneaux de livraison programmés pour les chaînes B2B',
          ],
        },
        {
          ...SERVICES_CONTENT.servicos[2],
          area: 'Serviços Logísticos',
          areaLabel: 'Services Logistiques',
          titulo: 'Gestion des Stocks',
          canonicalService: 'Gestão de Estoque',
          resumo:
            'Contrôle et organisation des inventaires pour maximiser la performance opérationnelle.',
          imagemAlt: 'Responsable logistique angolaise réalisant un contrôle numérique des stocks',
          entregaveis: [
            'Audits physiques et rapprochement périodique des entrepôts',
            'Mise en place de règles de rotation et seuils de réapprovisionnement',
            'Rapports de rotation pour réduire les pertes et ruptures',
          ],
        },
        {
          ...SERVICES_CONTENT.servicos[3],
          area: 'Tecnologia da Informação',
          areaLabel: 'Technologie de l’Information',
          titulo: 'Développement Logiciel',
          canonicalService: 'Desenvolvimento de Software',
          resumo:
            'Création d’applications sur mesure répondant aux besoins précis de chaque organisation.',
          imagemAlt: 'Ingénieur logiciel concevant des plateformes web d’entreprise',
          entregaveis: [
            'Portails d’entreprise, outils de gestion interne et API évolutives',
            'Intégration entre gestion administrative, entrepôts et facturation',
            'Architecture moderne axée sur la sécurité et la maintenabilité',
          ],
        },
        {
          ...SERVICES_CONTENT.servicos[4],
          area: 'Tecnologia da Informação',
          areaLabel: 'Technologie de l’Information',
          titulo: 'Maintenance des Systèmes',
          canonicalService: 'Manutenção de Sistemas',
          resumo:
            'Support technique garantissant le fonctionnement continu des infrastructures IT.',
          imagemAlt: 'Ingénieure systèmes inspectant des baies serveurs et câblages structurés',
          entregaveis: [
            'Maintenance préventive et corrective des postes et serveurs',
            'Sauvegardes, mises à jour de sécurité et réseaux locaux',
            'Assistance technique structurée pour la continuité d’activité',
          ],
        },
        {
          ...SERVICES_CONTENT.servicos[5],
          area: 'Tecnologia da Informação',
          areaLabel: 'Technologie de l’Information',
          titulo: 'Gestion des Réseaux Sociaux',
          canonicalService: 'Gestão de Redes Sociais',
          resumo:
            'Stratégies digitales conçues pour renforcer la visibilité en ligne des entreprises.',
          imagemAlt: 'Équipe digitale angolaise analysant la performance des campagnes',
          entregaveis: [
            'Planification éditoriale alignée au positionnement de marque',
            'Production de contenus corporate sur LinkedIn, Instagram et Facebook',
            'Analyse des performances et cohérence visuelle',
          ],
        },
      ],
    },
    gallery: {
      etiqueta: 'Preuves de Terrain',
      titulo: 'Galerie Opérationnelle & Infrastructure',
      subtitulo:
        'Aperçu concret de nos équipes en action dans la logistique, les systèmes IT et la formation technique en Angola.',
      filtros: [
        { id: 'Todas', label: 'Tous les Aperçus' },
        { id: 'Serviços Logísticos', label: 'Logistique' },
        { id: 'Tecnologia da Informação', label: 'Technologie' },
        { id: 'Academia Profissional', label: 'Académie' },
      ],
      ampliarAria: 'Agrandir la photo opérationnelle',
      fecharAria: 'Fermer la vue agrandie',
      prevAria: 'Image précédente',
      nextAria: 'Image suivante',
      solicitarCta: 'Demander une solution dans ce domaine',
      itens: [
        {
          id: 'gal-porto-luanda',
          indice: '01',
          area: 'Serviços Logísticos',
          areaLabel: 'Services Logistiques',
          canonicalService: 'Transporte',
          titulo: 'Opérations Portuaires & Corridors Fret',
          local: 'Luanda, Angola',
          descricao:
            'Coordination des flux de réception, expédition de fret et distribution B2B sur les corridors logistiques.',
          imagem: '/src/assets/images/hero_logistica_angola_1794915031493.jpg',
          imagemAlt: 'Terminal portuaire et opérations de fret à Luanda, Angola',
        },
        {
          id: 'gal-procurement',
          indice: '02',
          area: 'Serviços Logísticos',
          areaLabel: 'Services Logistiques',
          canonicalService: 'Procurement',
          titulo: 'Homologation Fournisseurs & Procurement',
          local: 'Luanda, Angola',
          descricao:
            'Analyse technique des offres, vérification documentaire et négociation directe avec les fournisseurs.',
          imagem: '/src/assets/images/service_procurement_1794915032820.jpg',
          imagemAlt: 'Spécialistes procurement analysant contrats et cahiers des charges',
        },
        {
          id: 'gal-armazem',
          indice: '03',
          area: 'Serviços Logísticos',
          areaLabel: 'Services Logistiques',
          canonicalService: 'Gestão de Estoque',
          titulo: 'Contrôle Numérique & Audit d’Entrepôts',
          local: 'Luanda, Angola',
          descricao:
            'Codification des articles, inventaire tournant et traçabilité continue afin d’éviter les ruptures.',
          imagem: '/src/assets/images/service_estoque_angola_1794933705460.jpg',
          imagemAlt: 'Responsable logistique effectuant un audit numérique en entrepôt',
        },
        {
          id: 'gal-software',
          indice: '04',
          area: 'Tecnologia da Informação',
          areaLabel: 'Technologie de l’Information',
          canonicalService: 'Desenvolvimento de Software',
          titulo: 'Ingénierie Logicielle & Outils Internes',
          local: 'Luanda, Angola',
          descricao:
            'Développement de portails d’entreprise, tableaux de bord et intégrations API sur mesure.',
          imagem: '/src/assets/images/service_software_1794915035817.jpg',
          imagemAlt: 'Ingénieur logiciel concevant des plateformes web d’entreprise',
        },
        {
          id: 'gal-redes-servidores',
          indice: '05',
          area: 'Tecnologia da Informação',
          areaLabel: 'Technologie de l’Information',
          canonicalService: 'Manutenção de Sistemas',
          titulo: 'Infrastructure Réseaux & Support Serveurs',
          local: 'Luanda, Angola',
          descricao:
            'Maintenance préventive et corrective des baies serveurs, câblage structuré et sauvegardes automatisées.',
          imagem: '/src/assets/images/service_manutencao_angola_1794933706243.jpg',
          imagemAlt: 'Ingénieure systèmes inspectant des baies et serveurs réseau',
        },
        {
          id: 'gal-academia-lab',
          indice: '06',
          area: 'Academia Profissional',
          areaLabel: 'Académie Professionnelle',
          canonicalService: 'Formação In-Company para Equipas',
          titulo: 'Laboratoire Pratique & Formation Entreprise',
          local: 'Luanda, Angola',
          descricao:
            'Formations en présentiel sur les achats stratégiques, gestion de stocks, réseaux IT et leadership.',
          imagem: '/src/assets/images/academy_infra_ti_angola_1794933707523.jpg',
          imagemAlt: 'Atelier pratique en laboratoire informatique à l’Académie MAGALT',
        },
      ],
    },
    products: {
      etiqueta: 'Fourniture Industrielle & B2B',
      titulo: 'Produits Commerciaux & Équipements Industriels',
      subtitulo:
        'Commercialisation directe et approvisionnement certifié pour la sécurité au travail (EPI), le secteur maritime et offshore, les raccords Oil & Gas, la construction et l’industrie minière en Angola.',
      searchPlaceholder: 'Rechercher produit, code SKU ou norme (ex : ASME, SOLAS, EPI)...',
      searchLabel: 'Rechercher des produits commerciaux',
      emptySearch: 'Aucun produit ne correspond aux filtres sélectionnés.',
      resetSearch: 'Réinitialiser',
      normaLabel: 'Norme Technique',
      fornecimentoLabel: 'Conditionnement',
      addBasketBtn: 'Ajouter à la Liste',
      addedBasketBtn: 'Ajouté',
      quoteNowBtn: 'Demander Devis',
      basketTitle: 'Liste de Devis Sélectionnée',
      basketEmpty: 'Ajoutez des produits pour générer une demande de devis consolidée.',
      basketSubmitBtn: 'Devis des Articles Sélectionnés',
      basketClearBtn: 'Vider la liste',
      basketRemoveAria: 'Retirer le produit de la liste',
      filtros: [
        { id: 'Todos', label: 'Tous les Produits' },
        { id: 'Segurança no Trabalho (EPI)', label: 'Sécurité au Travail (EPI)' },
        { id: 'Produtos Marítimos & Offshore', label: 'Maritime & Offshore' },
        { id: 'Fittings Industriais & Oil & Gas', label: 'Fittings & Oil & Gas' },
        { id: 'Construção & Indústria Mineira', label: 'Construction & Mines' },
      ],
      itens: [
        {
          ...COMMERCIAL_PRODUCTS_CONTENT.itens[0],
          categoria: 'Segurança no Trabalho (EPI)',
          categoriaLabel: 'Sécurité au Travail (EPI)',
          titulo: 'Kit Complet Sécurité Industrielle & Combinaisons Ignifuges',
          especificacao:
            'Casques diélectriques, chaussures coquées anti-perforation, combinaisons ignifuges antistatiques et détecteurs multigaz portables.',
          unidadeFornecimento: 'À l’unité ou en lots d’entreprise',
          imagemAlt: 'Équipements EPI certifiés incluant casques, bottes, combinaison ignifuge, harnais et gants',
          destaques: [
            'Protection crânienne, oculaire, respiratoire et antichute',
            'Vêtements haute visibilité conformes aux zones ATEX',
            'Certifications internationales et réapprovisionnement de chantier',
          ],
        },
        {
          ...COMMERCIAL_PRODUCTS_CONTENT.itens[1],
          categoria: 'Segurança no Trabalho (EPI)',
          categoriaLabel: 'Sécurité au Travail (EPI)',
          titulo: 'Harnais Antichute, Gants Anti-Coupure & Détection de Gaz',
          especificacao:
            'Harnais ergonomiques double ancrage, longes avec absorbeur d’énergie, gants industriels haute adhérence et détecteurs H2S/CO/O2.',
          unidadeFornecimento: 'Kits techniques prêts pour équipes de terrain',
          imagemAlt: 'Harnais antichute, gants de protection et détecteur de gaz portable',
          destaques: [
            'Certificats de conformité et fiches d’inspection inclus',
            'Étalonnage et support technique des détecteurs de gaz',
            'Disponibilité rapide des tailles à Luanda',
          ],
        },
        {
          ...COMMERCIAL_PRODUCTS_CONTENT.itens[2],
          categoria: 'Produtos Marítimos & Offshore',
          categoriaLabel: 'Maritime & Offshore',
          titulo: 'Aussières d’Amarrage, Manilles Galvanisées & Accastillage',
          especificacao:
            'Cordages marins haute ténacité résistants aux UV et à l’eau salée, manilles certifiées, crochets de charge et bittes en inox 316L.',
          unidadeFornecimento: 'Bobines certifiées et élingues complètes',
          imagemAlt: 'Cordages d’amarrage marins, manilles galvanisées et équipements de pont',
          destaques: [
            'Haute résistance à la rupture et à l’abrasion en milieu marin',
            'Certificats d’épreuve de charge (Load Test) par lot',
            'Adaptés aux navires de soutien, ports et plateformes offshore',
          ],
        },
        {
          ...COMMERCIAL_PRODUCTS_CONTENT.itens[3],
          categoria: 'Produtos Marítimos & Offshore',
          categoriaLabel: 'Maritime & Offshore',
          titulo: 'Équipements de Sauvetage SOLAS & Vannes Marines en Bronze',
          especificacao:
            'Gilets de sauvetage offshore homologués SOLAS avec bandes réfléchissantes, bouées couronnes, feux étanches et vannes en bronze naval.',
          unidadeFornecimento: 'Livraison à quai et bases logistiques portuaires',
          imagemAlt: 'Gilets de sauvetage SOLAS et vannes marines en bronze en entrepôt portuaire',
          destaques: [
            'Conformité stricte aux normes maritimes internationales IMO SOLAS',
            'Vannes anticorrosion pour eau de mer et hydrocarbures',
            'Livraison rapide sur les terminaux de Luanda, Lobito et Soyo',
          ],
        },
        {
          ...COMMERCIAL_PRODUCTS_CONTENT.itens[4],
          categoria: 'Fittings Industriais & Oil & Gas',
          categoriaLabel: 'Fittings & Oil & Gas',
          titulo: 'Brides Forgées ASME, Vannes Haute Pression & Joints',
          especificacao:
            'Brides Weld-Neck, Slip-On et Pleines (Classe 150 à 1500), vannes à boisseau sphérique et joints spiralés pour lignes de procédé.',
          unidadeFornecimento: 'Traçabilité matière EN 10204 3.1',
          imagemAlt: 'Brides forgées ASME, vannes haute pression et raccords pour le secteur pétrolier',
          destaques: [
            'Acier carbone ASTM A105 et acier inoxydable 316/316L certifié',
            'Certificats matière (MTC) traçables par numéro de coulée',
            'Conçus pour raffineries, terminaux pétroliers et unités FPSO',
          ],
        },
        {
          ...COMMERCIAL_PRODUCTS_CONTENT.itens[5],
          categoria: 'Fittings Industriais & Oil & Gas',
          categoriaLabel: 'Fittings & Oil & Gas',
          titulo: 'Raccords Filetés NPT/BSP, Coudes, Tés & Unions d’Instrumentation',
          especificacao:
            'Coudes 90°/45°, tés égaux et réduits, mamelons hexagonaux, manchons et raccords forgés séries 3000# / 6000#.',
          unidadeFornecimento: 'Lots industriels selon liste MTO / BOM',
          imagemAlt: 'Raccords filetés industriels, coudes, tés et mamelons haute pression',
          destaques: [
            'Étanchéité garantie sous forte pression et vibrations',
            'Compatibles vapeur, gaz, pétrole brut et circuits hydrauliques',
            'Chiffrage direct à partir de vos nomenclatures techniques (MTO)',
          ],
        },
        {
          ...COMMERCIAL_PRODUCTS_CONTENT.itens[6],
          categoria: 'Construção & Indústria Mineira',
          categoriaLabel: 'Construction & Mines',
          titulo: 'Flexibles Hydrauliques Haute Pression, Rouleaux & Taillants Miniers',
          especificacao:
            'Flexibles hydrauliques multi-nappes sertis, taillants en carbure de tungstène pour roche dure et rouleaux pour convoyeurs.',
          unidadeFornecimento: 'Pièces d’usure et kits engins lourds',
          imagemAlt: 'Flexibles hydrauliques renforcés, forets miniers et rouleaux industriels',
          destaques: [
            'Réduction des arrêts d’engins lourds sur chantiers et mines',
            'Résistance extrême aux chocs, poussières et abrasions',
            'Approvisionnement planifié pour les projets miniers en Angola',
          ],
        },
        {
          ...COMMERCIAL_PRODUCTS_CONTENT.itens[7],
          categoria: 'Construção & Indústria Mineira',
          categoriaLabel: 'Construction & Mines',
          titulo: 'Boulonnerie Structurelle Lourde & Projecteurs LED IP66',
          especificacao:
            'Boulons structurels galvanisés à chaud, chevilles mécaniques et projecteurs LED industriels haute puissance pour chantiers et hangars.',
          unidadeFornecimento: 'Caisses industrielles et palettes de chantier',
          imagemAlt: 'Boulons structurels galvanisés et projecteurs LED industriels étanches',
          destaques: [
            'Traitement anticorrosion pour charpentes métalliques et béton',
            'Haute efficacité lumineuse avec étanchéité poussière et pluie',
            'Suivi technique dédié pour les grands chantiers de construction',
          ],
        },
      ],
    },
    careers: {
      etiqueta: 'Talents & Avenir Professionnel',
      titulo: 'Carrières, Offres d’Emploi & Stages chez MAGALT',
      subtitulo:
        'Nous recrutons des professionnels expérimentés et de jeunes talents angolais pour rejoindre nos pôles logistique, approvisionnement industriel et informatique.',
      imagem: CAREERS_CONTENT.imagem,
      imagemAlt: 'Équipe angolaise de spécialistes et stagiaires MAGALT en réunion à Luanda',
      beneficiosTitulo: 'Pourquoi rejoindre MAGALT en Angola ?',
      beneficios: [
        'Exposition concrète à des projets industriels, logistiques et IT majeurs',
        'Encadrement de proximité par des mentors expérimentés durant les stages',
        'Montée en compétences certifiée via l’Académie Professionnelle MAGALT',
      ],
      filtros: [
        { id: 'Todas', label: 'Toutes les Offres' },
        { id: 'Emprego', label: 'Offres d’Emploi' },
        { id: 'Estágio', label: 'Offres de Stage' },
      ],
      candidatarBtn: 'Postuler',
      espontaneaBtn: 'Candidature Spontanée',
      requisitosLabel: 'Critères principaux',
      vagas: [
        {
          ...CAREERS_CONTENT.vagas[0],
          tipo: 'Emprego',
          tipoLabel: 'Emploi',
          canonicalVaga: CAREERS_CONTENT.vagas[0].titulo,
          departamento: 'Logistique & Procurement',
          titulo: 'Spécialiste Procurement & Achats Industriels',
          modalidade: 'Temps Plein · Présentiel (Luanda)',
          resumo:
            'Gestion des consultations B2B, qualification des fournisseurs industriels, suivi documentaire des importations et livraisons.',
          requisitos: [
            '2+ ans d’expérience en achats techniques ou chaîne logistique',
            'Maîtrise de la négociation et lecture de specs (EPI / Oil & Gas)',
            'Maîtrise du portugais (anglais technique apprécié)',
          ],
        },
        {
          ...CAREERS_CONTENT.vagas[1],
          tipo: 'Emprego',
          tipoLabel: 'Emploi',
          canonicalVaga: CAREERS_CONTENT.vagas[1].titulo,
          departamento: 'Opérations & Stocks',
          titulo: 'Coordinateur d’Entrepôt & Contrôle des Stocks',
          modalidade: 'Temps Plein · Présentiel (Luanda)',
          resumo:
            'Pilotage physique et informatique des entrepôts, inventaires tournants, réceptions et expéditions interprovinciales.',
          requisitos: [
            'Expérience confirmée en gestion d’entrepôt et méthodes FIFO/FEFO',
            'Pratique d’outils ERP ou suivi rigoureux des mouvements de stock',
            'Permis de conduire et rigueur documentaire',
          ],
        },
        {
          ...CAREERS_CONTENT.vagas[2],
          tipo: 'Emprego',
          tipoLabel: 'Emploi',
          canonicalVaga: CAREERS_CONTENT.vagas[2].titulo,
          departamento: 'Commercial & Fourniture Industrielle',
          titulo: 'Chargé d’Affaires B2B (Industrie, Maritime & Oil & Gas)',
          modalidade: 'Temps Plein · Hybride / Terrain',
          resumo:
            'Développement commercial auprès des entreprises pétrolières, minières et BTP pour la fourniture d’EPI, raccords et logistique.',
          requisitos: [
            'Portefeuille actif ou expérience commerciale B2B en milieu industriel',
            'Capacité à monter des offres techniques et répondre aux appels d’offres',
            'Sens du résultat et excellente communication',
          ],
        },
        {
          ...CAREERS_CONTENT.vagas[3],
          tipo: 'Emprego',
          tipoLabel: 'Emploi',
          canonicalVaga: CAREERS_CONTENT.vagas[3].titulo,
          departamento: 'Technologie de l’Information',
          titulo: 'Ingénieur Systèmes & Infrastructure Réseaux',
          modalidade: 'Temps Plein · Présentiel (Luanda)',
          resumo:
            'Administration de serveurs, réseaux locaux d’entreprise, politiques de sauvegarde, sécurité et support SLA aux clients.',
          requisitos: [
            'Licence ou diplôme technique supérieur en Informatique / Réseaux',
            'Expérience Windows Server, Linux, pare-feux et câblage structuré',
            'Rigueur de documentation et respect des engagements SLA',
          ],
        },
        {
          ...CAREERS_CONTENT.vagas[4],
          tipo: 'Estágio',
          tipoLabel: 'Stage',
          canonicalVaga: CAREERS_CONTENT.vagas[4].titulo,
          departamento: 'Programme Jeunes Talents · Logistique',
          titulo: 'Stage Professionnel en Logistique & Procurement',
          modalidade: '6 Mois · Stage Professionnel / Académique',
          resumo:
            'Immersion accompagnée dans les cycles réels d’achats B2B, contrôle des stocks, suivi fournisseurs et dossiers d’expédition.',
          requisitos: [
            'Étudiant finaliste ou jeune diplômé en Logistique, Gestion ou Ingénierie',
            'Disponibilité immédiate et forte envie d’apprendre sur le terrain',
            'Esprit analytique et maîtrise des outils bureautiques',
          ],
        },
        {
          ...CAREERS_CONTENT.vagas[5],
          tipo: 'Estágio',
          tipoLabel: 'Stage',
          canonicalVaga: CAREERS_CONTENT.vagas[5].titulo,
          departamento: 'Programme Jeunes Talents · Technologie',
          titulo: 'Stage Technique en Développement Logiciel & Support IT',
          modalidade: '6 Mois · Stage Technique / Académique',
          resumo:
            'Participation aux côtés d’ingénieurs seniors au développement d’applications web, d’API et à la maintenance informatique.',
          requisitos: [
            'Étudiant finaliste ou diplômé en Informatique ou Systèmes d’Information',
            'Bases en TypeScript/JavaScript, Python ou administration réseaux',
            'Esprit d’équipe et projets académiques ou personnels',
          ],
        },
      ],
      form: {
        titulo: 'Formulaire de Candidature (Emploi & Stage)',
        subtitulo: 'Transmettez votre profil directement aux Ressources Humaines à Luanda.',
        tipoLabel: 'Type de Candidature *',
        tiposOpcoes: [
          { value: 'Emprego', label: 'Emploi (Poste Permanent / Contrat)' },
          { value: 'Estágio Profissional', label: 'Stage Professionnel' },
          { value: 'Estágio Curricular', label: 'Stage Académique / Curriculaire' },
        ],
        vagaLabel: 'Poste ou Domaine Souhaité *',
        vagaEspontanea: 'Candidature Spontanée (Autre Domaine)',
        nomeLabel: 'Nom Complet *',
        nomePlaceholder: 'Ex : Joana Domingos',
        telefoneLabel: 'Téléphone / WhatsApp *',
        telefonePlaceholder: '+244 9XX XXX XXX',
        emailLabel: 'E-mail *',
        emailPlaceholder: 'candidat@email.co.ao',
        nivelLabel: 'Niveau Académique *',
        nivelOpcoes: [
          'Enseignement Secondaire Technique',
          'Étudiant Universitaire (Dernière Année)',
          'Licence Validée',
          'Master / Post-Graduation',
        ],
        experienciaLabel: 'Expérience Professionnelle *',
        experienciaOpcoes: [
          'Premier Emploi / Étudiant',
          'Moins d’un an',
          '1 à 3 ans',
          '3 à 5 ans',
          'Plus de 5 ans',
        ],
        cvLabel: 'Lien vers CV, LinkedIn ou Portfolio (optionnel)',
        cvPlaceholder: 'https://linkedin.com/in/... ou lien Drive/Dropbox du CV',
        mensagemLabel: 'Présentation & Compétences *',
        mensagemPlaceholder:
          'Résumez votre parcours, vos compétences techniques, disponibilités et motivations pour rejoindre MAGALT...',
        enviarBtn: 'Envoyer la Candidature',
        enviandoBtn: 'Enregistrement en cours...',
        sucessoTitulo: 'Candidature enregistrée avec succès',
        protocoloLabel: 'Référence RH :',
        whatsappRhBtn: 'Confirmer via WhatsApp RH',
        novaCandidaturaBtn: 'Envoyer une autre candidature',
        errNome: 'Veuillez saisir votre nom complet (3 caractères minimum).',
        errTelefone: 'Veuillez saisir un numéro de téléphone ou WhatsApp valide.',
        errEmail: 'Veuillez saisir une adresse e-mail valide.',
        errCvUrl: 'Le lien du CV ou portfolio doit commencer par https:// ou http://.',
        errMensagem: 'Veuillez décrire brièvement votre profil et votre motivation (15 caractères minimum).',
        errGenerico: 'Impossible d’enregistrer votre candidature. Veuillez réessayer.',
      },
    },
    academy: {
      etiqueta: 'Qualification & Compétences',
      titulo: 'Académie Professionnelle MAGALT',
      descricao:
        'Programmes de formation orientés vers le développement de compétences techniques et comportementales pour relever les défis du marché du travail.',
      inCompanyCta: 'Formation Intra-Entreprise',
      inCompanyCanonicalService: 'Formação In-Company para Equipas',
      todasLabel: 'Tous les Programmes',
      categorias: [
        { id: 'Todas', label: 'Tous les Programmes' },
        { id: 'Logística & Supply Chain', label: 'Logistique & Supply Chain' },
        { id: 'Tecnologia & Sistemas', label: 'Technologie & Systèmes' },
        { id: 'Competências Corporativas', label: 'Compétences Managériales' },
      ],
      publicoAlvoPrefix: 'Public cible :',
      preInscricaoBtn: 'Pré-inscription',
      cursos: [
        {
          ...ACADEMY_CONTENT.cursos[0],
          categoria: 'Logística & Supply Chain',
          categoriaLabel: 'Logística & Supply Chain'.replace('Logística', 'Logistique'),
          titulo: 'Gestion Stratégique du Procurement et des Achats',
          canonicalService: 'Gestão Estratégica de Procurement e Compras Empresariais',
          cargaHoraria: '32 Heures',
          modalidade: 'Présentiel à Luanda / Hybride',
          publicoAlvo: 'Acheteurs, analystes approvisionnement et responsables opérationnels',
          imagemAlt: 'Séminaire de gestion des achats et procurement à Luanda',
          descricao:
            'Méthodes pratiques de sélection des fournisseurs, tableaux comparatifs, contrats et réduction des coûts d’approvisionnement.',
        },
        {
          ...ACADEMY_CONTENT.cursos[1],
          categoria: 'Logística & Supply Chain',
          categoriaLabel: 'Logistique & Supply Chain',
          titulo: 'Contrôle des Stocks, Entreposage et Inventaire',
          canonicalService: 'Controlo de Estoques, Armazenagem e Inventário',
          cargaHoraria: '24 Heures',
          modalidade: 'Présentiel à Luanda / Intra-entreprise',
          publicoAlvo: 'Magasiniers, superviseurs logistiques et opérateurs',
          imagemAlt: 'Formation pratique en entrepôt sur la gestion des stocks en Angola',
          descricao:
            'Organisation physique d’entrepôt, codification, inventaire tournant, prévention des ruptures et indicateurs logistiques.',
        },
        {
          ...ACADEMY_CONTENT.cursos[2],
          categoria: 'Tecnologia & Sistemas',
          categoriaLabel: 'Technologie & Systèmes',
          titulo: 'Administration Réseaux, Support et Maintenance Systèmes',
          canonicalService: 'Administração de Redes, Suporte e Manutenção de Sistemas',
          cargaHoraria: '40 Heures',
          modalidade: 'Présentiel en Laboratoire',
          publicoAlvo: 'Techniciens informatiques et équipes support interne',
          imagemAlt: 'Atelier pratique en laboratoire réseaux et maintenance informatique',
          descricao:
            'Diagnostic matériel, configuration des réseaux d’entreprise, politiques de sauvegarde et continuité opérationnelle.',
        },
        {
          ...ACADEMY_CONTENT.cursos[3],
          categoria: 'Tecnologia & Sistemas',
          categoriaLabel: 'Technologie & Systèmes',
          titulo: 'Fondamentaux du Développement Logiciel d’Entreprise',
          canonicalService: 'Fundamentos de Desenvolvimento de Software Corporativo',
          cargaHoraria: '48 Heures',
          modalidade: 'Hybride (Luanda + Pratique)',
          publicoAlvo: 'Jeunes diplômés et professionnels en transition vers l’IT',
          imagemAlt: 'Atelier de développement logiciel avec des développeurs à Luanda',
          descricao:
            'Conception d’applications web modernes, modélisation de bases de données relationnelles et bonnes pratiques d’ingénierie.',
        },
        {
          ...ACADEMY_CONTENT.cursos[4],
          categoria: 'Competências Corporativas',
          categoriaLabel: 'Compétences Managériales',
          titulo: 'Communication Exécutive, Éthique et Leadership Opérationnel',
          canonicalService: 'Comunicação Executiva, Ética e Liderança Operacional',
          cargaHoraria: '20 Heures',
          modalidade: 'Présentiel / Équipes d’Entreprise',
          publicoAlvo: 'Coordinateurs, assistants de direction et chefs d’équipe',
          imagemAlt: 'Session de communication exécutive et leadership opérationnel',
          descricao:
            'Compétences comportementales clés pour la qualité de service, la gestion du temps et l’alignement des équipes.',
        },
      ],
    },
    testimonials: {
      etiqueta: 'Résultats Prouvés',
      titulo: 'Des entreprises qui font confiance à MAGALT',
      subtitulo:
        'Des partenaires à Luanda et en province qui ont optimisé leurs chaînes logistiques, leurs systèmes et leurs équipes avec nous.',
      prevAria: 'Témoignage précédent',
      nextAria: 'Témoignage suivant',
      resultadoLabel: 'Résultat observé',
      ctaLabel: 'Demander une solution similaire',
      itens: [
        {
          ...TESTIMONIALS_CONTENT.itens[0],
          areaRelacionada: 'Serviços Logísticos',
          areaLabel: 'Services Logistiques',
          servicoRelacionado: 'Procurement',
          servicoLabel: 'Procurement',
          cargo: 'Directeur des Opérations',
          resultado: '−34 % sur le délai de réapprovisionnement en 4 mois',
          depoimento:
            'Nous faisions face à des retards récurrents d’importation et à un manque de visibilité dans notre entrepôt central. Depuis que MAGALT gère l’homologation fournisseurs et la rotation des stocks, nos délais moyens ont baissé de 34 % en quatre mois.',
        },
        {
          ...TESTIMONIALS_CONTENT.itens[1],
          areaRelacionada: 'Academia Profissional',
          areaLabel: 'Académie Professionnelle',
          servicoRelacionado: 'Gestão Estratégica de Procurement e Compras Empresariais',
          servicoLabel: 'Formation Procurement Stratégique',
          cargo: 'Directrice des Ressources Humaines',
          resultado: '28 professionnels certifiés en 4 semaines',
          depoimento:
            'Nos équipes achats et magasin manquaient de procédures uniformes. Grâce au programme intra-entreprise de l’Académie MAGALT, 28 collaborateurs ont été certifiés en quatre semaines, supprimant les erreurs documentaires.',
        },
        {
          ...TESTIMONIALS_CONTENT.itens[2],
          areaRelacionada: 'Serviços Logísticos',
          areaLabel: 'Services Logistiques',
          servicoRelacionado: 'Transporte',
          servicoLabel: 'Transport',
          cargo: 'Responsable Chaîne Logistique',
          resultado: '98 % de livraisons ponctuelles sur 6 mois',
          depoimento:
            'Avant notre partenariat avec MAGALT, nos liaisons interprovinciales subissaient de nombreux retards. La planification des tournées et le suivi continu ont porté notre ponctualité de livraison à 98 % sur six mois.',
        },
        {
          ...TESTIMONIALS_CONTENT.itens[3],
          areaRelacionada: 'Academia Profissional',
          areaLabel: 'Académie Professionnelle',
          servicoRelacionado: 'Administração de Redes, Suporte e Manutenção de Sistemas',
          servicoLabel: 'Formation Réseaux & Maintenance IT',
          cargo: 'Coordinatrice des Systèmes',
          resultado: 'Zéro interruption non planifiée au trimestre suivant',
          depoimento:
            'Nous voulions rendre notre équipe informatique autonome sur la gestion des serveurs et réseaux locaux. Après le module pratique de l’Académie MAGALT et l’audit initial, nous avons réalisé un trimestre complet sans arrêt imprévu.',
        },
      ],
    },
    faq: {
      etiqueta: 'Précisions Opérationnelles',
      titulo: 'Foire Aux Questions',
      subtitulo:
        'Réponses claires sur la structuration de nos contrats logistiques, nos achats d’entreprise et nos solutions informatiques en Angola.',
      filtros: [
        { id: 'Todas', label: 'Toutes les Questions' },
        { id: 'Serviços Logísticos', label: 'Services Logistiques' },
        { id: 'Tecnologia da Informação', label: 'Technologie (IT)' },
      ],
      duvidaTexto: 'Vous souhaitez des précisions techniques sur votre projet ?',
      falarEquipa: 'Contacter notre équipe',
      itens: [
        {
          id: 'faq-procurement-fornecedores',
          indice: '01',
          categoria: 'Serviços Logísticos',
          categoriaLabel: 'Services Logistiques',
          pergunta: 'Comment fonctionne le service de Procurement et de sélection des fournisseurs ?',
          resposta:
            'MAGALT prend en charge tout le cycle d’achat : analyse des spécifications techniques, recherche et vérification documentaire de fournisseurs locaux et internationaux, tableaux comparatifs, négociation des délais et suivi jusqu’à la livraison finale.',
        },
        {
          id: 'faq-transporte-cobertura',
          indice: '02',
          categoria: 'Serviços Logísticos',
          categoriaLabel: 'Services Logistiques',
          pergunta: 'Le transport couvre-t-il uniquement Luanda ou d’autres provinces également ?',
          resposta:
            'Nous assurons la distribution urbaine à Luanda ainsi que des liaisons interprovinciales planifiées selon vos besoins, avec respect des créneaux de livraison, conformité documentaire et suivi continu.',
        },
        {
          id: 'faq-gestao-estoque',
          indice: '03',
          categoria: 'Serviços Logísticos',
          categoriaLabel: 'Services Logistiques',
          pergunta: 'Comment MAGALT optimise-t-elle la gestion des stocks de notre entreprise ?',
          resposta:
            'Nous effectuons un audit physique initial, structurons la codification et le rangement selon des règles de rotation (FIFO/FEFO), définissons des seuils de réapprovisionnement et produisons des rapports de rotation réguliers.',
        },
        {
          id: 'faq-software-medida',
          indice: '04',
          categoria: 'Tecnologia da Informação',
          categoriaLabel: 'Technologie de l’Information',
          pergunta: 'Quels types de logiciels sur mesure MAGALT développe-t-elle ?',
          resposta:
            'Nous concevons des applications web de gestion interne, portails d’entreprise, tableaux de bord d’inventaire et d’achats ainsi que des intégrations API adaptées à vos processus réels, avec une attention particulière à la sécurité.',
        },
        {
          id: 'faq-manutencao-sla',
          indice: '05',
          categoria: 'Tecnologia da Informação',
          categoriaLabel: 'Technologie de l’Information',
          pergunta: 'La maintenance informatique inclut-elle un suivi préventif continu ?',
          resposta:
            'Oui. Nous mettons en place des contrats de maintenance préventive et corrective pour les postes, réseaux locaux et serveurs, incluant sauvegardes automatisées, mises à jour de sécurité et assistance technique dédiée.',
        },
        {
          id: 'faq-redes-sociais',
          indice: '06',
          categoria: 'Tecnologia da Informação',
          categoriaLabel: 'Technologie de l’Information',
          pergunta: 'Comment est pilotée la gestion des réseaux sociaux pour les entreprises ?',
          resposta:
            'Nous élaborons une stratégie éditoriale alignée à votre positionnement sur le marché angolais : calendrier de publication, direction visuelle sur LinkedIn, Instagram, Facebook et TikTok, et bilans périodiques de portée.',
        },
      ],
    },
    contact: {
      etiqueta: 'Service Commercial',
      titulo: 'Demandez une proposition sur mesure',
      subtitulo:
        'Indiquez votre domaine de besoin et vos exigences opérationnelles. Notre équipe à Luanda étudie votre demande et vous répond rapidement.',
      telefoneLabel: 'Téléphone / WhatsApp',
      emailLabel: 'Adresse E-mail',
      sedeLabel: 'Siège & Identification Fiscale',
      whatsappDirecto: 'Assistance Directe via WhatsApp',
      adminToggle: 'Consulter les Demandes Reçues (Équipe Interne)',
      formTitulo: 'Formulaire de Devis & Contact',
      formSubtitulo: 'Enregistrement immédiat avec numéro de protocole de suivi.',
      adminTitulo: 'Consultation Protégée des Demandes & Candidatures',
      adminDesc: 'Accès restreint nécessitant votre identifiant administratif configuré sur le serveur.',
      adminSetupDesc: 'Premier accès : définissez un code administrateur sécurisé (min. 10 caractères) pour protéger les données.',
      adminPlaceholder: 'Code administrateur',
      adminSetupConfirmPlaceholder: 'Confirmer le code',
      adminBtn: 'Se Connecter',
      adminSetupBtn: 'Configurer l’Accès',
      adminLogoutBtn: 'Déconnexion',
      adminTabLeads: 'Devis & Contacts',
      adminTabCareers: 'Emploi & Stages',
      adminEmpty:
        'Aucune demande enregistrée pour le moment. Envoyez un formulaire ci-dessus pour tester la base de données.',
      adminCareersEmpty: 'Aucune candidature enregistrée pour le moment.',
      adminColProtocolo: 'Protocole',
      adminColSolicitante: 'Demandeur',
      adminColArea: 'Domaine / Service',
      adminColContacto: 'Contact',
      adminColData: 'Date',
      adminColCandidato: 'Candidat',
      adminColVaga: 'Poste / Type',
      adminKeyRequired: 'Veuillez saisir le code administrateur.',
      adminPasscodeLengthErr: 'Le code administrateur doit contenir au moins 10 caractères.',
      adminPasscodeMismatchErr: 'Les codes saisis ne correspondent pas.',
      modalEyebrow: 'MAGALT – Service Entreprises',
      modalTitulo: 'Demander un Devis Commercial',
      modalCloseAria: 'Fermer la fenêtre de devis',
      form: {
        areaLabel: 'Domaine d’Intérêt *',
        servicoLabel: 'Service / Programme *',
        nomeLabel: 'Nom Complet *',
        nomePlaceholder: 'Ex : António Mateus',
        empresaLabel: 'Entreprise / Organisation',
        empresaPlaceholder: 'Optionnel (pour les particuliers)',
        telefoneLabel: 'Téléphone / WhatsApp *',
        telefonePlaceholder: '+244 9XX XXX XXX',
        emailLabel: 'E-mail *',
        emailPlaceholder: 'nom@entreprise.co.ao',
        descricaoLabel: 'Description du Besoin *',
        descricaoPlaceholder:
          'Décrivez votre contexte, les délais souhaités, les volumes ou exigences spécifiques...',
        obrigatorioNota: 'Les champs marqués d’un * sont obligatoires.',
        enviarBtn: 'Envoyer la Demande',
        enviandoBtn: 'Enregistrement en cours...',
        sucessoTitulo: 'Demande enregistrée avec succès',
        protocoloLabel: 'Référence de protocole :',
        continuarWhatsapp: 'Continuer sur WhatsApp',
        novaSolicitacao: 'Envoyer une autre demande',
        whatsappPreMsg: 'Bonjour MAGALT, je viens d’envoyer une demande sur le site',
        errNome: 'Veuillez saisir votre nom complet (3 caractères minimum).',
        errTelefone: 'Veuillez saisir un numéro de téléphone ou WhatsApp valide (ex : +244 972 308 005).',
        errEmail: 'Veuillez saisir une adresse e-mail valide.',
        errDescricao: 'Veuillez décrire brièvement votre besoin (10 caractères minimum).',
        errGenerico: 'Impossible d’envoyer la demande. Veuillez réessayer.',
        areaNomes: {
          'Serviços Logísticos': 'Services Logistiques',
          'Tecnologia da Informação': 'Technologie de l’Information',
          'Academia Profissional': 'Académie Professionnelle',
          'Produtos Comerciais': 'Produits Commerciaux',
        },
        servicosPorArea: {
          'Serviços Logísticos': [
            { value: 'Procurement', label: 'Procurement' },
            { value: 'Transporte', label: 'Transport de Marchandises' },
            { value: 'Gestão de Estoque', label: 'Gestion des Stocks' },
            { value: 'Consultoria Logística Integrada', label: 'Conseil Logistique Intégré' },
          ],
          'Tecnologia da Informação': [
            { value: 'Desenvolvimento de Software', label: 'Développement Logiciel' },
            { value: 'Manutenção de Sistemas', label: 'Maintenance des Systèmes' },
            { value: 'Gestão de Redes Sociais', label: 'Gestion des Réseaux Sociaux' },
            { value: 'Consultoria em Infraestrutura de TI', label: 'Conseil en Infrastructure IT' },
          ],
          'Academia Profissional': [
            { value: 'Pré-inscrição em Curso Aberto', label: 'Pré-inscription Cours Ouvert' },
            { value: 'Formação In-Company para Equipas', label: 'Formation Intra-Entreprise' },
            {
              value: 'Gestão Estratégica de Procurement e Compras Empresariais',
              label: 'Gestion Stratégique du Procurement et Achats',
            },
            {
              value: 'Controlo de Estoques, Armazenagem e Inventário',
              label: 'Contrôle des Stocks et Entreposage',
            },
            {
              value: 'Administração de Redes, Suporte e Manutenção de Sistemas',
              label: 'Administration Réseaux et Maintenance Systèmes',
            },
            {
              value: 'Fundamentos de Desenvolvimento de Software Corporativo',
              label: 'Fondamentaux Développement Logiciel',
            },
            {
              value: 'Comunicação Executiva, Ética e Liderança Operacional',
              label: 'Communication Exécutive et Leadership',
            },
          ],
          'Produtos Comerciais': [
            { value: 'Segurança no Trabalho & EPI', label: 'Sécurité au Travail & EPI' },
            { value: 'Produtos Marítimos & Offshore', label: 'Équipements Maritimes & Offshore' },
            { value: 'Fittings Industriais & Oil & Gas', label: 'Raccords Industriels & Oil & Gas' },
            { value: 'Construção Civil & Indústria Mineira', label: 'Fournitures BTP & Industrie Minière' },
            { value: 'Fornecimento Industrial Personalizado', label: 'Fourniture Industrielle Sur Mesure' },
          ],
        },
      },
    },
    whatsappFloating: {
      ariaLabel: 'Discuter avec un conseiller commercial MAGALT sur WhatsApp',
      buttonLabel: 'Discuter sur WhatsApp',
      msgComContexto: (area, servico) =>
        `Bonjour l’équipe commerciale MAGALT, je souhaite échanger au sujet de ${area} (${servico}).`,
      msgGeral:
        'Bonjour l’équipe commerciale MAGALT, je souhaite obtenir des informations sur vos services.',
    },
    footer: {
      resumo:
        'Solutions intégrées en logistique, technologies de l’information, conseil et formation professionnelle, favorisant l’efficacité opérationnelle et la croissance durable en Angola.',
      navegacaoTitulo: 'Navigation Rapide',
      extrasLinks: [
        { label: 'Galerie Opérationnelle', href: '#galeria' },
        { label: 'Foire Aux Questions', href: '#faq' },
      ],
      contactosTitulo: 'Contacts Directs',
      whatsappLabel: 'WhatsApp Entreprise',
      redesTitulo: 'Réseaux Sociaux',
      direitos: 'Tous droits réservés.',
    },
  },
};
