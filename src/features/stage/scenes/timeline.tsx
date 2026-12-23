import { Drawing, INK } from "../drawing";

const YEARS = [2024, 2025, 2026, 2027];
const yearX = (year: number) => 100 + (year - 2023) * 340;

/** From and to are years, with the month as a fraction. */
const PERIODS = [
  { name: "Multimedia Design", from: 2023.58, to: 2025.5, color: "#c63a1e" },
  { name: "Web Development", from: 2025.58, to: 2027.04, color: "#1b2a6b" },
  // Still going, so it runs off the screen.
  { name: "Engredo A/S", from: 2026.17, to: 2031, color: "#0b3b30" },
];

/** Studies and work on one line of years. */
export function TimelineScene() {
  return (
    <Drawing focus={880} zoom={0.285} bottom={880}>
      {YEARS.map((year) => (
        <g key={year} transform={`translate(${yearX(year)} 0)`} fill={INK}>
          <rect y={490} width={3} height={390} fillOpacity={0.25} />
          <text y={460} fontWeight={600} className="text-[30px] portrait:text-[46px]">
            {year}
          </text>
        </g>
      ))}
      {PERIODS.map(({ name, from, to, color }, index) => (
        <g key={name} transform={`translate(${yearX(from)} ${520 + index * 116})`}>
          <rect width={yearX(to) - yearX(from)} height={92} fill={color} />
          <text x={24} y={60} fill="#fff" fontSize={42} fontWeight={600} letterSpacing={-1}>
            {name}
          </text>
        </g>
      ))}
    </Drawing>
  );
}
