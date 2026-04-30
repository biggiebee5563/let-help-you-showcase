import { useState, useEffect } from 'react';
import { CurrencyPair } from '../types';
import { MOCK_PAIRS } from '../lib/mock-data';

export function useForexData() {
  const [pairs, setPairs] = useState<CurrencyPair[]>(MOCK_PAIRS);

  useEffect(() => {
    const interval = setInterval(() => {
      setPairs((prev) =>
        prev.map((pair) => {
          const changeAmount = (Math.random() - 0.5) * 0.001 * (pair.price > 100 ? 100 : 1);
          const newPrice = pair.price + changeAmount;
          return {
            ...pair,
            price: Number(newPrice.toFixed(pair.price > 100 ? 2 : 4)),
            change: Number((pair.change + changeAmount).toFixed(pair.price > 100 ? 2 : 4)),
            changePercent: Number(((pair.change + changeAmount) / pair.price * 100).toFixed(2)),
            history: [...pair.history.slice(1), { time: new Date().toLocaleTimeString(), price: newPrice }],
          };
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return { pairs };
}