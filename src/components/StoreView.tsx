import React, { useState } from 'react';
import { Star, MapPin, Search, ArrowLeft, Heart, MessageCircle, Calendar, ShieldCheck, ShoppingBag, Info, Ticket, Check } from 'lucide-react';
import { Product } from '../types';
import ProductGrid from './ProductGrid';

interface StoreViewProps {
  sellerName: string;
  products: Product[];
  onAddToCart: (product: Product, quantity: number, size: string, color: string) => void;
  onBuyNow: (product: Product, quantity: number, size: string, color: string) => void;
  onClose: () => void;
}

export default function StoreView({
  sellerName,
  products,
  onAddToCart,
  onBuyNow,
  onClose
}: StoreViewProps) {
  const [storeSearch, setStoreSearch] = useState('');
  const [activeSubTab, setActiveSubTab] = useState<'products' | 'coupons' | 'about'>('products');
  const [isFollowed, setIsFollowed] = useState(false);
  const [followers, setFollowers] = useState(14200);
  const [claimedStoreCoupons, setClaimedStoreCoupons] = useState<string[]>([]);
  const [chatSent, setChatSent] = useState(false);

  // Filter products by this seller
  const sellerProducts = products.filter(p => p.seller === sellerName);

  // Filter products by store search
  const displayedProducts = sellerProducts.filter(p => 
    p.name.toLowerCase().includes(storeSearch.toLowerCase()) ||
    p.description.toLowerCase().includes(storeSearch.toLowerCase())
  );

  const handleFollowClick = () => {
    if (isFollowed) {
      setIsFollowed(false);
      setFollowers(prev => prev - 1);
    } else {
      setIsFollowed(true);
      setFollowers(prev => prev + 1);
    }
  };

  const storeCoupons = [
    { id: 'sc-1', code: 'STORESALE10', title: 'Diskon Spesial 10%', desc: 'Tanpa min. belanja khusus produk toko ini.', type: 'percentage', val: 10 },
    { id: 'sc-2', code: 'LOYALTY20K', title: 'Voucher Pengikut Rp 20.000', desc: 'Minimal belanja Rp 100.000 untuk pengikut baru.', type: 'fixed', val: 20000 },
    { id: 'sc-3', code: 'FREEONGSTORE', title: 'Subsidi Ongkir Toko Rp 15.000', desc: 'Minimal belanja Rp 50.000.', type: 'shipping', val: 15000 }
  ];

  return (
    <div className="px-4 pt-4 pb-8 max-w-7xl mx-auto space-y-6" id="store-view-container">
      {/* Back to Home Button */}
      <div className="flex items-center gap-3">
        <button 
          onClick={onClose}
          className="flex items-center gap-2 text-xs font-extrabold text-[#800000] bg-rose-50 hover:bg-rose-100 px-4 py-2 rounded-xl transition-all shadow-xs"
          id="btn-back-to-mall"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Mall Utama</span>
        </button>
        <span className="text-slate-300 text-sm">/</span>
        <span className="text-xs font-bold text-slate-500">Halaman Toko</span>
      </div>

      {/* 1. STORE HEADER CARD */}
      <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm" id="store-header-card">
        {/* Banner cover */}
        <div className="h-28 sm:h-36 bg-gradient-to-r from-[#800000] via-[#5C0000] to-rose-950 relative p-4 flex items-end">
          <div className="absolute inset-0 bg-black/10"></div>
          {/* Cover decorative shapes */}
          <div className="absolute right-0 top-0 w-48 h-full bg-white/5 skew-x-12 transform origin-top-right"></div>
          <div className="absolute left-1/3 bottom-0 w-24 h-16 bg-rose-500/10 rounded-full blur-xl"></div>
          
          <div className="relative z-10 flex items-center gap-1 text-[10px] sm:text-xs font-extrabold bg-black/35 backdrop-blur-xs text-white px-3 py-1 rounded-full border border-white/10">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>Star+ Seller Terverifikasi</span>
          </div>
        </div>

        {/* Store Profile Info Grid */}
        <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Profile Name & Follow Action */}
          <div className="flex items-center gap-4 border-b md:border-b-0 md:border-r border-slate-100 pb-5 md:pb-0 pr-0 md:pr-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-amber-400 to-rose-600 p-1 flex items-center justify-center shrink-0 shadow-md">
              <div className="w-full h-full bg-slate-900 text-white rounded-full flex items-center justify-center font-display font-black text-xl sm:text-2xl uppercase">
                {sellerName.substring(0, 2)}
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h2 className="font-display font-black text-base sm:text-lg text-slate-800 truncate leading-tight">
                  {sellerName}
                </h2>
                <span className="bg-[#800000] text-white text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0 shadow-xs">
                  STAR+
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-bold mt-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-500" />
                <span>Indonesia</span>
              </p>

              {/* Header buttons */}
              <div className="flex gap-2 mt-3.5">
                <button
                  onClick={handleFollowClick}
                  className={`flex-1 text-center py-2 px-3 rounded-xl text-xs font-extrabold transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow-sm ${
                    isFollowed 
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                      : 'bg-[#800000] hover:bg-[#5C0000] text-white'
                  }`}
                  id="btn-store-follow"
                >
                  {isFollowed ? (
                    <>
                      <Check className="w-3.5 h-3.5 stroke-[3px]" />
                      <span>Mengikuti</span>
                    </>
                  ) : (
                    <span>+ Ikuti Toko</span>
                  )}
                </button>

                <button
                  onClick={() => {
                    setChatSent(true);
                    setTimeout(() => setChatSent(false), 3000);
                  }}
                  className="bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-600 px-3.5 py-2 rounded-xl transition-all active:scale-95 flex items-center justify-center"
                  id="btn-store-chat"
                >
                  <MessageCircle className="w-4 h-4 text-[#800000]" />
                </button>
              </div>

              {chatSent && (
                <div className="text-[9px] text-center font-bold text-emerald-600 mt-1 bg-emerald-50 p-1 rounded-md animate-fade-in">
                  Kirim pesan template sukses! 💬
                </div>
              )}
            </div>
          </div>

          {/* Store Statistics */}
          <div className="col-span-1 md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs sm:text-sm pl-0 md:pl-2">
            <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider mb-0.5">Penilaian</span>
              <div className="flex items-center text-slate-800 font-black gap-1">
                <Star className="w-4 h-4 fill-amber-400 stroke-none" />
                <span>4.8 <span className="text-[10px] text-slate-400 font-bold font-sans">(10k+ Ulasan)</span></span>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider mb-0.5">Produk</span>
              <p className="text-slate-800 font-black">
                {sellerProducts.length} <span className="text-[10px] text-slate-400 font-bold">Outfit Skena</span>
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl col-span-2 sm:col-span-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider mb-0.5">Pengikut</span>
              <p className="text-[#800000] font-black font-mono">
                {followers.toLocaleString('id-ID')} <span className="text-[10px] text-slate-400 font-bold font-sans">Skena Lovers</span>
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider mb-0.5">Performa Chat</span>
              <p className="text-emerald-600 font-black">98% <span className="text-[10px] text-slate-400 font-bold">(Sangat Cepat)</span></p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider mb-0.5">Bergabung</span>
              <p className="text-slate-800 font-black flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                <span>2023 <span className="text-[10px] text-slate-400 font-bold">(3 Th lalu)</span></span>
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl col-span-2 sm:col-span-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider mb-0.5">Slogan Toko</span>
              <p className="text-slate-600 text-[10px] font-bold italic line-clamp-1">"Fashion Lokal Kualitas Ekspor!"</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. STORE SUB NAVIGATION & SEARCH */}
      <div className="bg-white rounded-2xl p-2.5 sm:p-4 border border-slate-100 shadow-xs flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4" id="store-nav-section">
        {/* Navigation Tabs */}
        <div className="flex gap-1 bg-slate-50 p-1 rounded-xl">
          <button
            onClick={() => setActiveSubTab('products')}
            className={`flex-1 sm:flex-initial text-center px-4 py-2 rounded-lg text-xs font-extrabold transition-all ${
              activeSubTab === 'products'
                ? 'bg-[#800000] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100'
            }`}
          >
            Semua Produk ({sellerProducts.length})
          </button>
          
          <button
            onClick={() => setActiveSubTab('coupons')}
            className={`flex-1 sm:flex-initial text-center px-4 py-2 rounded-lg text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 ${
              activeSubTab === 'coupons'
                ? 'bg-[#800000] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100'
            }`}
          >
            <Ticket className="w-3.5 h-3.5" />
            <span>Kupon Spesial ({storeCoupons.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('about')}
            className={`flex-1 sm:flex-initial text-center px-4 py-2 rounded-lg text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 ${
              activeSubTab === 'about'
                ? 'bg-[#800000] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            <span>Profil Toko</span>
          </button>
        </div>

        {/* Dynamic Search Within Store */}
        {activeSubTab === 'products' && (
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={`Cari produk di dalam ${sellerName}...`}
              value={storeSearch}
              onChange={(e) => setStoreSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:bg-white focus:ring-1 focus:ring-[#800000] focus:border-[#800000] transition-all outline-none text-slate-800"
              id="store-search-input"
            />
          </div>
        )}
      </div>

      {/* 3. SUB TAB VIEWS */}
      <div id="store-content-view">
        {activeSubTab === 'products' && (
          <div className="space-y-4 animate-text-slide-up">
            {/* Summary details */}
            <div className="flex justify-between items-center bg-slate-50/50 p-2.5 rounded-xl border border-slate-100 text-[10px] text-slate-500 font-extrabold">
              <span>MENAMPILKAN {displayedProducts.length} DARI {sellerProducts.length} OUTFIT TOKO</span>
              {storeSearch && (
                <button 
                  onClick={() => setStoreSearch('')} 
                  className="text-[#800000] underline uppercase hover:text-[#5C0000]"
                >
                  Hapus Pencarian
                </button>
              )}
            </div>

            {displayedProducts.length === 0 ? (
              <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center text-slate-400 flex flex-col items-center justify-center space-y-3">
                <ShoppingBag className="w-12 h-12 text-slate-200 stroke-[1.5]" />
                <h4 className="font-display font-black text-slate-800 text-sm">Produk Tidak Ditemukan</h4>
                <p className="text-xs text-slate-500 max-w-sm">
                  Tidak ada kecocokan produk untuk pencarian "<b>{storeSearch}</b>" di dalam toko ini. Coba gunakan kata kunci lainnya.
                </p>
              </div>
            ) : (
              <ProductGrid
                products={displayedProducts}
                onAddToCart={onAddToCart}
                onBuyNow={onBuyNow}
                searchQuery=""
                selectedStyle="All"
                selectedOrigin="All"
              />
            )}
          </div>
        )}

        {activeSubTab === 'coupons' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-text-slide-up">
            {storeCoupons.map((coupon) => {
              const isClaimed = claimedStoreCoupons.includes(coupon.id);
              return (
                <div 
                  key={coupon.id} 
                  className={`bg-white border-2 border-dashed rounded-2xl p-4 relative flex flex-col justify-between overflow-hidden shadow-xs border-amber-200 ${
                    isClaimed ? 'bg-emerald-50/20 border-emerald-300' : 'hover:border-[#800000]'
                  }`}
                >
                  {/* Decorative Ticket Circles */}
                  <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-50 border-r-2 border-dashed border-slate-100 rounded-full"></div>
                  <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-50 border-l-2 border-dashed border-slate-100 rounded-full"></div>

                  <div className="pl-3 pr-3">
                    <span className="bg-amber-100 text-[#800000] text-[9px] font-mono font-black px-2 py-0.5 rounded uppercase tracking-wider">
                      {coupon.code}
                    </span>
                    <h4 className="font-display font-black text-sm text-slate-800 mt-2.5">
                      {coupon.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-1 font-medium leading-relaxed">
                      {coupon.desc}
                    </p>
                  </div>

                  <div className="border-t border-slate-50 pt-3 mt-4 flex items-center justify-between pl-3 pr-3">
                    <span className="text-[10px] text-slate-400 font-bold">Masa Berlaku: 30 Hari</span>
                    {isClaimed ? (
                      <span className="bg-emerald-600 text-white font-extrabold text-[10px] px-3.5 py-1.5 rounded-xl flex items-center gap-1 select-none shadow-xs">
                        ✓ Klaim Sukses
                      </span>
                    ) : (
                      <button
                        onClick={() => {
                          setClaimedStoreCoupons(prev => [...prev, coupon.id]);
                        }}
                        className="bg-amber-500 hover:bg-amber-600 text-white font-black text-[10px] px-4 py-1.5 rounded-xl transition-all shadow-xs active:scale-95 uppercase tracking-wide"
                      >
                        Klaim Voucher
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeSubTab === 'about' && (
          <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 space-y-6 animate-text-slide-up">
            <div>
              <h3 className="font-display font-black text-slate-800 text-sm sm:text-base flex items-center gap-2">
                🏠 Tentang Toko {sellerName}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mt-2 font-medium">
                Kami adalah official store yang berdedikasi tinggi untuk melestarikan dan mengembangkan industri mode lokal di Indonesia. Mengusung gaya berpakaian khas anak muda (streetwear, gorpcore, Y2K) kami mengolah bahan-bahan premium berkualitas tinggi untuk memberikan kebanggaan berpakaian buatan lokal (Local Pride) bernilai ekspor.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-50 pt-6">
              <div className="bg-slate-50 p-4 rounded-2xl">
                <h4 className="text-xs font-black text-slate-800">📍 Lokasi & Operasional</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  Kami memproses semua pengiriman langsung dari pusat pergudangan kami di <b>Jakarta Selatan & Bandung</b> untuk memastikan pengemasan rapi dan durasi pengiriman maksimal.
                </p>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl">
                <h4 className="text-xs font-black text-slate-800">🛡️ Jaminan Pelanggan Toko</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  Semua produk kami terverifikasi 100% original. Garansi penukaran ukuran (size-exchange) gratis dalam waktu 3x24 jam jika pembeli kurang puas dengan produk.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
