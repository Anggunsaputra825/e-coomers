import React, { useState } from 'react';
import { Search, ShoppingBag, Bot, Tv, Compass, User, Sparkles, LogOut, ShieldCheck, Bell, HelpCircle, Globe, Facebook, Instagram, Shield, Key, LogIn } from 'lucide-react';
import { GenZStyle } from '../types';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeTab: 'home' | 'feed' | 'stylist' | 'cart' | 'profile';
  setActiveTab: (tab: 'home' | 'feed' | 'stylist' | 'cart' | 'profile') => void;
  selectedStyle: GenZStyle | 'All';
  setSelectedStyle: (style: GenZStyle | 'All') => void;
  selectedOrigin: 'All' | 'Lokal' | 'Luar Negeri';
  setSelectedOrigin: (origin: 'All' | 'Lokal' | 'Luar Negeri') => void;
  cartCount: number;
  shopeePayBalance: number;
  userRole: 'buyer' | 'admin' | null;
  username: string;
  userAvatar?: string;
  onLogout: () => void;
  onLogin: (role: 'buyer' | 'admin', username: string, avatarUrl?: string) => void;
}

export default function Header({
  searchQuery,
  setSearchQuery,
  activeTab,
  setActiveTab,
  selectedStyle,
  setSelectedStyle,
  selectedOrigin,
  setSelectedOrigin,
  cartCount,
  shopeePayBalance,
  userRole,
  username,
  userAvatar,
  onLogout,
  onLogin
}: HeaderProps) {
  const [showLoginDropdown, setShowLoginDropdown] = useState(false);
  const [loginRole, setLoginRole] = useState<'buyer' | 'admin'>('buyer');
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const styles: (GenZStyle | 'All')[] = ['All', 'Streetwear', 'Y2K', 'Thrift/Vintage', 'Gorpcore', 'Minimalist', 'Coquette', 'Indie/Grunge'];

  const trendingKeywords = [
    "Kemeja Oversized",
    "Wide Leg Jeans",
    "Jaket Varsity",
    "Coquette Dress",
    "Sling Bag Retro",
    "Platform Sneakers",
    "Aesthetic Hoodie"
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-100 shadow-sm">
      {/* 1. TOP LINE INFO BAR (Solid Maroon Light / Deep Red) */}
      <div className="bg-[#700000] text-rose-100 text-[10.5px] py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center font-medium">
          {/* Left Menus */}
          <div className="flex gap-4 items-center">
            <span className="hover:text-white cursor-pointer flex items-center gap-1.5 font-bold transition-colors">
              <ShieldCheck className="w-3.5 h-3.5" /> Seller Centre
            </span>
            <span className="border-l border-rose-800/60 h-3"></span>
            <span className="hover:text-white cursor-pointer transition-colors">Mulai Berjualan</span>
            <span className="border-l border-rose-800/60 h-3"></span>
            <span className="hover:text-white cursor-pointer transition-colors">Download</span>
            <span className="border-l border-rose-800/60 h-3"></span>
            <span className="flex items-center gap-1.5">
              <span>Ikuti kami di</span>
              <button className="hover:text-white p-0.5 rounded transition-colors" title="Facebook">
                <Facebook className="w-3 h-3" />
              </button>
              <button className="hover:text-white p-0.5 rounded transition-colors" title="Instagram">
                <Instagram className="w-3 h-3" />
              </button>
            </span>
          </div>

          {/* Right Menus */}
          <div className="flex gap-4 items-center">
            <span className="hover:text-white cursor-pointer flex items-center gap-1 transition-colors">
              <Bell className="w-3.5 h-3.5" /> Notifikasi
            </span>
            <span className="hover:text-white cursor-pointer flex items-center gap-1 transition-colors">
              <HelpCircle className="w-3.5 h-3.5" /> Bantuan
            </span>
            <span className="hover:text-white cursor-pointer flex items-center gap-1 transition-colors">
              <Globe className="w-3.5 h-3.5" /> Bahasa Indonesia
            </span>
            <span className="border-l border-rose-800/60 h-3"></span>
            
            <div className="relative">
              {userRole ? (
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setShowLoginDropdown(!showLoginDropdown)}
                    className="text-white hover:text-amber-300 font-bold flex items-center gap-1.5 bg-white/10 hover:bg-white/15 px-2.5 py-1 rounded-lg transition-all"
                  >
                    @{username} 
                    <span className="text-[8px] bg-amber-400 text-slate-900 px-1.5 py-0.2 rounded font-black tracking-wide uppercase">{userRole}</span>
                  </button>
                  <button 
                    onClick={onLogout}
                    className="bg-white/10 hover:bg-[#990000] text-rose-200 hover:text-white px-2 py-1 rounded-lg font-black text-[9.5px] transition-all"
                    title="Keluar"
                  >
                    <LogOut className="w-3 h-3 inline" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowLoginDropdown(!showLoginDropdown)}
                  className="hover:text-amber-300 font-bold bg-white/10 hover:bg-white/15 px-3 py-1 rounded-lg transition-all flex items-center gap-1.5"
                >
                  <LogIn className="w-3.5 h-3.5" /> Log In
                </button>
              )}

              {/* FLOATING LOGIN DROPDOWN (Right aligned) */}
              {showLoginDropdown && (
                <div className="absolute right-0 mt-2.5 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 p-4.5 text-slate-800 z-50 animate-fade-in space-y-3.5 text-left">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                    <span className="text-xs font-black text-[#800000] tracking-wider uppercase">Ganti / Masuk Akun</span>
                    <button 
                      onClick={() => setShowLoginDropdown(false)}
                      className="text-slate-300 hover:text-slate-500 text-xs font-black"
                    >
                      ✕
                    </button>
                  </div>

                  {loginError && (
                    <div className="p-2 bg-red-50 border border-red-100 text-red-600 rounded-lg text-[10px] font-semibold leading-relaxed">
                      ⚠️ {loginError}
                    </div>
                  )}

                  {/* Switcher */}
                  <div className="grid grid-cols-2 gap-1 bg-slate-50 p-1 rounded-lg">
                    <button
                      type="button"
                      onClick={() => {
                        setLoginRole('buyer');
                        setLoginUsername('');
                        setLoginError('');
                      }}
                      className={`py-1.5 text-[11px] font-black rounded-md transition-all text-center ${
                        loginRole === 'buyer'
                          ? 'bg-white text-[#800000] shadow-xs'
                          : 'text-slate-400 hover:text-slate-600'
                      }`}
                    >
                      🛍️ Pembeli
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLoginRole('admin');
                        setLoginUsername('admin');
                        setLoginError('');
                      }}
                      className={`py-1.5 text-[11px] font-black rounded-md transition-all text-center ${
                        loginRole === 'admin'
                          ? 'bg-white text-[#800000] shadow-xs'
                          : 'text-slate-400 hover:text-slate-600'
                      }`}
                    >
                      🛠️ Admin
                    </button>
                  </div>

                  {/* Inputs */}
                  <div className="space-y-2">
                    <div>
                      <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Username</label>
                      <input
                        type="text"
                        placeholder={loginRole === 'admin' ? 'admin' : 'Contoh: slayer_kece'}
                        value={loginUsername}
                        onChange={(e) => setLoginUsername(e.target.value)}
                        className="w-full px-2.5 py-1.5 border border-slate-200 focus:border-[#800000] rounded-lg text-xs outline-none bg-slate-50 font-medium text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Password</label>
                      <input
                        type="password"
                        placeholder="Masukkan sandi bebas..."
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="w-full px-2.5 py-1.5 border border-slate-200 focus:border-[#800000] rounded-lg text-xs outline-none bg-slate-50 text-slate-800"
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="button"
                    onClick={() => {
                      if (loginRole === 'admin' && loginUsername.toLowerCase() !== 'admin') {
                        setLoginError('Sandi/Username salah untuk Admin. Gunakan "admin".');
                        return;
                      }
                      const finalName = loginUsername.trim() || (loginRole === 'admin' ? 'Admin GenZ' : 'Anak_Kece');
                      onLogin(loginRole, finalName);
                      setShowLoginDropdown(false);
                      setLoginError('');
                    }}
                    className="w-full bg-[#800000] hover:bg-[#5C0000] text-white py-2 rounded-xl text-xs font-black shadow-sm transition-all"
                  >
                    Masuk Sekarang
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER ROW (Solid GenZfashion Maroon Theme) */}
      <div className="bg-[#800000] text-white py-4.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-4 md:gap-8">
          
          {/* Logo Section */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2 cursor-pointer select-none shrink-0"
          >
            {/* Custom GenZfashion Bag Icon */}
            <div className="relative w-9 h-9 bg-white text-[#800000] rounded-xl flex items-center justify-center shadow-md transform hover:scale-105 transition-transform duration-200">
              {/* Handle */}
              <div className="absolute -top-1 w-4 h-2.5 border-t-2 border-r-2 border-l-2 border-white rounded-t-full"></div>
              {/* Text inside bag */}
              <span className="font-display font-black text-lg tracking-tight -mt-0.5">Z</span>
              <span className="absolute bottom-0.5 right-0.5 bg-[#800000] text-white text-[7px] font-black px-1 rounded-sm">GZ</span>
            </div>
            {/* GenZfashion text */}
            <div className="flex flex-col">
              <span className="font-display font-black text-xl tracking-tight leading-none text-white">
                GenZ<span className="text-amber-300 font-medium text-xs ml-0.5">fashion</span>
              </span>
              <span className="text-[8px] font-black uppercase tracking-widest text-rose-200 leading-tight">
                GEN-Z EXCLUSIVE
              </span>
            </div>
          </div>

          {/* Search Box & Suggestions */}
          <div className="flex-1 flex flex-col justify-center">
            {/* Shopee White Search Input Bar */}
            <div className="flex bg-white rounded-md shadow-md p-1 items-center h-10 w-full">
              <input
                type="text"
                placeholder="Daftar & Dapatkan Voucher Gratis! Cari kemeja, hoodie, celana kargo..."
                className="flex-1 px-3.5 text-xs sm:text-[13px] bg-transparent outline-none text-slate-800 placeholder-slate-400 font-normal"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button 
                onClick={() => setSearchQuery(searchQuery)}
                className="bg-[#800000] hover:bg-[#600000] text-white px-6 h-8 rounded-sm flex items-center justify-center transition-colors shadow-sm"
              >
                <Search className="w-4 h-4 stroke-[3px]" />
              </button>
            </div>

            {/* GenZfashion Search suggestions list beneath input */}
            <div className="hidden md:flex gap-4 mt-1.5 text-[10.5px] text-rose-100 overflow-x-auto scrollbar-none select-none font-light">
              {trendingKeywords.map((keyword) => (
                <button
                  key={keyword}
                  onClick={() => setSearchQuery(keyword)}
                  className="hover:text-amber-300 transition-colors whitespace-nowrap"
                >
                  {keyword}
                </button>
              ))}
            </div>
          </div>

          {/* Wallet Balance, Cart & Profile Actions */}
          <div className="flex items-center gap-6 shrink-0">
            {/* Wallet Balance Widget */}
            <div className="text-right hidden sm:block border-r border-rose-800/50 pr-5">
              <div className="text-[8.5px] text-rose-200 font-black tracking-widest uppercase flex items-center justify-end gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span> GenZPay
              </div>
              <div className="text-sm font-black text-white font-mono mt-0.5">
                Rp {shopeePayBalance.toLocaleString('id-ID')}
              </div>
            </div>

            {/* Cart Icon in White */}
            <button 
              onClick={() => setActiveTab('cart')}
              className={`relative p-2.5 rounded-xl transition-all ${
                activeTab === 'cart' 
                  ? 'bg-white/20 text-white' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <ShoppingBag className="w-[22px] h-[22px]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-[#800000] text-[9.5px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-lg border border-red-100 animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Account Profile circle */}
            <button 
              onClick={() => setActiveTab('profile')}
              className={`w-9 h-9 rounded-full border-2 transition-all overflow-hidden bg-white/10 flex items-center justify-center shrink-0 ${
                activeTab === 'profile' ? 'border-amber-400' : 'border-white/20 hover:border-white'
              }`}
            >
              {userAvatar ? (
                <img src={userAvatar} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <User className="w-[18px] h-[18px] text-white" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* 3. WHITE SECONDARY NAVIGATION TAB BAR */}
      <div className="bg-white border-b border-slate-100 shadow-xs">
        <div className="max-w-4xl mx-auto grid grid-cols-4 text-center">
          <button
            onClick={() => setActiveTab('home')}
            className={`py-3.5 flex flex-col items-center gap-1 text-xs font-black border-b-[3px] transition-all ${
              activeTab === 'home'
                ? 'border-[#800000] text-[#800000] bg-rose-50/10'
                : 'border-transparent text-slate-500 hover:text-[#800000]'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>GenZfashion Mall</span>
          </button>

          <button
            onClick={() => setActiveTab('stylist')}
            className={`py-3.5 flex flex-col items-center gap-1 text-xs font-black border-b-[3px] transition-all ${
              activeTab === 'stylist'
                ? 'border-[#800000] text-[#800000] bg-rose-50/10'
                : 'border-transparent text-slate-500 hover:text-[#800000]'
            }`}
          >
            <Bot className="w-4 h-4 text-rose-800" />
            <span className="flex items-center gap-0.5">
              AI Stylist
              <span className="bg-[#800000] text-[8px] text-white px-1.5 py-0.2 rounded font-black animate-pulse">LIVE</span>
            </span>
          </button>

          <button
            onClick={() => setActiveTab('cart')}
            className={`py-3.5 flex flex-col items-center gap-1 text-xs font-black border-b-[3px] transition-all ${
              activeTab === 'cart'
                ? 'border-[#800000] text-[#800000] bg-rose-50/10'
                : 'border-transparent text-slate-500 hover:text-[#800000]'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Keranjang</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`py-3.5 flex flex-col items-center gap-1 text-xs font-black border-b-[3px] transition-all ${
              activeTab === 'profile'
                ? 'border-[#800000] text-[#800000] bg-rose-50/10'
                : 'border-transparent text-slate-500 hover:text-[#800000]'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profil Saya</span>
          </button>
        </div>
      </div>

      {/* 4. SUB HEADER STYLE FILTERS (Only visible on Home/Mall view) */}
      {activeTab === 'home' && (
        <div className="bg-slate-50 py-3.5 px-4 border-b border-slate-100">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            {/* Style Filters */}
            <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0 w-full sm:w-auto scrollbar-none">
              {styles.map((style) => (
                <button
                  key={style}
                  onClick={() => setSelectedStyle(style)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all border ${
                    selectedStyle === style
                      ? 'bg-[#800000] border-[#800000] text-white shadow-sm font-extrabold'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-[#800000]'
                  }`}
                >
                  {style === 'All' ? '🔥 Semua Gaya' : style}
                </button>
              ))}
            </div>

            {/* Origin Filters */}
            <div className="flex gap-2 text-xs font-bold items-center shrink-0">
              <span className="text-slate-400">Asal:</span>
              <button
                onClick={() => setSelectedOrigin('All')}
                className={`px-3 py-1 rounded-md transition-all border ${
                  selectedOrigin === 'All'
                    ? 'bg-slate-800 border-slate-800 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                Semua
              </button>
              <button
                onClick={() => setSelectedOrigin('Lokal')}
                className={`px-3 py-1 rounded-md transition-all border ${
                  selectedOrigin === 'Lokal'
                    ? 'bg-emerald-600 border-emerald-600 text-white font-bold'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                🇮🇩 Lokal
              </button>
              <button
                onClick={() => setSelectedOrigin('Luar Negeri')}
                className={`px-3 py-1 rounded-md transition-all border ${
                  selectedOrigin === 'Luar Negeri'
                    ? 'bg-sky-600 border-sky-600 text-white font-bold'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                ✈️ Luar Negeri
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
