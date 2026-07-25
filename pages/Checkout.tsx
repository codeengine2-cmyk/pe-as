import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Checkout: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Form State
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [municipality, setMunicipality] = useState('Talatona');
  const [neighborhood, setNeighborhood] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Multicaixa Express');
  const [notes, setNotes] = useState('');

  // Order Placement Success state
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [placedOrderDetails, setPlacedOrderDetails] = useState<any>(null);

  // Auto fill user details if logged in
  useEffect(() => {
    if (user) {
      setCustomerName(user.name || '');
      setCustomerPhone(user.phone || '');
      setDeliveryAddress(user.address || '');
    }
  }, [user]);

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert('Sua sacola está vazia. Adicione produtos antes de finalizar.');
      return;
    }

    if (!customerName || !customerPhone || !deliveryAddress) {
      alert('Por favor preencha o seu Nome, Telefone/WhatsApp e Endereço de entrega.');
      return;
    }

    const orderCode = 'FIXPRO-' + Math.floor(100000 + Math.random() * 900000);
    const totalFormatted = totalPrice.toLocaleString('pt-AO') + ' AOA';
    const currentDate = new Date().toLocaleDateString('pt-AO', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    // Build WhatsApp message
    let itemsFormatted = '';
    cart.forEach((item, idx) => {
      itemsFormatted += `\n  ${idx + 1}. *${item.quantity}x* ${item.name} (${item.brand}) - _${item.price}_`;
    });

    const whatsappMsg = 
`⚙️ *NOVO PEDIDO DE PEÇAS & FERRAMENTAS - FIXPRO ANGOLA*
------------------------------------------------
🔖 *Código do Pedido:* ${orderCode}
📅 *Data:* ${currentDate}

👤 *CLIENTE / EMPRESA:*
- Nome/Empresa: ${customerName}
- Contacto: ${customerPhone}
- Município: ${municipality}
- Bairro/Zona: ${neighborhood || 'Não especificado'}
- Endereço Completo: ${deliveryAddress}

💳 *PAGAMENTO:* ${paymentMethod}
${notes ? `📝 *Observações / Ref:* ${notes}\n` : ''}
📦 *LISTA DE PEÇAS & COMPONENTES:*${itemsFormatted}

------------------------------------------------
💰 *VALOR TOTAL:* ${totalFormatted}
🚚 *ENTREGA:* Expresso Luanda / Balcão Viana
------------------------------------------------
_Por favor, confirme a disponibilidade de stock e envie os dados de pagamento / Fatura Proforma._`;

    const orderObject = {
      code: orderCode,
      date: currentDate,
      items: [...cart],
      total: totalFormatted,
      customerName,
      customerPhone,
      municipality,
      neighborhood,
      deliveryAddress,
      paymentMethod,
      notes,
      status: 'Pendente (Aguardando WhatsApp)'
    };

    // Save to localStorage
    try {
      const existingOrdersRaw = localStorage.getItem('fixpro_orders') || localStorage.getItem('rouge_orders');
      const existingOrders = existingOrdersRaw ? JSON.parse(existingOrdersRaw) : [];
      localStorage.setItem('fixpro_orders', JSON.stringify([orderObject, ...existingOrders]));
      localStorage.setItem('rouge_orders', JSON.stringify([orderObject, ...existingOrders]));
    } catch (err) {
      console.error('Error saving order', err);
    }

    setPlacedOrderDetails(orderObject);
    setIsOrderPlaced(true);
    clearCart();

    // Trigger WhatsApp in new tab
    const whatsappUrl = `https://wa.me/244923456789?text=${encodeURIComponent(whatsappMsg)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (isOrderPlaced && placedOrderDetails) {
    return (
      <div className="min-h-[80vh] bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200/80 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-primary via-rose-500 to-primary"></div>
          
          <div className="size-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/10">
            <span className="material-symbols-outlined text-4xl">check_circle</span>
          </div>

          <span className="bg-emerald-50 text-emerald-700 font-bold text-xs px-4 py-1.5 rounded-full uppercase tracking-widest border border-emerald-200">
            Pedido Registado com Sucesso
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl text-slate-900 font-bold mt-4 mb-2">
            Obrigado pelo seu Pedido, {placedOrderDetails.customerName.split(' ')[0]}!
          </h1>
          <p className="text-slate-600 text-sm max-w-md mx-auto mb-8">
            O seu pedido <span className="font-mono font-bold text-primary">{placedOrderDetails.code}</span> foi encaminhado para a nossa equipa via WhatsApp.
          </p>

          {/* Order Summary Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left mb-8 space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-slate-200">
              <div>
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Código da Encomenda</p>
                <p className="text-lg font-bold font-mono text-slate-900">{placedOrderDetails.code}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Data do Pedido</p>
                <p className="text-sm font-medium text-slate-800">{placedOrderDetails.date}</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Produtos ({placedOrderDetails.items.length})</p>
              <div className="space-y-2">
                {placedOrderDetails.items.map((it: any, i: number) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <span className="text-slate-800">
                      <strong className="text-primary">{it.quantity}x</strong> {it.name} <span className="text-xs text-slate-400">({it.brand})</span>
                    </span>
                    <span className="font-semibold text-slate-900">{it.price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex justify-between items-center">
              <div>
                <p className="text-xs text-slate-500">Endereço de Entrega</p>
                <p className="text-xs font-semibold text-slate-800">{placedOrderDetails.deliveryAddress} ({placedOrderDetails.municipality})</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">Valor Total</p>
                <p className="text-xl font-bold text-primary">{placedOrderDetails.total}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/244923456789?text=${encodeURIComponent('Olá FixPro Angola, gostaria de confirmar o pedido de peças ' + placedOrderDetails.code)}`}
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">chat</span>
              Abrir WhatsApp Novamente
            </a>
            
            <button
              onClick={() => navigate('/profile')}
              className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all"
            >
              Ver Meus Pedidos
            </button>

            <button
              onClick={() => navigate('/catalog')}
              className="border border-slate-300 hover:border-slate-400 text-slate-700 px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all"
            >
              Continuar a Comprar
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation Breadcrumbs */}
        <nav className="flex items-center gap-2 mb-8 text-xs text-slate-500">
          <Link to="/" className="hover:text-primary transition-colors">Início</Link>
          <span className="material-symbols-outlined text-xs">chevron_right</span>
          <Link to="/catalog" className="hover:text-primary transition-colors">Catálogo</Link>
          <span className="material-symbols-outlined text-xs">chevron_right</span>
          <span className="text-slate-900 font-bold">Checkout</span>
        </nav>

        <div className="mb-10 text-center sm:text-left">
          <span className="text-primary font-bold text-xs uppercase tracking-widest">Finalização de Encomenda</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">Checkout FixPro Angola</h1>
          <p className="text-slate-500 text-sm mt-1">Preencha os dados da sua empresa ou oficina para envio rápido e seguro em Luanda e províncias.</p>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-sm max-w-xl mx-auto">
            <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">home_repair_service</span>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">O seu carrinho está vazio</h3>
            <p className="text-slate-500 text-sm mb-6">Adicione peças ou ferramentas para poder prosseguir com a emissão do pedido.</p>
            <Link 
              to="/catalog" 
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/20 transition-all"
            >
              Explorar Catálogo
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* LEFT COLUMN: Customer & Shipping Details Form */}
            <div className="lg:col-span-7 space-y-8">
              
              <form id="checkout-form" onSubmit={handleCompleteOrder} className="space-y-8">
                
                {/* Step 1: Personal Info */}
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-5">
                  <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                    <span className="size-8 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center">1</span>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base">Informações do Cliente</h3>
                      <p className="text-xs text-slate-500">Identificação para emissão da nota de entrega</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Nome Completo *
                      </label>
                      <input 
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ex: Ana Maria Silva"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-primary focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Telefone / WhatsApp *
                      </label>
                      <input 
                        type="text"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+244 923 000 000"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-primary focus:bg-white transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Step 2: Delivery Details */}
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-5">
                  <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                    <span className="size-8 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center">2</span>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base">Endereço de Entrega (Luanda & Províncias)</h3>
                      <p className="text-xs text-slate-500">Entregas urgentes em 24h na região de Luanda</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Município / Zona *
                      </label>
                      <select 
                        value={municipality}
                        onChange={(e) => setMunicipality(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-primary focus:bg-white transition-all"
                      >
                        <option value="Talatona">Talatona</option>
                        <option value="Luanda (Maianga/Miramar)">Luanda (Maianga / Miramar / Alvalade)</option>
                        <option value="Kilamba Kiaxi">Kilamba Kiaxi</option>
                        <option value="Belas / Kilamba">Belas / Centralidade do Kilamba</option>
                        <option value="Viana">Viana</option>
                        <option value="Cazenga">Cazenga</option>
                        <option value="Cacuaco">Cacuaco</option>
                        <option value="Outra Província">Outra Província de Angola</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Bairro / Condomínio
                      </label>
                      <input 
                        type="text"
                        value={neighborhood}
                        onChange={(e) => setNeighborhood(e.target.value)}
                        placeholder="Ex: Condomínio Miramar, Alvalade..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-primary focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Endereço Completo & Ponto de Referência *
                    </label>
                    <textarea 
                      required
                      rows={3}
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Rua, número da casa ou ponto de referência próximo..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-primary focus:bg-white transition-all resize-none"
                    ></textarea>
                  </div>
                </div>

                {/* Step 3: Payment Method */}
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-5">
                  <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                    <span className="size-8 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center">3</span>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base">Modo de Pagamento Preferencial</h3>
                      <p className="text-xs text-slate-500">Escolha como prefere liquidar o seu pedido</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'Multicaixa Express', name: 'Multicaixa Express', icon: 'smartphone', desc: 'Transferência instantânea por telemóvel' },
                      { id: 'Transferência Bancária (BAI)', name: 'Transferência BAI', icon: 'account_balance', desc: 'IBAN do Banco BAI' },
                      { id: 'No Ato da Entrega', name: 'No Ato da Entrega', icon: 'payments', desc: 'TPA ou Dinheiro no momento da entrega' },
                    ].map((m) => (
                      <label 
                        key={m.id}
                        onClick={() => setPaymentMethod(m.id)}
                        className={`cursor-pointer border rounded-2xl p-4 flex flex-col justify-between transition-all ${paymentMethod === m.id ? 'border-primary bg-rose-50/50 ring-2 ring-primary/20' : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100'}`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className={`material-symbols-outlined ${paymentMethod === m.id ? 'text-primary' : 'text-slate-400'}`}>{m.icon}</span>
                          <input 
                            type="radio" 
                            name="payment" 
                            checked={paymentMethod === m.id} 
                            onChange={() => setPaymentMethod(m.id)}
                            className="text-primary focus:ring-primary"
                          />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900">{m.name}</p>
                          <p className="text-[10px] text-slate-500 mt-0.5">{m.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Notas ou Instruções Especiais (Opcional)
                    </label>
                    <input 
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex: Embalagem de presente, entregar no período da tarde..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-primary focus:bg-white transition-all"
                    />
                  </div>
                </div>

              </form>
            </div>

            {/* RIGHT COLUMN: Order Summary Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-md sticky top-24 space-y-6">
                
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <h3 className="font-serif text-xl font-bold text-slate-900">Resumo da Encomenda</h3>
                  <span className="text-xs font-bold bg-primary/10 text-primary px-3 py-1 rounded-full">
                    {totalItems} {totalItems === 1 ? 'item' : 'itens'}
                  </span>
                </div>

                {/* Items list */}
                <div className="space-y-4 max-h-80 overflow-y-auto pr-1 custom-scrollbar">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-4 items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <div className="size-16 bg-white rounded-lg p-1 shrink-0 flex items-center justify-center border border-slate-200 overflow-hidden">
                        <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-bold text-primary uppercase tracking-wider">{item.brand}</p>
                        <h4 className="text-xs font-bold text-slate-900 truncate">{item.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex items-center border border-slate-200 rounded bg-white px-1">
                            <button 
                              type="button" 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="text-slate-400 hover:text-slate-700 px-1 text-xs"
                            >-</button>
                            <span className="text-xs font-bold px-1.5 text-slate-800">{item.quantity}</span>
                            <button 
                              type="button" 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="text-slate-400 hover:text-slate-700 px-1 text-xs"
                            >+</button>
                          </div>
                          <button 
                            type="button" 
                            onClick={() => removeFromCart(item.id)}
                            className="text-slate-400 hover:text-red-500 text-xs transition-colors"
                          >
                            <span className="material-symbols-outlined text-sm">delete</span>
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold text-slate-900">{item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total Details */}
                <div className="space-y-3 pt-4 border-t border-slate-100 text-sm">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal de Produtos</span>
                    <span className="font-semibold text-slate-900">{totalPrice.toLocaleString('pt-AO')} AOA</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Entrega Express Luanda</span>
                    <span className="text-emerald-600 font-bold">Grátis</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Garantia de Autenticidade</span>
                    <span className="text-slate-900 font-medium">Incluída</span>
                  </div>
                  <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                    <span className="font-serif text-lg font-bold text-slate-900">Total a Pagar</span>
                    <span className="text-2xl font-bold text-primary">
                      {totalPrice.toLocaleString('pt-AO')} AOA
                    </span>
                  </div>
                </div>

                {/* Action button */}
                <button 
                  type="submit"
                  form="checkout-form"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5"
                >
                  <span className="material-symbols-outlined text-lg">chat</span>
                  Finalizar & Enviar para WhatsApp
                </button>

                <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 text-center space-y-1">
                  <p className="text-[11px] font-bold text-slate-700 flex items-center justify-center gap-1">
                    <span className="material-symbols-outlined text-xs text-primary">verified</span>
                    Atendimento Concierge em Luanda
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Ao clicar, o seu pedido será formatado e enviado diretamente para o nosso gestor de entregas.
                  </p>
                </div>

              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default Checkout;
