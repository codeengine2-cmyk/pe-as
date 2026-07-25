import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, login, register, demoLogin } = useAuth();
  const [isRegistering, setIsRegistering] = useState(false);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isRegistering) {
      if (!name || !email || !password || !phone) {
        setError('Por favor preencha todos os campos obrigatórios.');
        return;
      }
      register({ name, email, phone, address, password });
    } else {
      if (!email || !password) {
        setError('Por favor insira o seu e-mail e palavra-passe.');
        return;
      }
      login(email, password);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white border border-slate-200 w-full max-w-md rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-slate-900">
              {isRegistering ? 'Criar Conta FixPro' : 'Entrar na Sua Conta'}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {isRegistering ? 'Registe a sua empresa/oficina para cotações rápidas e compras B2B' : 'Aceda ao seu histórico de peças e pedidos de cotação'}
            </p>
          </div>
          <button 
            onClick={() => setIsAuthModalOpen(false)}
            className="p-2 text-slate-400 hover:text-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Demo Fast Login Button */}
        <div className="mb-6 p-4 rounded-2xl bg-blue-50/80 border border-blue-200 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">stars</span>
              Acesso Rápido B2B
            </span>
            <span className="text-[10px] text-slate-400">1-Clique</span>
          </div>
          <p className="text-xs text-slate-600">
            Entre instantaneamente para testar o fluxo de compras de peças e histórico.
          </p>
          <button 
            type="button"
            onClick={demoLogin}
            className="mt-1 w-full bg-primary hover:bg-primary-dark text-white py-2.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md shadow-primary/20 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">badge</span>
            Entrar como Eng. Manuel (Oficina AutoPro)
          </button>
        </div>

        <div className="relative my-4 flex items-center">
          <div className="flex-grow border-t border-slate-200"></div>
          <span className="shrink mx-4 text-[10px] text-slate-400 uppercase tracking-widest font-bold">Ou formulário tradicional</span>
          <div className="flex-grow border-t border-slate-200"></div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">error</span>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegistering && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Nome do Responsável / Empresa *
              </label>
              <input 
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Oficina AutoPro / Eng. Manuel"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              E-mail *
            </label>
            <input 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu.email@empresa.ao"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          {isRegistering && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Telefone / WhatsApp *
              </label>
              <input 
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+244 923 000 000"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          )}

          {isRegistering && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Endereço da Oficina / Sede (Luanda)
              </label>
              <input 
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Ex: Polo Industrial de Viana, Rua B, N.º 42"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Palavra-passe *
            </label>
            <input 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-primary hover:bg-primary-dark text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-primary/20 cursor-pointer mt-2"
          >
            {isRegistering ? 'Confirmar Registo' : 'Entrar na Conta'}
          </button>
        </form>

        <div className="mt-6 text-center border-t border-slate-100 pt-4">
          <button 
            type="button"
            onClick={() => {
              setIsRegistering(!isRegistering);
              setError('');
            }}
            className="text-xs text-slate-500 hover:text-primary transition-colors underline cursor-pointer"
          >
            {isRegistering ? 'Já tem uma conta? Iniciar sessão' : 'Ainda não tem conta? Criar cadastro'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;

