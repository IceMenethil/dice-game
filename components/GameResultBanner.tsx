'use client';

import { Alert, AlertTitle } from '@mui/material';
import { GameResult } from '@/types/dice';

export default function GameResultBanner({
  result,
}: {
  result: GameResult | null;
}) {
  if (!result) return null;

  const reason =
    result.condition === 'less'
      ? result.roll >= result.threshold
        ? 'Number was higher'
        : 'Number was lower'
      : result.roll <= result.threshold
        ? 'Number was lower'
        : 'Number was higher';

  return (
    <Alert
      severity={result.isWin ? 'success' : 'error'}
      variant='filled'
      sx={{ mb: 3 }}
    >
      <AlertTitle>{result.isWin ? 'You won' : 'You lost'}</AlertTitle>
      {!result.isWin && reason}
    </Alert>
  );
}
