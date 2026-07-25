import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const FAQS = [
  {
    q: "As peças e ferramentas da FixPro Angola são 100% originais?",
    a: "Sim. Comercializamos apenas componentes e equipamentos genuínos dos principais fabricantes (Bosch, Caterpillar, Lincoln Electric, SKF, Schneider Electric, Stanley, etc.) com garantia técnica de fábrica."
  },
  {
    q: "Como funcionam as entregas para oficinas e empresas em Luanda?",
    a: "Realizamos entregas expressas no próprio dia ou em até 24h para Viana, Cacuaco, Cazenga, Maianga, Talatona, Belas, Kilamba e nos polos industriais da província de Luanda."
  },
  {
    q: "Emitem Fatura Proforma para empresas e compras institucionais?",
    a: "Sim! Emitimos Faturas Proforma imediatas com NIF e dados bancários para aprovação interna nas empresas, além de Fatura/Recibo no momento da liquidação."
  },
  {
    q: "Enviam peças e materiais de reparação para outras províncias de Angola?",
    a: "Sim! Fazemos envios diários de carga para Benguela, Huíla, Huambo, Cabinda, Namibe, Lunda Norte e demais províncias através de operadoras de transporte e logística parceiras."
  },
  {
    q: "Quais são as formas de pagamento aceites?",
    a: "Aceitamos Multicaixa Express, Transferência Bancária para contas corporativas (BAI, BFA, BIC), TPA no ato da entrega e pronto pagamento ao balcão em Viana."
  },
  {
    q: "Como procedo se precisar de trocar uma peça por erro de especificação?",
    a: "Aceitamos trocas em até 7 dias úteis, desde que a peça permaneça na embalagem original selada de fábrica, sem marcas de montagem ou teste em circuito."
  }
];

const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-bold uppercase tracking-widest text-primary bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
          Apoio Técnico & Dúvidas Comerciais
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 mt-4 mb-3">
          Perguntas Frequentes (FAQ)
        </h1>
        <p className="text-sm text-zinc-500">
          Encontre respostas rápidas sobre fornecimento de peças, emissão de Proforma, entregas em Luanda e garantias.
        </p>
      </div>

      <div className="space-y-4 mb-16">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div 
              key={idx}
              className="bg-white rounded-2xl border border-zinc-200 overflow-hidden transition-all shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full text-left p-6 font-bold text-sm sm:text-base text-zinc-900 flex items-center justify-between gap-4 cursor-pointer hover:bg-zinc-50/80 transition-colors"
              >
                <span>{faq.q}</span>
                <span className={`material-symbols-outlined text-primary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                  expand_more
                </span>
              </button>
              {isOpen && (
                <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-zinc-600 border-t border-zinc-100 leading-relaxed animate-fadeIn">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl p-8 border border-zinc-200 text-center flex flex-col items-center justify-center gap-4">
        <div className="size-12 rounded-full bg-blue-50 text-primary flex items-center justify-center border border-blue-100">
          <span className="material-symbols-outlined text-2xl">chat</span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-zinc-900">Necessita de apoio na identificação de uma peça?</h3>
          <p className="text-xs text-zinc-500 mt-1">
            Envie a foto ou número da peça gasta para a nossa equipa técnica pelo WhatsApp.
          </p>
        </div>
        <a 
          href="https://wa.me/244923456789" 
          target="_blank" 
          rel="noreferrer"
          className="mt-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 shadow-md shadow-emerald-600/20"
        >
          <span className="material-symbols-outlined text-base">chat</span>
          Enviar Foto da Peça no WhatsApp
        </a>
      </div>
    </div>
  );
};

export default Faq;

