import React from 'react';
import { Link } from 'react-router-dom';
import { HERO_IMAGE, CATEGORIES, PRODUCTS, INSTAGRAM_FEED } from '../constants';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from '../components/ImageWithFallback';

const Home: React.FC = () => {
  const { addToCart } = useCart();

  return (
    <>
      {/* Hero Section - Technical Industrial */}
      <section className="w-full bg-[#f8fafc]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20 py-6">
          <div 
            className="relative overflow-hidden rounded-3xl h-[550px] md:h-[600px] flex items-center bg-cover bg-center shadow-2xl border border-zinc-200" 
            style={{ backgroundImage: `linear-gradient(90deg, rgba(15, 23, 42, 0.92) 0%, rgba(15, 23, 42, 0.75) 50%, rgba(15, 23, 42, 0.2) 100%), url("${HERO_IMAGE}")` }}
          >
            <div className="flex flex-col gap-6 max-w-[660px] px-8 sm:px-12 md:px-16 animate-fadeIn text-white">
              <span className="text-amber-400 font-bold tracking-[0.2em] uppercase text-xs bg-slate-800/90 px-4 py-1.5 rounded-full w-fit border border-amber-500/30 shadow-lg flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">build_circle</span>
                Fornecedor de Peças & Ferramentas em Luanda
              </span>
              <h1 className="text-white text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight">
                Peças de Reposição & Materiais de Reparação
              </h1>
              <p className="text-slate-300 text-base md:text-lg font-normal leading-relaxed max-w-lg">
                Fornecemos peças automotivas, componentes elétricos, hidráulica, ferramentas de precisão e materiais de manutenção para oficinas, empresas e técnicos.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link to="/catalog" className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-xl h-12 px-6 bg-primary hover:bg-primary-hover text-white text-xs font-bold uppercase tracking-widest transition-all shadow-lg shadow-primary/30 gap-2">
                  <span className="material-symbols-outlined text-sm">construction</span>
                  <span>Ver Catálogo</span>
                </Link>
                <Link to="/contacts" className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-xl h-12 px-6 border border-slate-600 bg-slate-800/80 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-widest transition-all shadow-md gap-2">
                  <span className="material-symbols-outlined text-sm">request_quote</span>
                  <span>Pedir Proforma B2B</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges Bar */}
      <section className="bg-white border-y border-zinc-200 py-6">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="size-11 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0 border border-blue-100">
              <span className="material-symbols-outlined text-xl">verified</span>
            </div>
            <div>
              <p className="text-xs font-bold text-zinc-900">Peças 100% Garantidas</p>
              <p className="text-[11px] text-zinc-500">Componentes originais com garantia de origem</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="size-11 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0 border border-blue-100">
              <span className="material-symbols-outlined text-xl">local_shipping</span>
            </div>
            <div>
              <p className="text-xs font-bold text-zinc-900">Entrega Luanda & Províncias</p>
              <p className="text-[11px] text-zinc-500">Despacho expresso no próprio dia</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="size-11 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0 border border-blue-100">
              <span className="material-symbols-outlined text-xl">receipt_long</span>
            </div>
            <div>
              <p className="text-xs font-bold text-zinc-900">Fatura Proforma com NIF</p>
              <p className="text-[11px] text-zinc-500">Processo simples para compras empresariais</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="size-11 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0 border border-blue-100">
              <span className="material-symbols-outlined text-xl">engineering</span>
            </div>
            <div>
              <p className="text-xs font-bold text-zinc-900">Apoio Técnico Direto</p>
              <p className="text-[11px] text-zinc-500">Aconselhamento especializado no WhatsApp</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-20 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-primary font-bold uppercase tracking-widest text-xs">Soluções de Manutenção</span>
            <h2 className="text-zinc-900 text-3xl font-extrabold mt-1">Categorias de Peças & Equipamentos</h2>
          </div>
          <Link to="/catalog" className="text-primary hover:text-primary-hover text-xs font-bold uppercase tracking-wider flex items-center gap-1">
            <span>Ver todas as categorias</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => (
            <Link 
              to={`/catalog?category=${encodeURIComponent(cat.name)}`} 
              key={cat.id} 
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-cover bg-center cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5 border border-zinc-200" 
              style={{ backgroundImage: `linear-gradient(0deg, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.2) 60%), url("${cat.image}")` }}
            >
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <h3 className="text-white text-2xl font-bold">{cat.name}</h3>
                <p className="text-slate-300 text-xs mt-1.5 font-normal leading-relaxed">{cat.description}</p>
                <div className="mt-4 flex items-center gap-1.5 text-amber-400 text-xs font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                  <span>Ver Componentes</span>
                  <span className="material-symbols-outlined text-sm">chevron_right</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Products Highlights */}
      <section className="bg-white py-16 border-y border-zinc-200">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-20">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-primary font-bold uppercase tracking-widest text-xs bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Produtos & Ferramentas em Destaque
            </span>
            <h2 className="text-zinc-900 text-3xl md:text-4xl font-extrabold mt-3">
              Peças de Alta Procura nas Oficinas
            </h2>
            <p className="text-xs text-zinc-500 mt-2">
              Componentes para pronta entrega em Luanda com especificações técnicas completas.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.slice(0, 4).map((product) => (
              <div key={product.id} className="group bg-slate-50 rounded-2xl border border-zinc-200 p-4 flex flex-col justify-between hover:shadow-xl hover:border-primary/40 transition-all duration-300">
                <div>
                  <div className="relative aspect-square overflow-hidden rounded-xl bg-white border border-zinc-200/80 flex items-center justify-center p-6 mb-4">
                    <ImageWithFallback 
                      alt={product.name} 
                      className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500" 
                      src={product.image} 
                      category={product.category}
                      brand={product.brand}
                    />
                    {product.tag && (
                      <div className="absolute top-3 right-3 bg-primary text-white px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-md shadow-xs">
                        {product.tag}
                      </div>
                    )}
                    <Link 
                      to={`/product/${product.id}`}
                      className="absolute inset-0 z-10"
                      aria-label={product.name}
                    ></Link>
                  </div>

                  <p className="text-primary text-[10px] uppercase tracking-wider font-bold">{product.brand}</p>
                  <Link to={`/product/${product.id}`} className="hover:text-primary transition-colors">
                    <h4 className="text-zinc-900 font-bold text-sm mt-0.5 line-clamp-1">{product.name}</h4>
                  </Link>
                  <p className="text-xs text-zinc-500 line-clamp-2 mt-1">{product.description}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-200 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-zinc-400 block">Preço Un.</span>
                    <span className="text-zinc-900 font-bold text-sm">{product.price}</span>
                  </div>
                  <button 
                    onClick={() => addToCart(product)}
                    className="size-9 rounded-xl bg-primary hover:bg-primary-hover text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                    title="Adicionar ao Pedido"
                  >
                    <span className="material-symbols-outlined text-lg">add_shopping_cart</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link 
              to="/catalog"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
            >
              <span>Ver Catálogo Geral de Peças</span>
              <span className="material-symbols-outlined text-sm">grid_view</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 max-w-[1280px] mx-auto px-6 md:px-10 lg:px-20">
        <div className="text-center max-w-lg mx-auto mb-12">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Opinião dos Nossos Parceiros</span>
          <h2 className="text-zinc-900 text-3xl font-extrabold mt-2">Confiança de Oficinas & Empresas</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex text-amber-500 gap-1">
                <span className="material-symbols-outlined text-sm">star</span>
                <span className="material-symbols-outlined text-sm">star</span>
                <span className="material-symbols-outlined text-sm">star</span>
                <span className="material-symbols-outlined text-sm">star</span>
                <span className="material-symbols-outlined text-sm">star</span>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed italic">
                "Substituímos o lote de filtros e correias da nossa frota com a FixPro em Viana. Entrega super rápida com fatura proforma formal no NIF da empresa."
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center gap-3">
              <div className="size-8 rounded-full bg-blue-100 text-primary font-bold text-xs flex items-center justify-center">
                E
              </div>
              <div>
                <p className="text-xs font-bold text-zinc-900">Eng. Manuel Neto</p>
                <p className="text-[10px] text-zinc-400">Diretor de Frota - Viana, Luanda</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex text-amber-500 gap-1">
                <span className="material-symbols-outlined text-sm">star</span>
                <span className="material-symbols-outlined text-sm">star</span>
                <span className="material-symbols-outlined text-sm">star</span>
                <span className="material-symbols-outlined text-sm">star</span>
                <span className="material-symbols-outlined text-sm">star</span>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed italic">
                "Adquiri uma máquina de soldar Lincoln e rebarbadoras Bosch. Equipamentos 100% autênticos e apoio técnico de excelência na escolha dos consumíveis."
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center gap-3">
              <div className="size-8 rounded-full bg-blue-100 text-primary font-bold text-xs flex items-center justify-center">
                A
              </div>
              <div>
                <p className="text-xs font-bold text-zinc-900">António Kiala</p>
                <p className="text-[10px] text-zinc-400">Oficina Mecânica - Maianga</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-zinc-200 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex text-amber-500 gap-1">
                <span className="material-symbols-outlined text-sm">star</span>
                <span className="material-symbols-outlined text-sm">star</span>
                <span className="material-symbols-outlined text-sm">star</span>
                <span className="material-symbols-outlined text-sm">star</span>
                <span className="material-symbols-outlined text-sm">star</span>
              </div>
              <p className="text-xs text-zinc-600 leading-relaxed italic">
                "Sempre que precisamos de compressores de frio ou bombas de água para os edifícios em Talatona, consultamos primeiro a equipa técnica da FixPro."
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center gap-3">
              <div className="size-8 rounded-full bg-blue-100 text-primary font-bold text-xs flex items-center justify-center">
                J
              </div>
              <div>
                <p className="text-xs font-bold text-zinc-900">João Domingos</p>
                <p className="text-[10px] text-zinc-400">Técnico de Manutenção - Talatona</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Feed / Gallery */}
      <section className="py-16 bg-white border-t border-zinc-200">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-20">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-[1px] bg-zinc-200 flex-1"></div>
            <div className="flex items-center gap-2 text-zinc-800">
              <span className="material-symbols-outlined text-primary">build</span>
              <span className="font-bold tracking-widest uppercase text-xs">@fixpro.angola</span>
            </div>
            <div className="h-[1px] bg-zinc-200 flex-1"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {INSTAGRAM_FEED.map((url, i) => (
              <div key={i} className="aspect-square bg-cover bg-center rounded-2xl border border-zinc-200 overflow-hidden group relative cursor-pointer" style={{ backgroundImage: `url("${url}")` }}>
                <div className="absolute inset-0 bg-primary/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-2xl">visibility</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;

