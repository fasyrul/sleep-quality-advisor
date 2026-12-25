export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface SleepData {
  hoursSlept: number;
  screenTime: number;
  stressLevel: number;
}

export type SleepQuality = 'GOOD' | 'OKAY' | 'POOR';

export interface AnalysisResult {
  score: number; // 0 - 100
  quality: SleepQuality;
  recommendation: string;
}
