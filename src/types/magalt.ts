/**
 * Definições de tipos TypeScript partilhadas pela aplicação MAGALT.
 */

export type AreaInteresse =
  | 'Serviços Logísticos'
  | 'Tecnologia da Informação'
  | 'Academia Profissional'
  | 'Produtos Comerciais';

export type ProductCategoryId =
  | 'Segurança no Trabalho (EPI)'
  | 'Produtos Marítimos & Offshore'
  | 'Fittings Industriais & Oil & Gas'
  | 'Construção & Indústria Mineira';

export interface CommercialProductItem {
  id: string;
  sku: string;
  categoria: ProductCategoryId;
  categoriaLabel: string;
  titulo: string;
  canonicalProduct: string;
  canonicalCategoryService: string;
  norma: string;
  especificacao: string;
  unidadeFornecimento: string;
  imagem: string;
  imagemAlt: string;
  destaques: string[];
}

export type CareerOpportunityType = 'Emprego' | 'Estágio';

export interface CareerOpportunityItem {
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
}

export type ApplicationKind =
  | 'Emprego'
  | 'Estágio Profissional'
  | 'Estágio Curricular';

export interface CareerApplicationPayload {
  tipo_candidatura: ApplicationKind;
  vaga_area: string;
  nome_completo: string;
  telefone: string;
  email: string;
  nivel_academico: string;
  experiencia: string;
  portfolio_cv_url?: string;
  mensagem: string;
}

export interface CareerApplicationResponse {
  sucesso: boolean;
  mensagem: string;
  protocolo: string;
  id: number;
  criado_em: string;
}

export interface CareerApplicationRecord {
  id: number;
  protocolo: string;
  tipo_candidatura: string;
  vaga_area: string;
  nome_completo: string;
  telefone: string;
  email: string;
  nivel_academico: string;
  experiencia: string;
  portfolio_cv_url?: string;
  mensagem: string;
  estado: string;
  criado_em: string;
}

export interface HeroSlideItem {
  id: string;
  indice: string;
  categoria: string;
  titulo: string;
  resumo: string;
  ancora: string;
  acaoLabel: string;
  imagem: string;
  imagemAlt: string;
}

export interface ValorCorporativo {
  id: string;
  indice: string;
  titulo: string;
  descricao: string;
  aplicacaoPratica: string;
}

export interface ServicoItem {
  id: string;
  indice: string;
  area: 'Serviços Logísticos' | 'Tecnologia da Informação';
  titulo: string;
  resumo: string;
  imagem: string;
  imagemAlt: string;
  entregaveis: string[];
  destaque?: boolean;
}

export interface CursoAcademia {
  id: string;
  codigo: string;
  categoria: 'Logística & Supply Chain' | 'Tecnologia & Sistemas' | 'Competências Corporativas';
  titulo: string;
  cargaHoraria: string;
  modalidade: string;
  publicoAlvo: string;
  descricao: string;
  imagem: string;
  imagemAlt: string;
}

export interface TestimonialItem {
  id: string;
  indice: string;
  areaRelacionada: AreaInteresse;
  servicoRelacionado: string;
  nome: string;
  cargo: string;
  empresa: string;
  localizacao: string;
  resultado: string;
  depoimento: string;
  avatar: string;
  avatarAlt: string;
}

export interface FaqItem {
  id: string;
  indice: string;
  categoria: 'Serviços Logísticos' | 'Tecnologia da Informação';
  pergunta: string;
  resposta: string;
}

export interface ContactRequestPayload {
  area_interesse: AreaInteresse;
  servico_especifico: string;
  nome_completo: string;
  empresa?: string;
  telefone: string;
  email: string;
  descricao: string;
}

export interface ContactResponsePayload {
  sucesso: boolean;
  mensagem: string;
  protocolo: string;
  id: number;
  criado_em: string;
}

export interface LeadRecord {
  id: number;
  protocolo: string;
  area_interesse: string;
  servico_especifico: string;
  nome_completo: string;
  empresa?: string;
  telefone: string;
  email: string;
  descricao: string;
  origem: string;
  estado: string;
  criado_em: string;
}
