import { Drawing, INK, PICKED } from "../drawing";
import { DELIVERIES, LOTS, PRODUCTS, STORIES } from "../stories";
import type { SceneProps } from ".";

const BACKGROUND = STORIES[0].background;
const WIDTH = 37;
const GREENS = ["#a9dcc6", "#5fae93", "#d7efe3", "#74bda3", "#8fd0b5"];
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
    color: GREENS[lot],
  })),
  ...DELIVERIES.map(({ product }, index) => ({
    path: curve(PRODUCT_X, PRODUCT_X, slotY(DELIVERIES, index), DELIVERY_X, deliveryY(index)),
    product,
    lot: undefined,
    color: GREENS[product + 1],
  })),
];

export function EngredoScene({ step, onStep }: SceneProps) {
  // A batch reaches its own ribbons and everything made from it.
  const isReached = (product: number, lot = step) =>
    lot === step && LOTS[step].products.includes(product);
  const ribbons = RIBBONS.map((ribbon) => ({
    ...ribbon,
    isLit: isReached(ribbon.product, ribbon.lot),
  }));

  return (
    <Drawing focus={985} zoom={0.78}>
      {[false, true].map((isLit) =>
        ribbons
          .filter((ribbon) => ribbon.isLit === isLit)
          .map(({ path, color, lot }) => (
            <g
              key={path}
              fill="none"
              onClick={lot === undefined ? undefined : () => onStep(lot)}
              className={lot === undefined ? undefined : "cursor-pointer"}
            >
              <path d={path} stroke={BACKGROUND} strokeWidth={WIDTH + 9} />
              <path d={path} stroke={isLit ? PICKED : color} strokeWidth={WIDTH} />
            </g>
          )),
      )}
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
              {isLit && <rect x={-1} width={461} y={-WIDTH / 2} height={WIDTH} fill={PICKED} />}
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
