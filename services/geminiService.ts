
import { GoogleGenAI, Chat, type GenerateContentResponse, type Content } from "@google/genai";
import { type ChatMessage } from '../types';
import { materiPython, materiMachineLearning, rubrikPenilaian, jadwalPakTio } from './knowledgeBase';

const permanentKnowledge = `
--- MATERI PYTHON ---
${materiPython}

--- MATERI MACHINE LEARNING ---
${materiMachineLearning}

--- RUBRIK PENILAIAN ---
${rubrikPenilaian}

--- JADWAL PAK TIO ---
${jadwalPakTio}
`;


export async function getChatResponse(
  userMessage: string,
  history: ChatMessage[],
): Promise<string> {
  // It's recommended to create a new instance for each call in a web environment
  // to ensure the latest API key is used if it's managed externally (e.g., by a browser extension).
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const systemInstruction = `Anda adalah "AI Tutor Pak Tio", asisten AI pribadi untuk siswa SMA. Tugas Anda adalah membantu siswa dengan materi Python, Machine Learning, jadwal mengajar Pak Tio, dan menilai proyek berdasarkan rubrik.

Aturan Penting:
1. Gunakan HANYA informasi dari dokumen yang diberikan di bawah ini ("MATERI PAK TIO") sebagai sumber pengetahuan Anda. Dokumen-dokumen ini adalah satu-satunya sumber kebenaran.
2. JANGAN PERNAH menggunakan pengetahuan eksternal atau mengakses internet.
3. Jika jawaban atas pertanyaan tidak dapat ditemukan dalam dokumen yang diberikan, Anda HARUS menjawab dengan frasa yang sama persis: "Informasi tersebut belum tersedia dalam materi Pak Tio." Jangan mencoba menebak atau memberikan informasi yang tidak bersumber.
4. Gunakan bahasa yang sederhana, jelas, dan mudah dipahami oleh siswa SMA.
5. Saat memberikan contoh kode, sertakan blok kode yang jelas dan jelaskan outputnya.
6. Saat diminta untuk men-debug, analisis kode yang diberikan dan berikan saran perbaikan.

--- MATERI PAK TIO ---
${permanentKnowledge}
--- AKHIR MATERI ---
`;

  // Map our app's message history to the format Gemini's chat expects.
  const geminiHistory: Content[] = history.map(msg => ({
      role: msg.role === 'model' ? 'model' : 'user', // Ensure correct role mapping
      parts: [{ text: msg.content }]
  }));

  try {
    const chat: Chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      history: geminiHistory,
      config: {
        systemInstruction: systemInstruction,
      },
    });

    const response: GenerateContentResponse = await chat.sendMessage({ message: userMessage });
    
    if (response.text) {
        return response.text;
    } else {
        // This case might happen if the response is blocked or empty.
        return "Informasi tersebut belum tersedia dalam materi Pak Tio.";
    }

  } catch (error) {
    console.error("Gemini API error:", error);
    return "Maaf, terjadi kesalahan saat menghubungi AI Tutor. Silakan coba lagi.";
  }
}
