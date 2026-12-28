import { dataset, createNet, trainEpoch, accuracy } from './mlp';

test.each(['rings', 'quadrants', 'spiral'])('the network learns %s', (kind) => {
  const data = dataset(kind);
  const net = createNet();
  for (let i = 0; i < 600; i++) trainEpoch(net, data);
  expect(accuracy(net, data)).toBeGreaterThan(0.9);
});
