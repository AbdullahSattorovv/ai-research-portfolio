const repo = 'https://github.com/AbdullahSattorovv/';
const findings = [
  ['MedicalAI', 'The simplest model won',
    'Logistic regression was selected in 26 of 30 runs, with lower Brier score (0.0199) than an MC-dropout neural network (0.0232).',
    'Small public dataset, so this is not clinical evidence.'],
  ['shiftwatch', 'A common drift rule raised false alarms',
    'With no shift present, the PSI > 0.2 rule fired at a rate of 1.00. The KS and MMD tests stayed between 0.00 and 0.02.',
    'Measured on the repository’s benchmark setup.'],
  ['fastapi_learning', 'Micro-batching raised throughput',
    '647.9 requests per second at concurrency 16, against 360.8 for sequential single requests (1.80×).',
    'The two loads differ in concurrency, and hardware affects both.'],
  ['rps-opponent-modeling', 'Adaptation pays off against patterned play',
    'Mean score against a win-stay, lose-shift opponent rose from 0.178 (frequency only) to 0.775 with the ensemble.',
    'Against uniform random play there is no edge, as expected.'],
];

export default function Findings() {
  return (
    <section className="findings" aria-labelledby="findings-title">
      <h2 id="findings-title">What my experiments showed</h2>
      {findings.map(([name, title, result, limit]) => (
        <article key={name}>
          <h3>{title}</h3>
          <div>
            <p className="result">{result}</p>
            <p>{limit} <a href={repo + name} target="_blank" rel="noreferrer">Read the {name} code</a></p>
          </div>
        </article>
      ))}
    </section>
  );
}
