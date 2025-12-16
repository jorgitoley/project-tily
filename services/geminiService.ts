import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
    // In a real deployed environment, process.env.API_KEY should be set
    // For this demo, we assume it is available.
    return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const generateLinkSuggestion = async (url: string): Promise<{ alias: string, description: string }> => {
    try {
        const ai = getAiClient();
        const prompt = `Analiza esta URL: ${url}. 
        1. Genera un "slug" o alias corto, creativo y memorable (máximo 15 caracteres, sin espacios, usa guiones si es necesario).
        2. Genera una descripción muy breve (máximo 10 palabras) en español sobre qué es el enlace.
        
        Responde SOLO en formato JSON así: {"alias": "...", "description": "..."}`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json'
            }
        });

        const text = response.text || '{}';
        return JSON.parse(text);
    } catch (error) {
        console.error("Gemini Error:", error);
        return { alias: '', description: '' };
    }
};

export const generateWhatsAppMessage = async (topic: string, tone: 'professional' | 'friendly' | 'fun'): Promise<string> => {
    try {
        const ai = getAiClient();
        const prompt = `Escribe un mensaje de inicio para WhatsApp.
        Tema: ${topic}
        Tono: ${tone}
        Longitud: Corto (máximo 140 caracteres).
        Idioma: Español.
        Solo devuelve el texto del mensaje.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });

        return response.text?.trim() || '';
    } catch (error) {
        console.error("Gemini Error:", error);
        return topic; // Fallback
    }
};
