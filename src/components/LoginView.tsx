import React, { useState } from 'react';
import { User, ShieldCheck, Sparkles, LogIn, ArrowRight, UserPlus, Phone, Lock, Check } from 'lucide-react';

interface LoginViewProps {
  onLogin: (role: 'buyer' | 'admin', username: string, avatarUrl?: string) => void;
}

export default function LoginView({ onLogin }: LoginViewProps) {
  const [role, setRole] = useState<'buyer' | 'admin'>('buyer');
  const [isRegisterMode, setIsRegisterMode] = useState(true); // Default to register-first for buyers!
  
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150');
  const [error, setError] = useState('');

  // 6 preset gorgeous aesthetic avatars
  const avatarPresets = [
    { name: 'Streetwear Orange', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150' },
    { name: 'Classic Retro', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150' },
    { name: 'Cyberpunk Girl', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150' },
    { name: 'Vintage Boy', url: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=150' },
    { name: 'Skena Minimalist', url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150' },
    { name: 'Grunge Skate', url: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=150' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('Nama Pengguna tidak boleh kosong!');
      return;
    }

    if (role === 'admin') {
      if (username.toLowerCase() !== 'admin') {
        setError('Gunakan username "admin" untuk masuk sebagai administrator.');
        return;
      }
      setError('');
      onLogin('admin', 'Admin GenZ');
    } else {
      // Buyer Flow
      if (isRegisterMode) {
        if (!phone.trim()) {
          setError('Nomor Telepon wajib diisi untuk keamanan transaksi!');
          return;
        }
        setError('');
        // Complete sign up and login
        onLogin('buyer', username.trim(), selectedAvatar);
      } else {
        // Simple Login Mode
        setError('');
        onLogin('buyer', username.trim(), selectedAvatar);
      }
    }
  };

  const handleQuickLogin = (selectedRole: 'buyer' | 'admin') => {
    setError('');
    if (selectedRole === 'admin') {
      onLogin('admin', 'Admin GenZ');
    } else {
      onLogin('buyer', 'Slayer_GenZ', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12 relative overflow-hidden" id="login-viewport">
      {/* Decorative background shapes */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#800000]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#800000]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden relative z-10 animate-fade-in" id="login-container-card">
        {/* Banner header styled beautifully */}
        <div className="bg-[#800000] text-white p-6 text-center relative overflow-hidden">
          <div className="absolute right-[-20px] top-[-20px] opacity-10 text-9xl font-display font-black select-none pointer-events-none">
            GZ
          </div>
          <div className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full text-[10px] font-bold backdrop-blur-xs mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>Shopee-style GenZ Fashion Mall</span>
          </div>
          <h1 className="text-2xl font-display font-black tracking-tight">
            GenZ<span className="text-white/80 font-normal"> fashion</span>
          </h1>
          <p className="text-[11px] text-rose-100/80 mt-1 max-w-xs mx-auto">
            Gaya Skena, Streetwear, Retro & OOTD Aesthetic Terlengkap Se-Indonesia.
          </p>
        </div>

        {/* Tab Selector between Buyer & Admin */}
        <div className="grid grid-cols-2 border-b border-slate-100">
          <button
            type="button"
            onClick={() => {
              setRole('buyer');
              setUsername('');
              setPhone('');
              setPassword('');
              setError('');
              setIsRegisterMode(true); // Default to register for buyers
            }}
            className={`py-3.5 text-xs font-black flex items-center justify-center gap-2 transition-all border-b-2 ${
              role === 'buyer'
                ? 'border-[#800000] text-[#800000] bg-rose-50/10'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            <User className="w-4 h-4" />
            <span>🛍️ Pembeli (Buyer)</span>
          </button>
          
          <button
            type="button"
            onClick={() => {
              setRole('admin');
              setUsername('admin');
              setPhone('');
              setPassword('');
              setError('');
              setIsRegisterMode(false); // No register for admin
            }}
            className={`py-3.5 text-xs font-black flex items-center justify-center gap-2 transition-all border-b-2 ${
              role === 'admin'
                ? 'border-[#800000] text-[#800000] bg-rose-50/10'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>🛠️ Admin Toko</span>
          </button>
        </div>

        {/* Form Container */}
        <div className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-100 text-red-600 rounded-xl text-xs font-bold">
                ⚠️ {error}
              </div>
            )}

            {/* Subheading status */}
            {role === 'buyer' && (
              <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl text-[11px] text-amber-800 font-bold leading-relaxed mb-1 flex items-start gap-1.5 animate-pulse">
                <span>📌</span>
                <span>
                  {isRegisterMode 
                    ? 'Pengguna Baru: Silakan buat akun pembeli terlebih dahulu sebelum berbelanja!' 
                    : 'Masuk dengan kredensial akun yang sudah Anda miliki.'}
                </span>
              </div>
            )}

            {/* 1. Username field */}
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                {isRegisterMode ? 'Nama Lengkap / Nama Pengguna Baru' : 'Username'}
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">@</span>
                <input
                  type="text"
                  required
                  placeholder={role === 'admin' ? 'admin' : 'Contoh: fathan_skena'}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 focus:border-[#800000] focus:ring-1 focus:ring-[#800000] text-xs bg-slate-50 outline-none transition-all font-bold text-slate-800"
                />
              </div>
            </div>

            {/* 2. Optional Phone field for registration */}
            {role === 'buyer' && isRegisterMode && (
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Nomor Handphone / WhatsApp
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
                  <input
                    type="tel"
                    required
                    placeholder="Contoh: 08123456789"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-200 focus:border-[#800000] focus:ring-1 focus:ring-[#800000] text-xs bg-slate-50 outline-none transition-all font-mono text-slate-800"
                  />
                </div>
              </div>
            )}

            {/* 3. Choose profile picture presets during registration */}
            {role === 'buyer' && isRegisterMode && (
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Pilih Foto Profil Kamu ✨
                </label>
                <div className="grid grid-cols-6 gap-2 bg-slate-50 p-2 rounded-xl border border-slate-100">
                  {avatarPresets.map((preset) => (
                    <button
                      type="button"
                      key={preset.url}
                      onClick={() => setSelectedAvatar(preset.url)}
                      className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                        selectedAvatar === preset.url ? 'border-[#800000] scale-105 shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                      title={preset.name}
                    >
                      <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      {selectedAvatar === preset.url && (
                        <span className="absolute inset-0 bg-black/15 flex items-center justify-center">
                          <Check className="w-4.5 h-4.5 text-[#800000] bg-white rounded-full p-0.5 shadow stroke-[4px]" />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 4. Password field */}
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Kata Sandi (Password)
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
                <input
                  type="password"
                  placeholder="Masukkan kata sandi bebas..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-200 focus:border-[#800000] focus:ring-1 focus:ring-[#800000] text-xs bg-slate-50 outline-none transition-all text-slate-800"
                />
              </div>
            </div>

            {/* Submit Action Button */}
            <button
              type="submit"
              className="w-full bg-[#800000] hover:bg-[#5C0000] active:scale-95 text-white font-black py-3.5 rounded-xl shadow-md transition-all text-xs flex items-center justify-center gap-2 mt-2 uppercase tracking-wider"
            >
              {role === 'admin' ? (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>Masuk Admin</span>
                </>
              ) : isRegisterMode ? (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>Daftar & Berbelanja 🚀</span>
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>Masuk Akun</span>
                </>
              )}
            </button>
          </form>

          {/* Toggle link for Buyers */}
          {role === 'buyer' && (
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => {
                  setIsRegisterMode(!isRegisterMode);
                  setError('');
                }}
                className="text-[11px] font-bold text-[#800000] hover:underline"
              >
                {isRegisterMode 
                  ? 'Sudah punya akun? Masuk di sini' 
                  : 'Belum punya akun? Buat akun sekarang (Gratis)'}
              </button>
            </div>
          )}

          {/* Quick Logins */}
          <div className="mt-6 border-t border-slate-100 pt-4 text-center">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-2.5">
              Uji Coba Pintar (Masuk Langsung)
            </span>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('buyer')}
                className="flex-1 bg-slate-50 hover:bg-slate-100 text-[#800000] text-[10px] font-extrabold py-2 px-3 rounded-xl border border-slate-200 flex items-center justify-center gap-1.5 transition-all"
              >
                <span>🚀 Masuk Pembeli</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('admin')}
                className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-700 text-[10px] font-extrabold py-2 px-3 rounded-xl border border-slate-200 flex items-center justify-center gap-1.5 transition-all"
              >
                <span>🛠️ Masuk Admin</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
