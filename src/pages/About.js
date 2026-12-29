const areas = [
  ['Evaluation and uncertainty', 'Probability calibration, conformal prediction, dataset-shift detection and leakage-aware validation.'],
  ['Learning systems', 'Neural networks in NumPy and PyTorch, reinforcement learning, neuroevolution and online learning.'],
  ['Engineering', 'Inference APIs with FastAPI, browser demos, automated tests and continuous integration.'],
];
const method = [
  ['Start with a baseline', 'A simple model sets the bar. In MedicalAI, logistic regression beat the neural network on mean Brier score.'],
  ['Repeat the measurement', 'Seeds, repeated splits and intervals show whether a difference is real.'],
  ['Stress the system', 'Sensor noise, distribution shift and adversarial opponents reveal where it breaks.'],
  ['Report the limits', 'Failures are published next to the results.'],
];

export default function About() {
  return (
    <>
      <h1>About me</h1>
      <p className="lead">I build and evaluate machine learning systems in Python, from the first experiment to a working demo or API.</p>
      {areas.map(([title, text]) => (
        <article key={title} className="project"><h2>{title}</h2><p>{text}</p></article>
      ))}
      <section>
        <h2>How I run an experiment</h2>
        <ol className="method">
          {method.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
      </section>
    </>
  );
}
