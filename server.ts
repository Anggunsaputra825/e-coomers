import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { productsData } from './src/data/products';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
  ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
} else {
  console.warn("WARNING: GEMINI_API_KEY is not configured or is using the placeholder. AI features will run on fallback mock recommendations.");
}

// 1. API: Get all products
app.get('/api/products', (req, res) => {
  res.json(productsData);
});

// 2. API: Get single product
app.get('/api/products/:id', (req, res) => {
  const product = productsData.find(p => p.id === req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: "Product not found" });
  }
});

// 3. API: AI Stylist Chat (Generates personalized fashion recommendations)
app.post('/api/chat-stylist', async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  // Fallback if AI is not configured
  if (!ai) {
    const matchedProducts = productsData.filter(p => 
      p.name.toLowerCase().includes(message.toLowerCase()) || 
      p.style.toLowerCase().includes(message.toLowerCase()) ||
      p.description.toLowerCase().includes(message.toLowerCase())
    ).slice(0, 3).map(p => p.id);

    return res.json({
      text: `Halo! Hubungan internet AI sedang disimulasikan. Gaya fashion anak Gen Z memang luar biasa! Berdasarkan kata kunci kamu, berikut adalah beberapa kurasi tren gaya hidup terbaik yang pas untuk gaya kamu. Slay! ✨`,
      recommendedProductIds: matchedProducts.length > 0 ? matchedProducts : ["prod-1", "prod-3", "prod-8"]
    });
  }

  try {
    // Construct chat contents or prompts
    // We will ask Gemini to return a JSON object containing { text: string, recommendedProductIds: string[] }
    // We feed our actual products catalog (simplified) as context to ensure Gemini suggests real products
    const simplifiedCatalog = productsData.map(p => ({
      id: p.id,
      name: p.name,
      style: p.style,
      origin: p.origin,
      categories: p.categories,
      price: p.price
    }));

    const systemInstruction = `Anda adalah "Stylist Gen Z Shopee", asisten belanja fashion anak & remaja Gen Z yang super kece, paham tren, gaul, dan solutif.
Tugas Anda adalah membalas chat pembeli dengan gaya bicara anak muda Gen Z yang ekspresif, gaul, ramah (gunakan istilah slang Indonesia seperti 'slay', 'vibe', 'kece', 'gokil', 'aesthetic', 'spill', 'racun', 'menolak tua').
Gunakan bahasa Indonesia.
Rekomendasikan produk nyata dari katalog kami yang sesuai dengan permintaan pembeli. Sebutkan nama produknya secara natural di dalam chat Anda.

Katalog Produk yang Tersedia:
${JSON.stringify(simplifiedCatalog, null, 2)}

Format Jawaban yang HARUS Anda berikan adalah JSON valid dengan skema:
{
  "text": "Pesan balasan ramah/gaul berisi saran padu padan gaya hidup trendi dan menyebutkan nama produk rekomendasi",
  "recommendedProductIds": ["id-produk-yang-disarankan-dari-katalog"]
}`;

    // Compile history for conversational memory
    const formattedContents = [
      ...history.map((h: any) => ({
        role: h.sender === 'user' ? 'user' : 'model',
        parts: [{ text: h.text }]
      })),
      {
        role: 'user',
        parts: [{ text: message }]
      }
    ];

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: {
              type: Type.STRING,
              description: "The stylist's response in Indonesian Gen Z slang, explaining the fashion tips and mentioning recommended products."
            },
            recommendedProductIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of exactly matching product IDs from the provided catalog that match the user's fashion vibe."
            }
          },
          required: ["text", "recommendedProductIds"]
        }
      }
    });

    const resultText = response.text;
    if (resultText) {
      const parsed = JSON.parse(resultText);
      res.json(parsed);
    } else {
      throw new Error("No response text from Gemini");
    }

  } catch (error: any) {
    console.error("Gemini API Error in stylist chat:", error);
    res.status(500).json({
      error: "Gagal memproses rekomendasi AI.",
      details: error.message,
      text: "Waduh, stylist AI kita lagi fitting baju sebentar! Tapi tenang, kamu tetap bisa menjelajahi produk trendi di catalog kami di bawah ini ya! Stay aesthetic! ✨",
      recommendedProductIds: ["prod-1", "prod-2", "prod-8"]
    });
  }
});

// 4. API: Style Archetype Recommendation Engine
app.post('/api/recommend-archetype', async (req, res) => {
  const { answers } = req.body; // Array of selected options from Vibe Quiz

  if (!answers || !Array.isArray(answers)) {
    return res.status(400).json({ error: "Answers array is required" });
  }

  const prompt = `Analisis hasil kuis kepribadian gaya hidup fashion anak Gen Z berikut:
Jawaban Kuis:
${answers.map((ans, idx) => `Pertanyaan ${idx + 1}: ${ans}`).join('\n')}

Tentukan:
1. Archetype gaya utama yang paling cocok (pilih salah satu persis: 'Streetwear' | 'Y2K' | 'Thrift/Vintage' | 'Gorpcore' | 'Minimalist' | 'Coquette' | 'Indie/Grunge')
2. Deskripsi gaya hidup & mengapa gaya ini cocok untuk mereka.
3. 3 kata kunci getaran/vibes (misal: "Retro", "Colorful", "Slay").
4. Persentase kemiripan gaya (angka 75 - 98%).

Katalog produk kami memiliki kategori ini: Streetwear, Y2K, Thrift/Vintage, Gorpcore, Minimalist, Coquette, Indie/Grunge.

Kembalikan jawaban dalam bentuk JSON dengan skema:
{
  "primaryStyle": "Nama gaya terpilih sesuai daftar di atas",
  "matchPercentage": 95,
  "description": "Deskripsi gaul dan keren gaya hidup anak Gen Z ini",
  "vibes": ["vibe1", "vibe2", "vibe3"]
}`;

  if (!ai) {
    // Return mock analysis
    const styles: any[] = ['Streetwear', 'Y2K', 'Thrift/Vintage', 'Gorpcore', 'Minimalist', 'Coquette', 'Indie/Grunge'];
    const randomStyle = styles[Math.floor(Math.random() * styles.length)];
    return res.json({
      primaryStyle: randomStyle,
      matchPercentage: 92,
      description: `Gaya kamu super unik! Kamu paling condong ke vibe ${randomStyle}. Gaya hidup kamu sangat selaras dengan ekspresi diri yang berani, mencintai kebebasan, dan menyukai keunikan visual. Slay all day!`,
      vibes: ["Aesthetic", "Viral", "Trendy"]
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            primaryStyle: { type: Type.STRING },
            matchPercentage: { type: Type.INTEGER },
            description: { type: Type.STRING },
            vibes: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["primaryStyle", "matchPercentage", "description", "vibes"]
        }
      }
    });

    const resultText = response.text;
    if (resultText) {
      const parsed = JSON.parse(resultText);
      res.json(parsed);
    } else {
      throw new Error("No response text from Gemini");
    }
  } catch (error: any) {
    console.error("Gemini Archetype Error:", error);
    res.json({
      primaryStyle: "Streetwear",
      matchPercentage: 88,
      description: "Gaya jalanan yang penuh kebebasan, sangat cocok untuk mengekspresikan jati diri anak Gen Z yang berani tampil beda dan mencintai musik hip-hop/K-Pop modern.",
      vibes: ["Hype", "Oversized", "Baddie"]
    });
  }
});

// 5. Serve Vite Dev Server or Production Build
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
