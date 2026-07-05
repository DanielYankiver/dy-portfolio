import './Invader.css';

// Classic crab invader, two animation frames from the original 11x8 bitmap.
const FRAME_1 = [
  '00100000100',
  '00010001000',
  '00111111100',
  '01101110110',
  '11111111111',
  '10111111101',
  '10100000101',
  '00011011000',
];

const FRAME_2 = [
  '00100000100',
  '10010001001',
  '10111111101',
  '11101110111',
  '11111111111',
  '01111111110',
  '00100000100',
  '01000000010',
];

function pixels(map) {
  const rects = [];
  map.forEach((row, y) => {
    [...row].forEach((bit, x) => {
      if (bit === '1') {
        rects.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
      }
    });
  });
  return rects;
}

function Invader({ size = 26, className = '' }) {
  return (
    <svg
      viewBox="0 0 11 8"
      width={size}
      height={(size * 8) / 11}
      className={`invader ${className}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <g className="invader__f1">{pixels(FRAME_1)}</g>
      <g className="invader__f2">{pixels(FRAME_2)}</g>
    </svg>
  );
}

export default Invader;
