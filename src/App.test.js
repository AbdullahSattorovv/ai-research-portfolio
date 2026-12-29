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
  expect(screen.getByRole('heading', { name: /radiolens/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /AlphaZero/i })).toBeInTheDocument();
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
  expect(screen.getByText(/radiolens/)).toBeInTheDocument();
  expect(screen.queryByText(/Neuroevolution Lab/)).not.toBeInTheDocument();
});

test('project search answers a plain question', () => {
  render(<MemoryRouter initialEntries={['/portfolio']}><App /></MemoryRouter>);
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'Which project deals with data drift?' } });
  expect(screen.getAllByRole('heading', { level: 3 })[0]).toHaveTextContent('shiftwatch');
});

test('job match ranks relevant projects for a description', () => {
  render(<MemoryRouter initialEntries={['/match']}><App /></MemoryRouter>);
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Monitor data drift in production' } });
  expect(screen.getAllByRole('heading', { level: 3 })[0]).toHaveTextContent('shiftwatch');
});

test('area filter narrows the project list', () => {
  render(<MemoryRouter initialEntries={['/portfolio']}><App /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: 'Vision' }));
  expect(screen.getByText('Showing 1 of 8 projects')).toBeInTheDocument();
});

test('Ctrl+K opens the palette and finds a project by topic', () => {
  render(<MemoryRouter><App /></MemoryRouter>);
  fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
  fireEvent.change(screen.getByRole('textbox', { name: 'Topic' }), { target: { value: 'drift' } });
  expect(screen.getByRole('link', { name: /shiftwatch/i })).toBeInTheDocument();
});

test('Ask AI answers from project notes and admits when it cannot', () => {
  render(<MemoryRouter initialEntries={['/ask']}><App /></MemoryRouter>);
  const box = screen.getByRole('searchbox');
  fireEvent.change(box, { target: { value: 'data drift' } });
  expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('shiftwatch');
  fireEvent.change(box, { target: { value: 'blockchain' } });
  expect(screen.getByText(/do not cover that/i)).toBeInTheDocument();
});
