'use client';

import { Box, Typography } from '@mui/material';

export default function RollDisplay({ roll }: { roll: number | null }) {
  return (
    <Box
      sx={{
        width: '100%',
        height: 200,
        mx: 'auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '8px',
        background: '#ececec'
      }}
    >

        <Typography variant='h2'>{roll ?? '-'}</Typography>
      </Box>
  );
}
