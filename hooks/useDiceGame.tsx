'use client';

import { useState, useCallback } from 'react';
import { Condition, GameResult } from '@/types/dice';

const MAX_HISTORY = 10;

function getRandomRoll(): number {
  return Math.floor(Math.random() * 100) + 1;
}

export function useDiceGame() {
  const [threshold, setThreshold] = useState(50);
  const [condition, setCondition] = useState<Condition>('greater');
  const [lastResult, setLastResult] = useState<GameResult | null>(null);
  const [history, setHistory] = useState<GameResult[]>([]);

  const play = useCallback(() => {
    const roll = getRandomRoll();
    const isWin = condition === 'greater' ? roll > threshold : roll < threshold;

    const result: GameResult = {
      id: crypto.randomUUID(),
      threshold,
      condition,
      roll,
      isWin,
      timestamp: Date.now(),
    };

    setLastResult(result);
    setHistory((prev) => [result, ...prev].slice(0, MAX_HISTORY));
  }, [threshold, condition]);

  return {
    threshold,
    setThreshold,
    condition,
    setCondition,
    lastResult,
    history,
    play,
  };
}
