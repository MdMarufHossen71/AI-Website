
export interface MarketingTrend {
  title: string;
  description: string;
  relevance: 'High' | 'Medium' | 'Low';
  sourceUrl?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  metrics: {
    label: string;
    value: string;
  }[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}
