import { useMemo, useState } from 'react';
import { makeData, reliability, conformal } from '../lib/calibration';

const calib = makeData(2000, 1);
const test = makeData(2000, 2);
const pct = (v) => (v * 100).toFixed(1) + '%';

const Lab = () => {
  const [temperature, setTemperature] = useState(1);
  const [coverage, setCoverage] = useState(90);
  const { bins, ece } = useMemo(() => reliability(test, temperature), [temperature]);
  const result = useMemo(
    () => conformal(calib, test, temperature, (100 - coverage) / 100),
    [temperature, coverage]
  );

  return (
    <>
      <h1>AI lab: can you trust a confidence score?</h1>
      <p className="lead">A model that says 90% should be right 90% of the time. This one is overconfident. Raise the temperature until the bars meet the dashed line. The data is synthetic and computed live.</p>
      <div className="lab">
        <svg viewBox="-14 -6 122 122" role="img" aria-label="Reliability diagram: accuracy against confidence">
          {bins.map((b, i) => b.n > 0 && (
            <rect key={i} x={i * 10 + 0.5} width="9" y={100 - b.acc * 100} height={b.acc * 100} />
          ))}
          <line x1="0" y1="100" x2="100" y2="0" />
          <line className="axis" x1="0" y1="100" x2="100" y2="100" />
          <line className="axis" x1="0" y1="0" x2="0" y2="100" />
          <text x="-9" y="3">1.0</text><text x="-7" y="102">0</text><text x="94" y="107">1.0</text>
          <text x="38" y="113">Confidence</text>
          <text transform="translate(-7 63) rotate(-90)">Accuracy</text>
        </svg>
        <div>
          <label>
            Temperature: {temperature.toFixed(2)}
            <input type="range" min="0.5" max="4" step="0.05" value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))} />
          </label>
          <label>
            Conformal target coverage: {coverage}%
            <input type="range" min="70" max="99" value={coverage}
              onChange={(e) => setCoverage(Number(e.target.value))} />
          </label>
          <ul>
            <li>Calibration error: {pct(ece)} (lower is better)</li>
            <li>Test coverage: {pct(result.coverage)} (how often the true label is in the set)</li>
            <li>Average labels per prediction set: {result.setSize.toFixed(2)}</li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Lab;
