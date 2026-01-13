
export type DeckType = 'Standard' | 'Commander';

export interface CardIdentification {
  name: string;
  type: string;
  rarity?: string;
}

export interface DeckAnalysisResult {
  overallScore: number;
  powerCategory: string;
  competitiveEdge: string;
  strengths: string[];
  weaknesses: string[];
  keyCards: string[];
  manaCurveInsight: string;
  strategyBreakdown: string;
  identifiedCards: CardIdentification[];
}

export interface UploadedImage {
  id: string;
  file: File;
  previewUrl: string;
  base64: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
