export type Condition = 'greater' | 'less';

export interface GameResult {
  id: 'string';
  threshold: number;
  condition: Condition;
  roll: number;
  isWin: boolean;
  timestamp: number;
}
