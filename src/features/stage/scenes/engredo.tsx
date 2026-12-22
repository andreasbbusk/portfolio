import { Drawing, INK } from "../drawing";
import { DELIVERIES, LOTS, PRODUCTS } from "../stories";

const WIDTH = 37;
const GREENS = ["#a9dcc6", "#5fae93", "#d7efe3", "#74bda3", "#8fd0b5"];
const PRODUCT_X = 520;
const DELIVERY_X = 960;
const PRODUCT_TOPS = [430, 555, 700];

const deliveryY = (index: number) => 470 + index * 54;

/** Which raw batches go into which product. Each pair is one ribbon. */
const INPUTS = LOTS.flatMap((lot, index) =>
  lot.products.map((product) => ({ lot: index, product })),
);

/** The next free place on a product's side, so ribbons lie beside each other. */
const slotY = (list: { product: number }[], index: number) => {
  const { product } = list[index];
  const slot = list.slice(0, index).filter((item) => item.product === product).length;
  return PRODUCT_TOPS[product] + WIDTH * (slot + 0.5);
};

const curve = (x1: number, y1: number, x2: number, y2: number) => {
  const middle = (x1 + x2) / 2;
  return `M${x1} ${y1}C${middle} ${y1} ${middle} ${y2} ${x2} ${y2}`;
};

const RIBBONS = [
  ...INPUTS.map(({ lot, product }, index) => ({
    path: curve(-60, 448 + index * 42 + lot * 18, PRODUCT_X, slotY(INPUTS, index)),
    product,
    lot: lot as number | undefined,
    color: GREENS[lot],
  })),
  ...DELIVERIES.map(({ product }, index) => ({
    path: curve(PRODUCT_X, slotY(DELIVERIES, index), DELIVERY_X, deliveryY(index)),
    product,
    lot: undefined,
    color: GREENS[product + 1],
  })),
];

/** A batch reaches its own ribbons and everything made from it. */
const isReached = (step: number, product: number, lot = step) =>
  lot === step && LOTS[step].products.includes(product);

export function EngredoPicture({ step }: { step: number }) {
  const ribbons = RIBBONS.map((ribbon) => ({
    ...ribbon,
    // Runs on past the customers, so no end shows while the picture is uncovering.
    path: ribbon.lot === undefined ? `${ribbon.path}H1700` : ribbon.path,
    isLit: isReached(step, ribbon.product, ribbon.lot),
  }));
  return (
    <Drawing focus={930} zoom={0.62}>
      {[false, true].map((isLit) =>
        ribbons
          .filter((ribbon) => ribbon.isLit === isLit)
          .map(({ path, color }) => (
            <g key={path} fill="none">
              <path d={path} stroke="#0b3b30" strokeWidth={WIDTH + 9} />
              <path d={path} stroke={isLit ? "#ffd34d" : color} strokeWidth={WIDTH} />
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
    </Drawing>
  );
}

export function EngredoWorkings({ step }: { step: number }) {
  return (
    <Drawing focus={930} zoom={0.62}>
      {RIBBONS.map(({ path }) => (
        <path key={path} d={path} fill="none" stroke={INK} strokeOpacity={0.35} strokeWidth={1.4} />
      ))}
      <g fontSize={25} className="tabular-nums">
        {DELIVERIES.map(({ customer, product, amount }, index) => {
          const isLit = isReached(step, product);
          return (
            <g
              key={customer}
              transform={`translate(${DELIVERY_X} ${deliveryY(index)})`}
              fill={isLit ? "#ffd34d" : INK}
              fontWeight={isLit ? 650 : 450}
              fillOpacity={isLit ? 1 : 0.55}
            >
              <rect y={-23} width={500} height={46} rx={9} fill={isLit ? INK : "none"} />
              <text x={18} y={9}>
                {customer}
              </text>
              <text x={210} y={9} className="max-sm:hidden">
                {PRODUCTS[product]}
              </text>
              <text x={482} y={9} textAnchor="end" className="max-sm:hidden">
                {amount}
              </text>
            </g>
          );
        })}
      </g>
    </Drawing>
  );
}
