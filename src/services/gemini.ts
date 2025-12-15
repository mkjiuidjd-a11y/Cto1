import { GoogleGenerativeAI } from '@google/generative-ai';
import { envConfig } from '../utils/env';

interface GeminiRequest {
  prompt: string;
  temperature?: number;
  maxTokens?: number;
}

interface GeminiResponse {
  text: string;
  finishReason?: string;
  candidateCount?: number;
}

export class GeminiService {
  private genAI: GoogleGenerativeAI | null = null;

  constructor() {
    if (envConfig.gemini.apiKey) {
      this.genAI = new GoogleGenerativeAI(envConfig.gemini.apiKey);
    }
  }

  async generateText(request: GeminiRequest): Promise<GeminiResponse> {
    if (!this.genAI) {
      throw new Error('Gemini API not configured. Please set GEMINI_API_KEY environment variable.');
    }

    try {
      const model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
      const result = await model.generateContent(request.prompt);
      const response = await result.response;
      
      return {
        text: response.text(),
        finishReason: response.candidates?.[0]?.finishReason?.toString(),
        candidateCount: response.candidates?.length || 0,
      };
    } catch (error) {
      console.error('Gemini API error:', error);
      throw new Error('Failed to generate text with Gemini API');
    }
  }

  async generateStudyQuestions(topic: string, difficulty: 'easy' | 'medium' | 'hard' = 'medium'): Promise<GeminiResponse> {
    const prompt = `Generate 5 study questions about "${topic}" with ${difficulty} difficulty. Format each question as:
Q1: [Question]
A) [Option A]
B) [Option B]
C) [Option C]
D) [Option D]
Answer: [Correct Answer]

Provide the explanation for the correct answer.`;

    return this.generateText({ prompt });
  }

  async summarizeContent(content: string): Promise<GeminiResponse> {
    const prompt = `Summarize the following content in 3-5 key points:

${content}`;

    return this.generateText({ prompt });
  }
}

export const geminiService = new GeminiService();