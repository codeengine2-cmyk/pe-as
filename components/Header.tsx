import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { totalItems, setIsCartOpen } = useCart();
  const { user, setIsAuthModalOpen, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur-md px-4 sm:px-6 md:px-10 lg:px-20 py-3 shadow-xs">
      <div className="flex items-center justify-between whitespace-nowrap max-w-[1280px] mx-auto">
        
        {/* Brand Logo & Navigation Links */}
        <div className="flex items-center gap-8 lg:gap-12">
          <Link to="/" className="flex items-center gap-2.5 text-zinc-900 group cursor-pointer hover:opacity-80 transition-opacity">
            <div className="size-9 bg-primary text-white rounded-xl flex items-center justify-center shadow-md shadow-primary/20">
              <span className="material-symbols-outlined text-xl">build</span>
            </div>
            <div className="flex flex-col">
              <span className="text-zinc-900 text-xl font-bold tracking-tight uppercase leading-none">FixPro</span>
              <span className="text-[9px] text-primary uppercase font-bold tracking-widest leading-tight">Peças & Reparação Luanda</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className={`text-xs uppercase font-bold tracking-wider transition-colors ${isActive('/') ? 'text-primary' : 'text-zinc-600 hover:text-primary'}`}>
              Início
            </Link>
            <Link to="/catalog" className={`text-xs uppercase font-bold tracking-wider transition-colors ${isActive('/catalog') ? 'text-primary' : 'text-zinc-600 hover:text-primary'}`}>
              Catálogo de Peças
            </Link>
            <Link to="/about" className={`text-xs uppercase font-bold tracking-wider transition-colors ${isActive('/about') ? 'text-primary' : 'text-zinc-600 hover:text-primary'}`}>
              Sobre Nós
            </Link>
            <Link to="/faq" className={`text-xs uppercase font-bold tracking-wider transition-colors ${isActive('/faq') ? 'text-primary' : 'text-zinc-600 hover:text-primary'}`}>
              FAQ
            </Link>
            <Link to="/contacts" className={`text-xs uppercase font-bold tracking-wider transition-colors ${isActive('/contacts') ? 'text-primary' : 'text-zinc-600 hover:text-primary'}`}>
              Contactos
            </Link>
          </nav>
        </div>

        {/* Right Section: Search + User + Cart */}
        <div className="flex flex-1 justify-end gap-3 sm:gap-4 items-center">
          
          <form onSubmit={handleSearch} className="hidden lg:flex items-center min-w-44 h-9 max-w-64">
            <div className="flex w-full flex-1 items-stretch rounded-xl h-full overflow-hidden bg-zinc-100 border border-zinc-200 focus-within:border-primary focus-within:bg-white transition-all">
              <div className="text-zinc-400 flex items-center justify-center pl-3">
                <span className="material-symbols-outlined text-[18px]">search</span>
              </div>
              <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex w-full border-none bg-transparent focus:ring-0 text-zinc-800 text-xs placeholder:text-zinc-400 px-2.5 h-full outline-none" 
                placeholder="Procurar peça, ref. ou marca..." 
              />
            </div>
          </form>

          <div className="flex gap-2.5 items-center">
            
            {/* Direct Checkout Link */}
            <Link 
              to="/checkout"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-200 bg-rose-50/60 hover:bg-rose-100 text-primary text-xs font-bold transition-all"
            >
              <span className="material-symbols-outlined text-base">shopping_cart_checkout</span>
              <span>Checkout</span>
            </Link>

            {/* Auth status & User menu */}
            {user ? (
              <div className="relative">
                <button 
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 bg-zinc-100 hover:bg-zinc-200 border border-zinc-200 rounded-xl px-3 py-1.5 transition-all text-xs text-zinc-900"
                >
                  <div className="size-6 rounded-full bg-primary flex items-center justify-center text-white font-bold text-[10px]">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="max-w-[90px] truncate font-bold text-xs">{user.name.split(' ')[0]}</span>
                  <span className="material-symbols-outlined text-xs text-zinc-400">arrow_drop_down</span>
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-zinc-200 rounded-2xl p-2 shadow-xl z-50 animate-fadeIn">
                    <div className="px-3 py-2 border-b border-zinc-100 mb-1">
                      <p className="text-xs font-bold text-zinc-900 truncate">{user.name}</p>
                      <p className="text-[10px] text-zinc-500 truncate">{user.email}</p>
                    </div>
                    <div className="text-xs text-zinc-700 space-y-1">
                      <Link 
                        to="/profile"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="w-full text-left px-3 py-2 rounded-xl hover:bg-zinc-100 flex items-center gap-2 font-medium"
                      >
                        <span className="material-symbols-outlined text-base text-primary">person</span>
                        Meu Perfil & Pedidos
                      </Link>
                      <Link 
                        to="/checkout"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="w-full text-left px-3 py-2 rounded-xl hover:bg-zinc-100 flex items-center gap-2 font-medium"
                      >
                        <span className="material-symbols-outlined text-base text-primary">shopping_cart_checkout</span>
                        Finalizar Compra
                      </Link>
                      <button 
                        onClick={() => {
                          logout();
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl hover:bg-red-50 text-red-600 flex items-center gap-2 font-medium"
                      >
                        <span className="material-symbols-outlined text-base">logout</span>
                        Sair da Conta
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button 
                onClick={() => setIsAuthModalOpen(true)}
                className="flex items-center justify-center rounded-xl h-9 px-4 bg-primary text-white text-xs font-bold uppercase tracking-wider hover:bg-primary-hover transition-all shadow-md shadow-primary/20"
              >
                Entrar
              </button>
            )}

            {/* Cart Drawer Trigger */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="p-2 text-zinc-700 hover:text-primary transition-all relative group cursor-pointer"
              title="Ver Sacola"
            >
              <span className="material-symbols-outlined group-hover:scale-105 transition-transform">shopping_bag</span>
              {totalItems > 0 && (
                <span className="absolute top-0.5 right-0.5 size-4 bg-primary text-white rounded-full text-[10px] font-bold flex items-center justify-center shadow-xs">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button 
              className="md:hidden p-2 text-zinc-700 hover:text-primary transition-colors cursor-pointer"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="material-symbols-outlined">menu</span>
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-zinc-200 py-5 px-6 flex flex-col gap-4 animate-fadeIn shadow-2xl z-50">
          <Link to="/" className="text-zinc-800 hover:text-primary text-base font-bold" onClick={() => setIsMobileMenuOpen(false)}>Início</Link>
          <Link to="/catalog" className="text-zinc-800 hover:text-primary text-base font-bold" onClick={() => setIsMobileMenuOpen(false)}>Catálogo de Produtos</Link>
          <Link to="/checkout" className="text-primary hover:text-primary-hover text-base font-bold flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
            <span className="material-symbols-outlined">shopping_cart_checkout</span>
            Checkout / Tela de Pagamento
          </Link>
          <Link to="/about" className="text-zinc-800 hover:text-primary text-base font-bold" onClick={() => setIsMobileMenuOpen(false)}>Sobre Nós</Link>
          <Link to="/faq" className="text-zinc-800 hover:text-primary text-base font-bold" onClick={() => setIsMobileMenuOpen(false)}>FAQ / Dúvidas</Link>
          <Link to="/contacts" className="text-zinc-800 hover:text-primary text-base font-bold" onClick={() => setIsMobileMenuOpen(false)}>Contactos</Link>
          
          <div className="pt-3 border-t border-zinc-100 flex flex-col gap-2">
            {!user ? (
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsAuthModalOpen(true);
                }}
                className="w-full py-3 bg-primary text-white rounded-xl text-xs font-bold uppercase tracking-wider text-center"
              >
                Entrar / Cadastrar
              </button>
            ) : (
              <div className="flex flex-col gap-2">
                <Link 
                  to="/profile" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-2.5 px-3 bg-zinc-100 text-zinc-900 rounded-xl text-xs font-bold text-center"
                >
                  Ver Meu Perfil ({user.name.split(' ')[0]})
                </Link>
                <button 
                  onClick={() => {
                    logout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="py-2.5 px-3 text-red-600 text-xs font-bold text-center"
                >
                  Terminar Sessão
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
