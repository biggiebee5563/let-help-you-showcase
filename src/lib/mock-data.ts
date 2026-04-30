import { CurrencyPair, NewsItem, Trade } from '../types';

export const MOCK_PAIRS: CurrencyPair[] = [
  {
    symbol: 'EUR/USD',
    base: 'EUR',
    quote: 'USD',
    price: 1.0845,
    change: 0.0021,
    changePercent: 0.19,
    high: 1.0860,
    low: 1.0820,
    history: Array.from({ length: 20 }, (_, i) => ({
      time: `${i}:00`,
      price: 1.08 + Math.random() * 0.01,
    })),
  },
  {
    symbol: 'GBP/USD',
    base: 'GBP',
    quote: 'USD',
    price: 1.2630,
    change: -0.0015,
    changePercent: -0.12,
    high: 1.2660,
    low: 1.2610,
    history: Array.from({ length: 20 }, (_, i) => ({
      time: `${i}:00`,
      price: 1.26 + Math.random() * 0.01,
    })),
  },
  {
    symbol: 'USD/JPY',
    base: 'USD',
    quote: 'JPY',
    price: 149.85,
    change: 0.45,
    changePercent: 0.30,
    high: 150.10,
    low: 149.40,
    history: Array.from({ length: 20 }, (_, i) => ({
      time: `${i}:00`,
      price: 149.5 + Math.random() * 0.5,
    })),
  },
  {
    symbol: 'AUD/USD',
    base: 'AUD',
    quote: 'USD',
    price: 0.6540,
    change: 0.0008,
    changePercent: 0.12,
    high: 0.6560,
    low: 0.6520,
    history: Array.from({ length: 20 }, (_, i) => ({
      time: `${i}:00`,
      price: 0.65 + Math.random() * 0.01,
    })),
  },
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'Fed Signals Potential Rate Cut in Late 2024',
    source: 'Financial Times',
    time: '2 hours ago',
    sentiment: 'positive',
    impact: 'high',
  },
  {
    id: '2',
    title: 'Eurozone Inflation Hits 2-Year Low',
    source: 'Bloomberg',
    time: '4 hours ago',
    sentiment: 'neutral',
    impact: 'medium',
  },
  {
    id: '3',
    title: 'Bank of Japan maintains ultra-low rates',
    source: 'Reuters',
    time: '6 hours ago',
    sentiment: 'negative',
    impact: 'high',
  },
];

export const MOCK_TRADES: Trade[] = [
  {
    id: 't1',
    pair: 'EUR/USD',
    type: 'buy',
    entryPrice: 1.0810,
    amount: 10000,
    profit: 35.00,
    status: 'open',
    timestamp: '2024-03-15 10:30',
  },
  {
    id: 't2',
    pair: 'USD/JPY',
    type: 'sell',
    entryPrice: 150.20,
    amount: 5000,
    profit: -12.50,
    status: 'open',
    timestamp: '2024-03-15 11:15',
  },
];