export default function WeightChart({ weights }) {
  if (weights.length < 2) {
    return <p className="hint">Log your weight again in a few days to see your chart.</p>;
  }

  const W = 600, H = 220, pad = 36;
  const kgs = weights.map((w) => w.kg);
  const min = Math.min(...kgs) - 1;
  const max = Math.max(...kgs) + 1;

  const x = (i) => pad + (i * (W - pad * 2)) / (weights.length - 1);
  const y = (kg) => H - pad - ((kg - min) / (max - min)) * (H - pad * 2);
  const points = weights.map((w, i) => `${x(i)},${y(w.kg)}`).join(" ");

  // with many entries, only label some of them so the text doesn't overlap
  const every = Math.ceil(weights.length / 6);
  const showLabel = (i) => i === 0 || i === weights.length - 1 || i % every === 0;
  const short = (d) =>
    new Date(d + "T00:00").toLocaleDateString(undefined, { day: "numeric", month: "short" });

  return (
    <svg className="weight-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Weight over time">
      <defs>
        <linearGradient id="weightLine" x1="0" x2="1">
          <stop offset="0" style={{ stopColor: "var(--blue)" }} />
          <stop offset="1" style={{ stopColor: "var(--green)" }} />
        </linearGradient>
      </defs>
      <polyline points={points} fill="none" stroke="url(#weightLine)"
        strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      {weights.map((w, i) => (
        <g key={w.date}>
          <circle cx={x(i)} cy={y(w.kg)} r="5" strokeWidth="2.5"
            style={{ fill: "var(--surface)", stroke: "var(--green)" }} />
          {showLabel(i) && (
            <>
              <text x={x(i)} y={y(w.kg) - 12} textAnchor="middle" className="chart-value">{w.kg}</text>
              <text x={x(i)} y={H - 10} textAnchor="middle" className="chart-label">{short(w.date)}</text>
            </>
          )}
        </g>
      ))}
    </svg>
  );
}