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
        maxWidth: '320px',
        mx: 'auto',
      }}
    >
      <RadioGroup
        sx={{ gap: 2, mb: 4 }}
        row
        value={condition}
        onChange={(e) => onConditionChange(e.target.value as Condition)}
      >
        <FormControlLabel
          sx={{ m: 0 }}
          value='less'
          control={<Radio />}
          label='Under'
          labelPlacement='start'
        />
        <FormControlLabel
          sx={{ m: 0 }}
          value='greater'
          control={<Radio />}
          label='Over'
          labelPlacement='start'
        />
      </RadioGroup>

      <Box sx={{ width: '100%', mb: 2 }}>
        <Slider
          sx={{ height: 2 }}
          aria-label='Temperature'
          marks
          step={10}
          value={threshold}
          min={0}
          max={100}
          valueLabelDisplay='on'
          onChange={(_, val) => onThresholdChange(val as number)}
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant='caption' sx={{ fontSize: '14px' }}>
            0
          </Typography>
          <Typography variant='caption' sx={{ fontSize: '14px' }}>
            100
          </Typography>
        </Box>
      </Box>

      <Button variant='contained' size='large' fullWidth onClick={onPlay}>
        PLAY
      </Button>
    </Box>
  );
}
