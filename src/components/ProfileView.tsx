import React, { useState } from 'react';
import { User, Wallet, Plus, Package, Truck, CheckCircle2, ShoppingBag, Sparkles, Camera, Edit2, Check, RefreshCw } from 'lucide-react';
import { Order } from '../types';

interface ProfileViewProps {
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  shopeePayBalance: number;
  setShopeePayBalance: React.Dispatch<React.SetStateAction<number>>;
  username?: string;
  userRole?: string;
  userAvatar?: string;
  onUpdateAvatar?: (url: string) => void;
  onUpdateUsername?: (name: string) => void;
}

export default function ProfileView({
  orders,
  setOrders,
  shopeePayBalance,
  setShopeePayBalance,
  username = "Slayer_GenZ",
  userRole = "buyer",
  userAvatar = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
  onUpdateAvatar,
  onUpdateUsername
}: ProfileViewProps) {
  const [topUpAmount, setTopUpAmount] = useState<string>('');
  const [topUpSuccess, setTopUpSuccess] = useState<string>('');
  const [selectedTrackingOrder, setSelectedTrackingOrder] = useState<Order | null>(null);

  // Profile Edit states
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(username);
  const [editAvatar, setEditAvatar] = useState(userAvatar);
  const [profileSuccessMsg, setProfileSuccessMsg] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);

  // File Upload Helper to convert uploaded image to Base64 (valid image link!)
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, isDirect: boolean = false) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Url = reader.result as string;
        if (isDirect) {
          if (onUpdateAvatar) {
            onUpdateAvatar(base64Url);
          }
          setProfileSuccessMsg('✨ Foto profil berhasil diunggah langsung!');
          setTimeout(() => setProfileSuccessMsg(''), 3500);
        } else {
          setEditAvatar(base64Url);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCopyLink = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  // 6 preset gorgeous aesthetic avatars
  const avatarPresets = [
    { name: 'Streetwear Orange', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150' },
    { name: 'Classic Retro', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150' },
    { name: 'Cyberpunk Aesthetic', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150' },
    { name: 'Vintage Oversized', url: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=150' },
    { name: 'Skena Minimalist', url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150' },
    { name: 'Grunge Skate', url: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=150' }
  ];

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) return;

    if (onUpdateUsername) {
      onUpdateUsername(editName);
    }
    if (onUpdateAvatar) {
      onUpdateAvatar(editAvatar);
    }

    setProfileSuccessMsg('✨ Profil berhasil diperbarui secara langsung!');
    setIsEditingProfile(false);
    setTimeout(() => setProfileSuccessMsg(''), 3500);
  };

  const handleTopUp = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(topUpAmount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) return;

    setShopeePayBalance(prev => prev + parsedAmount);
    setTopUpSuccess(`🎉 Berhasil Top Up Rp ${parsedAmount.toLocaleString('id-ID')} ke ShopeePay!`);
    setTopUpAmount('');
    setTimeout(() => setTopUpSuccess(''), 3000);
  };

  const handleCompleteOrder = (orderId: string) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        return {
          ...order,
          status: 'Selesai' as const
        };
      }
      return order;
    }));
    // Also update current tracking order view if opened
    if (selectedTrackingOrder && selectedTrackingOrder.id === orderId) {
      setSelectedTrackingOrder(prev => prev ? { ...prev, status: 'Selesai' } : null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      
      {/* Left: User Profile & ShopeePay Wallet */}
      <div className="space-y-4">
        <h2 className="font-display font-black text-lg text-slate-900 mb-2">Member Hub</h2>

        {/* User Card */}
        <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm flex flex-col items-center">
          {profileSuccessMsg && (
            <div className="w-full mb-3 text-center text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-100 p-2.5 rounded-xl animate-fade-in">
              {profileSuccessMsg}
            </div>
          )}

          {!isEditingProfile ? (
            <div className="flex flex-col items-center text-center w-full">
              <div className="w-20 h-20 rounded-full border-4 border-rose-50 overflow-hidden shadow-md relative group select-none">
                <img 
                  src={userAvatar} 
                  alt={username} 
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-0 right-0 bg-amber-400 text-slate-950 text-[8px] font-black px-1.5 py-0.5 rounded-full shadow border border-white">
                  S-GOLD
                </span>
              </div>

              <h3 className="font-display font-black text-slate-800 text-sm mt-3.5 flex items-center gap-1">
                <span>{username}</span>
                <span className="text-emerald-500 text-[10px]">✓</span>
              </h3>
              
              <p className="text-[9px] text-[#800000] font-black mt-1 uppercase tracking-wider bg-rose-50 px-2.5 py-0.5 rounded-md border border-rose-100">
                {userRole === 'admin' ? '🛠️ ADMINISTRATOR' : '🛍️ PEMBELI AKTIF'}
              </p>

              {/* Edit Trigger & Upload Buttons */}
              <div className="mt-4 flex flex-col items-center gap-2 w-full">
                <button
                  type="button"
                  onClick={() => {
                    setEditName(username);
                    setEditAvatar(userAvatar);
                    setIsEditingProfile(true);
                  }}
                  className="w-full text-center justify-center text-[10px] font-black text-[#800000] hover:text-[#5C0000] bg-rose-50 hover:bg-rose-100/70 px-4 py-2 rounded-xl border border-rose-200 transition-all flex items-center gap-1.5 shadow-xs"
                  id="btn-edit-profile-trigger"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Ubah Nama / Atur Manual</span>
                </button>

                <label className="w-full text-center justify-center cursor-pointer bg-[#800000] hover:bg-[#5C0000] text-white text-[10px] font-black px-4 py-2.5 rounded-xl transition-all shadow-sm flex items-center gap-1.5 active:scale-95">
                  <Camera className="w-3.5 h-3.5" />
                  <span>Upload Foto PP Baru 📤</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, true)}
                    className="hidden"
                  />
                </label>

                {userAvatar.startsWith('data:image') && (
                  <button
                    onClick={() => handleCopyLink(userAvatar)}
                    className="text-[9px] font-bold text-[#800000] bg-rose-50/50 hover:bg-rose-50 border border-rose-100/50 rounded-lg px-2.5 py-1 mt-1 transition-all flex items-center gap-1"
                  >
                    {copySuccess ? '✅ Berhasil disalin!' : '🔗 Salin Link Gambar'}
                  </button>
                )}
              </div>

              <div className="flex gap-2 mt-5 w-full">
                <div className="flex-1 bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center">
                  <div className="text-[10px] text-slate-400 font-bold">Kupon GZ</div>
                  <div className="text-xs font-black text-slate-800">12 Gratis</div>
                </div>
                <div className="flex-1 bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center">
                  <div className="text-[10px] text-slate-400 font-bold">Koin Loyalitas</div>
                  <div className="text-xs font-black text-slate-800">45.000</div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSaveProfile} className="w-full text-left space-y-4">
              <div className="text-xs font-black text-slate-800 border-b border-slate-50 pb-2 mb-2 uppercase tracking-wider flex items-center gap-1.5">
                <Edit2 className="w-3.5 h-3.5 text-[#800000]" />
                <span>Pengaturan Profil</span>
              </div>

              {/* Name input */}
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1.5">Nama Pengguna</label>
                <input
                  type="text"
                  required
                  placeholder="Masukkan nama profil baru..."
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:border-[#800000] outline-none text-slate-800 font-bold"
                />
              </div>

              {/* Avatar Preset selections */}
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2">Pilih Foto Profil (Preset)</label>
                <div className="grid grid-cols-6 gap-1.5">
                  {avatarPresets.map((preset) => (
                    <button
                      type="button"
                      key={preset.url}
                      onClick={() => setEditAvatar(preset.url)}
                      className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all p-0.5 ${
                        editAvatar === preset.url ? 'border-[#800000] scale-105 shadow-xs' : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                      title={preset.name}
                    >
                      <img src={preset.url} alt={preset.name} className="w-full h-full object-cover rounded-md" referrerPolicy="no-referrer" />
                      {editAvatar === preset.url && (
                        <span className="absolute inset-0 bg-black/10 flex items-center justify-center">
                          <Check className="w-4 h-4 text-[#800000] stroke-[4px] bg-white rounded-full p-0.5 shadow" />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Image Upload Option */}
              <div className="bg-rose-50/40 border border-rose-100 rounded-2xl p-3.5 space-y-2">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider">Metode 1: Upload File Foto (Rekomendasi)</label>
                <div className="flex items-center gap-2">
                  <label className="cursor-pointer bg-white hover:bg-slate-50 text-slate-700 text-[10px] font-black px-3.5 py-2.5 rounded-xl transition-all border border-slate-200 flex-1 text-center shadow-xs">
                    📁 Pilih File Foto dari Perangkat
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, false)}
                      className="hidden"
                    />
                  </label>
                </div>
                {editAvatar.startsWith('data:image') && (
                  <div className="space-y-1">
                    <p className="text-[9px] text-emerald-600 font-extrabold flex items-center gap-1">✓ File foto terunggah sukses!</p>
                    <button
                      type="button"
                      onClick={() => handleCopyLink(editAvatar)}
                      className="text-[9px] text-[#800000] font-bold underline flex items-center gap-1 bg-white/50 border border-rose-100/30 px-2 py-1 rounded"
                    >
                      {copySuccess ? '✅ Salin Sukses!' : '🔗 Klik untuk menyalin link gambar'}
                    </button>
                  </div>
                )}
              </div>

              {/* Custom Image URL Option */}
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1.5">Metode 2: Input Custom Image URL</label>
                <input
                  type="text"
                  placeholder="https://example.com/photo.jpg"
                  value={editAvatar}
                  onChange={(e) => setEditAvatar(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-[10px] bg-slate-50 focus:border-[#800000] outline-none text-slate-600 font-mono"
                />
              </div>

              {/* Submit / Cancel Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  className="bg-slate-50 hover:bg-slate-100 text-slate-500 font-bold py-2 rounded-xl text-xs border border-slate-200 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="bg-[#800000] hover:bg-[#5C0000] text-white font-extrabold py-2 rounded-xl text-xs transition-colors shadow-sm"
                >
                  Simpan 💾
                </button>
              </div>
            </form>
          )}
        </div>

        {/* ShopeePay Wallet & Top Up */}
        <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Wallet className="w-5 h-5 text-[#800000]" />
              <span className="text-xs font-black text-slate-800">ShopeePay Wallet</span>
            </div>
            <span className="text-[10px] bg-emerald-50 text-emerald-600 font-extrabold px-2 py-0.5 rounded">
              S-Pay Aktif
            </span>
          </div>

          <div className="text-2xl font-mono font-black text-slate-900">
            Rp {shopeePayBalance.toLocaleString('id-ID')}
          </div>

          {/* Top Up Form */}
          <form onSubmit={handleTopUp} className="space-y-2 pt-3 border-t border-slate-50">
            <label className="text-[10px] text-slate-400 font-black tracking-wider uppercase block">Top Up Saldo</label>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Jumlah (Rp)"
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none focus:border-[#800000] font-bold font-mono text-slate-800"
                value={topUpAmount}
                onChange={(e) => setTopUpAmount(e.target.value)}
              />
              <button 
                type="submit"
                className="bg-[#800000] hover:bg-[#5C0000] text-white p-2.5 rounded-xl transition-colors flex items-center justify-center shrink-0 active:scale-95 shadow"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </form>

          {topUpSuccess && (
            <div className="text-center text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-100 p-2 rounded-xl">
              {topUpSuccess}
            </div>
          )}
        </div>
      </div>

      {/* Right: Simulated Order Tracking & Logs */}
      <div className="md:col-span-2 space-y-4">
        <h2 className="font-display font-black text-lg text-slate-900 mb-2">Riwayat Pesanan ({orders.length})</h2>

        {orders.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm animate-fade-in">
            <div className="text-slate-200 text-6xl mb-3">📦</div>
            <h3 className="font-display font-bold text-sm text-slate-600">Belum Ada Transaksi</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto leading-relaxed">
              Sore bestie! Yuk belanja pakaian keren celana, kaos, kemeja, jaket, sepatu, & aksesoris di Mall sekarang.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div 
                key={order.id} 
                className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm space-y-4 hover:border-slate-200 transition-all animate-fade-in"
                id={`profile-order-${order.id}`}
              >
                <div className="flex justify-between items-center pb-3 border-b border-slate-100 flex-wrap gap-2">
                  <div className="text-xs">
                    <span className="font-black text-slate-800">Pesanan #{order.id.slice(-6)}</span>
                    <span className="text-slate-300 mx-2">|</span>
                    <span className="text-[10px] text-slate-400 font-mono">{order.date}</span>
                  </div>

                  <span className={`text-[9px] font-black uppercase px-2.5 py-1 rounded-full ${
                    order.status === 'Dikemas' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                    order.status === 'Dikirim' ? 'bg-sky-50 text-sky-600 border border-sky-100' :
                    'bg-emerald-50 text-emerald-600 border border-emerald-100'
                  }`}>
                    {order.status === 'Dikemas' ? '📦 DIKEMAS' :
                     order.status === 'Dikirim' ? '🚚 DIKIRIM (Lacak)' :
                     '✅ SELESAI'}
                  </span>
                </div>

                {/* Items in order */}
                <div className="space-y-2">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex gap-3 text-xs">
                      <img src={item.product.image} alt={item.product.name} className="w-10 h-12 rounded object-cover border border-slate-100" />
                      <div>
                        <h4 className="font-bold text-slate-800 line-clamp-1">{item.product.name}</h4>
                        <div className="text-[10px] text-slate-400 mt-0.5 flex gap-2">
                          <span>Qty: {item.quantity}</span>
                          <span>•</span>
                          <span>Warna: {item.selectedColor}</span>
                          <span>•</span>
                          <span>Ukuran: {item.selectedSize}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tracking & action buttons */}
                <div className="flex justify-between items-center pt-4 border-t border-slate-100 flex-wrap gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 font-bold">Total Pembayaran:</span>
                    <span className="text-[#800000] font-black font-mono ml-1.5 text-sm">
                      Rp {order.total.toLocaleString('id-ID')}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedTrackingOrder(order)}
                      className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 px-3.5 py-2 rounded-xl font-bold text-[10px]"
                    >
                      Lacak Paket
                    </button>

                    {order.status !== 'Selesai' && (
                      <button
                        onClick={() => handleCompleteOrder(order.id)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-xl font-extrabold text-[10px] shadow-sm"
                      >
                        Selesaikan Pesanan
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Airway Bill Tracking Popup Dialog */}
      {selectedTrackingOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setSelectedTrackingOrder(null)}
              className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 p-1.5 rounded-full font-bold text-slate-700 w-8 h-8 flex items-center justify-center"
            >
              ×
            </button>

            <h3 className="font-display font-black text-sm text-slate-800 mb-2 flex items-center gap-1.5">
              <Truck className="w-5 h-5 text-[#800000]" /> Pelacakan Logistik GenZ Express
            </h3>
            <p className="text-[10px] text-slate-400 mb-4 font-mono">No. Resi: <span className="text-indigo-600 font-bold">{selectedTrackingOrder.resiNumber}</span></p>

            {/* Simulated Logistics Tracker Steps */}
            <div className="relative pl-6 space-y-4 border-l border-slate-200">
              
              {/* Step 4: Delivered */}
              <div className="relative">
                <div className={`absolute -left-9 w-6 h-6 rounded-full flex items-center justify-center shadow ${
                  selectedTrackingOrder.status === 'Selesai' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400'
                }`}>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className={`text-xs font-black ${selectedTrackingOrder.status === 'Selesai' ? 'text-emerald-600' : 'text-slate-400'}`}>
                    Paket Diterima
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Diterima oleh pembeli di alamat tujuan.</p>
                </div>
              </div>

              {/* Step 3: In Transit */}
              <div className="relative">
                <div className={`absolute -left-9 w-6 h-6 rounded-full flex items-center justify-center shadow ${
                  selectedTrackingOrder.status === 'Dikirim' || selectedTrackingOrder.status === 'Selesai' 
                    ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-400'
                }`}>
                  <Truck className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className={`text-xs font-black ${
                    selectedTrackingOrder.status === 'Dikirim' || selectedTrackingOrder.status === 'Selesai' 
                      ? 'text-sky-600' : 'text-slate-400'
                  }`}>
                    Paket Sedang Dikirim
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Kurir GenZ Express sedang membawakan paket Anda.</p>
                </div>
              </div>

              {/* Step 2: Packed */}
              <div className="relative">
                <div className="absolute -left-9 w-6 h-6 rounded-full flex items-center justify-center shadow bg-amber-500 text-white">
                  <Package className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-amber-500">
                    Paket Sedang Dikemas
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Seller partner sedang menyiapkan bungkusan kado trendi Anda.</p>
                </div>
              </div>

              {/* Step 1: Placed */}
              <div className="relative">
                <div className="absolute -left-9 w-6 h-6 rounded-full flex items-center justify-center shadow bg-slate-900 text-white">
                  <ShoppingBag className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-800">
                    Pesanan Dibuat
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Pembayaran terverifikasi aman oleh GenZ Shop.</p>
                </div>
              </div>

            </div>

            <button
              onClick={() => setSelectedTrackingOrder(null)}
              className="mt-6 w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-[10px] py-2.5 rounded-xl transition-all uppercase"
            >
              Selesai Lacak
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
