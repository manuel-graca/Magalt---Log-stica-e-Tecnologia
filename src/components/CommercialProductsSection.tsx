/**
 * Secção de Produtos Comerciais & Fornecimento Industrial da MAGALT.
 * Apresenta o catálogo B2B (Segurança no Trabalho / EPI, Marítimo & Offshore,
 * Fittings Industriais & Oil & Gas, Construção Civil & Indústria Mineira),
 * com filtros por segmento, pesquisa instantânea e lista de cotação rápida.
 */

import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  PackageCheck,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { AreaInteresse, ProductCategoryId } from '../types/magalt';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal, StaggerCard, StaggerGrid } from './MotionPrimitives';

interface CommercialProductsSectionProps {
  onSelectProductsForQuote: (
    area: AreaInteresse,
    service: string,
    prefillNote?: string
  ) => void;
}

type FiltroProduto = 'Todos' | ProductCategoryId;

export function CommercialProductsSection({
  onSelectProductsForQuote,
}: CommercialProductsSectionProps) {
  const { t } = useLanguage();
  const [categoriaActiva, setCategoriaActiva] = useState<FiltroProduto>('Todos');
  const [termoPesquisa, setTermoPesquisa] = useState('');
  const [selecionadosIds, setSelecionadosIds] = useState<string[]>([]);

  const produtos = t.products.itens;

  const produtosFiltrados = useMemo(() => {
    const query = termoPesquisa.trim().toLowerCase();
    return produtos.filter((item) => {
      const correspondeCategoria =
        categoriaActiva === 'Todos' || item.categoria === categoriaActiva;
      if (!correspondeCategoria) return false;
      if (!query) return true;
      return (
        item.titulo.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query) ||
        item.norma.toLowerCase().includes(query) ||
        item.especificacao.toLowerCase().includes(query) ||
        item.categoriaLabel.toLowerCase().includes(query)
      );
    });
  }, [produtos, categoriaActiva, termoPesquisa]);

  const produtosSelecionados = useMemo(
    () => produtos.filter((p) => selecionadosIds.includes(p.id)),
    [produtos, selecionadosIds]
  );

  const toggleProdutoNaLista = (id: string) => {
    setSelecionadosIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCotarProdutoUnico = (
    canonicalService: string,
    sku: string,
    titulo: string
  ) => {
    onSelectProductsForQuote(
      'Produtos Comerciais',
      canonicalService,
      `[${sku}] ${titulo}`
    );
  };

  const handleCotarListaConsolidada = () => {
    if (produtosSelecionados.length === 0) return;
    const categoriasUnicas = Array.from(
      new Set(produtosSelecionados.map((p) => p.canonicalCategoryService))
    );
    const servicoPrincipal =
      categoriasUnicas.length === 1
        ? categoriasUnicas[0]
        : 'Fornecimento Industrial Personalizado';
    const resumoItens = produtosSelecionados
      .map((p) => `- [${p.sku}] ${p.titulo} (${p.norma})`)
      .join('\n');
    onSelectProductsForQuote('Produtos Comerciais', servicoPrincipal, resumoItens);
  };

  return (
    <section
      id="produtos"
      className="bg-white border-b border-slate-200 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da secção */}
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#003B73]">
                {t.products.etiqueta}
              </p>
              <h2
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
                style={{ textWrap: 'balance' }}
              >
                {t.products.titulo}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {t.products.subtitulo}
              </p>
            </div>

            {/* Pesquisa rápida por código SKU, produto ou norma */}
            <div className="w-full lg:w-80 shrink-0">
              <label htmlFor="products-search" className="sr-only">
                {t.products.searchLabel}
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="products-search"
                  type="search"
                  value={termoPesquisa}
                  onChange={(e) => setTermoPesquisa(e.target.value)}
                  placeholder={t.products.searchPlaceholder}
                  className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-[#F8FAFC] pl-10 pr-4 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:border-[#003B73] focus:outline-none focus:ring-2 focus:ring-[#003B73]/20"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Barra de filtros por segmento industrial */}
        <div
          role="tablist"
          aria-label={t.products.titulo}
          className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F8FAFC] border border-slate-200 p-1.5"
        >
          {t.products.filtros.map((filtro) => {
            const ativo = categoriaActiva === filtro.id;
            return (
              <button
                key={filtro.id}
                type="button"
                role="tab"
                aria-selected={ativo}
                onClick={() => setCategoriaActiva(filtro.id)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  ativo
                    ? 'bg-[#003B73] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#003B73] hover:bg-white'
                }`}
              >
                {filtro.label}
              </button>
            );
          })}
        </div>

        {/* Barra de Lista de Cotação Consolidada (visível quando há produtos seleccionados) */}
        {produtosSelecionados.length > 0 && (
          <div className="mt-6 rounded-xl border border-[#003B73]/20 bg-[#F8FAFC] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#003B73]">
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {t.products.basketTitle} (
                  <span className="font-mono-tabular">
                    {produtosSelecionados.length}
                  </span>
                  )
                </span>
              </div>
              <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-700">
                {produtosSelecionados.map((item) => (
                  <li
                    key={item.id}
                    className="inline-flex items-center gap-1.5 border-b border-slate-300 pb-0.5"
                  >
                    <span className="font-mono-tabular font-semibold text-[#003B73]">
                      {item.sku}
                    </span>
                    <span className="truncate max-w-[220px]">{item.titulo}</span>
                    <button
                      type="button"
                      onClick={() => toggleProdutoNaLista(item.id)}
                      aria-label={`${t.products.basketRemoveAria}: ${item.titulo}`}
                      className="text-slate-400 hover:text-red-600 transition-colors cursor-pointer p-0.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setSelecionadosIds([])}
                className="min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-600 hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.products.basketClearBtn}
              </button>
              <button
                type="button"
                onClick={handleCotarListaConsolidada}
                className="inline-flex items-center justify-center gap-2 min-h-[40px] rounded-lg bg-[#FCD106] px-4 py-2 text-xs sm:text-sm font-semibold text-[#003B73] hover:bg-[#e8bf04] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.products.basketSubmitBtn}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* Grelha de Produtos Comerciais */}
        {produtosFiltrados.length === 0 ? (
          <div className="mt-10 rounded-xl border border-slate-200 bg-[#F8FAFC] p-10 text-center">
            <PackageCheck
              className="w-8 h-8 text-[#003B73] mx-auto"
              aria-hidden="true"
            />
            <p className="mt-3 text-sm font-medium text-slate-700">
              {t.products.emptySearch}
            </p>
            <button
              type="button"
              onClick={() => {
                setCategoriaActiva('Todos');
                setTermoPesquisa('');
              }}
              className="mt-4 inline-flex items-center justify-center min-h-[40px] rounded-lg bg-[#003B73] px-4 py-2 text-xs font-semibold text-white hover:bg-[#002a54] transition-colors cursor-pointer"
            >
              {t.products.resetSearch}
            </button>
          </div>
        ) : (
          <StaggerGrid className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {produtosFiltrados.map((produto) => {
              const naLista = selecionadosIds.includes(produto.id);
              return (
                <StaggerCard
                  key={produto.id}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#003B73]/40 hover:shadow-md"
                >
                  <div>
                    {/* Fotografia comercial em proporção fixa 4:3 */}
                    <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                      <ResilientImage
                        src={produto.imagem}
                        alt={produto.imagemAlt}
                        fallbackTitle={produto.titulo}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-5">
                      {/* Metadados tipográficos sem pílulas */}
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                        <span className="font-mono-tabular font-semibold text-[#003B73]">
                          {produto.sku}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{produto.categoriaLabel}</span>
                      </div>

                      <h3 className="mt-2 font-display text-base font-bold text-[#0F172A] leading-snug">
                        {produto.titulo}
                      </h3>

                      <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {produto.especificacao}
                      </p>

                      <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                        <div>
                          <span className="text-slate-500">
                            {t.products.normaLabel}:{' '}
                          </span>
                          <span className="font-mono-tabular font-medium text-[#003B73]">
                            {produto.norma}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500">
                            {t.products.fornecimentoLabel}:{' '}
                          </span>
                          <span className="text-slate-700">
                            {produto.unidadeFornecimento}
                          </span>
                        </div>
                      </div>

                      <ul className="mt-3 space-y-1 text-xs text-slate-600">
                        {produto.destaques.map((destaque) => (
                          <li key={destaque} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#FCD106] shrink-0"
                            />
                            <span>{destaque}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Acções comerciais por item */}
                  <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleProdutoNaLista(produto.id)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 min-h-[40px] rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        naLista
                          ? 'border-[#003B73] bg-[#003B73] text-white'
                          : 'border-slate-300 bg-[#F8FAFC] text-[#003B73] hover:border-[#003B73] hover:bg-white'
                      }`}
                    >
                      {naLista ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.products.addedBasketBtn}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.products.addBasketBtn}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleCotarProdutoUnico(
                          produto.canonicalCategoryService,
                          produto.sku,
                          produto.titulo
                        )
                      }
                      className="inline-flex items-center justify-center gap-1 min-h-[40px] rounded-lg bg-[#FCD106] px-3.5 py-2 text-xs font-semibold text-[#003B73] hover:bg-[#e8bf04] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{t.products.quoteNowBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        )}
      </div>
    </section>
  );
}
