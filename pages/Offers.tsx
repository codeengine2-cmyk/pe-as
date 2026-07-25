import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from '../components/ImageWithFallback';

const Offers: React.FC = () => {
  const { addToCart } = useCart();

  // Filter promo products or tagged ones
  const promoProducts = PRODUCTS.filter(p => p.originalPrice || p.tag === 'PROMOÇÃO' || p.tag === 'MAIS VENDIDO');

  return (
    <div className="bg-[#f8fafc] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Banner Section */}
        <div className="relative rounded-3xl overflow-hidden bg-slate-900 text-white p-8 sm:p-16 shadow-2xl border border-slate-200">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80")' }}
          ></div>

          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="bg-primary text-white font-bold text-xs uppercase px-4 py-1.5 rounded-full tracking-widest inline-block shadow-lg shadow-primary/30">
              Campanha de Aprovisionamento Luanda
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              Descontos em Peças, Ferramentas & Equipamentos
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Equipe a sua oficina ou empresa com componentes de alta durabilidade e preços especiais de lançamento. Stock disponível em Luanda para pronta entrega.
            </p>
            
            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 flex items-center gap-2 text-xs">
                <span className="material-symbols-outlined text-primary text-base">local_shipping</span>
                <span>Entrega Expresso Luanda</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 flex items-center gap-2 text-xs">
                <span className="material-symbols-outlined text-primary text-base">verified</span>
                <span>Garantia de Fábrica 100% Original</span>
              </div>
            </div>
          </div>
        </div>

        {/* Coupons section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-blue-200 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Cupão Novo Cliente</span>
              <h3 className="text-xl font-bold text-slate-900 mt-1">FIXPRO10</h3>
              <p className="text-xs text-slate-500 mt-1">10% OFF na primeira compra de peças</p>
            </div>
            <button 
              onClick={() => navigator.clipboard.writeText('FIXPRO10')}
              className="px-3 py-2 bg-blue-50 text-primary font-bold text-xs rounded-xl hover:bg-primary hover:text-white transition-colors border border-blue-100"
            >
              Copiar
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-blue-200 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Lotes B2B</span>
              <h3 className="text-xl font-bold text-slate-900 mt-1">B2BSUPPLY</h3>
              <p className="text-xs text-slate-500 mt-1">Desconto especial para frotas e oficinas</p>
            </div>
            <button 
              onClick={() => navigator.clipboard.writeText('B2BSUPPLY')}
              className="px-3 py-2 bg-blue-50 text-primary font-bold text-xs rounded-xl hover:bg-primary hover:text-white transition-colors border border-blue-100"
            >
              Copiar
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-blue-200 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Frete Expresso</span>
              <h3 className="text-xl font-bold text-slate-900 mt-1">FRETEEXPRESS</h3>
              <p className="text-xs text-slate-500 mt-1">Entrega grátis no mesmo dia em Luanda</p>
            </div>
            <button 
              onClick={() => navigator.clipboard.writeText('FRETEEXPRESS')}
              className="px-3 py-2 bg-blue-50 text-primary font-bold text-xs rounded-xl hover:bg-primary hover:text-white transition-colors border border-blue-100"
            >
              Copiar
            </button>
          </div>
        </div>

        {/* Promo Products Grid */}
        <div className="space-y-6">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-primary font-bold text-xs uppercase tracking-widest">Aproveite Já</span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-1">Oportunidades & Promoções de Peças</h2>
            </div>
            <Link to="/catalog" className="text-xs font-bold text-primary hover:underline">Ver todo o catálogo →</Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {promoProducts.map((p) => (
              <div key={p.id} className="group bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-xl hover:border-primary/20 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-square rounded-xl bg-slate-50 mb-4 flex items-center justify-center p-6 border border-slate-100 overflow-hidden">
                    <ImageWithFallback src={p.image} alt={p.name} className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500" category={p.category} brand={p.brand} />
                    {p.tag && (
                      <span className="absolute top-3 left-3 bg-primary text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                        {p.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] font-bold uppercase text-primary tracking-widest">{p.brand}</p>
                  <Link to={`/product/${p.id}`} className="font-bold text-slate-900 text-sm hover:text-primary transition-colors block mt-1 line-clamp-1">
                    {p.name}
                  </Link>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-base font-bold text-primary block">{p.price}</span>
                    {p.originalPrice && (
                      <span className="text-xs text-slate-400 line-through">{p.originalPrice}</span>
                    )}
                  </div>

                  <button 
                    onClick={() => addToCart(p)}
                    className="bg-primary hover:bg-primary-dark text-white px-3 py-2 rounded-xl text-xs font-bold transition-all shadow-md shadow-primary/20 flex items-center gap-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                    Adicionar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Offers;

