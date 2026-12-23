import { cn } from "@/utils/cn";
import { Drawing, INK, PICKED, shade } from "../drawing";
import { CHANGES } from "../stories";
import type { SceneProps } from ".";

const GATES = [
  { x: 400, name: "Code check" },
  { x: 800, name: "Browser test" },
  { x: 1200, name: "My own look" },
];
const START = -1200;
const END = 2800;
const MIDDLE = 690;

/** A change runs from the left until a gate stops it. */
export function AgentsScene({ step }: SceneProps) {
  const { title, stoppedBy } = CHANGES[step];
  const end = GATES[stoppedBy]?.x ?? END;
  const isLive = end === END;

  return (
    <Drawing focus={800} zoom={0.25} bottom={960}>
      <text
        x={100}
        y={452}
        fill="#fff"
        fontWeight={600}
        letterSpacing={-1.5}
        className="text-[52px] portrait:text-[76px]"
      >
        {title}
      </text>
      <rect x={START} y={MIDDLE - 55} width={END - START} height={110} fill={shade(16)} />
      <rect
        x={START}
        y={MIDDLE - 55}
        width={END - START}
        height={110}
        fill={PICKED}
        className="transition-transform duration-500 ease-glide"
        style={{
          transformOrigin: `${START}px 0`,
          transform: `scaleX(${(end - START) / (END - START)})`,
        }}
      />
      {GATES.map(({ x, name }, index) => {
        const isClosed = index === stoppedBy;
        return (
          <g key={name} fill="#fff">
            {[-1, 1].map((side) => (
              <rect
                key={side}
                x={x - 13}
                y={side < 0 ? MIDDLE - 118 : MIDDLE}
                width={26}
                height={side < 0 ? 119 : 118}
                className="transition-transform duration-300 ease-snap"
                style={{ transform: `translateY(${isClosed ? 0 : side * 66}px)` }}
              />
            ))}
            <text
              x={x}
              y={936}
              textAnchor="middle"
              fontWeight={600}
              className={cn(
                "text-[30px] transition-opacity duration-200 portrait:text-[52px]",
                !isClosed && "opacity-65",
              )}
            >
              {name}
            </text>
          </g>
        );
      })}
      <text
        x={1420}
        y={MIDDLE + 16}
        textAnchor="middle"
        fill={INK}
        fontWeight={650}
        className={cn(
          "text-[42px] transition-opacity duration-200 portrait:text-[60px]",
          !isLive && "opacity-0",
        )}
      >
        Live
      </text>
    </Drawing>
  );
}
