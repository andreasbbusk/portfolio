import { DEEP, Drawing, INK, PICKED, shade } from "../drawing";
import { DELIVERIES, LOTS, PRODUCTS } from "../stories";
import type { SceneProps } from ".";

const WIDTH = 37;
const FADE = "transition-opacity duration-200";
const SHADES = [82, 58, 100, 66, 74].map(shade);
const LOT_X = 270;
const PRODUCT_X = 660;
const DELIVERY_X = 1040;
const PRODUCT_TOPS = [430, 555, 700];

const deliveryY = (index: number) => 470 + index * 54;

/** Which raw batches go into which product. Each pair is one ribbon. */
const INPUTS = LOTS.flatMap((lot, index) =>
  lot.products.map((product) => ({ lot: index, product })),
);

const inputY = (index: number) => 448 + index * 42 + INPUTS[index].lot * 18;

/** The next free place on a product's side, so ribbons lie beside each other. */
const slotY = (list: { product: number }[], index: number) => {
  const { product } = list[index];
  const slot = list.slice(0, index).filter((item) => item.product === product).length;
  return PRODUCT_TOPS[product] + WIDTH * (slot + 0.5);
};

/** Runs level from `start` to x1, then curves to the end point. */
const curve = (start: number, x1: number, y1: number, x2: number, y2: number) => {
  const middle = (x1 + x2) / 2;
  return `M${start} ${y1}H${x1}C${middle} ${y1} ${middle} ${y2} ${x2} ${y2}`;
};

const RIBBONS = [
  ...INPUTS.map(({ lot, product }, index) => ({
    path: curve(-1200, LOT_X, inputY(index), PRODUCT_X, slotY(INPUTS, index)),
    product,
    lot: lot as number | undefined,
    color: SHADES[lot],
  })),
  ...DELIVERIES.map(({ product }, index) => ({
    path: curve(PRODUCT_X, PRODUCT_X, slotY(DELIVERIES, index), DELIVERY_X, deliveryY(index)),
    product,
    lot: undefined,
    color: SHADES[product + 1],
  })),
];

export function EngredoScene({ step, onStep }: SceneProps) {
  // A batch reaches its own ribbons and everything made from it.
  const isReached = (product: number, lot = step) =>
    lot === step && LOTS[step].products.includes(product);
  return (
    <Drawing focus={985} zoom={0.78}>
      {RIBBONS.map(({ path, color, lot }) => (
        <g
          key={path}
          fill="none"
          onClick={lot === undefined ? undefined : () => onStep(lot)}
          className={lot === undefined ? undefined : "cursor-pointer"}
        >
          <path d={path} stroke={DEEP} strokeWidth={WIDTH + 9} />
          <path d={path} stroke={color} strokeWidth={WIDTH} />
        </g>
      ))}
      {/* Every ribbon again, picked and on top, so a change of batch fades. */}
      {RIBBONS.map(({ path, product, lot }) => (
        <g
          key={path}
          fill="none"
          opacity={isReached(product, lot) ? 1 : 0}
          className={`pointer-events-none ${FADE}`}
        >
          <path d={path} stroke={DEEP} strokeWidth={WIDTH + 9} />
          <path d={path} stroke={PICKED} strokeWidth={WIDTH} />
        </g>
      ))}
      {PRODUCTS.map((product, index) => (
        <rect
          key={product}
          x={PRODUCT_X - 7}
          y={PRODUCT_TOPS[index] - 5}
          width={14}
          height={DELIVERIES.filter((item) => item.product === index).length * WIDTH + 10}
          rx={7}
          fill="#fff"
        />
      ))}
      <g fontSize={23} fontWeight={600} fill={INK} className="pointer-events-none">
        {LOTS.map((lot, index) => (
          <text key={lot.name} x={100} y={inputY(INPUTS.findIndex((input) => input.lot === index)) + 8}>
            {lot.name}
          </text>
        ))}
      </g>
      <g fontSize={25} className="tabular-nums">
        {DELIVERIES.map(({ customer, product, amount }, index) => {
          const isLit = isReached(product);
          return (
            <g
              key={customer}
              transform={`translate(${DELIVERY_X} ${deliveryY(index)})`}
              fill={isLit ? INK : "#fff"}
              fontWeight={isLit ? 650 : 450}
              fillOpacity={isLit ? 1 : 0.6}
            >
              <rect
                x={-1}
                width={461}
                y={-WIDTH / 2}
                height={WIDTH}
                fill={PICKED}
                opacity={isLit ? 1 : 0}
                className={FADE}
              />
              <text x={18} y={9}>
                {customer}
              </text>
              <text x={205} y={9} className="portrait:hidden">
                {PRODUCTS[product]}
              </text>
              <text x={445} y={9} textAnchor="end" className="portrait:hidden">
                {amount}
              </text>
            </g>
          );
        })}
      </g>
    </Drawing>
  );
}
