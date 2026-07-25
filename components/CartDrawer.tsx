import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ImageWithFallback } from './ImageWithFallback';

const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  
  // Quick Checkout form fields
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [municipality, setMunicipality] = useState('Viana');
  const [paymentMethod, setPaymentMethod] = useState('Multicaixa Express');
  const [notes, setNotes] = useState('');
  const [lastOrderCode, setLastOrderCode] = useState('');

  // Auto fill form when user logs in
  useEffect(() => {
    if (user) {
      setCustomerName(user.name || '');
      setCustomerPhone(user.phone || '');
      setDeliveryAddress(user.address || '');
    }
  }, [user]);

  if (!isCartOpen) return null;

  const handleGoToFullCheckoutPage = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  const handleSendToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName || !customerPhone || !deliveryAddress) {
      alert('Por favor preencha o seu Nome/Empresa, Telefone e Endereço para entrega.');
      return;
    }

    const orderCode = 'FIXPRO-' + Math.floor(100000 + Math.random() * 900000);
    setLastOrderCode(orderCode);

    // Build WhatsApp Order Message
    let itemsText = '';
    cart.forEach((item, index) => {
      itemsText += `\n  ${index + 1}. *${item.quantity}x* ${item.name} (${item.brand}) - _${item.price}_`;
    });

    const totalFormatted = totalPrice.toLocaleString('pt-AO') + ' AOA';

    const message = 
