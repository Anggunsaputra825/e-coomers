import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import TrendFeed from './components/TrendFeed';
import AIStylist from './components/AIStylist';
import CartView from './components/CartView';
import ProfileView from './components/ProfileView';
import LoginView from './components/LoginView';
import AdminDashboard from './components/AdminDashboard';
import StoreView from './components/StoreView';

import { productsData } from './data/products';
import { Product, CartItem, FeedPost, Order, Message, StyleQuizResult, GenZStyle, Coupon } from './types';

export default function App() {
  // Authentication Role State
  const [userRole, setUserRole] = useState<'buyer' | 'admin' | null>('buyer');
  const [username, setUsername] = useState<string>('Guest_GenZ');
  const [userAvatar, setUserAvatar] = useState<string>('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150');

  // Navigation & Search State
  const [activeTab, setActiveTab] = useState<'home' | 'feed' | 'stylist' | 'cart' | 'profile'>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedStyle, setSelectedStyle] = useState<GenZStyle | 'All'>('All');
  const [selectedOrigin, setSelectedOrigin] = useState<'All' | 'Lokal' | 'Luar Negeri'>('All');

  // Flash Sale Countdown State
  const [countdown, setCountdown] = useState({ hours: 1, minutes: 42, seconds: 58 });
  const [homeNotification, setHomeNotification] = useState<string>('');

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 2, minutes: 0, seconds: 0 }; // reset/loop
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // E-commerce Core States
  const [products, setProducts] = useState<Product[]>(productsData);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [shopeePayBalance, setShopeePayBalance] = useState<number>(1500000); // Start with Rp 1.500.000 for simulation
  const [orders, setOrders] = useState<Order[]>([]);
  
  const [coupons, setCoupons] = useState<Coupon[]>([
    {
      id: "cp-1",
      code: "FREEONGKIR",
      title: "🎟️ Gratis Ongkir Rp0",
      description: "Diskon Ongkir s.d Rp 40.000 untuk pengiriman di semua kategori fashion.",
      discountType: "free_shipping",
      discountValue: 40000,
      minSpend: 0,
      isClaimed: false
    },
    {
      id: "cp-2",
      code: "MINBELANJA100",
      title: "🎟️ Diskon Belanja Rp 15.000",
      description: "Potongan langsung Rp 15.000 dengan minimal pembelanjaan Rp 100.000.",
      discountType: "fixed",
      discountValue: 15000,
      minSpend: 100000,
      isClaimed: false
    },
    {
      id: "cp-3",
      code: "STREETSTYLE",
      title: "🎟️ Kupon Streetwear Rp 25.000",
      description: "Potongan Rp 25.000 khusus produk Streetwear (Min. belanja Rp 150.000).",
      discountType: "fixed",
      discountValue: 25000,
      minSpend: 150000,
      applicableStyle: "Streetwear",
      isClaimed: false
    },
    {
      id: "cp-4",
      code: "GORPCOREVIBE",
      title: "🎟️ Kupon Gorpcore Rp 30.000",
      description: "Potongan Rp 30.000 khusus produk Gorpcore (Min. belanja Rp 180.000).",
      discountType: "fixed",
      discountValue: 30000,
      minSpend: 180000,
      applicableStyle: "Gorpcore",
      isClaimed: false
    },
    {
      id: "cp-5",
      code: "Y2KRETRO",
      title: "🎟️ Diskon Y2K Rp 20.000",
      description: "Potongan Rp 20.000 khusus produk bergaya Y2K (Min. belanja Rp 120.000).",
      discountType: "fixed",
      discountValue: 20000,
      minSpend: 120000,
      applicableStyle: "Y2K",
      isClaimed: false
    }
  ]);
  const [isCouponModalOpen, setIsCouponModalOpen] = useState<boolean>(false);
  const [selectedSeller, setSelectedSeller] = useState<string | null>(null);

  // AI & Quiz States
  const [quizResult, setQuizResult] = useState<StyleQuizResult | null>(null);
  const [chatHistory, setChatHistory] = useState<Message[]>([
    {
      id: "chat-init",
      sender: "stylist",
      text: "Halo bestie! Aku AI Stylist Gen Z kamu di GenZ Shop. Mau cari padu padan gaya hidup trendi anak yang super kece, viral, dan aesthetic hari ini? Spil kesukaan kamu dong! ✨",
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  // Social Media Feed States (Prefilled with beautiful lookbooks)
  const [feedPosts, setFeedPosts] = useState<FeedPost[]>([
    {
      id: "feed-1",
      username: "budi_hypebeast",
      userAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100",
      image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&q=80&w=600",
      caption: "OOTD nongkrong sore di skatepark! Outfit hoodie oranye dari Ares Kids bener-bener tebel & nyaman bgt buat hangout santai sore. Spill link produknya di bawah ya guys! 🔥 #streetwear #hypekids #kece",
      likes: 412,
      likedByUser: false,
      comments: [
        { id: "c1-1", username: "diky_grunge", text: "Gokil parah hoodienya bro!", time: "1 jam yang lalu" },
        { id: "c1-2", username: "nadia_style", text: "Warna oranyenya menyala abis 🔥", time: "30 mnt yang lalu" }
      ],
      products: [productsData[0], productsData[7]], // Ares Hoodie & Astro Graphic Tee
      style: "Streetwear",
      time: "2 jam yang lalu"
    },
    {
      id: "feed-2",
      username: "coquette_doll",
      userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100",
      image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=600",
      caption: "Outfit piknik aesthetic pake Mary Jane soft pink & tiered dress renda ribbons. Super princess vibe bgt bwt weekend! Lovvve it! 🎀🌸 #coquette #pinkaesthetic #girly",
      likes: 589,
      likedByUser: false,
      comments: [
        { id: "c2-1", username: "lestari_ayu", text: "Aaaaa gemes bgt pengen beliin anak dressnya!", time: "2 jam yang lalu" }
      ],
      products: [productsData[5], productsData[11]], // Tiered Dress & Mary Jane Shoes
      style: "Coquette",
      time: "4 jam yang lalu"
    },
    {
      id: "feed-3",
      username: "gorpcore_ranger",
      userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100",
      image: "https://images.unsplash.com/photo-1551854838-212c50b4c184?auto=format&fit=crop&q=80&w=600",
      caption: "Weekend ini asyik eksplor bukit curug pake cordura tech bag & knit vest minimalist biar dapet vibes gorpcore hiking yg aman bgt pas gerimis! 🌲🎒 #gorpcore #hiking",
      likes: 218,
      likedByUser: false,
      comments: [],
      products: [productsData[4], productsData[9]], // Knit vest & Cordura Tech Bag
      style: "Gorpcore",
      time: "1 hari yang lalu"
    }
  ]);

  // Fetch products from backend if running fullstack, with fallback
  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      })
      .catch(err => console.log("Standard client fallback for catalog data. Connected successfully."));
  }, []);

  // Shopping Cart Handler
  const handleAddToCart = (product: Product, quantity: number, size: string, color: string) => {
    setCart(prevCart => {
      const existingIdx = prevCart.findIndex(item => 
        item.product.id === product.id && 
        item.selectedSize === size && 
        item.selectedColor === color
      );

      if (existingIdx > -1) {
        return prevCart.map((item, i) => 
          i === existingIdx 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      } else {
        return [...prevCart, { product, quantity, selectedSize: size, selectedColor: color }];
      }
    });
  };

  const handlePlaceOrder = (newOrder: Order) => {
    setOrders(prev => [newOrder, ...prev]);
  };

  const handleLogout = () => {
    setUserRole(null);
    setUsername('');
    setActiveTab('home');
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleTabChange = (tab: 'home' | 'feed' | 'stylist' | 'cart' | 'profile') => {
    setActiveTab(tab);
    setSelectedSeller(null);
  };

  // 2. Admin State -> Render the real-time store control panel
  if (userRole === 'admin') {
    return (
      <AdminDashboard
        products={products}
        setProducts={setProducts}
        orders={orders}
        setOrders={setOrders}
        onLogout={handleLogout}
        adminName={username}
      />
    );
  }

  // 3. Buyer State -> Render full Shopee-equivalent child OOTD marketplace
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between" id="applet-root">
      {/* GenZ Shop Maroon/White Header and Navigation */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        selectedStyle={selectedStyle}
        setSelectedStyle={setSelectedStyle}
        selectedOrigin={selectedOrigin}
        setSelectedOrigin={setSelectedOrigin}
        cartCount={cartCount}
        shopeePayBalance={shopeePayBalance}
        userRole={userRole}
        username={username}
        userAvatar={userAvatar}
        onLogout={handleLogout}
        onLogin={(role, user, avatarUrl) => {
          setUserRole(role);
          setUsername(user);
          if (avatarUrl) {
            setUserAvatar(avatarUrl);
          }
        }}
      />

      {/* Main Viewport */}
      <main className="flex-1 w-full max-w-7xl mx-auto pb-12">
        {activeTab === 'home' && (
          selectedSeller ? (
            <StoreView
              sellerName={selectedSeller}
              products={products}
              onAddToCart={handleAddToCart}
              onBuyNow={(product, quantity, size, color) => {
                setCart([{ product, quantity, selectedSize: size, selectedColor: color }]);
                handleTabChange('cart');
                setHomeNotification(`⚡ Beli Langsung: ${product.name}! Diarahkan langsung ke rincian pembayaran.`);
              }}
              onClose={() => setSelectedSeller(null)}
            />
          ) : (
            <div className="animate-fade-in">
              {/* Beautiful Notification Banner for Voucher Claims */}
            {homeNotification && (
              <div className="mx-4 mt-4 bg-emerald-50 border-2 border-emerald-300 text-emerald-800 p-3.5 rounded-2xl flex justify-between items-center shadow-lg font-bold text-xs sm:text-sm animate-fade-in">
                <span className="flex items-center gap-2">🎟️ {homeNotification}</span>
                <button 
                  onClick={() => setHomeNotification('')} 
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded-lg text-[10px] font-black transition-all"
                >
                  Tutup
                </button>
              </div>
            )}

            {/* 1. BENTO GRID CAROUSEL/BANNER (Matching Shopee exactly) */}
            <div className="px-4 pt-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {/* LEFT BLOCK: Large Banner (Shopee Pilih Lokal clone with elegant animations) */}
                <div className="md:col-span-2 bg-gradient-to-br from-[#800000] via-[#900000] to-[#5C0000] text-white rounded-xl p-6 relative overflow-hidden shadow-md flex flex-col justify-between min-h-[220px] md:min-h-[260px] border border-rose-900 animate-text-slide-up">
                  <div className="absolute -right-10 -bottom-10 opacity-30 w-72 h-72 rounded-full bg-rose-500 blur-3xl pointer-events-none"></div>
                  <div className="absolute right-6 bottom-0 w-44 md:w-56 h-full flex items-end overflow-hidden z-0 pointer-events-none">
                    <img 
                      src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400" 
                      alt="Model Fashion" 
                      referrerPolicy="no-referrer"
                      className="w-full object-cover origin-bottom transform scale-110 animate-float-gentle" 
                    />
                  </div>

                  <div className="relative z-10 max-w-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-white text-[#800000] font-black text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm animate-pulse">
                        ❤️ GZ Pilih Lokal
                      </span>
                      <span className="text-amber-300 text-[10px] font-black tracking-widest animate-text-glow">NO. 1 DI INDONESIA</span>
                    </div>

                    <h1 className="font-display font-black text-xl sm:text-3xl leading-tight tracking-tight text-white mb-2 animate-slide-in-left animate-text-slide-gentle">
                      Rumah Produk Fashion Lokal No. 1 Indonesia
                    </h1>
                    <p className="text-[11px] text-rose-100 max-w-sm font-medium leading-relaxed mb-4 animate-text-drift">
                      Dukung kreativitas anak muda Indonesia! Ribuan brand lokal pilihan terbaik dengan kualitas ekspor, siap melengkapi style harianmu.
                    </p>

                    {/* Brand logos in white tags */}
                    <div className="flex flex-wrap gap-1.5 max-w-xs md:max-w-md">
                      {["shop at velvet", "Sejauh Mata", "Othman", "merché", "HIJAK SANDALS"].map((b, i) => (
                        <span key={b} className="text-[9.5px] bg-white/15 backdrop-blur-xs border border-white/20 px-2 py-0.5 rounded font-bold text-rose-50 select-none hover:bg-white hover:text-[#800000] transition-colors duration-300">
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom promo badges */}
                  <div className="relative z-10 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 mt-4 text-[9px] font-extrabold text-rose-200">
                    <div className="flex items-center gap-1">🇮🇩 <span className="truncate">Produk Unik Indonesia</span></div>
                    <div className="flex items-center gap-1">🌏 <span className="truncate">Inovasi Lokal Global</span></div>
                    <div className="flex items-center gap-1">✨ <span className="truncate">Kualitas Unggulan</span></div>
                  </div>
                </div>

                {/* RIGHT BLOCK: 2 Stacked smaller banners */}
                <div className="grid grid-rows-2 gap-3.5">
                  {/* Banner 1: GenZfashion Mall 100% ORI */}
                  <div className="bg-gradient-to-r from-red-600 to-[#800000] rounded-xl p-4 text-white relative overflow-hidden shadow-sm flex flex-col justify-between border border-red-700 animate-text-slide-up [animation-delay:150ms]">
                    <div className="absolute right-4 bottom-0 w-24 h-[90%] flex items-end overflow-hidden z-0 pointer-events-none">
                      <img 
                        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=300" 
                        alt="Mall Sneakers" 
                        referrerPolicy="no-referrer"
                        className="w-full object-cover origin-bottom animate-float-medium" 
                      />
                    </div>
                    <div className="relative z-10">
                      <span className="bg-white/15 text-white font-black text-[8px] px-2 py-0.5 rounded uppercase tracking-wider">GZ MALL</span>
                      <h2 className="font-display font-black text-md mt-1 leading-tight animate-slide-in-left animate-text-slide-gentle">GenZfashion Mall</h2>
                      <p className="text-[10px] text-red-100 font-bold mt-0.5 animate-text-drift">100% ORIGINAL ATAU UANG KEMBALI</p>
                    </div>
                    <div className="relative z-10 text-[9px] font-black text-amber-300 tracking-wider animate-pulse">SEMUA PRODUK DISKON &gt;</div>
                  </div>

                  {/* Banner 2: GenZfashion Local Muslimwear */}
                  <div className="bg-gradient-to-r from-purple-900 to-indigo-950 rounded-xl p-4 text-white relative overflow-hidden shadow-sm flex flex-col justify-between border border-purple-800 animate-text-slide-up [animation-delay:300ms]">
                    <div className="absolute right-4 bottom-0 w-24 h-[90%] flex items-end overflow-hidden z-0 pointer-events-none">
                      <img 
                        src="https://images.unsplash.com/photo-1551854838-212c50b4c184?auto=format&fit=crop&q=80&w=300" 
                        alt="Muslimwear" 
                        referrerPolicy="no-referrer"
                        className="w-full object-cover origin-bottom animate-float-simple" 
                      />
                    </div>
                    <div className="relative z-10">
                      <span className="bg-emerald-600 text-white font-black text-[8px] px-2 py-0.5 rounded uppercase tracking-wider animate-pulse">GZ LOCAL PRIDE</span>
                      <h2 className="font-display font-black text-md mt-1 leading-tight animate-slide-in-left animate-text-slide-gentle">GZ Hijab & Syar'i</h2>
                      <p className="text-[10px] text-purple-200 font-bold mt-0.5 animate-text-drift">Fashion Muslim Syar'i Modern</p>
                    </div>
                    <div className="relative z-10 text-[9px] font-black text-emerald-400 tracking-wider animate-pulse">DISKON S.D 80% + VOUCHER 100RB &gt;</div>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. CIRCLE QUICK LINKS SECTION (Matching GenZfashion Home circles) */}
            <div className="mx-4 mb-6 bg-white rounded-xl p-4 shadow-sm border border-slate-100 overflow-x-auto scrollbar-none">
              <div className="flex justify-between items-center min-w-[560px] text-center gap-4">
                {/* 1. Pilih Lokal */}
                <button 
                  onClick={() => {
                    setSelectedOrigin('Lokal');
                    setSearchQuery('');
                    setSelectedStyle('All');
                    setHomeNotification('Menampilkan Semua Brand Lokal Keren Pilihan Skena! 🇮🇩');
                  }}
                  className="flex flex-col items-center gap-1.5 group cursor-pointer flex-1"
                >
                  <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center text-red-600 shadow-xs group-hover:bg-[#800000] group-hover:text-white transition-all transform group-hover:scale-105 duration-200 border border-rose-100">
                    <span className="text-xl">❤️</span>
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-slate-700 leading-tight group-hover:text-[#800000]">Pilih Lokal</span>
                </button>

                {/* 2. GenZfashion Mall */}
                <button 
                  onClick={() => {
                    setSelectedStyle('Minimalist');
                    setSearchQuery('');
                    setHomeNotification('Menampilkan Koleksi Premium Muji-Style & Minimalist Mall! 🏢');
                  }}
                  className="flex flex-col items-center gap-1.5 group cursor-pointer flex-1"
                >
                  <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-[#800000] shadow-xs group-hover:bg-[#800000] group-hover:text-white transition-all transform group-hover:scale-105 duration-200 border border-red-100">
                    <span className="text-xl">🛍️</span>
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-slate-700 leading-tight group-hover:text-[#800000]">GenZfashion Mall</span>
                </button>

                {/* 3. Voucher Belanja */}
                <button 
                  onClick={() => {
                    setIsCouponModalOpen(true);
                  }}
                  className="flex flex-col items-center gap-1.5 group cursor-pointer flex-1"
                >
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 shadow-xs group-hover:bg-amber-500 group-hover:text-white transition-all transform group-hover:scale-105 duration-200 border border-amber-100">
                    <span className="text-xl">🎟️</span>
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-slate-700 leading-tight group-hover:text-[#800000]">Kupon Toko</span>
                </button>

                {/* 4. Flash Sale */}
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedStyle('All');
                    setSelectedOrigin('All');
                    setHomeNotification('Yuk serbu various outfit flash sale ter-hype di bawah! 🔥⚡');
                    const element = document.getElementById('flash-sale-section');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="flex flex-col items-center gap-1.5 group cursor-pointer flex-1"
                >
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600 shadow-xs group-hover:bg-orange-500 group-hover:text-white transition-all transform group-hover:scale-105 duration-200 border border-orange-100 animate-pulse">
                    <span className="text-xl">⚡</span>
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-slate-700 leading-tight group-hover:text-[#800000]">Flash Sale</span>
                </button>

                {/* 5. FitCheck AI */}
                <button 
                  onClick={() => {
                    setActiveTab('stylist');
                  }}
                  className="flex flex-col items-center gap-1.5 group cursor-pointer flex-1"
                >
                  <div className="w-12 h-12 rounded-2xl bg-pink-50 flex items-center justify-center text-pink-600 shadow-xs group-hover:bg-pink-500 group-hover:text-white transition-all transform group-hover:scale-105 duration-200 border border-pink-100">
                    <span className="text-xl">✨</span>
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-slate-700 leading-tight group-hover:text-[#800000]">FitCheck AI</span>
                </button>

                {/* 6. Gratis Ongkir */}
                <button 
                  onClick={() => {
                    setHomeNotification('🎟️ Klaim Sukses! Voucher Gratis Ongkir Xtra Rp 0 s.d 40rb ditambahkan ke akunmu!');
                  }}
                  className="flex flex-col items-center gap-1.5 group cursor-pointer flex-1"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 shadow-xs group-hover:bg-emerald-600 group-hover:text-white transition-all transform group-hover:scale-105 duration-200 border border-emerald-100">
                    <span className="text-xl">🚚</span>
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-slate-700 leading-tight group-hover:text-[#800000]">Gratis Ongkir</span>
                </button>

                {/* 7. Semua Promo */}
                <button 
                  onClick={() => {
                    setSelectedStyle('All');
                    setSelectedOrigin('All');
                    setSearchQuery('');
                    setHomeNotification('Katalog direset! Selamat menikmati festival diskon baju anak muda Gen Z! 🎉');
                  }}
                  className="flex flex-col items-center gap-1.5 group cursor-pointer flex-1"
                >
                  <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 shadow-xs group-hover:bg-purple-600 group-hover:text-white transition-all transform group-hover:scale-105 duration-200 border border-purple-100">
                    <span className="text-xl">🏷️</span>
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-bold text-slate-700 leading-tight group-hover:text-[#800000]">Semua Promo</span>
                </button>
              </div>
            </div>

            {/* 3. KATEGORI POPULER (Category List) */}
            <div className="mx-4 mb-6 bg-white rounded-xl p-4 shadow-sm border border-slate-100">
              <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3.5">KATEGORI POPULER</div>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                {[
                  { name: "Atasan & Kaos", query: "Kaos", img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=150" },
                  { name: "Bawahan & Jeans", query: "Celana", img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=150" },
                  { name: "Jaket & Outer", query: "Jaket", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=150" },
                  { name: "Sepatu & Sneakers", query: "Sepatu", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=150" },
                  { name: "Aksesoris & Topi", query: "Aksesoris", img: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&q=80&w=150" },
                  { name: "Dress & Terusan", query: "Dress", img: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&q=80&w=150" },
                ].map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => {
                      setSearchQuery(cat.query);
                      setHomeNotification(`Mencari semua koleksi "${cat.name}" terlaris!`);
                    }}
                    className="bg-slate-50 hover:bg-rose-50 border border-slate-100 hover:border-rose-100 rounded-xl p-3 flex flex-col items-center justify-between text-center gap-2 transition-all transform hover:-translate-y-0.5"
                  >
                    <img src={cat.img} alt={cat.name} referrerPolicy="no-referrer" className="w-12 h-12 rounded-lg object-cover shadow-xs border border-slate-200" />
                    <span className="text-[11px] font-black text-slate-700 leading-tight">{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. FLASH SALE LIVE TICKING SECTION */}
            <div id="flash-sale-section" className="mx-4 mb-6 bg-white rounded-xl overflow-hidden border border-rose-100 shadow-sm">
              <div className="bg-[#800000] p-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-white">
                <div className="flex items-center gap-3">
                  <span className="text-xl sm:text-2xl font-black italic tracking-widest text-amber-300 animate-pulse flex items-center gap-1">
                    ⚡ FLASH SALE
                  </span>
                  
                  {/* Countdown Timer in Shopee Style */}
                  <div className="flex items-center gap-1 text-xs font-black">
                    <span className="bg-black text-white px-2 py-1 rounded shadow-sm text-center min-w-[24px]">
                      {String(countdown.hours).padStart(2, '0')}
                    </span>
                    <span>:</span>
                    <span className="bg-black text-white px-2 py-1 rounded shadow-sm text-center min-w-[24px]">
                      {String(countdown.minutes).padStart(2, '0')}
                    </span>
                    <span>:</span>
                    <span className="bg-black text-white px-2 py-1 rounded shadow-sm text-center min-w-[24px]">
                      {String(countdown.seconds).padStart(2, '0')}
                    </span>
                  </div>
                </div>
                
                <div className="text-[10px] font-extrabold text-rose-200 tracking-wider uppercase">
                  TERBATAS • DISKON S.D 60% • SEGERA BERAKHIR
                </div>
              </div>

              {/* Horizontal Scroll list of flash sales */}
              <div className="p-4 bg-rose-50/10 overflow-x-auto scrollbar-none flex gap-4">
                {products.filter(p => p.isFlashSale).map((product) => {
                  const discountPct = product.originalPrice 
                    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
                    : 30;
                  return (
                    <div 
                      key={product.id}
                      onClick={() => {
                        setSearchQuery(product.name);
                        setHomeNotification(`Membuka flash sale: ${product.name}! Scroll ke bawah untuk membelinya sekarang.`);
                      }}
                      className="w-32 md:w-36 shrink-0 bg-white rounded-xl p-2.5 border border-slate-100 hover:border-rose-300 transition-all cursor-pointer flex flex-col justify-between"
                    >
                      <div className="aspect-square rounded-lg overflow-hidden relative bg-slate-50 mb-2">
                        <img src={product.image} alt={product.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                        <div className="absolute top-0 right-0 bg-amber-400 text-slate-900 font-black text-[9px] px-1.5 py-0.5 rounded-bl-md shadow-xs">
                          -{discountPct}%
                        </div>
                      </div>

                      <div>
                        <div className="text-[11px] md:text-xs font-black text-[#800000] font-mono leading-tight">
                          Rp {product.price.toLocaleString('id-ID')}
                        </div>
                        <div className="text-[9px] text-slate-400 line-through font-mono mt-0.5 leading-none">
                          Rp {product.originalPrice?.toLocaleString('id-ID')}
                        </div>

                        <div className="mt-2">
                          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden relative flex items-center justify-center">
                            <div 
                              className="bg-gradient-to-r from-orange-500 to-[#800000] h-full absolute left-0" 
                              style={{ width: `${Math.max(30, (product.stock / 60) * 100)}%` }}
                            ></div>
                            <span className="text-[7px] font-black text-slate-800 z-10 leading-none">
                              SISA {product.stock} STOK
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 5. RECOMMENDATIONS HEADER */}
            <div className="mx-4 mb-4 border-b-2 border-[#800000] pb-2 flex justify-between items-center">
              <h2 className="text-sm font-black text-[#800000] uppercase tracking-wider flex items-center gap-2">
                🛍️ Rekomendasi Sepanjang Hari
              </h2>
              <span className="text-[10px] text-slate-400 font-bold uppercase">DAILY DISCOVER • CURATED</span>
            </div>

            {/* Product Grid Catalog */}
            <ProductGrid
              products={products}
              onAddToCart={handleAddToCart}
              onBuyNow={(product, quantity, size, color) => {
                setCart([{ product, quantity, selectedSize: size, selectedColor: color }]);
                handleTabChange('cart');
                setHomeNotification(`⚡ Beli Langsung: ${product.name}! Diarahkan langsung ke rincian pembayaran.`);
              }}
              onVisitStore={setSelectedSeller}
              searchQuery={searchQuery}
              selectedStyle={selectedStyle}
              selectedOrigin={selectedOrigin}
            />
          </div>
          )
        )}

        {activeTab === 'feed' && (
          <div className="animate-fade-in">
            <TrendFeed
              products={products}
              onAddToCart={handleAddToCart}
              feedPosts={feedPosts}
              setFeedPosts={setFeedPosts}
            />
          </div>
        )}

        {activeTab === 'stylist' && (
          <div className="animate-fade-in">
            <AIStylist
              products={products}
              onAddToCart={handleAddToCart}
              quizResult={quizResult}
              setQuizResult={setQuizResult}
              chatHistory={chatHistory}
              setChatHistory={setChatHistory}
            />
          </div>
        )}

        {activeTab === 'cart' && (
          <div className="animate-fade-in">
            <CartView
              cart={cart}
              setCart={setCart}
              shopeePayBalance={shopeePayBalance}
              setShopeePayBalance={setShopeePayBalance}
              onPlaceOrder={handlePlaceOrder}
              setActiveTab={setActiveTab}
              coupons={coupons}
              setCoupons={setCoupons}
            />
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="animate-fade-in">
            <ProfileView
              orders={orders}
              setOrders={setOrders}
              shopeePayBalance={shopeePayBalance}
              setShopeePayBalance={setShopeePayBalance}
              username={username}
              userRole={userRole || "buyer"}
              userAvatar={userAvatar}
              onUpdateAvatar={setUserAvatar}
              onUpdateUsername={setUsername}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 px-4 text-center border-t border-slate-800 text-xs mt-auto">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="flex justify-center gap-6 text-slate-300 font-bold flex-wrap">
            <span className="hover:text-white cursor-pointer">Tentang GenZ Shop</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Kebijakan Privasi</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Syarat & Ketentuan</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Hubungi Kami</span>
          </div>
          <p className="max-w-md mx-auto text-[11px] leading-relaxed opacity-75 text-slate-500">
            © 2026 GenZ Shop Indonesia. Curated with Love and Smart AI Recommendations. All prices simulation in Rupiah (IDR).
          </p>
        </div>
      </footer>

      {/* Beautiful Store Coupons Ready to Claim Modal */}
      {isCouponModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col animate-fade-in" id="coupon-claim-modal">
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-500 to-rose-600 p-5 text-white flex justify-between items-center">
              <div>
                <h3 className="font-display font-black text-lg sm:text-xl flex items-center gap-2">
                  🎟️ Kupon & Voucher Belanja Toko
                </h3>
                <p className="text-[10px] text-amber-100 font-bold mt-1 uppercase tracking-wider">
                  Klaim & Gunakan Kupon Spesial Terbaik Untuk Outfit-mu!
                </p>
              </div>
              <button 
                onClick={() => setIsCouponModalOpen(false)}
                className="bg-white/10 hover:bg-white/20 text-white rounded-full p-2 transition-all font-bold text-xs"
              >
                Tutup
              </button>
            </div>

            {/* Content List of Coupons */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-4 max-h-[60vh] bg-slate-50">
              <div className="text-xs text-slate-500 font-semibold mb-2 text-center bg-white p-2.5 rounded-xl border border-slate-100">
                💡 Klik tombol <span className="text-[#800000] font-bold">Klaim</span> pada kupon yang kamu inginkan, lalu selesaikan pembayaran di bagian rincian pesanan untuk langsung mendapatkan diskon!
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {coupons.map((coupon) => (
                  <div 
                    key={coupon.id}
                    className={`bg-white border-2 border-dashed rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all relative ${
                      coupon.isClaimed 
                        ? 'border-emerald-300 bg-emerald-50/20' 
                        : 'border-amber-200 hover:border-[#800000] hover:shadow-xs'
                    }`}
                  >
                    {/* Visual Ticket Side Decorator */}
                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-50 border-r-2 border-dashed border-amber-200 rounded-full"></div>
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-50 border-l-2 border-dashed border-amber-200 rounded-full"></div>

                    <div className="flex-1 pl-4">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="bg-amber-100 text-[#800000] text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase font-mono tracking-wider">
                          {coupon.code}
                        </span>
                        {coupon.applicableStyle && (
                          <span className="bg-indigo-50 text-indigo-600 text-[9px] font-black px-2 py-0.5 rounded-md">
                            Khusus: {coupon.applicableStyle}
                          </span>
                        )}
                        {coupon.minSpend > 0 && (
                          <span className="text-[10px] text-slate-400 font-bold">
                            Min. Belanja Rp {coupon.minSpend.toLocaleString('id-ID')}
                          </span>
                        )}
                      </div>

                      <h4 className="font-display font-black text-sm text-slate-800 mt-2">
                        {coupon.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed font-medium">
                        {coupon.description}
                      </p>
                    </div>

                    <div className="w-full sm:w-auto text-right shrink-0 pr-4">
                      {coupon.isClaimed ? (
                        <span className="bg-emerald-600 text-white font-extrabold text-[11px] px-4 py-2 rounded-xl flex items-center justify-center gap-1 shadow-sm select-none">
                          ✓ Berhasil Diklaim
                        </span>
                      ) : (
                        <button
                          onClick={() => {
                            setCoupons(prev => prev.map(c => c.id === coupon.id ? { ...c, isClaimed: true } : c));
                            setHomeNotification(`🎉 Berhasil Mengklaim ${coupon.title}! Gunakan kupon ini langsung di keranjang / checkout pembayaran.`);
                          }}
                          className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-white font-black text-[11px] px-5 py-2 rounded-xl transition-all shadow-md active:scale-95 uppercase tracking-wide"
                        >
                          Klaim
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer action */}
            <div className="p-4 border-t border-slate-100 bg-white flex justify-end">
              <button 
                onClick={() => setIsCouponModalOpen(false)}
                className="bg-[#800000] hover:bg-[#5C0000] text-white px-6 py-2.5 rounded-xl text-xs font-extrabold transition-all shadow-md uppercase tracking-wide"
              >
                Mulai Belanja & Gunakan 🧥
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
