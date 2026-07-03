import { Button, Slider } from '@mui/material';
export default function Home() {
  return (
    <div>
      Home
      <Button variant='contained'>Contained</Button>
      <div style={{ width: '400px' }}>
        <Slider
          aria-label='Small steps'
          defaultValue={0.00000005}
          step={10}
          marks
          min={0}
          max={100}
          valueLabelDisplay='auto'
        />
      </div>
    </div>
  );
}
