import React, { useState } from 'react';
import { ShoppingCart, Trash2, ArrowRight, Wallet, ShieldCheck, MapPin, Ticket, CheckCircle } from 'lucide-react';
import { CartItem, Order, Coupon } from '../types';

interface CartViewProps {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  shopeePayBalance: number;
  setShopeePayBalance: React.Dispatch<React.SetStateAction<number>>;
  onPlaceOrder: (order: Order) => void;
  setActiveTab: (tab: 'home' | 'feed' | 'stylist' | 'cart' | 'profile') => void;
  coupons?: Coupon[];
  setCoupons?: React.Dispatch<React.SetStateAction<Coupon[]>>;
}

export default function CartView({
  cart,
  setCart,
  shopeePayBalance,
  setShopeePayBalance,
  onPlaceOrder,
  setActiveTab,
  coupons = [],
  setCoupons
}: CartViewProps) {
  // Checkout flow states
  const [address, setAddress] = useState<string>('Jl. Kemang Raya No. 42A, Mampang Prapatan, Jakarta Selatan, 12730');
  const [paymentMethod, setPaymentMethod] = useState<'ShopeePay' | 'COD' | 'Transfer Bank'>('ShopeePay');
  const [selectedBank, setSelectedBank] = useState<string>('');
  const [accountNo, setAccountNo] = useState<string>('');
  const [useFreeShipping, setUseFreeShipping] = useState<boolean>(true);
  const [selectedCouponId, setSelectedCouponId] = useState<string>('');
  const [checkoutSuccess, setCheckoutSuccess] = useState<Order | null>(null);
  const [checkoutError, setCheckoutError] = useState<string>('');

  // Find currently active coupon
  const activeCoupon = coupons.find(c => c.id === selectedCouponId && c.isClaimed);
  
  // Calculate coupon discount
  let couponDiscount = 0;
  let hasFreeShippingCoupon = false;

  const itemsSubtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  if (activeCoupon) {
    if (activeCoupon.discountType === 'free_shipping') {
      hasFreeShippingCoupon = true;
    } else if (activeCoupon.discountType === 'fixed' && itemsSubtotal >= (activeCoupon.minSpend || 0)) {
      couponDiscount = activeCoupon.discountValue;
    }
  }

  const shippingFee = (useFreeShipping || hasFreeShippingCoupon) ? 0 : 22000;
  const grandTotal = Math.max(0, itemsSubtotal + shippingFee - couponDiscount);

  const handleUpdateQty = (idx: number, isAdd: boolean) => {
    setCart(prev => prev.map((item, i) => {
      if (i === idx) {
        const nextQty = isAdd ? item.quantity + 1 : item.quantity - 1;
        if (nextQty < 1) return item;
        return { ...item, quantity: nextQty };
      }
      return item;
    }));
  };

  const handleRemoveItem = (idx: number) => {
    setCart(prev => prev.filter((_, i) => i !== idx));
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;

    setCheckoutError('');

    // Check ShopeePay balance if selected
    if (paymentMethod === 'ShopeePay' && shopeePayBalance < grandTotal) {
      setCheckoutError('⚠️ Saldo GenZPay Anda tidak mencukupi. Silakan pilih metode COD, Transfer Bank, atau Top Up di tab Profil!');
      return;
    }

    if (paymentMethod === 'Transfer Bank') {
      if (!selectedBank) {
        setCheckoutError('⚠️ Silakan pilih bank transfer terlebih dahulu.');
        return;
      }
      if (!accountNo.trim()) {
        setCheckoutError('⚠️ Silakan masukkan nomor rekening bank Anda.');
        return;
      }
    }

    // Deduct ShopeePay if applicable
    if (paymentMethod === 'ShopeePay') {
      setShopeePayBalance(prev => prev - grandTotal);
    }

    // Create Simulated Order
    const randomResi = `GZ-SPX-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder: Order = {
      id: `order-${Date.now()}`,
      items: [...cart],
      total: grandTotal,
      date: new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }),
      status: 'Dikemas',
      shippingAddress: address,
      paymentMethod: paymentMethod === 'ShopeePay' ? 'GenZPay' : paymentMethod,
      resiNumber: randomResi,
      selectedBank: paymentMethod === 'Transfer Bank' ? selectedBank : undefined,
      accountNo: paymentMethod === 'Transfer Bank' ? accountNo : undefined,
    };

    onPlaceOrder(newOrder);
    setCheckoutSuccess(newOrder);
    setCart([]); // Clear cart
  };

  if (checkoutSuccess) {
    return (
      <div className="max-w-md mx-auto px-4 py-12 text-center animate-fade-in">
        <div className="w-20 h-20 bg-rose-50 text-[#800000] rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner animate-bounce border border-rose-100">
          <CheckCircle className="w-10 h-10" />
        </div>
        <h2 className="font-display font-black text-2xl text-slate-900 leading-tight">
          Pesanan Berhasil Dibuat!
        </h2>
        <p className="text-xs text-slate-500 mt-2 max-w-xs mx-auto leading-relaxed">
          Sore bestie! Paket kamu sedang disiapkan oleh seller partner kami dan segera dikirim.
        </p>

        {/* Order Bill Summary */}
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm text-left my-6 space-y-3">
          <div className="flex justify-between text-xs pb-2 border-b border-slate-50">
            <span className="text-slate-400 font-bold">Resi Pengiriman</span>
            <span className="text-indigo-600 font-mono font-black">{checkoutSuccess.resiNumber}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-400 font-bold">Metode Pembayaran</span>
            <span className="text-slate-800 font-bold">{checkoutSuccess.paymentMethod}</span>
          </div>
          {checkoutSuccess.selectedBank && (
            <div className="flex justify-between text-xs">
              <span className="text-slate-400 font-bold">Bank</span>
              <span className="text-slate-800 font-black">{checkoutSuccess.selectedBank}</span>
            </div>
          )}
          {checkoutSuccess.accountNo && (
            <div className="flex justify-between text-xs">
              <span className="text-slate-400 font-bold">No. Rekening Anda</span>
              <span className="text-slate-800 font-mono font-bold">{checkoutSuccess.accountNo}</span>
            </div>
          )}
          <div className="flex justify-between text-xs font-black text-slate-800 pt-2 border-t border-slate-50 text-base">
            <span>Total Bayar</span>
            <span className="text-[#800000]">Rp {checkoutSuccess.total.toLocaleString('id-ID')}</span>
          </div>
        </div>

        <div className="space-y-2">
          <button
            onClick={() => setActiveTab('profile')}
            className="w-full bg-[#800000] hover:bg-[#5C0000] text-white font-extrabold text-xs py-3.5 rounded-2xl shadow-sm transition-all uppercase"
          >
            Lacak Pesanan Kamu 📦
          </button>
          <button
            onClick={() => {
              setCheckoutSuccess(null);
              setActiveTab('home');
            }}
            className="w-full bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 font-extrabold text-xs py-3.5 rounded-2xl transition-all uppercase"
          >
            Belanja Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Immersive Maroon Banner */}
      <div className="w-full bg-[#800000] text-white p-6 rounded-3xl mb-8 shadow-md relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.08),transparent)] pointer-events-none"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full text-[10px] font-bold backdrop-blur-xs mb-2">
            <ShoppingCart className="w-3.5 h-3.5 text-amber-300" />
            <span>Sistem Pembayaran Instan GenZPay</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-display font-black tracking-tight flex items-center gap-2">
            Kantong Belanja & Checkout Premium
          </h1>
          <p className="text-[11px] text-rose-100/80 mt-1 max-w-lg leading-relaxed">
            Selesaikan pesananmu sekarang untuk mendapatkan potongan Gratis Ongkir Xtra dan Cashback Koin S-GOLD langsung!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left: Cart Items list */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="font-display font-black text-lg text-slate-900 flex items-center gap-2 mb-2">
            <ShoppingCart className="w-5 h-5 text-[#800000]" />
            Keranjang Belanja ({cart.length} item)
          </h2>

          {cart.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <div className="text-slate-200 text-6xl mb-3">🛒</div>
              <h3 className="font-display font-bold text-sm text-slate-600">Keranjang Kamu Kosong</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                Wah, lemari anak kamu butuh outfit baru nih! Ayo spil produk terkece di Mall.
              </p>
              <button
                onClick={() => setActiveTab('home')}
                className="mt-5 bg-[#800000] hover:bg-[#5C0000] text-white px-5 py-2.5 rounded-xl text-xs font-black transition-all shadow-md inline-flex items-center gap-1.5"
              >
                Cari Baju Trendi <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item, idx) => (
                <div 
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                  className="bg-white border border-slate-100 rounded-2xl p-4 flex gap-4 shadow-xs hover:border-rose-100 transition-all"
                  id={`cart-item-${idx}`}
                >
                  {/* Photo */}
                  <div className="w-20 h-24 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 shrink-0">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>

                  {/* Info & Adjustments */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xs font-bold text-slate-800 line-clamp-1">{item.product.name}</h3>
                      <div className="flex gap-2 text-[10px] text-slate-400 mt-1">
                        <span className="bg-slate-100 px-2 py-0.5 rounded">Warna: {item.selectedColor}</span>
                        <span className="bg-slate-100 px-2 py-0.5 rounded">Ukuran: {item.selectedSize}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs font-mono font-black text-[#800000]">
                        Rp {item.product.price.toLocaleString('id-ID')}
                      </span>

                      <div className="flex items-center gap-3">
                        {/* Qty Adjustment */}
                        <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50 text-[11px]">
                          <button
                            onClick={() => handleUpdateQty(idx, false)}
                            className="px-2.5 py-1 hover:bg-slate-200 text-slate-600 font-bold"
                          >
                            -
                          </button>
                          <span className="px-2.5 font-bold font-mono text-slate-800">{item.quantity}</span>
                          <button
                            onClick={() => handleUpdateQty(idx, true)}
                            className="px-2.5 py-1 hover:bg-slate-200 text-slate-600 font-bold"
                          >
                            +
                          </button>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => handleRemoveItem(idx)}
                          className="text-slate-300 hover:text-red-500 p-1 rounded-md hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Checkout & Payment details (Stunning Maroon Theme) */}
        <div className="space-y-4">
          <h2 className="font-display font-black text-lg text-slate-900 mb-2 flex items-center gap-2">
            <Wallet className="w-5 h-5 text-[#800000]" />
            <span>Rincian Pembayaran</span>
          </h2>

          <div className="bg-gradient-to-b from-[#800000] to-[#5C0000] text-white p-6 rounded-3xl shadow-xl space-y-4 border border-rose-950 relative overflow-hidden">
            {/* Subtle background gloss */}
            <div className="absolute right-[-20%] top-[-20%] w-[60%] h-[60%] bg-white/5 rounded-full blur-2xl pointer-events-none"></div>

            {/* Shipping address info */}
            <div className="space-y-2 relative z-10">
              <div className="text-[10px] text-rose-200 font-black tracking-wider uppercase flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-300" /> Alamat Pengiriman
              </div>
              <textarea
                className="w-full bg-white/10 border border-white/20 hover:border-white/40 rounded-xl p-2.5 text-xs text-white placeholder-rose-200/50 outline-none focus:border-white focus:ring-1 focus:ring-white resize-none font-medium leading-relaxed transition-all"
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Masukkan alamat pengiriman lengkap..."
              />
            </div>

            {/* Vouchers & Free Shipping option */}
            <div className="border-t border-white/10 pt-4 flex items-center justify-between relative z-10">
              <div className="flex items-center gap-2 text-xs font-bold text-rose-100">
                <Ticket className="w-4 h-4 text-amber-300" />
                <span>Voucher Gratis Ongkir Xtra</span>
              </div>
              <input
                type="checkbox"
                checked={useFreeShipping}
                onChange={(e) => setUseFreeShipping(e.target.checked)}
                className="w-4 h-4 accent-amber-400 rounded cursor-pointer border-white/30"
              />
            </div>

            {/* Shop Coupon Selector */}
            <div className="border-t border-white/10 pt-4 space-y-2 relative z-10">
              <div className="flex items-center gap-1.5 text-xs font-bold text-rose-100">
                <Ticket className="w-4 h-4 text-amber-300" />
                <span>Gunakan Kupon Toko</span>
              </div>
              {coupons.filter(c => c.isClaimed).length === 0 ? (
                <p className="text-[10px] text-rose-200/75 font-medium bg-white/5 p-2.5 rounded-xl border border-white/10">
                  Belum ada kupon diklaim. Klaim kupon seru melalui menu 🎟️ <b>Kupon Toko</b> di bagian atas beranda.
                </p>
              ) : (
                <div className="space-y-1.5 mt-1.5">
                  {coupons.filter(c => c.isClaimed).map((coupon) => {
                    const isEligible = itemsSubtotal >= coupon.minSpend;
                    const isSelected = selectedCouponId === coupon.id;
                    
                    return (
                      <button
                        key={coupon.id}
                        type="button"
                        disabled={!isEligible}
                        onClick={() => {
                          if (isSelected) {
                            setSelectedCouponId('');
                          } else {
                            setSelectedCouponId(coupon.id);
                          }
                        }}
                        className={`w-full p-2.5 rounded-xl border border-dashed text-left transition-all relative flex justify-between items-center ${
                          isSelected
                            ? 'border-amber-300 bg-white/15 text-white'
                            : isEligible
                              ? 'border-white/20 text-white hover:border-white/40 hover:bg-white/5 bg-transparent'
                              : 'border-white/10 text-rose-300/40 cursor-not-allowed opacity-50 bg-white/5'
                        }`}
                      >
                        <div className="pr-2">
                          <div className="font-bold text-[11px] flex items-center gap-1.5">
                            <span>{coupon.title}</span>
                            {isSelected && <span className="text-[9px] bg-amber-400 text-slate-950 px-1.5 py-0.2 rounded font-black">Terpasang</span>}
                          </div>
                          <p className="text-[9px] text-rose-200/80 font-medium mt-0.5">{coupon.description}</p>
                          {!isEligible && (
                            <p className="text-[8px] text-amber-300 font-extrabold mt-0.5">Minimal belanja kurang Rp {(coupon.minSpend - itemsSubtotal).toLocaleString('id-ID')}</p>
                          )}
                        </div>
                        <div className="shrink-0 text-right">
                          <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded ${
                            isSelected ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-white'
                          }`}>
                            {isSelected ? 'Batal' : 'Pakai'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Payment Method selector */}
            <div className="border-t border-white/10 pt-4 space-y-2.5 relative z-10">
              <div className="text-[10px] text-rose-200 font-black tracking-wider uppercase flex items-center gap-1">
                <Wallet className="w-3.5 h-3.5 text-amber-300" /> Metode Pembayaran
              </div>
              <div className="grid grid-cols-1 gap-2 text-xs">
                {/* ShopeePay option */}
                <button
                  onClick={() => setPaymentMethod('ShopeePay')}
                  className={`p-3 rounded-xl border text-left flex justify-between items-center font-bold transition-all ${
                    paymentMethod === 'ShopeePay'
                      ? 'border-amber-300 bg-white/15 text-white shadow-xs font-black'
                      : 'border-white/15 text-rose-100 hover:bg-white/5 bg-transparent'
                  }`}
                >
                  <span>GenZPay (Saldo)</span>
                  <span className="font-mono font-black text-amber-300">Rp {shopeePayBalance.toLocaleString('id-ID')}</span>
                </button>

                {/* COD option */}
                <button
                  onClick={() => setPaymentMethod('COD')}
                  className={`p-3 rounded-xl border text-left flex justify-between items-center font-bold transition-all ${
                    paymentMethod === 'COD'
                      ? 'border-amber-300 bg-white/15 text-white shadow-xs font-black'
                      : 'border-white/15 text-rose-100 hover:bg-white/5 bg-transparent'
                  }`}
                >
                  <span>Bayar di Tempat (COD)</span>
                  <span className="text-[10px] font-bold bg-amber-400 text-slate-950 px-2 py-0.5 rounded shadow">Praktis</span>
                </button>

                {/* Bank Transfer option */}
                <button
                  onClick={() => setPaymentMethod('Transfer Bank')}
                  className={`p-3 rounded-xl border text-left flex justify-between items-center font-bold transition-all ${
                    paymentMethod === 'Transfer Bank'
                      ? 'border-amber-300 bg-white/15 text-white shadow-xs font-black'
                      : 'border-white/15 text-rose-100 hover:bg-white/5 bg-transparent'
                  }`}
                >
                  <span>Transfer Bank</span>
                  <span className="text-[10px] text-rose-200">BCA, Mandiri, BRI, BNI</span>
                </button>

                {paymentMethod === 'Transfer Bank' && (
                  <div className="p-3.5 bg-black/15 rounded-xl border border-white/10 mt-1 space-y-3">
                    <div>
                      <label className="block text-[9px] font-black text-rose-200 uppercase tracking-widest mb-2">Pilih Bank</label>
                      <div className="grid grid-cols-4 gap-1.5">
                        {['BCA', 'Mandiri', 'BRI', 'BNI'].map((bank) => (
                          <button
                            key={bank}
                            type="button"
                            onClick={() => setSelectedBank(bank)}
                            className={`py-2 text-center rounded-lg text-xs font-black transition-all border ${
                              selectedBank === bank
                                ? 'bg-amber-400 border-amber-400 text-slate-950 shadow'
                                : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                            }`}
                          >
                            {bank}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[9px] font-black text-rose-200 uppercase tracking-widest mb-1.5">Nomor Rekening Anda</label>
                      <input
                        type="text"
                        placeholder="Masukkan nomor rekening..."
                        value={accountNo}
                        onChange={(e) => setAccountNo(e.target.value.replace(/\D/g, ''))}
                        className="w-full px-3 py-2.5 bg-white/10 border border-white/20 focus:border-white rounded-lg text-xs outline-none font-mono font-bold text-white placeholder-rose-200/30"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Pricing breakdown */}
            <div className="border-t border-white/10 pt-4 space-y-2 text-xs relative z-10">
              <div className="flex justify-between text-rose-200 font-medium">
                <span>Subtotal Produk</span>
                <span className="font-mono font-bold text-white">Rp {itemsSubtotal.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-rose-200 font-medium">
                <span>Biaya Pengiriman</span>
                <span className="font-mono font-bold text-white">
                  {shippingFee === 0 ? <span className="text-amber-300 font-black">Gratis</span> : `Rp ${shippingFee.toLocaleString('id-ID')}`}
                </span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-amber-300 font-bold">
                  <span>Diskon Kupon Toko</span>
                  <span className="font-mono">- Rp {couponDiscount.toLocaleString('id-ID')}</span>
                </div>
              )}
              <div className="flex justify-between font-black text-white text-sm pt-2 border-t border-white/10">
                <span>Total Pembayaran</span>
                <span className="text-amber-300 text-base font-mono font-black">Rp {grandTotal.toLocaleString('id-ID')}</span>
              </div>
            </div>

            {/* Error notifications */}
            {checkoutError && (
              <div className="bg-white/10 text-amber-300 p-3 rounded-xl text-[10px] leading-relaxed font-bold border border-white/10 text-center relative z-10">
                {checkoutError}
              </div>
            )}

            {/* Action Button */}
            <button
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className={`w-full font-extrabold text-xs py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all uppercase relative z-10 ${
                cart.length === 0 
                  ? 'bg-white/10 text-white/40 cursor-not-allowed shadow-none' 
                  : 'bg-amber-400 hover:bg-amber-500 text-slate-950 shadow-md active:scale-95'
              }`}
            >
              <ShieldCheck className="w-4.5 h-4.5" />
              Buat Pesanan Sekarang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
