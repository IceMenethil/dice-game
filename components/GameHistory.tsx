'use client';

import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from '@mui/material';
import { GameResult } from '@/types/dice';

export default function GameHistory({ history }: { history: GameResult[] }) {
  if (history.length === 0) return null;

  return (
    <Table size='small'>
      <TableHead>
        <TableRow>
          <TableCell>Time</TableCell>
          <TableCell>Guess</TableCell>
          <TableCell>Result</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {history.map((item) => (
          <TableRow key={item.id}>
            <TableCell>
              {new Date(item.timestamp).toLocaleTimeString()}
            </TableCell>
            <TableCell>
              {item.condition === 'greater' ? 'Over' : 'Under'} {item.threshold}
            </TableCell>
            <TableCell
              sx={{ color: item.isWin ? 'success.main' : 'error.main' }}
            >
              {item.roll}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
