import { Drawing, INK, PICKED, shade } from "../drawing";

const YEARS = [2024, 2025, 2026, 2027];
const yearX = (year: number) => 100 + (year - 2023) * 340;

/** From and to are years, with the month as a fraction. */
const PERIODS = [
  { name: "Multimedia Design", from: 2023.58, to: 2025.5, color: shade(70) },
  { name: "Web Development", from: 2025.58, to: 2027.04, color: shade(70) },
  // Still going, so it runs off the screen.
  { name: "Engredo ApS", from: 2026.17, to: 2031, color: PICKED },
];

/** Studies and work on one line of years. */
export function TimelineScene() {
  return (
    <Drawing focus={940} zoom={0.285} bottom={880}>
      {YEARS.map((year) => (
        <g key={year} transform={`translate(${yearX(year)} 0)`} fill="#fff">
          <rect y={490} width={3} height={390} fillOpacity={0.25} />
          <text y={460} fontWeight={600} className="text-[30px] portrait:text-[46px]">
            {year}
          </text>
        </g>
      ))}
      {PERIODS.map(({ name, from, to, color }, index) => (
        <g key={name} transform={`translate(${yearX(from)} ${520 + index * 116})`}>
          <rect width={yearX(to) - yearX(from)} height={92} fill={color} />
          <text x={24} y={60} fill={INK} fontSize={42} fontWeight={600} letterSpacing={-1}>
            {name}
          </text>
        </g>
      ))}
    </Drawing>
  );
}
