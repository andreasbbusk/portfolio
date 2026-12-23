import { Drawing, INK, PICKED } from "../drawing";

const EGGS = [
  { x: 420, r: 150 },
  { x: 560, r: 105 },
  { x: 1040, r: 105 },
  { x: 1180, r: 150 },
];

const eggPath = ({ x, r }: { x: number; r: number }) => {
  const y = 600;
  return `M${x - r} ${y}C${x - r * 1.1} ${y - r * 0.8} ${x - r * 0.35} ${y - r * 1.12} ${x + r * 0.1} ${y - r}S${x + r * 1.12} ${y - r * 0.45} ${x + r} ${y + r * 0.1}S${x + r * 0.5} ${y + r * 1.1} ${x - r * 0.05} ${y + r}S${x - r * 0.92} ${y + r * 0.65} ${x - r} ${y}Z`;
};

/** A barbell with fried eggs for plates: the gym and the kitchen. */
export function ContactScene() {
  return (
    <Drawing focus={800} zoom={0.28}>
      <rect x={150} y={588} width={1300} height={24} rx={12} fill={INK} />
      {EGGS.map((egg) => (
        <g key={egg.x}>
          <path d={eggPath(egg)} fill="#fff" />
          <circle cx={egg.x} cy={600} r={egg.r * 0.42} fill={PICKED} />
        </g>
      ))}
    </Drawing>
  );
}
