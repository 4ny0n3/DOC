
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeVehicleIssue = async (symptoms: string, vehicleInfo: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Aja como um mestre mecânico experiente. O cliente relata os seguintes sintomas: "${symptoms}". O veículo é um "${vehicleInfo}". 
      Forneça um breve diagnóstico técnico (máximo 150 palavras) sugerindo as causas mais prováveis e as peças ou serviços que devem ser verificados primeiro. 
      Seja profissional e direto.`,
    });
    return response.text;
  } catch (error) {
    console.error("Erro ao analisar com IA:", error);
    return "Não foi possível realizar a análise automática no momento.";
  }
};
