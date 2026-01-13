
import { GoogleGenAI, Type, Chat } from "@google/genai";
import { DeckAnalysisResult, CardIdentification, DeckType } from "./types";

const GEN_AI_MODEL = "gemini-3-pro-preview";

export async function analyzeDeckPhotos(imagesBase64: string[], deckType: DeckType): Promise<DeckAnalysisResult> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const imageParts = imagesBase64.map(base64 => ({
    inlineData: {
      mimeType: "image/jpeg",
      data: base64.split(',')[1] || base64
    }
  }));

  const isCommander = deckType === 'Commander';

  const systemInstruction = `You are a world-class Magic: The Gathering (MTG) expert and pro-level player specializing in ${deckType}. 
  Your task is to identify cards from the provided images and provide a comprehensive power level analysis for a ${deckType} deck.
  
  Power Level Scale (0-10):
  - 1-2: Pile of cards, no synergy, likely missing key components.
  - 3-4: Low power, casual/kitchen table, themed decks.
  - 5-6: Average casual, consistent but slow, upgraded pre-cons.
  - 7-8: High power casual / Optimized, efficient win-cons, strong mana/interaction.
  - 9-10: Competitive (${isCommander ? 'cEDH' : 'Tier 1 Standard'}), highly efficient, extremely fast, professional-grade.

  Rules:
  1. Identify as many cards as possible from the images.
  2. Evaluate the synergy specifically for the ${deckType} format.
  3. Analyze the mana curve and speed relative to the format's meta.
  4. Assess the interaction suite (removal, counters).
  5. Be precise with the score (e.g., 7.4).
  6. Return the data strictly in the requested JSON format.`;

  const response = await ai.models.generateContent({
    model: GEN_AI_MODEL,
    contents: [
      {
        parts: [
          ...imageParts,
          { text: `Analyze the ${deckType} deck shown in these photos. Provide a detailed power level rating and competitive edge analysis.` }
        ]
      }
    ],
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          overallScore: { type: Type.NUMBER, description: "Overall score from 0 to 10 with tenths." },
          powerCategory: { type: Type.STRING, description: "Category like 'High-Power Casual' or 'Competitive'." },
          competitiveEdge: { type: Type.STRING, description: "Short description of the deck's competitive viability." },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
          keyCards: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Most powerful or synergistic cards identified." },
          manaCurveInsight: { type: Type.STRING },
          strategyBreakdown: { type: Type.STRING },
          identifiedCards: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                type: { type: Type.STRING },
                rarity: { type: Type.STRING }
              },
              required: ["name", "type"]
            }
          }
        },
        required: [
          "overallScore", "powerCategory", "competitiveEdge", 
          "strengths", "weaknesses", "keyCards", "manaCurveInsight", 
          "strategyBreakdown", "identifiedCards"
        ]
      }
    }
  });

  try {
    const text = response.text;
    if (!text) throw new Error("No response text from Gemini");
    return JSON.parse(text) as DeckAnalysisResult;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error(`Could not analyze your ${deckType} deck. Please ensure the photos are clear.`);
  }
}

export function createDeckCoachChat(identifiedCards: CardIdentification[], deckType: DeckType): Chat {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const cardNames = identifiedCards.map(c => c.name).join(", ");
  
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are a professional MTG ${deckType} Coach. 
      You have just finished analyzing a user's ${deckType} deck. 
      Here is the list of cards you identified: [${cardNames}].
      
      Your goal is to answer questions about this deck, suggest format-specific improvements for ${deckType}, and explain strategic choices.
      If the user asks "how many [card type]" or similar, count them from the provided list.
      Be encouraging but honest about power levels. Use professional MTG terminology. 
      Keep responses concise and formatted with markdown for readability.`,
    },
  });
}
