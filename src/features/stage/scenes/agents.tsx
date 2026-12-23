import { DEEP, Drawing, INK, PICKED } from "../drawing";
import { CHANGES } from "../stories";
import type { SceneProps } from ".";

/** From light down to almost the ground itself. */
const COLORS = ["#d7efe3", "#bfe3d3", "#a9d6c3", "#92c8b2", "#7cb9a1", "#67aa90", "#549a80", "#438970", "#347861", "#276752", "#1b5644", "#124739"];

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

const FLOOR = LAYERS[LAYERS.length - 1].y + LAYERS[LAYERS.length - 1].height;

const waveAt = (x: number, layer: number) => Math.sin(x / 260 + layer * 0.35) * 7;

const layerPath = (y: number, layer: number) =>
  `M0 ${(y + waveAt(0, layer)).toFixed(1)}` +
  Array.from({ length: 16 }, (_, i) => (i + 1) * 100)
    .map((x) => `L${x} ${(y + waveAt(x, layer)).toFixed(1)}`)
    .join("") +
  "V900H0Z";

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
      {/* The ground, so the last layer ends too. */}
      <path d={layerPath(FLOOR, LAYERS.length)} fill={DEEP} />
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
