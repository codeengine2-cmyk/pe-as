import React, { useState } from 'react';

const Contacts: React.FC = () => {
  const [sentNotice, setSentNotice] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) {
      alert('Por favor preencha o seu nome e mensagem.');
      return;
    }
    setSentNotice(true);
    setTimeout(() => {
      setSentNotice(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Header Banner */}
      <section className="w-full bg-white border-b border-zinc-200 py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-primary bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100">
            Atendimento Técnico & Comercial FixPro
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 mt-4 mb-3">
            Apoio ao Cliente, Vendas B2B & Orçamentos
          </h1>
          <p className="text-xs text-zinc-600 leading-relaxed">
            Estamos ao dispor da sua oficina e empresa em Luanda para apoio na escolha de peças, ferramentas e emissão de Fatura Proforma.
          </p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Contact Form */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-zinc-200 shadow-xs">
          <div className="mb-6 pb-4 border-b border-zinc-100">
            <h3 className="text-2xl font-bold text-zinc-900">Solicitar Cotação / Contacto</h3>
            <p className="text-xs text-zinc-500 mt-1">Responderemos à sua solicitação em até 2 horas úteis.</p>
          </div>

          {sentNotice && (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">check_circle</span>
              Solicitação enviada com sucesso! O nosso balcão comercial entrará em contacto em breve.
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1">Nome / Empresa *</label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Oficina AutoPro / Eng. Manuel" 
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-2.5 text-xs text-zinc-900 focus:outline-none focus:border-primary focus:bg-white transition-all" 
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1">E-mail</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="empresa@exemplo.ao" 
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-2.5 text-xs text-zinc-900 focus:outline-none focus:border-primary focus:bg-white transition-all" 
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1">Assunto / Tipo de Pedido</label>
              <select className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-2.5 text-xs text-zinc-900 focus:outline-none focus:border-primary focus:bg-white transition-all">
                <option>Cotação de Peças e Fatura Proforma</option>
                <option>Consulta de Compatibilidade Técnica</option>
                <option>Disponibilidade e Entregas Urgentes</option>
                <option>Aprovisionamento Corporativo B2B</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1">Mensagem / Lista de Peças *</label>
              <textarea 
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Descreva as peças, números de série ou ferramentas de que necessita..." 
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-2.5 text-xs text-zinc-900 focus:outline-none focus:border-primary focus:bg-white transition-all resize-none"
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="w-full bg-primary hover:bg-primary-hover text-white font-bold text-xs uppercase tracking-widest py-3.5 rounded-xl transition-all shadow-md shadow-primary/20 cursor-pointer"
            >
              Enviar Pedido de Cotação
            </button>
          </form>
        </div>

        {/* Info Side */}
        <div className="space-y-6">
          {/* WhatsApp Fast Card */}
          <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-200/80">
            <div className="flex items-center gap-3 mb-3">
              <div className="size-10 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                <span className="material-symbols-outlined text-xl">chat</span>
              </div>
              <div>
                <h4 className="font-bold text-base text-zinc-900">Atendimento Imediato pelo WhatsApp</h4>
                <p className="text-[11px] text-zinc-600">Apoio direto de técnicos para envio de fotos e código de peças</p>
              </div>
            </div>
            <a 
              href="https://wa.me/244923456789" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 w-full justify-center bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
            >
              <span className="material-symbols-outlined text-base">chat</span>
              Falar no WhatsApp Comercial (+244 923 000 000)
            </a>
          </div>

          {/* Boutique Details */}
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-xs space-y-4">
            <h4 className="font-bold text-lg text-zinc-900 flex items-center gap-2 border-b border-zinc-100 pb-3">
              <span className="material-symbols-outlined text-primary text-xl">store</span>
              Balcão & Armazém de Viana
            </h4>

            <div className="text-xs text-zinc-600 space-y-2">
              <p className="font-bold text-zinc-900 text-sm">FixPro Angola - Sede & Armazém Central</p>
              <p>Estrada Direita de Viana, Polo Industrial, Luanda, Angola</p>
              <p className="text-zinc-500">Ponto de Referência: Próximo à Ponte da Robaldina</p>
            </div>

            <div className="pt-2 border-t border-zinc-100 text-xs text-zinc-600 space-y-1.5">
              <p className="font-bold text-zinc-900">Horário de Atendimento no Balcão:</p>
              <div className="flex justify-between">
                <span>Segunda a Sexta:</span>
                <span className="font-bold text-zinc-800">08h00 - 18h00</span>
              </div>
              <div className="flex justify-between">
                <span>Sábados:</span>
                <span className="font-bold text-zinc-800">08h00 - 13h00</span>
              </div>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
};

export default Contacts;

