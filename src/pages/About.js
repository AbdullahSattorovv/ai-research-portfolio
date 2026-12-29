const areas = [
  ['Evaluation and uncertainty', 'Probability calibration, conformal prediction, dataset-shift detection and leakage-aware validation.'],
  ['Learning systems', 'Neural networks in NumPy and PyTorch, reinforcement learning, neuroevolution and online learning.'],
  ['Research practice', 'Seeded experiments, baselines, confidence intervals, stated limitations and continuous integration.'],
];

export default function About() {
  return (
    <>
      <h1>About me</h1>
      <p className="lead">I build and evaluate machine learning systems in Python, from the first experiment to a working demo or API.</p>
      {areas.map(([title, text]) => (
        <article key={title} className="project"><h2>{title}</h2><p>{text}</p></article>
      ))}
    </>
  );
}
