// Interpolate the ridge heights, adding successively finer contours for a
// rough paper edge. The same coordinates render on the server and client.
function ridge(heights: number[], roughness: number) {
  const points = Array.from({ length: 721 }, (_, i) => {
    const x = (i / 720) * (heights.length - 1);
    const j = Math.min(Math.floor(x), heights.length - 2);
    const noise =
      Math.sin(i * 0.21) * 4 +
      Math.sin(i * 0.47) * 2 +
      Math.sin(i * 1.8) * 1.4 +
      Math.sin(i * 12.1);
    return [
      i * 2,
      Math.round(
        heights[j] + (heights[j + 1] - heights[j]) * (x - j) + noise * roughness
      ),
    ];
  });
  return "M" + points.join(" L") + " V440 H0Z";
}

const layers = [
  ridge([120, 147, 178, 205, 179, 209, 155, 169, 122, 138, 68, 111, 69], 1),
  ridge([166, 203, 215, 254, 246, 198, 234, 185, 192, 167, 144, 158, 101], 0.8),
  ridge([215, 238, 227, 266, 285, 270, 274, 238, 213, 210, 171, 194, 152], 1),
  ridge([236, 272, 282, 312, 329, 313, 293, 282, 257, 218, 242, 212, 191], 1.3),
  ridge([286, 309, 330, 347, 370, 359, 352, 309, 299, 268, 288, 262, 229], 1.7),
];

export function Hills({ repeat = false }: { repeat?: boolean }) {
  return (
    <div aria-hidden="true" className="hills">
      <svg viewBox="0 0 1440 420" preserveAspectRatio="none">
        {!repeat && (
          <defs>
            {layers.map((d, index) => (
              <path key={index} id={`ridge-${index}`} d={d} />
            ))}
          </defs>
        )}
        <g className="far">
          <use fill="#dce3d5" href="#ridge-0" />
          <use fill="#b7cab7" href="#ridge-1" />
        </g>
        <g className="middle">
          <use fill="#809f8d" href="#ridge-2" />
          <use fill="#486e5d" href="#ridge-3" />
        </g>
        <use fill="currentColor" href="#ridge-4" />
      </svg>
      <svg
        viewBox="0 0 200 120"
        className="flock"
        fill="none"
        stroke="#193e31"
        strokeWidth="3.5"
        strokeLinecap="round"
      >
        <path d="M10 68q16-5 28 6q6-16 23-20M80 36q18-3 31 10q10-16 28-17M143 78q10-2 20 7q8-11 21-11" />
      </svg>
    </div>
  );
}
