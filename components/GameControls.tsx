'use client';

import {
  Box,
  Radio,
  RadioGroup,
  FormControlLabel,
  Slider,
  Button,
  Typography,
} from '@mui/material';
import { Condition } from '@/types/dice';

interface GameProps {
  threshold: number;
  onThresholdChange: (v: number) => void;
  condition: Condition;
  onConditionChange: (c: Condition) => void;
  onPlay: () => void;
}

export default function GameControls({
  threshold,
  condition,
  onThresholdChange,
  onConditionChange,
  onPlay,
}: GameProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
        maxWidth: '420px',
        mx: 'auto',
      }}
    >
      <RadioGroup
        row
        value={condition}
        onChange={(e) => onConditionChange(e.target.value as Condition)}
      >
        <FormControlLabel value='less' control={<Radio />} label='Under' />
        <FormControlLabel value='greater' control={<Radio />} label='Over' />
      </RadioGroup>

      <Box sx={{ width: '100%', px: 1 }}>
        <Slider
          value={threshold}
          min={0}
          max={100}
          valueLabelDisplay='on'
          onChange={(_, val) => onThresholdChange(val as number)}
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant='caption'>0</Typography>
          <Typography variant='caption'>100</Typography>
        </Box>
      </Box>

      <Button variant='contained' size='large' fullWidth onClick={onPlay}>
        PLAY
      </Button>
    </Box>
  );
}
