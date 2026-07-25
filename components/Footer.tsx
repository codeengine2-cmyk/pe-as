import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-zinc-200 pt-16 pb-12 mt-20 text-zinc-700">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
        
        {/* Brand Column */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-2.5 text-zinc-900">
            <div className="size-8 bg-primary text-white rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">build</span>
            </div>
            <h2 className="text-zinc-900 text-xl font-bold uppercase tracking-tight">FixPro</h2>
          </div>
          <p className="text-zinc-500 text-xs leading-relaxed">
            A FixPro Angola é o distribuidor especializado em peças de reposição, ferramentas industriais, componentes elétricos, hidráulicos e materiais de reparação em Luanda para oficinas, empresas e técnicos.
          </p>
          <div className="flex gap-3 pt-2">
            <a href="https://wa.me/244923100200" target="_blank" rel="noreferrer" className="size-9 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-xs">
              <span className="material-symbols-outlined text-lg">chat</span>
            </a>
            <a href="#" className="size-9 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-xs">
              <span className="material-symbols-outlined text-lg">call</span>
            </a>
            <a href="#" className="size-9 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-xs">
              <span className="material-symbols-outlined text-lg">location_on</span>
            </a>
          </div>
        </div>

        {/* Navigation Column */}
        <div>
          <h4 className="text-zinc-900 font-bold mb-5 text-xs uppercase tracking-widest border-b border-blue-100 pb-2">Catálogo & Navegação</h4>
          <ul className="flex flex-col gap-3 text-xs">
            <li><Link to="/" className="text-zinc-600 hover:text-primary transition-colors">Página Inicial</Link></li>
            <li><Link to="/catalog" className="text-zinc-600 hover:text-primary transition-colors">Catálogo de Peças</Link></li>
            <li><Link to="/checkout" className="text-primary font-bold hover:underline transition-colors">Tela de Pedido & Checkout</Link></li>
            <li><Link to="/about" className="text-zinc-600 hover:text-primary transition-colors">Sobre a FixPro Angola</Link></li>
            <li><Link to="/faq" className="text-zinc-600 hover:text-primary transition-colors">Perguntas Frequentes (FAQ)</Link></li>
            <li><Link to="/profile" className="text-zinc-600 hover:text-primary transition-colors">Área da Empresa / Pedidos</Link></li>
            <li><Link to="/contacts" className="text-zinc-600 hover:text-primary transition-colors">Pedir Cotação Fatura Proforma</Link></li>
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="text-zinc-900 font-bold mb-5 text-xs uppercase tracking-widest border-b border-blue-100 pb-2">Atendimento & Armazém</h4>
          <ul className="flex flex-col gap-3.5 text-xs">
            <li className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-primary text-lg">location_on</span>
              <span className="text-zinc-600">Zona Industrial de Viana, Km 25<br />Viana / Maianga, Luanda, Angola</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-primary text-lg">call</span>
              <span className="text-zinc-600 font-bold">+244 923 100 200 / 912 300 400</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-primary text-lg">mail</span>
              <span className="text-zinc-600">vendas@fixpro.ao</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-primary text-lg">schedule</span>
              <span className="text-zinc-600">Seg - Sáb: 08h00 às 18h00</span>
            </li>
          </ul>
        </div>

        {/* Delivery badges & payments */}
        <div className="flex flex-col gap-4">
          <h4 className="text-zinc-900 font-bold mb-2 text-xs uppercase tracking-widest border-b border-blue-100 pb-2">Serviço Técnico B2B & B2C</h4>
          <div className="bg-blue-50/70 p-4 rounded-2xl border border-blue-100 space-y-2">
            <p className="text-xs font-bold text-zinc-900 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-emerald-600 text-base">verified</span>
              Emissão de Fatura Proforma NIF
            </p>
            <p className="text-[11px] text-zinc-600">
              Fornecemos cotações formais para empresas, oficinas e particulares. Entregas em Luanda e despacho para todas as províncias.
            </p>
          </div>
          <div className="flex items-center gap-2 pt-2 text-[10px] text-zinc-400 uppercase tracking-widest font-bold">
            <span className="material-symbols-outlined text-sm">shield</span>
            Garantia de Qualidade & Origem
          </div>
        </div>

      </div>

      <div className="max-w-[1280px] mx-auto px-6 md:px-10 lg:px-20 flex flex-col md:flex-row justify-between items-center border-t border-zinc-200 pt-8 text-xs text-zinc-500">
        <p>© 2026 FixPro Angola - Peças & Materiais de Reparação. Luanda, Angola.</p>
        <div className="flex gap-6 mt-4 md:mt-0 font-medium">
          <Link to="/faq" className="hover:text-primary transition-colors">Termos & Garantias</Link>
          <Link to="/about" className="hover:text-primary transition-colors">Sobre Nós</Link>
          <Link to="/contacts" className="hover:text-primary transition-colors">Suporte Técnico</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
