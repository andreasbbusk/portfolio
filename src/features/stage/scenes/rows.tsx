import type { ReactNode } from "react";
import { INK, PICKED, shade } from "../drawing";
import type { StoryId } from "../stories";

const SHADE = shade(60);

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 640 340" role="img" aria-label={label} className="w-full" fontWeight={600}>
      {children}
    </svg>
  );
}

/** Sample figures. One unit in stock is one unit wide. */
const LEDGER = [
  { text: "Received 240", x: 0, width: 240, fill: SHADE },
  { text: "Received 420", x: 220, width: 420, fill: SHADE },
  { text: "Corrected −220", x: 420, width: 220, fill: PICKED },
];

const BATCHES = ["12 Jan", "3 Mar", "20 May"];

const ENGREDO = [
  <Row key="history" label="Two deliveries, then a correction added below them. Neither delivery is erased.">
    {LEDGER.map(({ text, x, width, fill }, index) => (
      <g key={text} transform={`translate(${x} ${20 + index * 108})`}>
        <rect width={width} height={84} rx={10} fill={fill} />
        <text x={20} y={52} fontSize={24} fill={INK}>
          {text}
        </text>
      </g>
    ))}
  </Row>,
  <Row key="quarantine" label="A batch stopped by a closed padlock before production.">
    <rect y={128} width={300} height={84} rx={10} fill={PICKED} />
    <text x={24} y={179} fontSize={26} fill={INK}>
      Collagen
    </text>
    <path d="M500 170H640" stroke={SHADE} strokeWidth={84} strokeDasharray="14 14" opacity={0.6} />
    <path d="M356 150v-38a52 52 0 0 1 104 0v38" fill="none" stroke="#fff" strokeWidth={22} />
    <rect x={326} y={140} width={164} height={136} rx={20} fill="#fff" />
    <circle cx={408} cy={196} r={16} fill={INK} />
    <rect x={401} y={196} width={14} height={40} rx={7} fill={INK} />
  </Row>,
  <Row key="oldest" label="Three batches in line by expiry date. The first to expire is picked.">
    {BATCHES.map((date, index) => (
      <g key={date} transform={`translate(${index * 220} ${index ? 110 : 60})`}>
        <rect width={200} height={200} rx={14} fill={index ? SHADE : PICKED} />
        <rect x={84} width={32} height={64} fill={INK} fillOpacity={0.18} />
        <text x={22} y={148} fontSize={19} fontWeight={450} fill={INK}>
          Expires
        </text>
        <text x={22} y={178} fontSize={28} fill={INK}>
          {date}
        </text>
      </g>
    ))}
  </Row>,
];

const AGENTS = [
  <Row key="alone" label="Four changes in a stack. One is pulled out, and the others stay where they are.">
    {[0, 1, 2, 3].map((index) => (
      <rect
        key={index}
        x={index === 2 ? 200 : 0}
        y={8 + index * 84}
        width={440}
        height={72}
        rx={10}
        fill={index === 2 ? PICKED : SHADE}
      />
    ))}
  </Row>,
  <Row key="browser" label="A browser window where three things about the page are ticked off.">
    <rect x={0} y={10} width={640} height={320} rx={18} fill="#fff" />
    <path d="M0 62h640" stroke={INK} strokeOpacity={0.15} strokeWidth={3} />
    {[28, 56, 84].map((x) => (
      <circle key={x} cx={x} cy={36} r={8} fill={INK} fillOpacity={0.2} />
    ))}
    {["Opens at the top", "Works with a keyboard", "Fits a phone"].map((text, index) => (
      <g key={text} transform={`translate(36 ${88 + index * 78})`}>
        <rect width={52} height={52} rx={10} fill={PICKED} />
        <path d="M14 27l9 9 16-19" fill="none" stroke={INK} strokeWidth={6} />
        <text x={76} y={36} fontSize={28} fill={INK}>
          {text}
        </text>
      </g>
    ))}
  </Row>,
  <Row key="colour" label="Two colours for this site. Pink is crossed out, and green is picked.">
    <circle cx={150} cy={150} r={130} fill="#f5b5c5" />
    <path d="M62 238L238 62" stroke={INK} strokeWidth={14} />
    <circle cx={470} cy={150} r={137} fill="var(--color-ground)" stroke={PICKED} strokeWidth={14} />
    <g fontSize={28} fill="#fff" textAnchor="middle">
      <text x={150} y={328}>
        Out
      </text>
      <text x={470} y={328}>
        In
      </text>
    </g>
  </Row>,
];

/** Measured on this site with First Look, in milliseconds. */
const LOADS = [
  { name: "Before", ready: 108, waited: 300 },
  { name: "After", ready: 56, waited: 0 },
];

/** How far everything moves when the first request is held back. */
const HELD = 220;
const REQUESTS = [
  { name: "Menu", x: 0, width: 130 },
  { name: "Prices", x: 140, width: 140 },
  { name: "Photos", x: 200, width: 180 },
];

const FIRST_LOOK = [
  <Row key="cause" label="The largest text came in after 408 milliseconds, and 300 of them went to an animation. Without the animation it takes 56.">
    {LOADS.map(({ name, ready, waited }, index) => (
      <g key={name} transform={`translate(0 ${index * 170})`}>
        <text y={32} fontSize={26} fill="#fff">
          {name}, {ready + waited} ms
        </text>
        <rect y={52} width={ready * 1.5} height={84} fill={SHADE} />
        <rect x={ready * 1.5} y={52} width={waited * 1.5} height={84} fill={PICKED} />
        {waited > 0 && (
          <text x={ready * 1.5 + 22} y={104} fontSize={26} fill={INK}>
            Waits for an animation
          </text>
        )}
      </g>
    ))}
  </Row>,
  <Row key="hold" label="One request is held back. The two that needed it move just as far.">
    {REQUESTS.map(({ name, x, width }, index) => (
      <g key={name} transform={`translate(${x} ${20 + index * 108})`}>
        <rect
          x={2}
          y={2}
          width={width - 4}
          height={80}
          fill="none"
          stroke={SHADE}
          strokeWidth={3}
          strokeDasharray="8 8"
        />
        <rect
          x={index ? HELD : 0}
          width={index ? width : width + HELD}
          height={84}
          fill={index ? SHADE : PICKED}
        />
        <text x={(index ? HELD : 0) + 20} y={52} fontSize={26} fill={INK}>
          {index ? name : "Menu, held back"}
        </text>
      </g>
    ))}
  </Row>,
  <Row key="loop" label="Read, change, record, and then read again.">
    <path
      d="M100 170V60a40 40 0 0 1 40-40h360a40 40 0 0 1 40 40v110"
      fill="none"
      stroke={SHADE}
      strokeWidth={22}
    />
    <path d="M62 128h76l-38 46z" fill={SHADE} />
    <path d="M190 214h40M410 214h40" stroke={SHADE} strokeWidth={22} />
    {["Read", "Change", "Record"].map((text, index) => (
      <g key={text} transform={`translate(${index * 220} 172)`}>
        <rect width={200} height={84} rx={10} fill={index === 1 ? PICKED : SHADE} />
        <text x={100} y={52} fontSize={28} textAnchor="middle" fill={INK}>
          {text}
        </text>
      </g>
    ))}
  </Row>,
];

/** Drawings beside a project's points, in the same order. */
export const ROWS: Partial<Record<StoryId, ReactNode[]>> = {
  "engredo-hub": ENGREDO,
  agents: AGENTS,
  "first-look": FIRST_LOOK,
};
