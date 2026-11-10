import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Server-side Gemini Client setup
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// API endpoint for Image Generation with Aspect Ratio Control
app.post('/api/generate-image', async (req, res) => {
  try {
    const { prompt, aspectRatio = '1:1', model = 'gemini-nano-banana-2.1' } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Le prompt est requis.' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: 'Clé API Gemini non configurée sur le serveur.',
      });
    }

    // Supported aspect ratios: 1:1, 2:3, 3:2, 3:4, 4:3, 9:16, 16:9, 21:9
    const validAspectRatios = ['1:1', '2:3', '3:2', '3:4', '4:3', '9:16', '16:9', '21:9'];
    const chosenAspectRatio = validAspectRatios.includes(aspectRatio) ? aspectRatio : '1:1';

    const selectedModel = model === 'gemini-3-pro-image' ? 'gemini-3-pro-image' : 'gemini-nano-banana-2.1';

    // Generate image via Gemini
    const response = await ai.models.generateImages({
      model: selectedModel,
      prompt,
      config: {
        numberOfImages: 1,
        aspectRatio: chosenAspectRatio as any,
        outputMimeType: 'image/jpeg',
      },
    });

    const generatedImage = response.generatedImages?.[0];
    if (!generatedImage?.image?.imageBytes) {
      throw new Error("Aucune image n'a été générée par le modèle.");
    }

    const base64Data = Buffer.from(generatedImage.image.imageBytes).toString('base64');
    const imageUrl = `data:image/jpeg;base64,${base64Data}`;

    res.json({
      imageUrl,
      aspectRatio: chosenAspectRatio,
      prompt,
    });
  } catch (error: any) {
    console.error('Error generating image:', error);
    res.status(500).json({
      error: error?.message || "Erreur lors de la génération de l'illustration pédagogique.",
    });
  }
});

// Educational AI Tutor endpoint for CEP questions
app.post('/api/tutor', async (req, res) => {
  try {
    const { question, subject, studentLevel } = req.body;

    if (!question) {
      return res.status(400).json({ error: 'La question est requise.' });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: `Tu es "Maître Bio", le tuteur pédagogique d'élite bienveillant et encourageant pour les élèves de CM2 au Bénin qui préparent leur examen du Certificat d'Études Primaires (CEP).
Matière : ${subject || 'Éducation Sociale / EST'}.
Niveau de l'élève : ${studentLevel || 'CM2 Bénin'}.

Question posée par l'élève : "${question}"

Consignes pédagogiques :
- Réponds en français clair, accessible, structuré et précis, exactement conforme au programme officiel en vigueur au CM2 au Bénin.
- Donne la réponse directe, puis une explication avec des repères concrets (repères historiques du Bénin, géographiques des 12 départements, ou scientifiques selon le cas).
- Finis toujours par une brève phrase chaleureuse d'encouragement béninoise (ex: "Courage champion/championne, le CEP est à ta portée avec l'effort !").
- Reste concis (maximum 3 à 4 paragraphes courts).`,
      config: {
        systemInstruction: "Tu es un enseignant de CM2 expérimenté au Bénin, spécialiste des programmes de l'enseignement primaire béninois (ES et EST).",
      },
    });

    res.json({
      answer: response.text,
    });
  } catch (error: any) {
    console.error('Tutor error:', error);
    res.status(500).json({
      error: error?.message || 'Erreur lors de la consultation du tuteur pédagogique.',
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(process.cwd(), 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(process.cwd(), 'dist', 'index.html'));
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`  ➜  Local:   http://localhost:${PORT}/`);
    console.log(`  ➜  Network: http://0.0.0.0:${PORT}/`);
    console.log(`Serveur "Excellence au CEP Bénin" démarré avec succès.`);
  });

  server.on('error', (err: any) => {
    console.error('Server error on listen:', err);
  });
}

startServer();
