import { GoogleGenAI } from "@google/genai";

let genAI: GoogleGenAI | null = null;

if (process.env.API_KEY) {
  genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
}

export const getExerciseTip = async (exerciseName: string): Promise<string> => {
  if (!genAI) {
    return "API Key não configurada. Configure a API Key para receber dicas de IA.";
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `Forneça uma dica técnica curta (máximo 2 frases) e essencial sobre como executar corretamente o exercício de musculação: "${exerciseName}". Foque na segurança e biomecânica. Responda em Português do Brasil.`;

    const result = await genAI.models.generateContent({
      model: model,
      contents: prompt,
    });

    return result.text || "Não foi possível gerar uma dica no momento.";
  } catch (error) {
    console.error("Error fetching exercise tip:", error);
    return "Erro ao conectar com o serviço de IA.";
  }
};