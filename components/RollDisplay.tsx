'use client';

import { Box, Typography } from '@mui/material';

export default function RollDisplay({ roll }: { roll: number | null }) {
  return (
    <Box
      sx={{
        width: 220,
        height: 220,
        mx: 'auto',
        border: '1px solid',
        borderColor: 'primary.main',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Box
        sx={{
          border: '1px dashed',
          borderColor: 'divider',
          width: 140,
          height: 140,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant='h2'>{roll ?? '-'}</Typography>
      </Box>
    </Box>
  );
}
