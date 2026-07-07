import React, { useState } from 'react';
import { 
  TrendingUp, ShoppingCart, Package, Users, Plus, Trash2, 
  CheckCircle, Truck, PackageCheck, Search, Image as ImageIcon, 
  Save, RotateCcw, LogOut, DollarSign, RefreshCw 
} from 'lucide-react';
import { Product, Order, GenZStyle } from '../types';

interface AdminDashboardProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  onLogout: () => void;
  adminName: string;
}

export default function AdminDashboard({
  products,
  setProducts,
  orders,
  setOrders,
  onLogout,
  adminName
}: AdminDashboardProps) {
  // Tabs inside Admin: 'dashboard' | 'products' | 'orders'
  const [activeSubTab, setActiveSubTab] = useState<'analytics' | 'products' | 'orders'>('analytics');
  
  // Search & Filters for Admin
  const [productSearch, setProductSearch] = useState('');
  const [orderSearch, setOrderSearch] = useState('');

  // Form states for adding new product
  const [newProductName, setNewProductName] = useState('');
  const [newProductPrice, setNewProductPrice] = useState<number>(145000);
  const [newProductStyle, setNewProductStyle] = useState<GenZStyle>('Streetwear');
  const [newProductOrigin, setNewProductOrigin] = useState<'Lokal' | 'Luar Negeri'>('Lokal');
  const [newProductStock, setNewProductStock] = useState<number>(50);
  const [newProductCategory, setNewProductCategory] = useState('Kaos');
  const [newProductDescription, setNewProductDescription] = useState('');
  const [newProductImage, setNewProductImage] = useState('https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=600');
  const [newProductFashionStatus, setNewProductFashionStatus] = useState<string>('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [formSuccess, setFormSuccess] = useState('');

  // Temporary stock updates
  const [editingStockId, setEditingStockId] = useState<string | null>(null);
  const [tempStockValue, setTempStockValue] = useState<number>(0);

  // Edit / Add tracking number for orders
  const [editingOrderId, setEditingOrderId] = useState<string | null>(null);
  const [tempResiValue, setTempResiValue] = useState<string>('');

  // 1. Calculations for analytics
  const totalRevenue = orders.reduce((acc, order) => {
    // If order status is completed or shipped, count revenue
    return acc + order.total;
  }, 0);

  const totalSalesCount = orders.length;
  const activeProductsCount = products.length;
  const pendingOrdersCount = orders.filter(o => o.status === 'Dikemas').length;
  const shippedOrdersCount = orders.filter(o => o.status === 'Dikirim').length;
  const completedOrdersCount = orders.filter(o => o.status === 'Selesai').length;

  // Filtered Products for Management
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.id.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.style.toLowerCase().includes(productSearch.toLowerCase())
  );

  // Filtered Orders for Management
  const filteredOrders = orders.filter(o => 
    o.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
    o.shippingAddress.toLowerCase().includes(orderSearch.toLowerCase()) ||
    o.items.some(item => item.product.name.toLowerCase().includes(orderSearch.toLowerCase()))
  );

  // Add Product Handler
  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName.trim()) return;

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      name: newProductName,
      description: newProductDescription || `Pakaian ${newProductStyle} berkualitas tinggi untuk anak Gen Z yang berani tampil beda dan ekspresif.`,
      price: Number(newProductPrice),
      rating: 5.0,
      numReviews: 0,
      style: newProductStyle,
      origin: newProductOrigin,
      image: newProductImage || "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600",
      categories: [newProductCategory, "Atasan", "GenZ"],
      isFlashSale: false,
      stock: Number(newProductStock),
      seller: "GenZ Shop Official (Jakarta)",
      sellerRating: 5.0,
      reviews: [],
      colors: ["Midnight Black", "Clean White", "Crimson Maroon"],
      sizes: ["S (4-6th)", "M (7-9th)", "L (10-12th)", "XL (13-15th)"],
      fashionStatus: newProductFashionStatus || undefined
    };

    setProducts(prev => [newProduct, ...prev]);
    
    // Reset Form
    setNewProductName('');
    setNewProductPrice(145000);
    setNewProductDescription('');
    setNewProductStock(50);
    setNewProductFashionStatus('');
    setFormSuccess('Produk baru berhasil ditambahkan ke katalog GenZ Shop! 🚀');
    setTimeout(() => setFormSuccess(''), 4000);
  };

  // Delete Product Handler
  const handleDeleteProduct = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus produk ini dari katalog?")) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  // Update Stock Inline
  const handleSaveStock = (id: string) => {
    setProducts(prev => prev.map(p => 
      p.id === id ? { ...p, stock: tempStockValue } : p
    ));
    setEditingStockId(null);
  };

  // Change Order Status & Resi
  const handleUpdateOrderStatus = (orderId: string, nextStatus: 'Dikemas' | 'Dikirim' | 'Selesai') => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        return { 
          ...order, 
          status: nextStatus,
          resiNumber: nextStatus === 'Dikirim' ? (tempResiValue || `GZ-${Date.now().toString().slice(-6)}`) : order.resiNumber
        };
      }
      return order;
    }));
    setEditingOrderId(null);
    setTempResiValue('');
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-slate-50 min-h-screen">
      {/* Admin Header */}
      <div className="bg-[#800000] text-white p-6 rounded-3xl shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-white/20 text-[10px] uppercase font-extrabold px-2.5 py-1 rounded-full tracking-wider">
              Mode Administrator 🛠️
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-black tracking-tight mt-1.5">
            Dashboard GenZ Shop Admin
          </h1>
          <p className="text-xs text-rose-100 mt-1">
            Selamat bekerja, <span className="font-bold">{adminName}</span>! Kelola produk, pantau pesanan pembeli, dan analisis laba penjualan harian.
          </p>
        </div>

        <button
          onClick={onLogout}
          className="bg-white text-[#800000] hover:bg-rose-50 active:scale-95 font-bold text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 shadow-sm"
        >
          <LogOut className="w-4 h-4" />
          <span>Keluar Admin</span>
        </button>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-4 mb-6 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveSubTab('analytics')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
            activeSubTab === 'analytics'
              ? 'bg-[#800000] text-white shadow-sm'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>📊 Analisis Penjualan</span>
        </button>
        <button
          onClick={() => setActiveSubTab('products')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
            activeSubTab === 'products'
              ? 'bg-[#800000] text-white shadow-sm'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>🛍️ Kelola Produk ({products.length})</span>
        </button>
        <button
          onClick={() => setActiveSubTab('orders')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
            activeSubTab === 'orders'
              ? 'bg-[#800000] text-white shadow-sm'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          <span>📦 Pesanan Masuk ({orders.length})</span>
          {pendingOrdersCount > 0 && (
            <span className="bg-amber-400 text-slate-900 text-[10px] px-1.5 py-0.5 rounded-full font-black animate-pulse">
              {pendingOrdersCount}
            </span>
          )}
        </button>
      </div>

      {/* 1. ANALYTICS SUB-TAB */}
      {activeSubTab === 'analytics' && (
        <div className="space-y-6 animate-fade-in">
          {/* Key Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Pendapatan</span>
                <span className="text-xl font-black text-slate-800">
                  Rp {totalRevenue.toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                <ShoppingCart className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Transaksi</span>
                <span className="text-xl font-black text-slate-800">{totalSalesCount} Pesanan</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 shrink-0">
                <Package className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Katalog Produk</span>
                <span className="text-xl font-black text-slate-800">{activeProductsCount} Gaya</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 shrink-0">
                <Truck className="w-6 h-6 animate-bounce" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Perlu Dikemas</span>
                <span className="text-xl font-black text-slate-800">{pendingOrdersCount} Order</span>
              </div>
            </div>
          </div>

          {/* Quick Analytics Summary Box */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm lg:col-span-2">
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-[#800000]" />
                Laporan Performa Penjualan & Pengiriman
              </h3>
              
              {/* Graphic chart mockup with native CSS */}
              <div className="h-48 flex items-end gap-3 pt-6 border-b border-slate-100 px-4 relative">
                <div className="absolute left-0 top-0 text-[10px] text-slate-300 font-bold">Target Rp 5.000.000</div>
                <div className="absolute left-0 top-1/2 text-[10px] text-slate-300 font-bold">Rp 2.500.000</div>
                
                {/* Visualizing dynamic height based on actual revenue */}
                <div className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                  <div className="w-full bg-slate-100 rounded-t-lg h-32 relative">
                    <div className="absolute bottom-0 w-full bg-slate-300 rounded-t-lg h-12 transition-all"></div>
                  </div>
                  <span className="text-[9px] font-bold text-slate-400">Mei 2026</span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                  <div className="w-full bg-slate-100 rounded-t-lg h-32 relative">
                    <div className="absolute bottom-0 w-full bg-slate-400 rounded-t-lg h-24 transition-all"></div>
                  </div>
                  <span className="text-[9px] font-bold text-slate-400">Juni 2026</span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                  <div className="w-full bg-slate-100 rounded-t-lg h-32 relative">
                    <div className="absolute bottom-0 w-full bg-[#800000] rounded-t-lg transition-all" style={{ height: `${Math.min(100, Math.max(15, (totalRevenue / 3000000) * 100))}%` }}>
                      <div className="absolute top-[-25px] left-1/2 transform -translate-x-1/2 bg-[#800000] text-white font-black text-[9px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        {totalRevenue.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <span className="text-[9px] font-bold text-slate-800 uppercase tracking-widest">Juli (Aktif)</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 mt-3 leading-relaxed">
                *Grafik di atas mewakili perbandingan pendapatan bulanan. Bulan Juli berfluktuasi secara dinamis mengikuti order yang disimulasikan dari panel pembeli.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                Status Logistik & Resi
              </h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3.5 bg-amber-50 text-amber-800 rounded-xl text-xs font-semibold">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-amber-600" />
                    <span>Perlu Pengemasan</span>
                  </div>
                  <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full font-black">{pendingOrdersCount}</span>
                </div>

                <div className="flex justify-between items-center p-3.5 bg-blue-50 text-blue-800 rounded-xl text-xs font-semibold">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-blue-600" />
                    <span>Sedang Dikirim</span>
                  </div>
                  <span className="bg-blue-100 text-blue-900 px-2 py-0.5 rounded-full font-black">{shippedOrdersCount}</span>
                </div>

                <div className="flex justify-between items-center p-3.5 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-semibold">
                  <div className="flex items-center gap-2">
                    <PackageCheck className="w-4 h-4 text-emerald-600" />
                    <span>Pesanan Selesai</span>
                  </div>
                  <span className="bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-full font-black">{completedOrdersCount}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-400 leading-relaxed">
                Silakan buka tab <strong>"Pesanan Masuk"</strong> untuk memperbarui status pengemasan barang, mengisikan nomor resi, dan memicu status pengiriman.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. PRODUCT MANAGEMENT SUB-TAB */}
      {activeSubTab === 'products' && (
        <div className="space-y-6 animate-fade-in">
          {formSuccess && (
            <div className="p-4 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-2xl text-xs font-bold shadow-sm">
              ✨ {formSuccess}
            </div>
          )}

          {/* Search and Action Bar */}
          <div className="flex flex-col sm:flex-row gap-3 justify-between items-center">
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-3.5 top-3.5 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Cari produk di catalog (Nama, ID, Gaya)..."
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 focus:border-[#800000] focus:ring-1 focus:ring-[#800000] rounded-xl outline-none text-xs transition-all shadow-sm"
              />
            </div>

            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="w-full sm:w-auto bg-[#800000] hover:bg-[#5C0000] text-white font-bold text-xs px-5 py-3 rounded-xl shadow-md flex items-center justify-center gap-1.5 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>{showAddForm ? 'Tutup Form' : 'Tambah Produk Baru'}</span>
            </button>
          </div>

          {/* Add Product Form */}
          {showAddForm && (
            <form onSubmit={handleAddProduct} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md space-y-4 animate-fade-in">
              <div className="border-b border-slate-100 pb-3 mb-2">
                <h3 className="text-sm font-black text-slate-700 flex items-center gap-1.5">
                  <Plus className="w-4 h-4 text-[#800000]" />
                  Formulir Tambah Produk Baru
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nama Produk</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Wide-Leg Acid Cargo Jeans"
                    value={newProductName}
                    onChange={(e) => setNewProductName(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 focus:border-[#800000] rounded-xl text-xs bg-slate-50 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Harga (IDR)</label>
                  <input
                    type="number"
                    required
                    min={1000}
                    value={newProductPrice}
                    onChange={(e) => setNewProductPrice(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 border border-slate-200 focus:border-[#800000] rounded-xl text-xs bg-slate-50 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Gaya Busana (Style)</label>
                  <select
                    value={newProductStyle}
                    onChange={(e) => setNewProductStyle(e.target.value as GenZStyle)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 focus:border-[#800000] rounded-xl text-xs bg-slate-50 outline-none transition-all"
                  >
                    <option value="Streetwear">Streetwear</option>
                    <option value="Y2K">Y2K</option>
                    <option value="Thrift/Vintage">Thrift/Vintage</option>
                    <option value="Gorpcore">Gorpcore</option>
                    <option value="Minimalist">Minimalist</option>
                    <option value="Coquette">Coquette</option>
                    <option value="Indie/Grunge">Indie/Grunge</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Kategori Utama</label>
                  <select
                    value={newProductCategory}
                    onChange={(e) => setNewProductCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 focus:border-[#800000] rounded-xl text-xs bg-slate-50 outline-none transition-all"
                  >
                    <option value="Celana">👖 Celana (Bawahan)</option>
                    <option value="Kaos">👕 Kaos (Atasan)</option>
                    <option value="Kemeja">👔 Kemeja</option>
                    <option value="Jaket">🧥 Jaket & Outerwear</option>
                    <option value="Sepatu">👟 Sepatu (Alas Kaki)</option>
                    <option value="Aksesoris">👜 Aksesoris & Perhiasan</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Asal Pengiriman</label>
                  <select
                    value={newProductOrigin}
                    onChange={(e) => setNewProductOrigin(e.target.value as 'Lokal' | 'Luar Negeri')}
                    className="w-full px-3.5 py-2.5 border border-slate-200 focus:border-[#800000] rounded-xl text-xs bg-slate-50 outline-none transition-all"
                  >
                    <option value="Lokal">🇮🇩 Lokal (Dalam Negeri)</option>
                    <option value="Luar Negeri">✈️ Luar Negeri (Import)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Stok Awal</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={newProductStock}
                    onChange={(e) => setNewProductStock(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 border border-slate-200 focus:border-[#800000] rounded-xl text-xs bg-slate-50 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Status Tren Fashion (Trend Status)</label>
                  <select
                    value={newProductFashionStatus}
                    onChange={(e) => setNewProductFashionStatus(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 focus:border-[#800000] rounded-xl text-xs bg-slate-50 outline-none transition-all"
                  >
                    <option value="">Normal (Tanpa Badge)</option>
                    <option value="Trending 🔥">Trending 🔥</option>
                    <option value="New Arrival ✨">New Arrival ✨</option>
                    <option value="Best Seller 👑">Best Seller 👑</option>
                    <option value="Limited Edition ⚠️">Limited Edition ⚠️</option>
                    <option value="Sale 🏷️">Sale 🏷️</option>
                    <option value="Hot Item 🌶️">Hot Item 🌶️</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Foto Produk (Upload Langsung atau tempel URL)</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    {/* Direct upload panel */}
                    <div className="md:col-span-2 border-2 border-dashed border-slate-200 hover:border-[#800000] rounded-xl p-4 bg-slate-50 transition-colors relative flex flex-col items-center justify-center text-center cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              if (typeof reader.result === 'string') {
                                setNewProductImage(reader.result);
                              }
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                      <ImageIcon className="w-8 h-8 text-slate-400 mb-1.5" />
                      <span className="text-[11px] text-slate-600 font-extrabold">Pilih Foto Komputer / HP Anda</span>
                      <span className="text-[9px] text-slate-400 mt-0.5">Mendukung PNG, JPG, JPEG</span>
                    </div>

                    {/* Preview box */}
                    <div className="flex flex-col items-center justify-center border border-slate-200 rounded-xl p-2 bg-white relative">
                      {newProductImage ? (
                        <>
                          <img 
                            src={newProductImage} 
                            alt="Uploaded preview" 
                            className="w-full h-24 object-cover rounded-lg" 
                          />
                          <span className="text-[8px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded-sm mt-1">Terpasang</span>
                        </>
                      ) : (
                        <div className="text-[10px] text-slate-300 font-bold">Belum ada foto</div>
                      )}
                    </div>
                  </div>

                  <div className="mt-3">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Atau masukkan URL Gambar:</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newProductImage}
                        onChange={(e) => setNewProductImage(e.target.value)}
                        placeholder="Contoh: https://images.unsplash.com/..."
                        className="flex-1 px-3.5 py-2.5 border border-slate-200 focus:border-[#800000] rounded-xl text-xs bg-slate-50 outline-none transition-all font-mono text-slate-800"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const pools = [
                            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600",
                            "https://images.unsplash.com/photo-1517423568366-8b83523034fd?auto=format&fit=crop&q=80&w=600",
                            "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=600",
                            "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?auto=format&fit=crop&q=80&w=600"
                          ];
                          setNewProductImage(pools[Math.floor(Math.random() * pools.length)]);
                        }}
                        className="px-3.5 bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-1"
                        title="Gunakan Gambar Random"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Acak</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">Deskripsi Produk</label>
                  <textarea
                    rows={3}
                    placeholder="Detail spesifikasi bahan, ukuran, keunggulan..."
                    value={newProductDescription}
                    onChange={(e) => setNewProductDescription(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 focus:border-[#800000] rounded-xl text-xs bg-slate-50 outline-none transition-all"
                  ></textarea>
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#800000] hover:bg-[#5C0000] text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan ke Katalog</span>
                </button>
              </div>
            </form>
          )}

          {/* Products Table */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-slate-600 border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">
                    <th className="py-4 px-6">Produk</th>
                    <th className="py-4 px-4">Gaya & Asal</th>
                    <th className="py-4 px-4">Harga</th>
                    <th className="py-4 px-4">Stok</th>
                    <th className="py-4 px-6 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-slate-400 font-medium">
                        Tidak ada produk yang cocok dengan pencarian Anda.
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-3.5 px-6 flex items-center gap-3">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-11 h-11 object-cover rounded-xl border border-slate-100 shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="max-w-xs">
                            <span className="font-bold text-slate-800 line-clamp-1">{p.name}</span>
                            <span className="text-[10px] text-slate-400 font-mono block mt-0.5">ID: {p.id}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="space-y-0.5">
                            <span className="bg-[#800000]/10 text-[#800000] text-[9px] font-black px-2 py-0.5 rounded-full block w-max">
                              {p.style}
                            </span>
                            <div className="text-[10px] text-slate-400 block">
                              {p.origin === 'Lokal' ? '🇮🇩 Lokal' : '✈️ Import'}
                            </div>
                            {p.fashionStatus && (
                              <span className="bg-amber-400 text-slate-950 text-[8px] font-black px-1.5 py-0.5 rounded block w-max">
                                {p.fashionStatus}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 font-black text-slate-800">
                          Rp {p.price.toLocaleString('id-ID')}
                        </td>
                        <td className="py-3.5 px-4">
                          {editingStockId === p.id ? (
                            <div className="flex items-center gap-1.5">
                              <input
                                type="number"
                                className="w-16 px-2 py-1 border border-[#800000] rounded-lg text-xs outline-none bg-slate-50 font-bold"
                                value={tempStockValue}
                                onChange={(e) => setTempStockValue(Number(e.target.value))}
                                min={0}
                              />
                              <button
                                onClick={() => handleSaveStock(p.id)}
                                className="bg-emerald-600 text-white p-1 rounded-lg hover:bg-emerald-700"
                                title="Simpan"
                              >
                                <Save className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center gap-2">
                              <span className={`font-bold ${p.stock <= 5 ? 'text-red-500 animate-pulse' : 'text-slate-800'}`}>
                                {p.stock} pcs
                              </span>
                              <button
                                onClick={() => {
                                  setEditingStockId(p.id);
                                  setTempStockValue(p.stock);
                                }}
                                className="text-[#800000] hover:underline text-[10px] font-bold"
                              >
                                Edit Stok
                              </button>
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-6 text-center">
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-all"
                            title="Hapus Produk"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 3. ORDER MANAGEMENT SUB-TAB */}
      {activeSubTab === 'orders' && (
        <div className="space-y-6 animate-fade-in">
          {/* Search bar */}
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-3.5 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Cari order berdasarkan ID, Alamat, atau Barang..."
              value={orderSearch}
              onChange={(e) => setOrderSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 focus:border-[#800000] focus:ring-1 focus:ring-[#800000] rounded-xl outline-none text-xs transition-all shadow-sm"
            />
          </div>

          {/* Orders list */}
          <div className="space-y-4">
            {filteredOrders.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center text-slate-400 font-semibold border border-slate-100 shadow-sm">
                Tidak ada pesanan masuk saat ini. Cobalah memesan barang sebagai Pembeli!
              </div>
            ) : (
              filteredOrders.map((order) => (
                <div key={order.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-6 space-y-4">
                  {/* Order header row */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-[10px] text-slate-400 font-mono uppercase block">Nomor Invoice</span>
                      <span className="font-bold text-slate-800 text-sm">{order.id}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400 font-bold">{order.date}</span>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${
                        order.status === 'Dikemas'
                          ? 'bg-amber-100 text-amber-800'
                          : order.status === 'Dikirim'
                          ? 'bg-blue-100 text-blue-800 animate-pulse'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {order.status === 'Dikemas' ? '📦 Perlu Dikemas' : order.status === 'Dikirim' ? '🚚 Sedang Dikirim' : '✅ Selesai'}
                      </span>
                    </div>
                  </div>

                  {/* Order items row */}
                  <div className="divide-y divide-slate-50">
                    {order.items.map((item) => (
                      <div key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`} className="py-2.5 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-12 h-12 object-cover rounded-xl border border-slate-100 shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <span className="text-xs font-bold text-slate-800 block line-clamp-1">{item.product.name}</span>
                            <span className="text-[10px] text-slate-400">
                              Variasi: <span className="font-bold text-slate-600">{item.selectedColor}</span>, Size: <span className="font-bold text-slate-600">{item.selectedSize}</span>
                            </span>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-bold text-slate-800 block">Rp {item.product.price.toLocaleString('id-ID')}</span>
                          <span className="text-[10px] text-slate-400 block font-bold">x{item.quantity}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Info */}
                  <div className="bg-slate-50 p-4 rounded-xl text-xs space-y-1 text-slate-600">
                    <div>
                      <span className="font-bold text-slate-400 block text-[10px] uppercase tracking-wider">Alamat Pengiriman:</span>
                      <p className="font-medium text-slate-700">{order.shippingAddress}</p>
                    </div>
                    <div className="pt-2 flex justify-between items-center text-[11px]">
                      <div>
                        <span className="text-slate-400 font-bold block">Metode Pembayaran</span>
                        <span className="font-bold text-slate-700">{order.paymentMethod}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-400 font-bold block">Nomor Resi Pengiriman</span>
                        <span className="font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                          {order.resiNumber || 'Belum di-input'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions to update status */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-2">
                    <div className="text-slate-800">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Total Dibayar</span>
                      <span className="text-base font-black text-[#800000]">
                        Rp {order.total.toLocaleString('id-ID')}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      {order.status === 'Dikemas' && (
                        <div className="flex items-center gap-2">
                          {editingOrderId === order.id ? (
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                placeholder="Masukkan No. Resi..."
                                className="px-3 py-1.5 border border-[#800000] focus:ring-1 focus:ring-[#800000] outline-none text-xs rounded-xl font-bold bg-slate-50"
                                value={tempResiValue}
                                onChange={(e) => setTempResiValue(e.target.value)}
                              />
                              <button
                                onClick={() => handleUpdateOrderStatus(order.id, 'Dikirim')}
                                className="bg-[#800000] hover:bg-[#5C0000] text-white font-bold text-[11px] px-3 py-2 rounded-xl flex items-center gap-1 transition-all"
                              >
                                <Truck className="w-3.5 h-3.5" />
                                <span>Kirim Paket</span>
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                setEditingOrderId(order.id);
                                setTempResiValue(`GZ-${Date.now().toString().slice(-6)}`);
                              }}
                              className="bg-[#800000] hover:bg-[#5C0000] text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all shadow-sm"
                            >
                              <Truck className="w-4 h-4" />
                              <span>Proses Pengiriman</span>
                            </button>
                          )}
                        </div>
                      )}

                      {order.status === 'Dikirim' && (
                        <button
                          onClick={() => handleUpdateOrderStatus(order.id, 'Selesai')}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all shadow-sm"
                        >
                          <CheckCircle className="w-4 h-4" />
                          <span>Tandai Selesai</span>
                        </button>
                      )}

                      {order.status === 'Selesai' && (
                        <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold">
                          <CheckCircle className="w-4 h-4" />
                          <span>Transaksi Selesai & Sukses</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
