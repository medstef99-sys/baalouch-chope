
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import { View, Product, Category } from './types';
import { INITIAL_PRODUCTS } from './constants';
import { generateDescription } from './services/geminiService';

// View Components
const Home: React.FC<{ onNavigate: (v: View) => void }> = ({ onNavigate }) => (
  <div className="flex flex-col">
    {/* Hero Section */}
    <section className="relative h-[80vh] flex items-center overflow-hidden bg-slate-900">
      <div className="absolute inset-0 opacity-40">
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Hero background" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white z-10">
        <h2 className="serif text-6xl md:text-8xl font-light mb-6 leading-tight">
          Elevate your <br /><span className="italic">Everyday</span>
        </h2>
        <p className="max-w-xl text-lg text-slate-300 mb-10 font-light leading-relaxed">
          The ultimate marketplace for authenticated pre-loved luxury. Connect with connoisseurs, trade timeless pieces, and redefine sophisticated living.
        </p>
        <div className="flex space-x-4">
          <button 
            onClick={() => onNavigate('marketplace')}
            className="bg-[#a5915f] text-white px-10 py-4 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-slate-900 transition-all shadow-xl"
          >
            Shop Collection
          </button>
          <button 
             onClick={() => onNavigate('sell')}
            className="border border-white/30 backdrop-blur-sm text-white px-10 py-4 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-white/10 transition-all"
          >
            Start Selling
          </button>
        </div>
      </div>
    </section>

    {/* Featured Categories */}
    <section className="py-24 bg-white px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="flex justify-between items-end mb-12">
        <div>
          <span className="text-[#a5915f] text-xs font-bold tracking-[0.3em] uppercase block mb-2">Curation</span>
          <h3 className="serif text-4xl font-normal">Our Departments</h3>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { name: 'Womenswear', img: 'https://images.unsplash.com/photo-1539109132314-34a9c6689711?auto=format&fit=crop&w=600&q=80' },
          { name: 'Menswear', img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80' },
          { name: 'Accessories', img: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=600&q=80' },
        ].map((cat, idx) => (
          <div key={idx} className="group relative h-96 overflow-hidden cursor-pointer">
            <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all flex items-end p-8">
              <h4 className="text-white serif text-2xl font-light">{cat.name}</h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const Marketplace: React.FC<{ products: Product[], onSelectProduct: (p: Product) => void }> = ({ products, onSelectProduct }) => {
  const [filter, setFilter] = useState<Category | 'All'>('All');
  
  const filtered = filter === 'All' ? products : products.filter(p => p.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="serif text-4xl font-normal mb-2 text-slate-900">The Collection</h2>
          <p className="text-slate-500 font-light">Explore hand-picked items from our global community.</p>
        </div>
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {['All', ...Object.values(Category)].map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all whitespace-nowrap ${
                filter === cat ? 'bg-[#a5915f] text-white shadow-lg' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
        {filtered.map(product => (
          <div 
            key={product.id} 
            className="group cursor-pointer"
            onClick={() => onSelectProduct(product)}
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-slate-100 mb-6">
              <img 
                src={product.imageUrl} 
                alt={product.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 text-[10px] font-bold tracking-widest uppercase">
                {product.condition}
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between items-start">
                <h3 className="text-slate-900 font-medium group-hover:text-[#a5915f] transition-colors">{product.title}</h3>
                <span className="text-slate-900 font-bold">${product.price}</span>
              </div>
              <p className="text-slate-500 text-xs tracking-wider uppercase">{product.category} • {product.size}</p>
            </div>
          </div>
        ))}
      </div>
      
      {filtered.length === 0 && (
        <div className="py-24 text-center">
          <p className="text-slate-400 italic">No pieces currently found in this category.</p>
        </div>
      )}
    </div>
  );
};

const ProductDetail: React.FC<{ product: Product, onBack: () => void }> = ({ product, onBack }) => {
  const [showContact, setShowContact] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button onClick={onBack} className="flex items-center text-slate-500 hover:text-slate-900 mb-12 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        <span className="text-xs font-bold tracking-widest uppercase">Back to Collection</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="aspect-[3/4] overflow-hidden bg-slate-100 rounded-sm">
          <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
        </div>
        
        <div className="flex flex-col">
          <div className="border-b border-slate-100 pb-8 mb-8">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[#a5915f] text-xs font-bold tracking-[0.3em] uppercase">{product.category}</span>
              <span className="text-slate-400 text-xs">Listed {new Date(product.createdAt).toLocaleDateString()}</span>
            </div>
            <h2 className="serif text-5xl font-normal mb-6 text-slate-900">{product.title}</h2>
            <div className="flex items-baseline space-x-4 mb-8">
              <span className="text-3xl font-light text-slate-900">${product.price}</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-sm">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Condition</p>
                <p className="text-slate-800 font-medium">{product.condition}</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-sm">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Size</p>
                <p className="text-slate-800 font-medium">{product.size}</p>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h3 className="text-xs font-bold tracking-[0.3em] uppercase text-slate-900 mb-4">The Description</h3>
            <p className="text-slate-600 font-light leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>

          <div className="mt-auto space-y-4">
            {!showContact ? (
              <button 
                onClick={() => setShowContact(true)}
                className="w-full bg-slate-900 text-white py-5 rounded-sm text-sm font-bold tracking-widest uppercase hover:bg-[#a5915f] transition-all shadow-xl"
              >
                Interest in Purchase
              </button>
            ) : (
              <div className="bg-[#a5915f]/10 border border-[#a5915f]/20 p-8 rounded-sm animate-fade-in">
                <h4 className="serif text-xl mb-6 text-slate-900 italic">Seller Particulars</h4>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#a5915f] mr-4 shadow-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Name</p>
                      <p className="text-slate-800">{product.seller.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#a5915f] mr-4 shadow-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Contact</p>
                      <p className="text-slate-800">{product.seller.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#a5915f] mr-4 shadow-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Exchange Location</p>
                      <p className="text-slate-800">{product.seller.location}</p>
                    </div>
                  </div>
                </div>
                <p className="mt-8 text-[11px] text-slate-500 italic text-center">
                  Please arrange a safe public meeting place for physical exchange.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const SellItem: React.FC<{ onAdd: (p: Product) => void }> = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: Category.WOMEN,
    size: '',
    condition: 'Good',
    description: '',
    sellerName: '',
    sellerPhone: '',
    sellerLocation: '',
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewImg, setPreviewImg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct: Product = {
      id: Math.random().toString(36).substr(2, 9),
      title: formData.title,
      description: formData.description,
      price: parseFloat(formData.price),
      category: formData.category as Category,
      size: formData.size,
      condition: formData.condition as any,
      imageUrl: previewImg || 'https://picsum.photos/id/10/800/1000',
      createdAt: new Date().toISOString(),
      seller: {
        name: formData.sellerName,
        phone: formData.sellerPhone,
        email: 'user@example.com',
        location: formData.sellerLocation
      }
    };
    onAdd(newProduct);
  };

  const handleAiDescription = async () => {
    if (!formData.title) return alert("Please enter a title first.");
    setIsGenerating(true);
    const desc = await generateDescription(formData.title, formData.category, "luxury, quality, designer");
    setFormData(prev => ({ ...prev, description: desc }));
    setIsGenerating(false);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreviewImg(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12 text-center">
        <h2 className="serif text-4xl font-normal mb-4 text-slate-900">List Your Piece</h2>
        <p className="text-slate-500 font-light">Present your luxury items to our refined audience.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left: Media & Basic Info */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold tracking-[0.3em] uppercase text-slate-900 border-b border-slate-100 pb-2">Item Details</h3>
            
            <div className="aspect-[3/4] bg-slate-100 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center relative overflow-hidden group">
              {previewImg ? (
                <>
                  <img src={previewImg} className="w-full h-full object-cover" alt="Preview" />
                  <button 
                    type="button" 
                    onClick={() => setPreviewImg(null)}
                    className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l18 18" /></svg>
                  </button>
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <label className="cursor-pointer bg-white px-6 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase border border-slate-200 hover:border-slate-900 transition-all">
                    Upload Photograph
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                  </label>
                </>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold tracking-widest uppercase text-slate-400 block mb-1">Title</label>
                <input 
                  type="text" 
                  value={formData.title} 
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full border-b border-slate-200 py-2 focus:border-[#a5915f] outline-none transition-colors"
                  placeholder="e.g. Vintage Silk Blazer"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold tracking-widest uppercase text-slate-400 block mb-1">Price ($)</label>
                  <input 
                    type="number" 
                    value={formData.price} 
                    onChange={e => setFormData({...formData, price: e.target.value})}
                    className="w-full border-b border-slate-200 py-2 focus:border-[#a5915f] outline-none transition-colors"
                    placeholder="0.00"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold tracking-widest uppercase text-slate-400 block mb-1">Size</label>
                  <input 
                    type="text" 
                    value={formData.size} 
                    onChange={e => setFormData({...formData, size: e.target.value})}
                    className="w-full border-b border-slate-200 py-2 focus:border-[#a5915f] outline-none transition-colors"
                    placeholder="M / 42 EU"
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Category, Desc & Seller */}
          <div className="space-y-8">
            <h3 className="text-xs font-bold tracking-[0.3em] uppercase text-slate-900 border-b border-slate-100 pb-2">Narrative & Contact</h3>
            
            <div className="grid grid-cols-2 gap-4">
               <div>
                  <label className="text-[10px] font-bold tracking-widest uppercase text-slate-400 block mb-1">Department</label>
                  <select 
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value as Category})}
                    className="w-full border-b border-slate-200 py-2 bg-transparent outline-none"
                  >
                    {Object.values(Category).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold tracking-widest uppercase text-slate-400 block mb-1">Condition</label>
                  <select 
                    value={formData.condition}
                    onChange={e => setFormData({...formData, condition: e.target.value})}
                    className="w-full border-b border-slate-200 py-2 bg-transparent outline-none"
                  >
                    {['New', 'Like New', 'Good', 'Fair'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-[10px] font-bold tracking-widest uppercase text-slate-400">Description</label>
                <button 
                  type="button"
                  onClick={handleAiDescription}
                  disabled={isGenerating}
                  className="text-[10px] font-bold tracking-widest uppercase text-[#a5915f] hover:text-slate-900 transition-colors flex items-center"
                >
                  {isGenerating ? 'Curating...' : 'AI Enhance'}
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </button>
              </div>
              <textarea 
                value={formData.description} 
                onChange={e => setFormData({...formData, description: e.target.value})}
                rows={4}
                className="w-full border border-slate-200 p-3 rounded-sm focus:border-[#a5915f] outline-none transition-colors text-sm font-light leading-relaxed"
                placeholder="Share the story of this piece..."
                required
              />
            </div>

            <div className="space-y-4 pt-4">
              <h4 className="serif text-lg text-slate-900 italic">Seller Identity</h4>
              <div>
                <label className="text-[10px] font-bold tracking-widest uppercase text-slate-400 block mb-1">Full Name</label>
                <input 
                  type="text" 
                  value={formData.sellerName} 
                  onChange={e => setFormData({...formData, sellerName: e.target.value})}
                  className="w-full border-b border-slate-200 py-2 focus:border-[#a5915f] outline-none transition-colors"
                  required
                />
              </div>
              <div>
                <label className="text-[10px] font-bold tracking-widest uppercase text-slate-400 block mb-1">Contact Phone</label>
                <input 
                  type="tel" 
                  value={formData.sellerPhone} 
                  onChange={e => setFormData({...formData, sellerPhone: e.target.value})}
                  className="w-full border-b border-slate-200 py-2 focus:border-[#a5915f] outline-none transition-colors"
                  required
                />
              </div>
              <div>
                <label className="text-[10px] font-bold tracking-widest uppercase text-slate-400 block mb-1">Preferred Exchange City/Neighborhood</label>
                <input 
                  type="text" 
                  value={formData.sellerLocation} 
                  onChange={e => setFormData({...formData, sellerLocation: e.target.value})}
                  className="w-full border-b border-slate-200 py-2 focus:border-[#a5915f] outline-none transition-colors"
                  placeholder="e.g. Paris, Marais"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 text-center">
          <button 
            type="submit"
            className="bg-slate-900 text-white px-16 py-5 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-[#a5915f] transition-all shadow-2xl"
          >
            Authenticate & List Item
          </button>
        </div>
      </form>
    </div>
  );
};

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleNavigate = (newView: View) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setView(newView);
    if (newView !== 'product-detail') setSelectedProduct(null);
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    handleNavigate('product-detail');
  };

  const handleAddProduct = (newProduct: Product) => {
    setProducts([newProduct, ...products]);
    handleNavigate('marketplace');
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-[#a5915f] selection:text-white">
      <Navbar currentView={view} onNavigate={handleNavigate} />
      
      <main className="flex-grow">
        {view === 'home' && <Home onNavigate={handleNavigate} />}
        {view === 'marketplace' && <Marketplace products={products} onSelectProduct={handleSelectProduct} />}
        {view === 'product-detail' && selectedProduct && (
          <ProductDetail product={selectedProduct} onBack={() => handleNavigate('marketplace')} />
        )}
        {view === 'sell' && <SellItem onAdd={handleAddProduct} />}
      </main>

      <footer className="bg-slate-950 text-white py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800 mt-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
             <h2 className="serif text-4xl font-bold tracking-tighter mb-6">
              BAALOUCH <span className="text-[#a5915f]">CHOPE</span>
            </h2>
            <p className="text-slate-400 font-light max-w-sm mb-8">
              A peer-to-peer sanctuary for those who appreciate the finer threads of life. Authentic, direct, and inherently sophisticated.
            </p>
            <div className="flex space-x-6">
              {['Instagram', 'X', 'Vogue Business'].map(social => (
                <a key={social} href="#" className="text-xs font-bold tracking-widest uppercase text-slate-500 hover:text-[#a5915f] transition-colors">{social}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-[10px] font-bold tracking-widest uppercase text-slate-400 mb-6">Service</h4>
            <ul className="space-y-4 text-sm font-light text-slate-500">
              <li><a href="#" className="hover:text-white">How it Works</a></li>
              <li><a href="#" className="hover:text-white">Authentication</a></li>
              <li><a href="#" className="hover:text-white">Seller Protection</a></li>
              <li><a href="#" className="hover:text-white">Shipping & Exchange</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-bold tracking-widest uppercase text-slate-400 mb-6">Inquiries</h4>
            <p className="text-sm font-light text-slate-500 mb-2">concierge@baalouchchope.com</p>
            <p className="text-sm font-light text-slate-500">+1 800 LUXURY 00</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-slate-900 flex justify-between items-center text-[10px] font-bold tracking-widest uppercase text-slate-600">
          <p>© 2024 BAALOUCH CHOPE INTERNATIONAL</p>
          <div className="space-x-8">
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
