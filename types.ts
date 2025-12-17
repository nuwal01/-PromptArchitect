export interface PromptResponse {
  content: string;
  type: 'REFINER' | 'SYSTEM' | 'CODE' | 'UNKNOWN';
}

export interface HistoryItem {
  id: string;
  input: string;
  output: string;
  timestamp: number;
  type: 'REFINER' | 'SYSTEM' | 'CODE' | 'UNKNOWN';
}
