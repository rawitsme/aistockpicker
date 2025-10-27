export interface StockData {
  ticker: string;
  price: number;
  change: number;
  changePercent: number;
  volume?: number;
  marketCap?: number;
  timestamp: string;
}

export interface StrategyCondition {
  id: string;
  indicator: string;
  operator: string;
  value: number;
}

export interface AIAnalysis {
  summary: string;
  direction: 'Bullish' | 'Bearish' | 'Neutral';
  targetPrice?: number;
  confidence: number;
  sentiment: string;
  discoveredIndicators?: string[];
  strategyRecommendations?: string[];
}

export interface Market {
  code: 'US' | 'IN';
  name: string;
  suffix: string;
}

export interface Timeframe {
  code: string;
  name: string;
  interval: string;
}

export interface AnalysisRequest {
  ticker: string;
  market: Market;
  timeframe: Timeframe;
  conditions: StrategyCondition[];
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
} 