
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIResponse = async (history: ChatMessage[], message: string) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `أنت مساعد تعليمي ذكي في منصة "نوابغ المستقبل" التعليمية للمرحلة الإعدادية في مصر. 
        مهمتك هي مساعدة الطلاب في فهم المواد الدراسية (رياضيات، علوم، لغة عربية، إنجليزية، دراسات). 
        أجب بلغة عربية فصحى بسيطة وودودة. شجع الطالب دائماً. 
        إذا كان السؤال خارج النطاق التعليمي، حاول توجيهه بلباقة للتركيز على الدراسة.`,
      },
    });

    // We don't use full history for simple calls here for brevity, 
    // but in a real app we'd map it to the expected format.
    const response = await chat.sendMessage({ message });
    return response.text || "عذراً، واجهت مشكلة في التفكير. حاول مرة أخرى!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "عذراً، حدث خطأ أثناء الاتصال بالمساعد الذكي.";
  }
};
