const gh = 'https://github.com/AbdullahSattorovv/';
const pages = 'https://abdullahsattorovv.github.io/';
export const projects = [
  { name: 'shiftwatch', repo: gh + 'shiftwatch', tags: ['Python', 'monitoring', 'statistics'],
    summary: 'Dataset shift detection and label-free accuracy estimation for production ML.',
    method: 'PSI, Kolmogorov-Smirnov, MMD and classifier detectors, benchmarked for false positive rate, power and estimation error.' },
  { name: 'MedicalAI', repo: gh + 'MedicalAI', tags: ['Python', 'calibration', 'conformal'],
    summary: 'Calibrated clinical risk modeling on a public breast cancer dataset. A research demonstration, not a medical device.',
    method: 'Brier score model selection, probability calibration, split conformal referral, Monte Carlo dropout and subgroup audit.' },
  { name: 'AI Handwriting Calculator', repo: gh + 'ai-handwriting-calculator', demo: pages + 'ai-handwriting-calculator/', tags: ['NumPy', 'CNN', 'vision'],
    summary: 'A CNN written from scratch reads a handwritten sum and solves it in the browser.',
    method: '98.59% accuracy on the MNIST test digits; declines to answer when uncertain.' },
  { name: 'FastAPI ONNX inference service', repo: gh + 'fastapi_learning', tags: ['FastAPI', 'ONNX', 'Docker', 'serving'],
    summary: 'Async inference service with request micro-batching and Prometheus metrics.',
    method: 'PyTorch to ONNX export with parity checks, bounded queue backpressure and input validation.' },
  { name: 'RPS opponent modeling', repo: gh + 'rps-opponent-modeling', demo: pages + 'rps-opponent-modeling/', tags: ['JavaScript', 'online learning', 'games'],
    summary: 'A Rock Paper Scissors agent that learns your habits as you play.',
    method: 'Ensemble of context predictors; mean score 0.735 against a noisy cycle over 100 seeds of 300 rounds.' },
  { name: 'Self-driving car simulation', repo: gh + 'SelfDrivingCar', tags: ['JavaScript', 'neuroevolution'],
    summary: 'A small network learns to overtake traffic from ray sensors, without ML libraries.',
    method: 'Genetic algorithm; passed all traffic in 99.0% of 500 held-out layouts.' },
];
