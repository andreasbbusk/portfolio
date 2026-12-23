import type { ReactNode } from "react";
import { INK, PICKED } from "../drawing";

const GREEN = "#5fae93";

function Rule({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 640 340" role="img" aria-label={label} className="w-full" fontWeight={600}>
      {children}
    </svg>
  );
}

/** Sample figures. One unit in stock is one unit wide. */
const LEDGER = [
  { text: "Received 240", x: 0, width: 240, fill: GREEN },
  { text: "Received 420", x: 220, width: 420, fill: GREEN },
  { text: "Corrected −220", x: 420, width: 220, fill: PICKED },
];

const BATCHES = ["12 Jan", "3 Mar", "20 May"];

/** The rules of Engredo Hub, in the order of its points. */
export const RULES = [
  <Rule key="history" label="Two deliveries, then a correction added below them. Neither delivery is erased.">
    {LEDGER.map(({ text, x, width, fill }, index) => (
      <g key={text} transform={`translate(${x} ${20 + index * 108})`}>
        <rect width={width} height={84} rx={10} fill={fill} />
        <text x={20} y={52} fontSize={24} fill={INK}>
          {text}
        </text>
      </g>
    ))}
  </Rule>,
  <Rule key="quarantine" label="A batch stopped by a closed padlock before production.">
    <rect y={128} width={300} height={84} rx={10} fill={PICKED} />
    <text x={24} y={179} fontSize={26} fill={INK}>
      Collagen
    </text>
    <path d="M500 170H640" stroke={GREEN} strokeWidth={84} strokeDasharray="14 14" opacity={0.6} />
    <path d="M356 150v-38a52 52 0 0 1 104 0v38" fill="none" stroke="#fff" strokeWidth={22} />
    <rect x={326} y={140} width={164} height={136} rx={20} fill="#fff" />
    <circle cx={408} cy={196} r={16} fill={INK} />
    <rect x={401} y={196} width={14} height={40} rx={7} fill={INK} />
  </Rule>,
  <Rule key="oldest" label="Three batches in line by expiry date. The first to expire is picked.">
    {BATCHES.map((date, index) => (
      <g key={date} transform={`translate(${index * 220} ${index ? 110 : 60})`}>
        <rect width={200} height={200} rx={14} fill={index ? GREEN : PICKED} />
        <rect x={84} width={32} height={64} fill={INK} fillOpacity={0.18} />
        <text x={22} y={148} fontSize={19} fontWeight={450} fill={INK}>
          Expires
        </text>
        <text x={22} y={178} fontSize={28} fill={INK}>
          {date}
        </text>
      </g>
    ))}
  </Rule>,
];
