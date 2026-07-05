'use client';

import { Container, Box } from '@mui/material';
import { useDiceGame } from '@/hooks/useDiceGame';
import TopBar from '@/components/TopBar';
import RollDisplay from '@/components/RollDisplay';
import GameControls from '@/components/GameControls';
import GameResultBanner from '@/components/GameResultBanner';
import GameHistory from '@/components/GameHistory';

export default function Home() {
  const {
    threshold,
    setThreshold,
    condition,
    setCondition,
    lastResult,
    history,
    play,
  } = useDiceGame();

  return (
    <>
      <TopBar />
      <Container maxWidth='sm' sx={{ py: 4 }}>
        <GameResultBanner result={lastResult} />

        <Box sx={{ mb: 2, maxWidth: 320, mx: 'auto' }}>
          <RollDisplay roll={lastResult?.roll ?? null} />
        </Box>

        <GameControls
          threshold={threshold}
          onThresholdChange={setThreshold}
          condition={condition}
          onConditionChange={setCondition}
          onPlay={play}
        />

        <Box sx={{ mb: 4 }}>
          <GameHistory history={history} />
        </Box>
      </Container>
    </>
  );
}
