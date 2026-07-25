import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from '../components/ImageWithFallback';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('specs');
  const [selectedImage, setSelectedImage] = useState<string>('');
  const { addToCart } = useCart();
  
  const product = PRODUCTS.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      setSelectedImage(product.images?.[0] || product.image);
    }
  }, [id, product]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-zinc-900 gap-4">
        <h2 className="text-2xl font-bold">Peça ou Equipamento não encontrado</h2>
        <Link to="/catalog" className="text-primary underline underline-offset-4 hover:text-primary-hover font-bold text-xs uppercase tracking-wider">
          Voltar ao Catálogo de Peças
        </Link>
      </div>
    );
  }

  const galleryImages = product.images && product.images.length > 0 
    ? product.images 
    : [product.image, product.hoverImage || product.image];

  const currentDisplayImage = selectedImage || product.image;
  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id).slice(0, 4);

  const handleWhatsAppInquiry = () => {
    const text = `Olá FixPro Angola! Gostaria de informações técnicas e cotação sobre a peça: *${product.name}* (${product.brand}) - Ref: ${product.id.toUpperCase().substring(0, 8)} - Preço: ${product.price}.`;
    window.open(`https://wa.me/244923456789?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleBuyNow = () => {
    addToCart(product);
    navigate('/checkout');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 mb-8 text-xs text-zinc-500 overflow-x-auto whitespace-nowrap pb-2">
        <Link to="/" className="hover:text-primary transition-colors">Início</Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <Link to="/catalog" className="hover:text-primary transition-colors">{product.category}</Link>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="text-zinc-900 font-bold">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-7 flex flex-col md:flex-row gap-4">
          {/* Thumbnails */}
          <div className="order-2 md:order-1 flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto custom-scrollbar md:h-[480px] p-1">
            {galleryImages.map((imgUrl, idx) => (
              <button 
                key={idx} 
                onClick={() => setSelectedImage(imgUrl)}
                className={`shrink-0 size-20 rounded-xl border-2 transition-all overflow-hidden bg-white p-1.5 flex items-center justify-center cursor-pointer ${currentDisplayImage === imgUrl ? 'border-primary ring-2 ring-blue-200' : 'border-zinc-200 hover:border-zinc-400'}`}
              >
                <ImageWithFallback src={imgUrl} alt={`${product.name} - Vista ${idx + 1}`} className="max-h-full max-w-full object-contain" category={product.category} brand={product.brand} />
              </button>
            ))}
          </div>
          
          {/* Main Selected Image */}
          <div className="order-1 md:order-2 flex-1 relative aspect-[4/5] rounded-3xl overflow-hidden bg-white border border-zinc-200 shadow-sm flex items-center justify-center p-8">
            <ImageWithFallback 
              src={currentDisplayImage} 
              alt={product.name}
              className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-105"
              category={product.category}
              brand={product.brand}
            />
            {product.tag && (
              <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-md uppercase tracking-widest shadow-md">
                {product.tag}
              </div>
            )}
            <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md text-[10px] text-zinc-600 px-3 py-1 rounded-full border border-zinc-200 flex items-center gap-1 font-medium shadow-xs">
              <span className="material-symbols-outlined text-xs text-primary">photo_camera</span>
              Galeria da Peça
            </div>
          </div>
        </div>

        {/* Right Column: Details & Actions */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="text-primary font-bold tracking-widest text-xs uppercase bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              {product.brand}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold mt-3 mb-2 text-zinc-900 leading-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-3 mb-6">
              <span className="text-zinc-500 text-xs font-mono font-bold bg-zinc-100 px-2 py-0.5 rounded">SKU: {product.id.toUpperCase().substring(0, 8)}</span>
              <div className="flex items-center text-amber-500">
                {[1,2,3,4,5].map(i => <span key={i} className="material-symbols-outlined text-sm">star</span>)}
                <span className="ml-1.5 text-xs font-bold text-zinc-600">(48 Consultas Técnicas)</span>
              </div>
            </div>
            
            <div className="mb-6 p-5 bg-white rounded-2xl border border-zinc-200 shadow-xs">
              <div className="flex items-baseline gap-3 mb-1">
                <p className="text-3xl font-extrabold text-primary">{product.price}</p>
                {product.originalPrice && (
                  <span className="text-sm text-zinc-400 line-through">{product.originalPrice}</span>
                )}
              </div>
              <p className="text-emerald-700 text-xs font-bold flex items-center gap-1.5 mt-2">
                <span className="material-symbols-outlined text-base">check_circle</span>
                <span>Disponível para Pronta Entrega / Levantamento em Viana</span>
              </p>
            </div>

            <div className="mb-6 space-y-2">
              <h3 className="text-zinc-900 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-base">description</span>
                Especificações Gerais & Descrição
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed text-justify">
                {product.description || `Peça de reposição e reparação de alta precisão do fabricante ${product.brand}. Testado sob normas industriais para garantir a máxima durabilidade do seu equipamento.`}
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-zinc-200">
            <button 
              onClick={handleBuyNow}
              className="w-full py-4 bg-primary hover:bg-primary-hover text-white rounded-xl flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-primary/20 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">shopping_cart_checkout</span>
              Solicitar Pedido & Fatura Proforma
            </button>

            <button 
              onClick={() => addToCart(product)}
              className="w-full py-3.5 border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-900 rounded-xl flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg text-primary">add_shopping_cart</span>
              Adicionar à Lista de Pedido
            </button>

            <button 
              onClick={handleWhatsAppInquiry}
              className="w-full py-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-base text-emerald-600">chat</span>
              Consultar Técnico no WhatsApp Directo
            </button>
          </div>
        </div>
      </div>

      {/* Tabs & Specialist Note */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-2xl border border-zinc-200 shadow-xs">
          <div className="flex gap-6 border-b border-zinc-200 mb-6 overflow-x-auto pb-px">
            <button 
              className={`pb-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap cursor-pointer ${activeTab === 'specs' ? 'border-primary text-primary' : 'border-transparent text-zinc-400 hover:text-zinc-700'}`}
              onClick={() => setActiveTab('specs')}
            >
              Ficha Técnica
            </button>
            <button 
              className={`pb-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap cursor-pointer ${activeTab === 'notes' ? 'border-primary text-primary' : 'border-transparent text-zinc-400 hover:text-zinc-700'}`}
              onClick={() => setActiveTab('notes')}
            >
              Compatibilidade & Garantia
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-xs text-zinc-700">
            <div className="flex justify-between py-2 border-b border-zinc-100">
              <span className="text-zinc-400">Fabricante / Marca:</span>
              <span className="font-bold text-zinc-900">{product.brand}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-zinc-100">
              <span className="text-zinc-400">Categoria Técnica:</span>
              <span className="font-bold text-zinc-900">{product.category}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-zinc-100">
              <span className="text-zinc-400">Estado:</span>
              <span className="font-bold text-zinc-900">Novo (Embalado de Fábrica)</span>
            </div>
            <div className="flex justify-between py-2 border-b border-zinc-100">
              <span className="text-zinc-400">Garantia:</span>
              <span className="font-bold text-emerald-700">Garantia Técnica FixPro Angola</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 flex flex-col justify-between">
          <div>
            <h4 className="font-bold text-lg text-white mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-amber-400">engineering</span>
              Recomendação Técnica
            </h4>
            <p className="text-xs text-slate-300 italic leading-relaxed mb-4">
              "{product.name} oferece elevada resistência e máxima durabilidade sob condições exigentes de trabalho mecânico e elétrico em Angola."
            </p>
          </div>
          <div className="flex items-center gap-3 pt-3 border-t border-slate-800">
            <div className="size-10 rounded-full bg-primary font-bold text-white text-xs flex items-center justify-center shrink-0">
              GC
            </div>
            <div>
              <p className="text-xs font-bold text-white">Eng. Gabriel Coxe</p>
              <p className="text-[10px] text-amber-400 uppercase font-bold tracking-wider">Especialista de Manutenção FixPro</p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="mb-12">
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-zinc-900">Peças & Componentes Relacionados</h3>
          <p className="text-xs text-zinc-500">Sugestões de materiais e ferramentas para complementar a sua reparações</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {relatedProducts.map(p => (
            <div key={p.id} className="group bg-white rounded-2xl p-4 border border-zinc-200 hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col justify-between">
              <div>
                <Link to={`/product/${p.id}`} className="block aspect-square rounded-xl mb-3 overflow-hidden relative bg-zinc-50 border border-zinc-100 p-4 flex items-center justify-center">
                  <ImageWithFallback src={p.image} alt={p.name} className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105" category={p.category} brand={p.brand} />
                </Link>
                <p className="text-[10px] text-primary uppercase font-bold tracking-wider mb-0.5">{p.brand}</p>
                <Link to={`/product/${p.id}`} className="text-xs font-bold text-zinc-900 truncate block hover:text-primary transition-colors">{p.name}</Link>
              </div>
              <div className="mt-3 pt-3 border-t border-zinc-100 flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-900">{p.price}</span>
                <button 
                  onClick={() => addToCart(p)}
                  className="size-8 rounded-xl bg-primary hover:bg-primary-hover text-white flex items-center justify-center transition-colors cursor-pointer"
                  title="Adicionar ao Pedido"
                >
                  <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;
