import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Profile: React.FC = () => {
  const { user, logout, setIsAuthModalOpen, demoLogin } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('fixpro_orders') || localStorage.getItem('rouge_orders');
      if (stored) {
        setOrders(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  return (
    <div className="bg-[#f8fafc] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Header Title */}
        <div>
          <span className="text-primary font-bold text-xs uppercase tracking-widest">Área de Clientes & Empresas</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">Minha Conta & Encomendas de Peças</h1>
        </div>

        {!user ? (
          <div className="bg-white rounded-3xl p-10 border border-slate-200/80 shadow-sm text-center max-w-lg mx-auto space-y-6">
            <div className="size-16 bg-blue-50 text-primary rounded-full flex items-center justify-center mx-auto border border-blue-100">
              <span className="material-symbols-outlined text-3xl">badge</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Sessão não iniciada</h2>
              <p className="text-slate-500 text-xs mt-1">
                Inicie sessão para gerir os dados da sua empresa/oficina e acompanhar o histórico de cotações e encomendas.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <button 
                onClick={() => setIsAuthModalOpen(true)}
                className="w-full bg-primary hover:bg-primary-dark text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/20 transition-all"
              >
                Entrar na Minha Conta
              </button>

              <button 
                onClick={demoLogin}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all"
              >
                Entrar no Modo Apresentação B2B (Eng. Manuel - Oficina AutoPro)
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: User Profile Card */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-6">
                <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
                  <div className="size-16 rounded-full bg-primary text-white font-bold text-xl flex items-center justify-center shadow-lg shadow-primary/20">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <span className="bg-blue-100 text-primary font-bold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-blue-200">
                      Cliente B2B / Oficina
                    </span>
                    <h3 className="font-bold text-slate-900 text-base truncate mt-1">{user.name}</h3>
                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                  </div>
                </div>

                <div className="space-y-3 text-xs text-slate-600">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-base">call</span>
                    <span>{user.phone || '+244 923 000 000'}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-base">location_on</span>
                    <span>{user.address || 'Polo Industrial, Viana - Luanda'}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <button 
                    onClick={logout}
                    className="w-full bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold text-xs py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-sm">logout</span>
                    Terminar Sessão
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Order History */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <h3 className="text-xl font-bold text-slate-900">Histórico de Pedidos de Peças</h3>
                  <span className="text-xs text-slate-500 font-medium">Total: {orders.length}</span>
                </div>

                {orders.length === 0 ? (
                  <div className="text-center py-10 space-y-3">
                    <span className="material-symbols-outlined text-4xl text-slate-300">inventory_2</span>
                    <p className="text-slate-600 text-sm font-medium">Ainda não tem pedidos registados.</p>
                    <p className="text-xs text-slate-400">Ao realizar uma encomenda no checkout, as cotações e pedidos de peças aparecerão aqui.</p>
                    <Link 
                      to="/catalog"
                      className="inline-block mt-2 bg-primary text-white text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-xl shadow-md shadow-primary/20 hover:bg-primary-dark transition-all"
                    >
                      Ver Catálogo de Peças
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((ord: any, idx: number) => (
                      <div key={idx} className="bg-slate-50 rounded-xl p-5 border border-slate-200/80 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
                          <div>
                            <span className="font-mono font-bold text-primary text-sm">{ord.code}</span>
                            <span className="text-xs text-slate-400 block">{ord.date}</span>
                          </div>
                          <span className="bg-amber-100 text-amber-800 font-bold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider">
                            {ord.status || 'Enviado para WhatsApp'}
                          </span>
                        </div>

                        <div className="space-y-1.5 text-xs text-slate-700">
                          <p className="font-bold text-slate-900">Peças & Componentes:</p>
                          {ord.items && ord.items.map((it: any, i: number) => (
                            <div key={i} className="flex justify-between text-slate-600">
                              <span>{it.quantity}x {it.name} ({it.brand})</span>
                              <span className="font-medium text-slate-800">{it.price}</span>
                            </div>
                          ))}
                        </div>

                        <div className="pt-2 border-t border-slate-200 flex justify-between items-center text-xs">
                          <span className="text-slate-500">Entrega/Local: {ord.deliveryAddress || 'Luanda'}</span>
                          <span className="font-bold text-slate-900 text-sm">Total: {ord.total}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default Profile;

