import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('renders the home route with the full name and portfolio links', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );

  expect(
    screen.getByRole('heading', { level: 1, name: /machine learning you can measure/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: /view selected work/i })
  ).toHaveAttribute('href', '/portfolio');
  expect(screen.getAllByRole('link', { name: /^contact$/i })[0]).toHaveAttribute(
    'href',
    '/contact'
  );
});

test('renders portfolio route with real ML projects', () => {
  render(
    <MemoryRouter initialEntries={['/portfolio']}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByText(/MedicalAI/i)).toBeInTheDocument();
  expect(screen.getByText(/FastAPI ML Inference Service/i)).toBeInTheDocument();
  expect(
    screen.getByRole('img', { name: /MedicalAI — Calibrated Clinical ML/i })
  ).toHaveAttribute('src', '/portfolio/medical-ai.svg');
  expect(
    screen.getByRole('img', { name: /FastAPI ML Inference Service/i })
  ).toHaveAttribute('src', '/portfolio/inference-service.svg');
  expect(
    screen.getByRole('img', { name: /NEAT Neuroevolution Flappy Bird/i })
  ).toHaveAttribute('src', '/portfolio/neuroevolution.svg');
  expect(
    screen.getByRole('img', { name: /Self-Driving Car Neural Simulation/i })
  ).toHaveAttribute('src', '/portfolio/autonomous-simulation.svg');
});

test('AI lab renders live metrics', () => {
  render(
    <MemoryRouter initialEntries={['/lab']}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByText(/calibration error/i)).toBeInTheDocument();
});

test('project search matches partial words', () => {
  render(
    <MemoryRouter initialEntries={['/portfolio']}>
      <App />
    </MemoryRouter>
  );
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'calib' } });
  expect(screen.getByText(/MedicalAI/)).toBeInTheDocument();
  expect(screen.queryByText(/Flappy/)).not.toBeInTheDocument();
});

test('home shows measured findings', () => {
  render(<MemoryRouter><App /></MemoryRouter>);
  expect(screen.getByRole('heading', { name: /what my experiments showed/i })).toBeInTheDocument();
});

test('area filter narrows the project list', () => {
  render(<MemoryRouter initialEntries={['/portfolio']}><App /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: 'Inference' }));
  expect(screen.getByText(/FastAPI ML Inference/)).toBeInTheDocument();
  expect(screen.queryByText(/Flappy/)).not.toBeInTheDocument();
});
