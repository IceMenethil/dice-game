'use client';

import { AppBar, Toolbar, Typography } from '@mui/material';

export default function TopBar() {
  return (
    <AppBar position="static" color="default" elevation={0} sx={{ bgcolor: '#1e1e1e' }}>
      <Toolbar variant="dense">
        <Typography variant="subtitle1" sx={{ color: '#fff' }}>
          Dice
        </Typography>
      </Toolbar>
    </AppBar>
  );
}