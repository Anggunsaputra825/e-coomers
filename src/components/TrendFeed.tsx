import React, { useState } from 'react';
import { Heart, MessageCircle, Send, ShoppingBag, Plus, Sparkles, X, Check, Eye } from 'lucide-react';
import { Product, FeedPost, FeedComment, GenZStyle } from '../types';

interface TrendFeedProps {
  products: Product[];
  onAddToCart: (product: Product, quantity: number, size: string, color: string) => void;
  feedPosts: FeedPost[];
  setFeedPosts: React.Dispatch<React.SetStateAction<FeedPost[]>>;
}

export default function TrendFeed({
  products,
  onAddToCart,
  feedPosts,
  setFeedPosts
}: TrendFeedProps) {
  // States for comments modal and post creation
  const [activeCommentsPostId, setActiveCommentsPostId] = useState<string | null>(null);
  const [newCommentText, setNewCommentText] = useState<string>('');
  const [isCreatingPost, setIsCreatingPost] = useState<boolean>(false);
  
  // States for new post fields
  const [caption, setCaption] = useState<string>('');
  const [selectedStyle, setSelectedStyle] = useState<GenZStyle>('Streetwear');
  const [selectedImagePreset, setSelectedImagePreset] = useState<string>('https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&q=80&w=600');
  const [taggedProductIds, setTaggedProductIds] = useState<string[]>([]);

  // OOTD image presets
  const imagePresets = [
    { name: '🔥 Streetwear Crew', url: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&q=80&w=600' },
    { name: '🎀 Coquette Ribbon', url: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=600' },
    { name: '🎒 Gorpcore Trail', url: 'https://images.unsplash.com/photo-1551854838-212c50b4c184?auto=format&fit=crop&q=80&w=600' },
    { name: '💿 Retro Y2K Wash', url: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&q=80&w=600' }
  ];

  const handleLike = (postId: string) => {
    setFeedPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likes: post.likedByUser ? post.likes - 1 : post.likes + 1,
          likedByUser: !post.likedByUser
        };
      }
      return post;
    }));
  };

  const handleAddComment = (postId: string) => {
    if (!newCommentText.trim()) return;

    const newComment: FeedComment = {
      id: `comm-${Date.now()}`,
      username: 'anak_skena_gaul',
      text: newCommentText,
      time: 'Baru saja'
    };

    setFeedPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, newComment]
        };
      }
      return post;
    }));

    setNewCommentText('');
  };

  const toggleTagProduct = (prodId: string) => {
    setTaggedProductIds(prev => 
      prev.includes(prodId) 
        ? prev.filter(id => id !== prodId) 
        : [...prev, prodId]
    );
  };

  const handlePublishPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!caption.trim()) return;

    // Resolve tagged products from catalog
    const taggedProducts = products.filter(p => taggedProductIds.includes(p.id));

    const newPost: FeedPost = {
      id: `post-${Date.now()}`,
      username: 'kamu_kece_habis',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100',
      image: selectedImagePreset,
      caption: caption,
      likes: 0,
      likedByUser: false,
      comments: [],
      products: taggedProducts,
      style: selectedStyle,
      time: 'Baru saja'
    };

    setFeedPosts([newPost, ...feedPosts]);
    setIsCreatingPost(false);
    // Reset form
    setCaption('');
    setTaggedProductIds([]);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-6">
      {/* Top Banner OOTD Feed */}
      <div className="bg-[#800000] text-white p-5 rounded-3xl mb-6 relative overflow-hidden shadow-lg glow-accent border border-rose-900">
        <div className="absolute right-0 bottom-0 opacity-10 text-7xl select-none">📱</div>
        <div className="relative z-10">
          <span className="bg-white text-[9px] text-[#800000] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
            GenZ Feed X-Trend
          </span>
          <h2 className="font-display font-black text-xl sm:text-2xl mt-2 leading-tight">
            Inspirasi Gaya Harian Anak Gen Z ⚡
          </h2>
          <p className="text-xs text-rose-100 mt-1 max-w-sm leading-relaxed">
            Spill ide gaya OOTD terkece dari komunitas, beri suka, dan langsung borong outfit-nya lewat tombol belanja.
          </p>

          <button 
            onClick={() => setIsCreatingPost(true)}
            className="mt-4 bg-white text-[#800000] hover:bg-rose-50 px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all shadow-md active:scale-95"
          >
            <Plus className="w-4 h-4 text-[#800000]" /> Bagikan Gaya OOTD Kamu
          </button>
        </div>
      </div>

      {/* Social Feed List */}
      <div className="space-y-6">
        {feedPosts.map((post) => (
          <div key={post.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden animate-fade-in" id={`feed-post-${post.id}`}>
            {/* User Header Info */}
            <div className="p-4 flex justify-between items-center border-b border-slate-50">
              <div className="flex items-center gap-3">
                <img
                  src={post.userAvatar}
                  alt={post.username}
                  className="w-10 h-10 rounded-full object-cover border-2 border-[#800000] shadow-sm"
                />
                <div>
                  <div className="text-xs font-black text-slate-800">@{post.username}</div>
                  <div className="text-[10px] text-slate-400 flex items-center gap-1.5 font-medium mt-0.5">
                    <span>{post.time}</span>
                    <span>•</span>
                    <span className="text-[#800000] font-black bg-rose-50 border border-rose-100/50 px-2.5 py-0.5 rounded-full">
                      #{post.style}
                    </span>
                  </div>
                </div>
              </div>
              <span className="text-[9px] bg-[#800000]/10 font-bold text-[#800000] px-2.5 py-1 rounded border border-rose-100/40">
                Verified Poster
              </span>
            </div>

            {/* Post Media (Image) */}
            <div className="aspect-square bg-slate-50 relative overflow-hidden">
              <img
                src={post.image}
                alt="OOTD Post"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                onDoubleClick={() => handleLike(post.id)}
              />

              {/* Float Outfit Tag Indicator */}
              {post.products.length > 0 && (
                <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-xs text-white text-[9px] font-black px-3 py-1.5 rounded-full flex items-center gap-1 shadow-md">
                  <ShoppingBag className="w-3 h-3 text-amber-300" />
                  {post.products.length} Item Di-tag
                </div>
              )}
            </div>

            {/* Interactions buttons */}
            <div className="p-4">
              <div className="flex justify-between items-center mb-3">
                <div className="flex gap-4">
                  {/* Like */}
                  <button 
                    onClick={() => handleLike(post.id)}
                    className="flex items-center gap-1.5 text-slate-600 hover:text-red-500 transition-colors"
                  >
                    <Heart className={`w-5 h-5 ${post.likedByUser ? 'fill-red-500 text-red-500 scale-110' : ''} transition-all`} />
                    <span className="text-xs font-extrabold">{post.likes}</span>
                  </button>

                  {/* Comment Toggle */}
                  <button 
                    onClick={() => setActiveCommentsPostId(post.id)}
                    className="flex items-center gap-1.5 text-slate-600 hover:text-[#800000] transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span className="text-xs font-extrabold">{post.comments.length}</span>
                  </button>
                </div>

                <div className="text-[10px] font-black text-rose-800 tracking-wider">#GenZFashionTrend</div>
              </div>

              {/* Caption */}
              <p className="text-xs text-slate-700 leading-relaxed">
                <span className="font-black text-slate-900 mr-1.5">@{post.username}</span>
                {post.caption}
              </p>

              {/* Tagged Products widget ("Belanja Gaya") */}
              {post.products.length > 0 && (
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1">
                    <ShoppingBag className="w-3.5 h-3.5 text-[#800000]" /> BELANJA OUTFIT INI
                  </div>
                  <div className="space-y-2">
                    {post.products.map((item) => (
                      <div 
                        key={item.id} 
                        className="flex items-center justify-between bg-slate-50 border border-slate-100/50 p-2.5 rounded-2xl hover:border-rose-200 transition-all"
                      >
                        <div className="flex items-center gap-2.5">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-10 h-10 rounded-lg object-cover border border-slate-200 shadow-xs"
                          />
                          <div>
                            <h4 className="text-[11px] font-bold text-slate-800 line-clamp-1">{item.name}</h4>
                            <span className="text-[10px] font-mono font-black text-[#800000]">
                              Rp {item.price.toLocaleString('id-ID')}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => onAddToCart(item, 1, item.sizes[0] || 'All Size', item.colors[0] || 'Default')}
                          className="bg-[#800000] hover:bg-[#5C0000] text-white font-extrabold text-[10px] px-3.5 py-1.5 rounded-xl transition-all shadow-xs"
                        >
                          + Keranjang
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Expand comments Drawer/Modal */}
      {activeCommentsPostId && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end justify-center">
          <div className="bg-white rounded-t-3xl max-w-md w-full p-5 max-h-[80vh] flex flex-col justify-between shadow-2xl animate-slide-up">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <h3 className="font-display font-black text-sm text-slate-800">
                  Komentar ({feedPosts.find(p => p.id === activeCommentsPostId)?.comments.length || 0})
                </h3>
                <button 
                  onClick={() => setActiveCommentsPostId(null)}
                  className="bg-slate-100 hover:bg-slate-200 p-1.5 rounded-full"
                >
                  <X className="w-4 h-4 text-slate-600" />
                </button>
              </div>

              {/* Comments scroll */}
              <div className="overflow-y-auto max-h-[45vh] py-4 space-y-3">
                {(feedPosts.find(p => p.id === activeCommentsPostId)?.comments.length === 0) ? (
                  <div className="text-center py-8 text-slate-400 text-xs font-semibold">
                    Belum ada ulasan komentar. Yuk, spilin pendapat kamu! ✨
                  </div>
                ) : (
                  feedPosts.find(p => p.id === activeCommentsPostId)?.comments.map((comm) => (
                    <div key={comm.id} className="flex gap-2.5 items-start text-xs bg-slate-50/50 p-2.5 rounded-xl border border-slate-100">
                      <div className="w-6 h-6 rounded-full bg-rose-50 text-[#800000] border border-rose-100 flex items-center justify-center font-bold text-[9px]">
                        {comm.username.slice(0, 1).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-slate-800">@{comm.username}</span>
                          <span className="text-[9px] text-slate-400">{comm.time}</span>
                        </div>
                        <p className="text-slate-600 mt-1 leading-relaxed">{comm.text}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Write comment input bar */}
            <div className="border-t border-slate-100 pt-3 flex gap-2">
              <input
                type="text"
                placeholder="Tulis ulasan/komentar..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none focus:border-[#800000]"
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddComment(activeCommentsPostId)}
              />
              <button 
                onClick={() => handleAddComment(activeCommentsPostId)}
                className="bg-[#800000] hover:bg-[#5C0000] text-white p-2.5 rounded-xl transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* OOTD Post Creator Modal */}
      {isCreatingPost && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setIsCreatingPost(false)}
              className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 p-2 rounded-full w-8 h-8 flex items-center justify-center font-bold"
            >
              ×
            </button>

            <h3 className="font-display font-black text-lg text-slate-900 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-5 h-5 text-[#800000]" /> Buat OOTD Post Baru
            </h3>
            <p className="text-xs text-slate-500 mb-5 leading-relaxed">
              Tunjukkan kreasi padu padan gaya hidup trendi anak kamu ke seluruh komunitas Gen Z.
            </p>

            <form onSubmit={handlePublishPost} className="space-y-4">
              {/* Select photo preset */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-2 uppercase tracking-wider">Pilih Foto Outfit</label>
                <div className="grid grid-cols-2 gap-2">
                  {imagePresets.map((preset) => (
                    <div 
                      key={preset.name}
                      onClick={() => setSelectedImagePreset(preset.url)}
                      className={`cursor-pointer rounded-xl overflow-hidden border-2 relative ${
                        selectedImagePreset === preset.url ? 'border-[#800000]' : 'border-transparent'
                      }`}
                    >
                      <img src={preset.url} alt={preset.name} className="h-20 w-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-center p-1">
                        <span className="text-[10px] font-black text-white">{preset.name}</span>
                      </div>
                      {selectedImagePreset === preset.url && (
                        <span className="absolute top-1 right-1 bg-[#800000] text-white p-0.5 rounded-full">
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Style archetype tag */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5 uppercase tracking-wider">Gaya Pakaian (Archetype)</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:border-[#800000]"
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value as GenZStyle)}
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

              {/* Caption */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5 uppercase tracking-wider">Caption Postingan</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Ceritain outfit seru kamu! Misal: Fitting kemeja flannel oversized super cozy cocok buat hangout... #slay #vintage"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs outline-none focus:border-[#800000] resize-none text-slate-700"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                />
              </div>

              {/* Tag actual products */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5 uppercase tracking-wider">Tag Produk Toko (Shop the Look)</label>
                <div className="max-h-[150px] overflow-y-auto border border-slate-100 rounded-xl p-2 bg-slate-50 space-y-1">
                  {products.map((item) => (
                    <div 
                      key={item.id}
                      onClick={() => toggleTagProduct(item.id)}
                      className={`flex items-center justify-between p-2 rounded-lg cursor-pointer text-xs ${
                        taggedProductIds.includes(item.id) ? 'bg-rose-50 border border-rose-200' : 'hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <img src={item.image} alt={item.name} className="w-6 h-6 rounded object-cover" />
                        <span className="font-semibold text-slate-700 line-clamp-1 text-[11px]">{item.name}</span>
                      </div>
                      {taggedProductIds.includes(item.id) ? (
                        <Check className="w-4 h-4 text-[#800000] stroke-[3px]" />
                      ) : (
                        <Plus className="w-4 h-4 text-slate-400" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <button
                type="submit"
                className="w-full bg-[#800000] hover:bg-[#5C0000] text-white font-extrabold text-xs py-3 rounded-2xl shadow-md transition-all uppercase"
              >
                Bagikan OOTD Sekarang 🚀
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
