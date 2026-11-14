
type Star = {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  color: string;
  sparkle: boolean;
};

type Props = {
  count?: number;
};

const STAR_COUNT = 520;

function createStars(): Star[] {
  let seed = 241126;

  const random = () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  return Array.from({ length: STAR_COUNT }, (_, index) => {
    const x = random() * 1600;
    const y = random() * 2200;
    const radius = 0.25 + random() * 0.75;
    const opacity = 0.3 + random() * 0.45;
    const tone = random();

    const color =
      tone < 0.08
        ? '#F5832E'
        : tone < 0.3
          ? '#FFE0B5'
          : '#DFE4EB';

    return {
      x,
      y,
      radius,
      opacity,
      color,
      sparkle: index % 43 === 0,
    };
  });
}

const stars = createStars();

export default function SpaceStars({
  count = STAR_COUNT,
}: Props) {
  const visibleStars = stars.slice(
    0,
    Math.max(0, Math.min(count, STAR_COUNT))
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1600 2200"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        {visibleStars.map((star, index) => (
          <g key={index}>
            {star.sparkle && (
              <path
                d={`
                  M ${star.x - 4} ${star.y}
                  H ${star.x + 4}
                  M ${star.x} ${star.y - 4}
                  V ${star.y + 4}
                `}
                stroke={star.color}
                strokeWidth="0.55"
                opacity={star.opacity * 0.7}
              />
            )}

            <circle
              cx={star.x}
              cy={star.y}
              r={star.radius}
              fill={star.color}
              opacity={star.opacity}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
