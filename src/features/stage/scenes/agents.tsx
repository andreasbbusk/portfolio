import { Drawing, INK, PAPER } from "../drawing";
import { CHANGES } from "../stories";

const COLORS = ["#f4b942", "#e8743b", "#c7402d", "#8e2f4f", "#5a2f6d", "#f7d9b0", "#35548f", "#2f7f9e", "#58ab9a", "#a8cf8e", "#e9e2b2", "#f09a5b"];

/** Square roots keep the four-line change visible beside the 1,291-line one. */
const LAYERS = (() => {
  const weights = CHANGES.map((change) => Math.sqrt(change.lines));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  let top = 410;
  return weights.map((weight) => {
    const y = top;
    top += 20 + (weight / total) * 170;
    return { y, height: top - y };
  });
})();

const waveAt = (x: number, layer: number) => Math.sin(x / 260 + layer * 0.35) * 7;

const layerPath = (y: number, layer: number) =>
  `M0 ${(y + waveAt(0, layer)).toFixed(1)}` +
  Array.from({ length: 16 }, (_, i) => (i + 1) * 100)
    .map((x) => `L${x} ${(y + waveAt(x, layer)).toFixed(1)}`)
    .join("") +
  "V1100H0Z";

export function AgentsPicture({ step }: { step: number }) {
  return (
    <Drawing focus={900} zoom={0.6}>
      {LAYERS.map(({ y }, layer) => (
        <path
          key={y}
          d={layerPath(y, layer)}
          fill={COLORS[layer]}
          className={layer === step ? undefined : "brightness-90"}
        />
      ))}
    </Drawing>
  );
}

export function AgentsWorkings({ step }: { step: number }) {
  return (
    <Drawing focus={900} zoom={0.6}>
      {LAYERS.map(({ y, height }, layer) => {
        const isPicked = layer === step;
        return (
          <g key={y}>
            <path d={layerPath(y, layer)} fill={isPicked ? INK : PAPER} stroke={INK} strokeWidth={1.4} />
            {isPicked && (
              <text
                x={960}
                y={y + height / 2 + 9 + waveAt(960, layer)}
                fill="#ffd34d"
                fontSize={26}
                fontWeight={600}
              >
                <tspan className="max-sm:hidden">{CHANGES[layer].title}, </tspan>
                {CHANGES[layer].lines.toLocaleString("en")} lines
              </text>
            )}
          </g>
        );
      })}
    </Drawing>
  );
}
