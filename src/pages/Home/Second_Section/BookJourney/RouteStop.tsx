




export type StopCanvas =
  | "editorial"
  | "organic"
  | "circle"
  | "cinema"
  | "poster"
  | "technical"
  | "experimental";


export interface RouteStopItem {
  stepNumber: string;
  label: string;
  subtitle?: string;
  description: string;
  x: number;
  y: number;
  image: string;
  isLast?: boolean;
  canvas: StopCanvas;
}

// export interface RouteStopItem {
//   stepNumber: string;
//   label: string;
//   subtitle?: string;
//   description: string;

//   x: number;
//   y: number;

//   image: string;

//   canvas: StopCanvas;

//   isLast?: boolean;
// }



// const stops: RouteStopItem[] = [
//   {
//     stepNumber: "01",
//     label: "Chat With Me",
//     description:
//       "Talk about life, tech, random ideas, or whatever is on your mind.",
//     x: 800,
//     y: 110,
//     image: "/images/chat.png",
//     canvas: "editorial",
//   },

//   {
//     stepNumber: "02",
//     label: "Grab a Coffee",
//     description:
//       "Sit down, have a coffee, and actually get to know each other.",
//     x: 1400,
//     y: 400,
//     image: "/images/coffee.png",
//     canvas: "organic",
//   },

//   {
//     stepNumber: "03",
//     label: "Hang Out",
//     description:
//       "Go out, walk around, explore, shop, or simply spend some time together.",
//     x: 1380,
//     y: 820,
//     image: "/images/hangout.png",
//     canvas: "circle",
//   },
// ];


interface RouteStopProps {
  stop: RouteStopItem;
  cardSize?: number;
  onSelect?: (stop: RouteStopItem) => void;
}

export default function RouteStop({
  stop,
  cardSize = 420,
  onSelect,
}: RouteStopProps) {
  const half = cardSize / 2;

  const panelX = stop.x - half;
  const panelY = stop.y - half;

  const safeId = `${stop.stepNumber}-${stop.label}`
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]/g, "-");

  return (
    <g
      id={`panel-${safeId}`}
      className={stop.isLast ? "stop last" : "stop"}
      style={{ cursor: onSelect ? "pointer" : "default" }}
      onClick={() => onSelect?.(stop)}
    >
      {/* Outer hand-drawn boundary */}
      <rect
        className="comic-panel-frame"
        x={panelX}
        y={panelY}
        width={cardSize}
        height={cardSize}
        rx={3}
      />

      <foreignObject
        x={panelX}
        y={panelY}
        width={cardSize}
        height={cardSize}
        className="comic-panel-fo"
      >
        <div className="comic-card">

          {/* STEP NUMBER */}
          <div className="comic-card__number">
            {stop.stepNumber}
          </div>

          {/* IMAGE AREA */}
          <div className="comic-card__art">
            <img
              src={stop.image}
              alt={stop.label}
              className="comic-card__img"
              loading="lazy"
            />
          </div>

          {/* TEXT */}
          <div className="comic-card__body">
            <h3 className="comic-card__title">
              {stop.label}
            </h3>

            {stop.subtitle && (
              <div className="comic-card__subtitle">
                {stop.subtitle}
              </div>
            )}

            <p className="comic-card__desc">
              {stop.description}
            </p>
          </div>

        </div>
      </foreignObject>
    </g>
  );
}