`⚙️ *NOVO PEDIDO DE PEÇAS & FERRAMENTAS - FIXPRO ANGOLA* (${orderCode})
------------------------------------------------
👤 *Cliente / Empresa:* ${customerName}
📞 *Contacto:* ${customerPhone}
📍 *Endereço:* ${deliveryAddress} (${municipality}, Luanda)
💳 *Pagamento:* ${paymentMethod}
${notes ? `📝 *Obs / Ref:* ${notes}\n` : ''}
📦 *PEÇAS SELECCIONADAS:*${itemsText}

💰 *SUBTOTAL:* ${totalFormatted}
🚚 *ENTREGA:* Expresso Luanda / Balcão Viana
------------------------------------------------
_Aguardando validação da equipa FixPro Angola para emissão de Proforma e envio._`;

    // Save order history to localStorage
    const newOrder = {
      code: orderCode,
      date: new Date().toLocaleDateString('pt-AO'),
      items: cart,
      total: totalFormatted,
      customerName,
      deliveryAddress
    };

    try {
      const existingOrdersRaw = localStorage.getItem('fixpro_orders') || localStorage.getItem('rouge_orders');
      const existingOrders = existingOrdersRaw ? JSON.parse(existingOrdersRaw) : [];
      localStorage.setItem('fixpro_orders', JSON.stringify([newOrder, ...existingOrders]));
      localStorage.setItem('rouge_orders', JSON.stringify([newOrder, ...existingOrders]));
    } catch (err) {
      console.error(err);
    }

    // Direct user to WhatsApp
    const whatsappNumber = '244923456789'; // Official store WhatsApp
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    // Move to success step and clear cart
    setCheckoutStep('success');
    clearCart();
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      ></div>

      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-zinc-200 animate-slideInRight">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/80">
            <div className="flex items-center gap-3">
              {checkoutStep === 'checkout' && (
                <button 
                  onClick={() => setCheckoutStep('cart')}
                  className="p-1 text-zinc-500 hover:text-zinc-900 rounded-lg transition-colors cursor-pointer"
                  title="Voltar ao carrinho"
                >
                  <span className="material-symbols-outlined text-xl">arrow_back</span>
                </button>
              )}
              <h2 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
                {checkoutStep === 'cart' && 'Carrinho de Peças'}
                {checkoutStep === 'checkout' && 'Checkout Rápido B2B'}
                {checkoutStep === 'success' && 'Pedido Registado!'}
                
                {checkoutStep === 'cart' && (
                  <span className="text-xs font-sans font-normal bg-blue-100 text-primary px-2.5 py-0.5 rounded-full font-bold border border-blue-200">
                    {totalItems} {totalItems === 1 ? 'item' : 'itens'}
                  </span>
                )}
              </h2>
            </div>
            
            <button 
              onClick={() => {
                setIsCartOpen(false);
                if (checkoutStep === 'success') setCheckoutStep('cart');
              }}
              className="p-2 text-zinc-400 hover:text-zinc-800 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto py-6 px-6 custom-scrollbar">
            
            {/* STEP 1: CART LIST */}
            {checkoutStep === 'cart' && (
              <>
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center my-12">
                    <span className="material-symbols-outlined text-6xl mb-4 text-primary/40">home_repair_service</span>
                    <p className="font-bold text-xl text-zinc-900">O seu carrinho está vazio</p>
                    <p className="text-xs text-zinc-500 mt-2 max-w-xs">Explore o catálogo e adicione as peças e materiais de reparação necessários.</p>
                    <button 
                      onClick={() => {
                        setIsCartOpen(false);
                        navigate('/catalog');
                      }}
                      className="mt-6 bg-primary text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-primary-hover transition-all shadow-md shadow-primary/20 cursor-pointer"
                    >
                      Explorar Catálogo
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between pb-2 border-b border-zinc-100 text-xs text-zinc-500">
                      <span>Peças Seleccionadas</span>
                      <button onClick={clearCart} className="hover:text-primary transition-colors cursor-pointer font-medium">Esvaziar Carrinho</button>
                    </div>

                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-4 bg-zinc-50 p-3.5 rounded-2xl border border-zinc-100">
                        <div className="size-20 bg-white rounded-xl shrink-0 p-2 flex items-center justify-center overflow-hidden border border-zinc-200">
                          <ImageWithFallback src={item.image} alt={item.name} className="max-w-full max-h-full object-contain" category={item.category} brand={item.brand} />
                        </div>
                        <div className="flex-1 flex flex-col justify-between">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-[10px] text-primary font-bold uppercase tracking-wider">{item.brand}</p>
                              <h4 className="text-zinc-900 font-bold text-sm leading-tight mt-0.5">{item.name}</h4>
                            </div>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="text-zinc-400 hover:text-red-500 transition-colors p-1 cursor-pointer"
                              title="Remover"
                            >
                              <span className="material-symbols-outlined text-base">delete</span>
                            </button>
                          </div>
                          
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center bg-white rounded-lg border border-zinc-200 px-1">
                              <button 
                                onClick={() => updateQuantity(item.id, -1)}
                                className="p-1 text-zinc-500 hover:text-zinc-900 transition-colors cursor-pointer"
                              >
                                <span className="material-symbols-outlined text-xs">remove</span>
                              </button>
                              <span className="w-6 text-center text-xs font-bold text-zinc-900">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, 1)}
                                className="p-1 text-zinc-500 hover:text-zinc-900 transition-colors cursor-pointer"
                              >
                                <span className="material-symbols-outlined text-xs">add</span>
                              </button>
                            </div>
                            <p className="text-sm font-bold text-primary">
                              {item.price}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* STEP 2: QUICK CHECKOUT FORM */}
            {checkoutStep === 'checkout' && (
              <form onSubmit={handleSendToWhatsApp} className="space-y-4">
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-3.5 flex items-center gap-3">
                  <span className="material-symbols-outlined text-xl text-primary">chat</span>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-900">Enviar Pedido para WhatsApp Comercial</h4>
                    <p className="text-[11px] text-zinc-600">Encaminhamento direto para recepção de Fatura Proforma.</p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1">
                    Nome Completo / Empresa *
                  </label>
                  <input 
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ex: Oficina AutoPro / Eng. Manuel"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3.5 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-primary focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1">
                    Telefone / WhatsApp *
                  </label>
                  <input 
                    type="text"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+244 923 000 000"
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3.5 py-2.5 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-primary focus:bg-white transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1">
                      Município *
                    </label>
                    <select 
                      value={municipality}
                      onChange={(e) => setMunicipality(e.target.value)}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2.5 text-xs text-zinc-900 focus:outline-none focus:border-primary focus:bg-white transition-colors"
                    >
                      <option value="Viana">Viana</option>
                      <option value="Talatona">Talatona</option>
                      <option value="Cacuaco">Cacuaco</option>
                      <option value="Cazenga">Cazenga</option>
                      <option value="Maianga (Luanda)">Maianga</option>
                      <option value="Kilamba Kiaxi">Kilamba Kiaxi</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1">
                      Pagamento *
                    </label>
                    <select 
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2.5 text-xs text-zinc-900 focus:outline-none focus:border-primary focus:bg-white transition-colors"
                    >
                      <option value="Multicaixa Express">Multicaixa Express</option>
                      <option value="Transferência Bancária (Proforma)">Transferência (Proforma)</option>
                      <option value="No Ato da Entrega (TPA/Cash)">No Ato da Entrega</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1">
                    Endereço de Entrega / Balcão *
                  </label>
                  <textarea 
                    required
                    rows={2}
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Bairro, Rua, Nome da Oficina ou Levante no Balcão Viana..."
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3.5 py-2 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-primary focus:bg-white transition-colors resize-none"
                  ></textarea>
                </div>

                <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1.5 text-xs">
                  <div className="flex justify-between text-zinc-600">
                    <span>Peças ({totalItems}):</span>
                    <span className="font-bold text-zinc-900">{totalPrice.toLocaleString('pt-AO')} AOA</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Entrega / Levante:</span>
                    <span className="text-emerald-600 font-bold">Expresso Luanda</span>
                  </div>
                  <div className="pt-2 border-t border-zinc-200 flex justify-between font-bold text-sm text-zinc-900">
                    <span>Total Final:</span>
                    <span className="text-primary text-base">{totalPrice.toLocaleString('pt-AO')} AOA</span>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg">chat</span>
                  Enviar no WhatsApp
                </button>

                <div className="text-center pt-2">
                  <button 
                    type="button"
                    onClick={handleGoToFullCheckoutPage}
                    className="text-xs text-primary font-bold hover:underline inline-flex items-center gap-1"
                  >
                    <span>Abrir Tela Completa de Checkout</span>
                    <span className="material-symbols-outlined text-sm">open_in_new</span>
                  </button>
                </div>
              </form>
            )}

            {/* STEP 3: SUCCESS CONFIRMATION */}
            {checkoutStep === 'success' && (
              <div className="py-8 text-center flex flex-col items-center justify-center space-y-4">
                <div className="size-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl">check_circle</span>
                </div>
                <h3 className="text-2xl font-bold text-zinc-900">Pedido de Peças Enviado!</h3>
                <p className="text-xs text-zinc-600 max-w-xs">
                  Código de Referência: <span className="font-mono text-primary font-bold text-sm">{lastOrderCode}</span>
                </p>
                <p className="text-xs text-zinc-500 max-w-xs leading-relaxed">
                  O WhatsApp foi aberto para concluir o envio dos dados da sua encomenda ao nosso balcão comercial.
                </p>

                <div className="flex flex-col gap-2 w-full pt-4">
                  <button 
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/profile');
                    }}
                    className="w-full bg-primary hover:bg-primary-hover text-white py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-md shadow-primary/20"
                  >
                    Ver Histórico em Meus Pedidos
                  </button>
                  <button 
                    onClick={() => {
                      setCheckoutStep('cart');
                      setIsCartOpen(false);
                    }}
                    className="w-full bg-zinc-100 hover:bg-zinc-200 text-zinc-800 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all"
                  >
                    Continuar a Comprar
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Footer Navigation for Cart Step */}
          {checkoutStep === 'cart' && cart.length > 0 && (
            <div className="p-6 border-t border-zinc-200 bg-zinc-50/80 space-y-3">
              <div className="flex justify-between items-center text-zinc-600 text-xs">
                <span>Subtotal</span>
                <span className="text-zinc-900 font-bold">{totalPrice.toLocaleString('pt-AO')} AOA</span>
              </div>
              <div className="flex justify-between items-center text-zinc-600 text-xs">
                <span>Entrega Luanda</span>
                <span className="text-emerald-600 font-bold">Expresso</span>
              </div>
              <div className="pt-2 border-t border-zinc-200 flex justify-between items-center">
                <span className="text-zinc-900 text-base font-bold">Total</span>
                <span className="text-primary text-xl font-bold">
                  {totalPrice.toLocaleString('pt-AO')} AOA
                </span>
              </div>
              
              <div className="space-y-2 pt-2">
                <button 
                  onClick={handleGoToFullCheckoutPage}
                  className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-md shadow-primary/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg">shopping_cart_checkout</span>
                  <span>Ir para Tela de Checkout</span>
                </button>

                <button 
                  onClick={() => setCheckoutStep('checkout')}
                  className="w-full bg-white hover:bg-zinc-100 border border-zinc-300 text-zinc-800 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg text-emerald-600">chat</span>
                  <span>Checkout Rápido no WhatsApp</span>
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default CartDrawer;

