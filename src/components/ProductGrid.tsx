import React, { useState } from 'react';
import { Star, Truck, ShoppingCart, Tag, ShieldCheck, X, ChevronRight, Sparkles } from 'lucide-react';
import { Product, CartItem } from '../types';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product, quantity: number, size: string, color: string) => void;
  onBuyNow?: (product: Product, quantity: number, size: string, color: string) => void;
  onVisitStore?: (sellerName: string) => void;
  searchQuery: string;
  selectedStyle: string;
  selectedOrigin: string;
}

export default function ProductGrid({
  products,
  onAddToCart,
  onBuyNow,
  onVisitStore,
  searchQuery,
  selectedStyle,
  selectedOrigin
}: ProductGridProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');

  // Filtering Logic
  const filteredProducts = products.filter((product) => {
    const matchesSearch = 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.style.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStyle = selectedStyle === 'All' || product.style === selectedStyle;
    const matchesOrigin = selectedOrigin === 'All' || product.origin === selectedOrigin;

    return matchesSearch && matchesStyle && matchesOrigin;
  });

  const handleOpenDetail = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0] || 'All Size');
    setSelectedColor(product.colors[0] || 'Default');
    setQuantity(1);
    setFeedbackMsg('');
  };

  const handleAddClick = () => {
    if (!selectedProduct) return;
    onAddToCart(selectedProduct, quantity, selectedSize, selectedColor);
    setFeedbackMsg('🎉 Berhasil dimasukkan ke keranjang!');
    setTimeout(() => setFeedbackMsg(''), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Search Header Info */}
      {(searchQuery || selectedStyle !== 'All' || selectedOrigin !== 'All') && (
        <div className="mb-6 flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
          <div className="text-xs sm:text-sm text-slate-600 font-medium">
            Ditemukan <span className="font-extrabold text-[#800000]">{filteredProducts.length}</span> produk fashion
            {selectedStyle !== 'All' && <span> dengan gaya <span className="text-[#800000] font-black">{selectedStyle}</span></span>}
            {selectedOrigin !== 'All' && <span> asal <span className="text-emerald-600 font-bold">{selectedOrigin}</span></span>}
          </div>
          {(selectedStyle !== 'All' || selectedOrigin !== 'All' || searchQuery) && (
            <div className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider">GenZ Shop Curated</div>
          )}
        </div>
      )}

      {/* Grid of Products */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm">
          <div className="text-slate-300 text-6xl mb-4">🧥</div>
          <h3 className="font-display font-black text-lg text-slate-800">Outfit Belum Ditemukan</h3>
          <p className="text-slate-400 text-xs mt-1 max-w-sm mx-auto">
            Gaya Gen Z emang gerak cepet banget! Coba ganti kata kunci atau cari gaya fashion yang lainnya ya.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {filteredProducts.map((product) => {
            const hasDiscount = product.isFlashSale && product.originalPrice;
            const discountPct = hasDiscount 
              ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100) 
              : 0;

            return (
              <div
                key={product.id}
                onClick={() => handleOpenDetail(product)}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-rose-200 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col h-full relative"
                id={`product-card-${product.id}`}
              >
                {/* Images */}
                <div className="aspect-[4/5] overflow-hidden bg-slate-50 relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Origins tag */}
                  <span className={`absolute top-2.5 left-2.5 text-[9px] font-extrabold px-2 py-0.5 rounded text-white shadow-sm z-10 ${
                    product.origin === 'Lokal' ? 'bg-emerald-600' : 'bg-sky-600'
                  }`}>
                    {product.origin === 'Lokal' ? '🇮🇩 LOKAL' : '✈️ IMPORT'}
                  </span>

                  {/* Style vibe tag */}
                  <span className="absolute bottom-2.5 left-2.5 text-[8px] font-black bg-slate-900/80 backdrop-blur-xs text-rose-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5 text-rose-300" />
                    {product.style}
                  </span>

                  {/* Flash Sale Discount banner */}
                  {hasDiscount && (
                    <div className="absolute top-0 right-0 bg-[#800000] text-white font-black text-[10px] px-2.5 py-1 rounded-bl-xl shadow-md flex flex-col items-center">
                      <span>{discountPct}%</span>
                      <span className="text-[7px] tracking-widest font-bold">OFF</span>
                    </div>
                  )}
                </div>

                {/* Content info */}
                <div className="p-3.5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Brand & Status Row */}
                    <div className="flex justify-between items-center mb-1 gap-1.5">
                      <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider truncate">
                        {product.seller.split('(')[0].trim()}
                      </div>
                      {product.fashionStatus && (
                        <span className="bg-[#800000] text-white text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0 scale-95 origin-right">
                          {product.fashionStatus}
                        </span>
                      )}
                    </div>
                    {/* Title */}
                    <h4 className="text-xs font-bold text-slate-800 line-clamp-2 leading-relaxed mb-2 group-hover:text-[#800000] transition-colors">
                      {product.name}
                    </h4>
                  </div>

                  <div>
                    {/* Flash Sale Progress bar */}
                    {product.isFlashSale && (
                      <div className="mb-2.5">
                        <div className="flex justify-between text-[9px] font-black text-[#800000] mb-1 uppercase">
                          <span>⚡ FLASH SALE</span>
                          <span>Tersisa {product.stock}</span>
                        </div>
                        <div className="w-full bg-rose-50 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-[#800000] to-[#5C0000] h-full rounded-full transition-all duration-500"
                            style={{ width: `${Math.max(20, (product.stock / 60) * 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    )}

                    {/* Price block */}
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      <span className="text-xs sm:text-sm font-black text-[#800000] font-mono">
                        Rp {product.price.toLocaleString('id-ID')}
                      </span>
                      {hasDiscount && (
                        <span className="text-[9px] text-slate-400 line-through font-mono">
                          Rp {product.originalPrice?.toLocaleString('id-ID')}
                        </span>
                      )}
                    </div>

                    {/* Ratings & sales info */}
                    <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-slate-50 text-[10px] text-slate-500 font-medium">
                      <div className="flex items-center text-amber-500 font-bold">
                        <Star className="w-3 h-3 fill-amber-500 stroke-none mr-0.5" />
                        {product.rating}
                      </div>
                      <span className="text-slate-300">|</span>
                      <span>Terjual {product.numReviews * 3}+</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative max-h-[92vh] flex flex-col animate-fade-in" id="product-detail-modal">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 bg-slate-100 hover:bg-slate-200 text-slate-700 p-2 rounded-full transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="overflow-y-auto p-4 sm:p-6 flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {/* Left: Photos */}
                <div>
                  <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 shadow-inner relative">
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <span className={`absolute top-4 left-4 text-[10px] font-extrabold px-3 py-1 rounded-lg text-white shadow-md ${
                      selectedProduct.origin === 'Lokal' ? 'bg-emerald-600' : 'bg-sky-600'
                    }`}>
                      {selectedProduct.origin === 'Lokal' ? '🇮🇩 Produk Lokal' : '✈️ Luar Negeri'}
                    </span>
                  </div>

                  <div className="mt-4 flex gap-3 text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <Truck className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <div className="font-bold text-slate-700 text-xs">Garansi Pengiriman Cepat</div>
                      <div className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                        {selectedProduct.origin === 'Lokal' 
                          ? 'Dapatkan gratis ongkir Xtra. Estimasi tiba dalam 1-3 hari kerja.' 
                          : 'Pengiriman internasional cepat dan aman. Bea cukai ditanggung seller.'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Shopping configurations */}
                <div className="flex flex-col justify-between">
                  <div>
                    {/* Style Header */}
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="text-[9px] font-extrabold uppercase tracking-wider bg-rose-50 text-[#800000] border border-rose-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        Gaya: {selectedProduct.style}
                      </span>
                      {selectedProduct.fashionStatus && (
                        <span className="text-[9px] font-black uppercase tracking-wider bg-amber-400 text-slate-900 px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-xs animate-bounce">
                          {selectedProduct.fashionStatus}
                        </span>
                      )}
                      <span className="text-[11px] text-slate-400 font-bold">Official Store</span>
                    </div>

                    <h2 className="font-display font-black text-lg sm:text-xl text-slate-900 leading-tight mb-2">
                      {selectedProduct.name}
                    </h2>

                    {/* Ratings */}
                    <div className="flex items-center gap-2 mb-4 text-xs">
                      <div className="flex items-center text-amber-500 font-bold">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < Math.floor(selectedProduct.rating) 
                                ? 'fill-amber-500 stroke-none' 
                                : 'text-slate-300'
                            }`}
                          />
                        ))}
                        <span className="ml-1 text-slate-800">{selectedProduct.rating}</span>
                      </div>
                      <span className="text-slate-300">|</span>
                      <span className="text-slate-600 font-semibold">{selectedProduct.numReviews} Penilaian</span>
                      <span className="text-slate-300">|</span>
                      <span className="text-slate-600 font-semibold">Sisa {selectedProduct.stock} Stok</span>
                    </div>

                    {/* Price Box */}
                    <div className="bg-rose-50/40 border border-rose-100 rounded-2xl p-4 mb-5 flex justify-between items-center">
                      <div>
                        <div className="text-[9px] text-[#800000] font-black tracking-wider uppercase mb-1">Harga Spesial</div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl sm:text-2xl font-black text-[#800000] font-mono">
                            Rp {selectedProduct.price.toLocaleString('id-ID')}
                          </span>
                          {selectedProduct.isFlashSale && selectedProduct.originalPrice && (
                            <span className="text-xs text-slate-400 line-through font-mono">
                              Rp {selectedProduct.originalPrice.toLocaleString('id-ID')}
                            </span>
                          )}
                        </div>
                      </div>
                      {selectedProduct.isFlashSale && (
                        <span className="bg-[#800000] text-white font-black text-[9px] px-2.5 py-1.5 rounded-lg tracking-wide">
                          FLASH SALE
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <div className="mb-4">
                      <label className="text-xs font-bold text-slate-400 block mb-1.5 uppercase tracking-wider">Deskripsi</label>
                      <p className="text-xs text-slate-600 leading-relaxed">{selectedProduct.description}</p>
                    </div>

                    {/* Color variants selection */}
                    <div className="mb-4">
                      <label className="text-[10px] font-bold text-slate-400 block mb-2 uppercase tracking-wider">Pilih Warna</label>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.colors.map((color) => (
                          <button
                            key={color}
                            onClick={() => setSelectedColor(color)}
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                              selectedColor === color
                                ? 'border-[#800000] bg-rose-50/50 text-[#800000] font-extrabold shadow-xs'
                                : 'border-slate-200 hover:bg-slate-50 text-slate-600 bg-white'
                            }`}
                          >
                            {color}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Size variants selection */}
                    <div className="mb-5">
                      <label className="text-[10px] font-bold text-slate-400 block mb-2 uppercase tracking-wider">Ukuran</label>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.sizes.map((size) => (
                          <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                              selectedSize === size
                                ? 'border-[#800000] bg-rose-50/50 text-[#800000] font-extrabold shadow-xs'
                                : 'border-slate-200 hover:bg-slate-50 text-slate-600 bg-white'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Quantity selectors */}
                    <div className="flex items-center gap-4 mb-6">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Jumlah</span>
                      <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="px-3 py-1.5 hover:bg-slate-200 text-slate-600 font-black transition-colors"
                        >
                          -
                        </button>
                        <span className="px-4 font-mono font-bold text-xs text-slate-800">{quantity}</span>
                        <button
                          onClick={() => setQuantity(Math.min(selectedProduct.stock, quantity + 1))}
                          className="px-3 py-1.5 hover:bg-slate-200 text-slate-600 font-black transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    {/* Add notification message */}
                    {feedbackMsg && (
                      <div className="mb-3 text-center text-xs font-bold bg-emerald-50 text-emerald-600 p-2.5 rounded-xl border border-emerald-100">
                        {feedbackMsg}
                      </div>
                    )}

                    {/* Shop details / Visit Store interactive card */}
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3.5 mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-r from-amber-500 to-rose-600 flex items-center justify-center text-white font-display font-black text-xs uppercase shadow-xs">
                          {selectedProduct.seller.substring(0, 2)}
                        </div>
                        <div>
                          <div className="text-[11px] font-black text-slate-800 leading-none mb-1 flex items-center gap-1">
                            <span>{selectedProduct.seller}</span>
                            <span className="bg-red-100 text-[#800000] text-[7.5px] px-1 py-0.2 rounded uppercase font-black tracking-wide">Star+</span>
                          </div>
                          <div className="text-[9px] text-slate-400 font-bold">Aktif 5 menit lalu • {selectedProduct.origin}</div>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          if (onVisitStore) {
                            onVisitStore(selectedProduct.seller);
                            setSelectedProduct(null);
                          }
                        }}
                        className="bg-white hover:bg-slate-100 text-[#800000] border border-[#800000]/30 hover:border-[#800000] text-[10px] font-extrabold px-3 py-1.5 rounded-xl transition-all shadow-xs active:scale-95"
                      >
                        Kunjungi Toko 🏪
                      </button>
                    </div>

                    {/* Buy actions */}
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={handleAddClick}
                        className="bg-rose-50/80 hover:bg-rose-100 text-[#800000] border border-rose-100 py-3.5 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all shadow-xs active:scale-95"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        Masuk Keranjang
                      </button>
                      <button
                        onClick={() => {
                          if (onBuyNow && selectedProduct) {
                            onBuyNow(selectedProduct, quantity, selectedSize, selectedColor);
                            setSelectedProduct(null);
                          } else {
                            handleAddClick();
                          }
                        }}
                        className="bg-[#800000] hover:bg-[#5C0000] text-white py-3.5 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
                      >
                        Beli Sekarang
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reviews Section inside Details Modal */}
              <div className="mt-8 pt-8 border-t border-slate-100">
                <h3 className="font-display font-bold text-md text-slate-800 mb-4 flex items-center gap-1.5">
                  Ulasan Pembeli ({selectedProduct.reviews.length})
                </h3>
                <div className="space-y-4">
                  {selectedProduct.reviews.map((review) => (
                    <div key={review.id} className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100/80">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={review.userAvatar}
                            alt={review.userName}
                            className="w-8 h-8 rounded-full object-cover border border-slate-200 shadow-xs"
                          />
                          <div>
                            <div className="text-xs font-bold text-slate-700">{review.userName}</div>
                            <div className="flex items-center gap-1.5 mt-0.5 text-[10px] text-slate-400">
                              <span>Variasi: {review.stylePurchased || 'Biasa'}</span>
                              <span>•</span>
                              <span>Ukuran: {review.outfitSize || 'All Size'}</span>
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono">{review.date}</span>
                      </div>
                      <div className="flex items-center text-amber-500 mb-1.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < review.rating ? 'fill-amber-500 stroke-none' : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {review.comment}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
