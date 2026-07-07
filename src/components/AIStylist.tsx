import React, { useState, useRef, useEffect } from 'react';
import { Bot, Sparkles, Send, Star, HelpCircle, RefreshCw, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { Product, Message, StyleQuizResult, GenZStyle } from '../types';

interface AIStylistProps {
  products: Product[];
  onAddToCart: (product: Product, quantity: number, size: string, color: string) => void;
  quizResult: StyleQuizResult | null;
  setQuizResult: React.Dispatch<React.SetStateAction<StyleQuizResult | null>>;
  chatHistory: Message[];
  setChatHistory: React.Dispatch<React.SetStateAction<Message[]>>;
}

interface Question {
  id: number;
  text: string;
  options: string[];
}

export default function AIStylist({
  products,
  onAddToCart,
  quizResult,
  setQuizResult,
  chatHistory,
  setChatHistory
}: AIStylistProps) {
  const [activeTab, setActiveTab] = useState<'assistant' | 'quiz'>('assistant');

  // Quiz State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [quizLoading, setQuizLoading] = useState<boolean>(false);

  // Chat State
  const [userInput, setUserInput] = useState<string>('');
  const [chatLoading, setChatLoading] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom on new chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, chatLoading]);

  // Quiz Questions Config
  const quizQuestions: Question[] = [
    {
      id: 1,
      text: "Vibe kumpul santai sore paling disukai anak?",
      options: [
                "Nongkrong estetik di kedai kopi sambil main skateboard 🛹",
        "Piknik manis di taman memakai gaun renda pink 🎀",
        "Eksplorasi camping/hiking menyusuri perbukitan ⛰️",
        "Hunting foto di toko piringan hitam/kaset retro 📀"
      ]
    },
    {
      id: 2,
      text: "Palet warna pakaian utama yang disukai?",
      options: [
        "Hitam legam, abu-abu pudar, dipadu oranye terang 🔥",
        "Warna-warna pastel pastel, pink, putih krim, cerah 🍦",
        "Warna alam bumi (earthy): hijau zaitun, cokelat pasir, khakhi 🌲",
        "Warna mencolok neon futuristik atau denim belel washed 💿"
      ]
    },
    {
      id: 3,
      text: "Jenis sepatu andalan anak kalau pergi?",
      options: [
        "Sneakers bersol tebal (bulky sneakers) model hypebeast 👟",
        "Sepatu Mary Jane cantik atau flat shoes bertali mutiara 🩰",
        "Sepatu gunung bersol traksi kuat (trail shoes) anti air 🥾",
        "Sepatu boots bahan kulit/kulit suede vintage usang 🦺"
      ]
    },
    {
      id: 4,
      text: "Aksesoris pelengkap gaya yang wajib dibawa?",
      options: [
        "Topi trucker / beanie dipadu kacamata hitam retro 🕶️",
        "Pita beludru merah muda dan jepit rambut mutiara 🎀",
        "Tas selempang Cordura multifungsi pakai carabiner logam 🎒",
        "Topi beret wool klasik ala pelukis parisian 🎨"
      ]
    }
  ];

  // Quiz Handling
  const handleAnswerSelect = (option: string) => {
    const updatedAnswers = [...selectedAnswers, option];
    setSelectedAnswers(updatedAnswers);

    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Calculate quiz archetype via API
      processQuizRecommendation(updatedAnswers);
    }
  };

  const processQuizRecommendation = async (answers: string[]) => {
    setQuizLoading(true);
    try {
      const response = await fetch('/api/recommend-archetype', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers })
      });
      const data = await response.json();
      setQuizResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setQuizLoading(false);
    }
  };

  const handleResetQuiz = () => {
    setQuizResult(null);
    setCurrentQuestionIndex(0);
    setSelectedAnswers([]);
  };

  // Chat Handling
  const handleSendMessage = async (msgText: string) => {
    const textToSend = msgText || userInput;
    if (!textToSend.trim() || chatLoading) return;

    const userMsg: Message = {
      id: `chat-${Date.now()}-u`,
      sender: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };

    setChatHistory(prev => [...prev, userMsg]);
    setUserInput('');
    setChatLoading(true);

    try {
      // Build previous context history
      const simplifiedHistory = chatHistory.slice(-6).map(h => ({
        sender: h.sender,
        text: h.text
      }));

      const response = await fetch('/api/chat-stylist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          history: simplifiedHistory
        })
      });

      const data = await response.json();

      const aiMsg: Message = {
        id: `chat-${Date.now()}-ai`,
        sender: 'stylist',
        text: data.text || "Halo bestie! Vibe fashion kamu keren banget. Coba spil lagi ide OOTD impian kamu, aku bakal racunin barang-barang terkece di sini! ✨",
        time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        recommendedProductIds: data.recommendedProductIds || []
      };

      setChatHistory(prev => [...prev, aiMsg]);
    } catch (e) {
      console.error(e);
      const errorMsg: Message = {
        id: `chat-${Date.now()}-err`,
        sender: 'stylist',
        text: "Aduh bestie, koneksi stylist lagi agak macet pas fitting! Tapi tenang, kamu tetep bisa check catalog kece kami ya! 💖",
        time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      };
      setChatHistory(prev => [...prev, errorMsg]);
    } finally {
      setChatLoading(false);
    }
  };

  // Get matching products based on quiz style or AI recommended ids
  const getRecommendedProducts = (ids: string[] | undefined) => {
    if (!ids || ids.length === 0) return [];
    return products.filter(p => ids.includes(p.id));
  };

  const getQuizProducts = (style: GenZStyle) => {
    return products.filter(p => p.style === style).slice(0, 3);
  };

  const chatSuggestionChips = [
    "Spill outfit Streetwear dong! 🔥",
    "Cari kemeja flannel grunge vintage",
    "Rekomendasi Coquette dress pink imut",
    "Gaya Gorpcore buat anak berpetualang"
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row gap-6">
      {/* Left Sidebar Menu */}
      <div className="w-full md:w-64 shrink-0 flex flex-row md:flex-col gap-2 md:gap-3">
        <button
          onClick={() => setActiveTab('assistant')}
          className={`flex-1 md:flex-initial flex items-center justify-center md:justify-start gap-2.5 px-4 py-3.5 rounded-2xl text-xs font-bold transition-all ${
            activeTab === 'assistant'
              ? 'bg-gradient-to-r from-[#800000] to-[#5C0000] text-white shadow-md glow-accent'
              : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-100'
          }`}
        >
          <Bot className="w-4 h-4" />
          <span>AI Chat Stylist</span>
          <span className="bg-lime-400 text-slate-900 text-[8px] font-black px-1.5 py-0.5 rounded ml-auto hidden md:inline">AKTIF</span>
        </button>

        <button
          onClick={() => setActiveTab('quiz')}
          className={`flex-1 md:flex-initial flex items-center justify-center md:justify-start gap-2.5 px-4 py-3.5 rounded-2xl text-xs font-bold transition-all ${
            activeTab === 'quiz'
              ? 'bg-gradient-to-r from-[#800000] to-[#5C0000] text-white shadow-md glow-accent'
              : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-100'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>Kuis Gaya Hidup</span>
          <span className="bg-[#800000] text-white text-[8px] font-black px-1.5 py-0.5 rounded ml-auto hidden md:inline animate-pulse">BARU</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col min-h-[60vh] md:max-h-[75vh]">
        
        {/* TAB 1: AI ASSISTANT CHAT */}
        {activeTab === 'assistant' && (
          <div className="flex flex-col h-full flex-1">
            {/* Assistant Header */}
            <div className="bg-gradient-to-r from-[#800000] to-[#5C0000] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md">
                  <Bot className="w-5 h-5 text-[#800000]" />
                </div>
                <div>
                  <h3 className="text-xs font-black tracking-tight flex items-center gap-1.5">
                    GenZ AI Stylist <span className="text-[9px] bg-lime-400 text-slate-900 px-1.5 py-0.5 rounded-sm font-bold">SMART GEMINI</span>
                  </h3>
                  <p className="text-[10px] text-rose-100 mt-0.5">Membantu mencarikan padu padan kaos, celana, & aksesoris terbaik!</p>
                </div>
              </div>
              <span className="text-[9px] font-bold text-emerald-300 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                Online
              </span>
            </div>

            {/* Message Workspace Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[350px] max-h-[480px] bg-slate-50/50">
              {chatHistory.length === 0 && (
                <div className="text-center py-12 px-6">
                  <div className="text-4xl mb-3">💫</div>
                  <h4 className="font-display font-black text-slate-800 text-sm">Temukan Vibe Outfit-mu!</h4>
                  <p className="text-slate-400 text-[11px] max-w-xs mx-auto mt-1 leading-relaxed">
                    Ketik apa saja tentang keinginan fashion anak kamu, misal: "Cari kemeja flannel streetwear" atau "kaos vintage minimalis".
                  </p>
                </div>
              )}

              {chatHistory.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  {/* Bubble wrapper */}
                  <div className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#800000] text-white rounded-tr-xs shadow-md font-medium'
                      : 'bg-white text-slate-700 border border-slate-100 rounded-tl-xs shadow-xs'
                  }`}>
                    {/* Speaker name */}
                    <div className="text-[9px] font-bold mb-1 opacity-60">
                      {msg.sender === 'user' ? 'Kamu' : 'AI Stylist Gen Z'}
                    </div>

                    <p>{msg.text}</p>
                    
                    <div className="text-[9px] text-right mt-1.5 opacity-40 font-mono">
                      {msg.time}
                    </div>
                  </div>

                  {/* Recommended products card slider within message flow */}
                  {msg.sender === 'stylist' && msg.recommendedProductIds && msg.recommendedProductIds.length > 0 && (
                    <div className="mt-3 w-full max-w-md pl-2">
                      <div className="text-[9px] font-black text-[#800000] mb-2 uppercase tracking-widest flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" /> Spill Rekomendasi Terkait:
                      </div>
                      
                      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                        {getRecommendedProducts(msg.recommendedProductIds).map((prod) => (
                          <div 
                            key={prod.id} 
                            className="bg-white border border-slate-100 p-2.5 rounded-xl flex flex-col justify-between min-w-[150px] max-w-[150px] shadow-xs hover:border-rose-200 shrink-0 transition-all"
                          >
                            <img src={prod.image} alt={prod.name} className="w-full h-24 object-cover rounded-lg mb-2" />
                            <div>
                              <h5 className="text-[10px] font-bold text-slate-800 line-clamp-2 leading-tight min-h-[30px]">{prod.name}</h5>
                              <div className="text-[10px] font-mono font-black text-[#800000] mt-1">
                                Rp {prod.price.toLocaleString('id-ID')}
                              </div>
                            </div>
                            <button
                              onClick={() => onAddToCart(prod, 1, prod.sizes[0] || 'All Size', prod.colors[0] || 'Default')}
                              className="mt-2.5 bg-[#800000] hover:bg-[#5C0000] text-white text-[9px] font-black py-1 px-2 rounded-lg text-center transition-all w-full"
                            >
                              + Keranjang
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Chat Loading indicator */}
              {chatLoading && (
                <div className="flex items-start gap-2.5 animate-pulse">
                  <div className="w-8 h-8 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-[#800000]" />
                  </div>
                  <div className="bg-white border border-slate-100 p-3.5 rounded-2xl rounded-tl-xs shadow-xs text-xs text-slate-400">
                    <span>Stylist lagi cari kombinasi outfit terkece...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggested Chips */}
            {chatHistory.length === 0 && (
              <div className="p-3 bg-white border-t border-slate-50 flex gap-1.5 overflow-x-auto scrollbar-none">
                {chatSuggestionChips.map((chip) => (
                  <button
                    key={chip}
                    onClick={() => handleSendMessage(chip)}
                    className="bg-slate-50 hover:bg-rose-50 hover:text-[#800000] hover:border-rose-200 px-3 py-1.5 rounded-full text-[10px] font-bold text-slate-600 whitespace-nowrap transition-all border border-slate-200/50"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {/* Input Form Box */}
            <div className="p-4 bg-white border-t border-slate-100 flex gap-2">
              <input
                type="text"
                placeholder="Spill outfit favorit kamu bestie..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs outline-none focus:border-[#800000] text-slate-700"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage('')}
                disabled={chatLoading}
              />
              <button
                onClick={() => handleSendMessage('')}
                disabled={chatLoading}
                className="bg-[#800000] hover:bg-[#5C0000] text-white p-3 rounded-2xl transition-all shadow-md flex items-center justify-center active:scale-95 shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: LIFESTYLE VIBE QUIZ */}
        {activeTab === 'quiz' && (
          <div className="p-6 flex-1 flex flex-col justify-between">
            {!quizResult ? (
              // Quiz Active Mode
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  {/* Step progress */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Pertanyaan {currentQuestionIndex + 1} dari {quizQuestions.length}
                    </span>
                    <div className="flex gap-1">
                      {quizQuestions.map((_, idx) => (
                        <div 
                          key={idx} 
                          className={`h-1.5 w-6 rounded-full transition-all duration-300 ${
                            idx <= currentQuestionIndex ? 'bg-[#800000]' : 'bg-slate-100'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <h3 className="font-display font-black text-lg text-slate-950 mb-6 leading-snug">
                    {quizQuestions[currentQuestionIndex].text}
                  </h3>

                  {/* Option Buttons */}
                  <div className="space-y-3">
                    {quizQuestions[currentQuestionIndex].options.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleAnswerSelect(opt)}
                        className="w-full text-left bg-slate-50 hover:bg-rose-50/50 hover:border-rose-200 border border-slate-100 p-4 rounded-2xl text-xs font-bold text-slate-700 transition-all shadow-xs active:translate-x-1"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {quizLoading && (
                  <div className="text-center py-6 text-slate-400 text-xs font-semibold flex items-center justify-center gap-2">
                    <RefreshCw className="w-4 h-4 animate-spin text-[#800000]" />
                    <span>AI sedang menganalisis kecocokan tren gaya hidup anak kamu...</span>
                  </div>
                )}
              </div>
            ) : (
              // Quiz Finished: Archetype Bento Result
              <div className="space-y-6 overflow-y-auto max-h-[65vh] pr-1">
                <div className="bg-gradient-to-r from-[#800000] to-[#5C0000] text-white p-6 rounded-3xl relative overflow-hidden shadow-lg glow-accent">
                  <div className="absolute right-0 bottom-0 opacity-10 text-8xl select-none">💎</div>
                  
                  <span className="bg-amber-300 text-slate-900 text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                    Hasil Analisis Gaya Gen Z
                  </span>

                  <h3 className="font-display font-black text-2xl sm:text-3xl mt-3 flex items-baseline gap-2">
                    {quizResult.primaryStyle}
                    <span className="text-rose-200 text-sm font-black font-mono">({quizResult.matchPercentage}% Match)</span>
                  </h3>

                  <p className="text-xs text-rose-100 mt-2 leading-relaxed">
                    {quizResult.description}
                  </p>

                  {/* Vibes Tags */}
                  <div className="flex gap-2 mt-4">
                    {quizResult.vibes.map((vibe) => (
                      <span key={vibe} className="bg-white/10 backdrop-blur-xs text-[10px] font-black text-rose-200 px-3 py-1 rounded-full border border-white/5">
                        #{vibe}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Match Products Block */}
                <div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <ShoppingBag className="w-4 h-4 text-[#800000]" /> Kurasi Koleksi {quizResult.primaryStyle} Terkait:
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {getQuizProducts(quizResult.primaryStyle).map((prod) => (
                      <div 
                        key={prod.id} 
                        className="bg-slate-50 border border-slate-100 p-3 rounded-2xl flex flex-col justify-between hover:border-rose-200 transition-all shadow-xs"
                      >
                        <div className="aspect-square rounded-xl overflow-hidden mb-2.5 bg-white">
                          <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h5 className="text-[11px] font-bold text-slate-800 line-clamp-1">{prod.name}</h5>
                          <span className="text-xs font-mono font-black text-[#800000] block mt-1">
                            Rp {prod.price.toLocaleString('id-ID')}
                          </span>
                        </div>
                        <button
                          onClick={() => onAddToCart(prod, 1, prod.sizes[0] || 'All Size', prod.colors[0] || 'Default')}
                          className="mt-3 bg-[#800000] hover:bg-[#5C0000] text-white py-2 rounded-xl text-[10px] font-black shadow-sm text-center w-full"
                        >
                          + Keranjang
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reset button */}
                <button
                  onClick={handleResetQuiz}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-black py-3 rounded-2xl flex items-center justify-center gap-2 transition-all uppercase"
                >
                  <RefreshCw className="w-4 h-4" /> Ulangi Kuis Gaya Hidup
                </button>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
