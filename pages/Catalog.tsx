import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from '../components/ImageWithFallback';

const Catalog: React.FC = () => {
  const [searchParams] = useSearchParams();
  const searchFromUrl = searchParams.get('search') || '';
  const categoryFromUrl = searchParams.get('category') || '';

  const [selectedCategories, setSelectedCategories] = useState<string[]>(categoryFromUrl ? [categoryFromUrl] : []);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [sortOption, setSortOption] = useState('featured');
  const [searchQuery, setSearchQuery] = useState(searchFromUrl);

  const { addToCart } = useCart();

  useEffect(() => {
    if (searchFromUrl) setSearchQuery(searchFromUrl);
    if (categoryFromUrl) setSelectedCategories([categoryFromUrl]);
  }, [searchFromUrl, categoryFromUrl]);

  // Derive unique brands
  const availableBrands = useMemo(() => Array.from(new Set(PRODUCTS.map(p => p.brand))).sort(), []);
  
  // Filtering Logic
  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }

    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }

    if (selectedBrands.length > 0) {
      result = result.filter(p => selectedBrands.includes(p.brand));
    }

    // Sorting Logic
    return [...result].sort((a, b) => {
      if (sortOption === 'price-asc') {
        const priceA = parseInt(a.price.replace(/\D/g, ''));
        const priceB = parseInt(b.price.replace(/\D/g, ''));
        return priceA - priceB;
      }
      if (sortOption === 'price-desc') {
        const priceA = parseInt(a.price.replace(/\D/g, ''));
        const priceB = parseInt(b.price.replace(/\D/g, ''));
        return priceB - priceA;
      }
      return 0; // default / featured
    });
  }, [selectedCategories, selectedBrands, sortOption, searchQuery]);

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF8F8]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 mb-8 text-xs text-zinc-500">
          <Link to="/" className="hover:text-primary transition-colors">Início</Link>
          <span className="material-symbols-outlined text-xs">chevron_right</span>
          <span className="text-zinc-900 font-bold">Catálogo de Peças, Ferramentas & Materiais de Reparação</span>
        </nav>
        
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-72 shrink-0 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-xs">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-zinc-100">
                <h3 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-xl">filter_list</span>
                  Filtros Técnicos
                </h3>
                {(selectedCategories.length > 0 || selectedBrands.length > 0 || searchQuery) && (
                  <button 
                    onClick={() => { setSelectedCategories([]); setSelectedBrands([]); setSearchQuery(''); }}
                    className="text-xs text-primary font-bold hover:underline"
                  >
                    Limpar
                  </button>
                )}
              </div>
              
              {/* Search in Catalog */}
              <div className="mb-6">
                <label className="block text-[11px] font-bold uppercase tracking-widest text-zinc-500 mb-2">
                  Procurar por Código / Peça
                </label>
                <div className="relative">
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Ex: Bosch, Filtro, Disjuntor..."
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl pl-3.5 pr-8 py-2 text-xs text-zinc-900 focus:outline-none focus:border-primary transition-all"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="absolute right-2.5 top-2.5 text-zinc-400 hover:text-zinc-700">
                      <span className="material-symbols-outlined text-sm">close</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-6">
                {/* Category Filter */}
                <section>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">Categorias</h4>
                  <div className="space-y-2">
                    {[
                      'Peças Automotivas & Motores',
                      'Ferramentas & Equipamentos',
                      'Componentes Elétricos',
                      'Hidráulica & Canalização',
                      'Parafusaria & Fixação',
                      'Peças de Eletrodomésticos'
                    ].map((cat, i) => (
                      <label key={i} className="flex items-center gap-3 cursor-pointer group hover:bg-blue-50/50 p-1.5 rounded-lg transition-colors">
                        <input 
                          type="checkbox" 
                          checked={selectedCategories.includes(cat)}
                          onChange={() => toggleCategory(cat)}
                          className="w-4 h-4 rounded border-zinc-300 text-primary focus:ring-primary accent-primary" 
                        />
                        <span className={`text-xs font-medium transition-colors ${selectedCategories.includes(cat) ? 'text-primary font-bold' : 'text-zinc-700 group-hover:text-primary'}`}>
                          {cat}
                        </span>
                      </label>
                    ))}
                  </div>
                </section>

                {/* Brands Filter */}
                <section>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">Marcas & Fabricantes</h4>
                  <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1 custom-scrollbar">
                    {availableBrands.map((brand, i) => (
                      <label key={i} className="flex items-center justify-between group cursor-pointer hover:bg-blue-50/50 p-1.5 rounded-lg transition-colors">
                        <div className="flex items-center gap-2.5">
                          <input 
                            type="checkbox" 
                            checked={selectedBrands.includes(brand)}
                            onChange={() => toggleBrand(brand)}
                            className="w-4 h-4 rounded border-zinc-300 text-primary focus:ring-primary accent-primary" 
                          />
                          <span className={`text-xs font-medium ${selectedBrands.includes(brand) ? 'text-primary font-bold' : 'text-zinc-700'}`}>{brand}</span>
                        </div>
                        <span className="text-[10px] text-zinc-400 font-bold">
                          {PRODUCTS.filter(p => p.brand === brand).length}
                        </span>
                      </label>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="bg-white p-4 rounded-2xl border border-zinc-200 shadow-xs flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
              <p className="text-xs text-zinc-600">
                A mostrar <span className="font-bold text-zinc-900">{filteredProducts.length}</span> componentes e peças em Luanda
              </p>
              
              <div className="flex items-center gap-3">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Ordenar por:</label>
                <select 
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="bg-zinc-50 border border-zinc-200 text-xs font-bold text-zinc-800 rounded-xl px-3 py-1.5 focus:outline-none focus:border-primary cursor-pointer"
                >
                  <option value="featured">Mais Procurados</option>
                  <option value="price-asc">Preço: Menor ao Maior</option>
                  <option value="price-desc">Preço: Maior ao Menor</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-zinc-200 shadow-xs flex flex-col items-center justify-center">
                <span className="material-symbols-outlined text-5xl text-zinc-300 mb-3">build_circle</span>
                <h3 className="text-lg font-bold text-zinc-900 mb-1">Nenhuma peça ou ferramenta encontrada</h3>
                <p className="text-xs text-zinc-500 mb-6 max-w-sm">Tente limpar a pesquisa ou contacte o nosso balcão para verificar o stock físico no armazém em Viana.</p>
                <button 
                  onClick={() => { setSelectedCategories([]); setSelectedBrands([]); setSearchQuery(''); }}
                  className="px-6 py-2.5 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-primary-hover transition-colors"
                >
                  Ver Todas as Peças
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="group bg-white rounded-2xl border border-zinc-200 p-4 flex flex-col justify-between hover:shadow-xl hover:border-rose-200 transition-all duration-300">
                    <div>
                      <div className="relative aspect-square overflow-hidden rounded-xl bg-zinc-50 border border-zinc-200/80 flex items-center justify-center p-6 mb-4">
                        <ImageWithFallback 
                          src={product.image} 
                          alt={product.name} 
                          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500" 
                          category={product.category}
                          brand={product.brand}
                        />
                        {product.tag && (
                          <div className="absolute top-3 right-3 bg-primary text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md">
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

                    <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-zinc-400 uppercase font-bold block">Preço</span>
                        <span className="text-zinc-900 font-bold text-sm">{product.price}</span>
                      </div>
                      <button 
                        onClick={() => addToCart(product)}
                        className="px-3.5 py-2 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-base">add_shopping_cart</span>
                        <span>Adicionar</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Catalog;
