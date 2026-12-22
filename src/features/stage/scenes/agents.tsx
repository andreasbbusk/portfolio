import { Drawing, INK, PICKED } from "../drawing";
import { CHANGES } from "../stories";
import type { SceneProps } from ".";

const COLORS = ["#f4b942", "#e8743b", "#c7402d", "#8e2f4f", "#5a2f6d", "#f7d9b0", "#35548f", "#2f7f9e", "#58ab9a", "#a8cf8e", "#e9e2b2", "#f09a5b"];

/** Square roots keep the four-line change visible beside the 1,291-line one. */
const LAYERS = (() => {
  const weights = CHANGES.map((change) => Math.sqrt(change.lines));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  let top = 410;
  return weights.map((weight) => {
    const y = top;
    top += 22 + (weight / total) * 150;
    return { y, height: top - y };
  });
})();

const waveAt = (x: number, layer: number) => Math.sin(x / 260 + layer * 0.35) * 7;

const layerPath = (y: number, layer: number) =>
  `M0 ${(y + waveAt(0, layer)).toFixed(1)}` +
  Array.from({ length: 16 }, (_, i) => (i + 1) * 100)
    .map((x) => `L${x} ${(y + waveAt(x, layer)).toFixed(1)}`)
    .join("") +
  "V1300H0Z";

export function AgentsScene({ step, onStep }: SceneProps) {
  const { y, height } = LAYERS[step];
  return (
    <Drawing focus={790} zoom={0.72}>
      {LAYERS.map((layer, index) => (
        <path
          key={layer.y}
          d={layerPath(layer.y, index)}
          fill={index === step ? PICKED : COLORS[index]}
          onClick={() => onStep(index)}
          onPointerEnter={() => onStep(index)}
          className="cursor-pointer transition-[fill] duration-150"
        />
      ))}
      <text
        x={800}
        y={y + height / 2 + 8 + waveAt(800, step)}
        textAnchor="middle"
        fill={INK}
        fontSize={24}
        fontWeight={650}
        className="pointer-events-none"
      >
        {CHANGES[step].title}, {CHANGES[step].lines.toLocaleString("en")} lines
      </text>
    </Drawing>
  );
}
