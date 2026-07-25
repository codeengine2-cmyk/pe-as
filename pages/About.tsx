import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div className="bg-[#f8fafc] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Hero story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-primary font-bold text-xs uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Fornecedor de Referência em Luanda
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
              A Solução Completa em Peças & Materiais de Reparação
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              A <strong className="text-primary">FixPro Angola</strong> é especialista no fornecimento de peças de reposição, componentes elétricos, sistemas hidráulicos, ferramentas profissionais e materiais de reparação e manutenção para empresas, oficinas mecânicas e técnicos independentes.
            </p>
            <p className="text-slate-600 text-base leading-relaxed">
              Trabalhamos com marcas de topo global — como Bosch, Lincoln Electric, Schneider Electric, SKF, Caterpillar e Stanley —, assegurando a máxima durabilidade dos seus equipamentos, cotações B2B céleres com emissão de Fatura Proforma e entregas urgentes na grande Luanda e províncias.
            </p>

            <div className="pt-4 grid grid-cols-3 gap-6 border-t border-slate-200">
              <div>
                <p className="text-3xl font-extrabold text-primary">100%</p>
                <p className="text-xs text-slate-500 font-bold mt-1">Peças Originais</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-primary">Pronta</p>
                <p className="text-xs text-slate-500 font-bold mt-1">Entrega em Luanda</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-primary">+2.500</p>
                <p className="text-xs text-slate-500 font-bold mt-1">Empresas & Oficinas</p>
              </div>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] sm:aspect-[4/5] border border-slate-200">
            <img 
              src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80" 
              alt="Armazém de Peças FixPro Angola" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent flex items-end p-8">
              <div className="text-white">
                <p className="text-2xl font-bold">Armazém & Balcão Técnico Viana</p>
                <p className="text-xs text-slate-300 mt-1 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm text-amber-400">location_on</span>
                  Estrada Direita de Viana, Polo Industrial - Luanda, Angola
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Brand values cards */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-primary font-bold text-xs uppercase tracking-widest">Compromisso FixPro</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-1">Por que a sua empresa deve escolher a FixPro?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 space-y-3">
              <div className="size-12 rounded-xl bg-blue-50 text-primary flex items-center justify-center border border-blue-100">
                <span className="material-symbols-outlined text-2xl">verified</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Qualidade & Garantia Técnica</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Todas as peças e ferramentas são provenientes de fabricantes certificados, com controlo de qualidade e garantia de compatibilidade mecânica e elétrica.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 space-y-3">
              <div className="size-12 rounded-xl bg-blue-50 text-primary flex items-center justify-center border border-blue-100">
                <span className="material-symbols-outlined text-2xl">local_shipping</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Entrega Rápida nas Oficinas</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Frota própria de distribuição expresso para entregar os seus componentes em Viana, Cazenga, Cacuaco, Talatona, Maianga ou nos centros operacionais.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 space-y-3">
              <div className="size-12 rounded-xl bg-blue-50 text-primary flex items-center justify-center border border-blue-100">
                <span className="material-symbols-outlined text-2xl">receipt_long</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Fatura Proforma & Apoio B2B</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Atendimento empresarial ágil via WhatsApp ou e-mail, fornecendo Faturas Proforma imediatas com NIF para processos de aprovação e contabilidade.
              </p>
            </div>
          </div>
        </div>

        {/* Technical Guides Section */}
        <div className="space-y-8">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-primary font-bold text-xs uppercase tracking-widest">Artigos & Guias Técnicos</span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-1">Dicas de Manutenção Industrial</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <article className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm group">
              <div className="aspect-video overflow-hidden bg-slate-100">
                <img 
                  src="https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80" 
                  alt="Manutenção Preventiva Automotiva" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="p-6 space-y-2">
                <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Mecânica & Motores</span>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">
                  Intervalos recomendados para substituição de filtros e correias
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2">
                  Proteja os motores da sua frota do pó e calor extremo aumentando a vida útil dos componentes de admissão e lubrificação.
                </p>
              </div>
            </article>

            <article className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm group">
              <div className="aspect-video overflow-hidden bg-slate-100">
                <img 
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80" 
                  alt="Componentes Elétricos" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="p-6 space-y-2">
                <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Eletricidade Industrial</span>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">
                  Dimensionamento correto de disjuntores e contactores em quadros
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2">
                  Como evitar sobrecargas e garantir a segurança elétrica de instalações comerciais e instalações fabris.
                </p>
              </div>
            </article>

            <article className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm group">
              <div className="aspect-video overflow-hidden bg-slate-100">
                <img 
                  src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80" 
                  alt="Ferramentas de Precisão" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="p-6 space-y-2">
                <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Ferramentas Professionais</span>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">
                  Cuidados fundamentais com máquinas de soldar e esmeriladoras
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2">
                  Práticas essenciais de limpeza, inspeção de cabos e substituição de escovas de carvão para rendimento contínuo.
                </p>
              </div>
            </article>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;

