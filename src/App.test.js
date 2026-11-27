import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const hit = (id, title, url) => ({
  objectID: id, title, url, author: 'someone', points: 5, num_comments: 2,
  created_at: '2026-01-01T00:00:00Z',
});
const reply = (hits, nbPages = 1) => Promise.resolve({ ok: true, json: () => Promise.resolve({ hits, nbPages }) });

afterEach(() => jest.restoreAllMocks());

test('shows front page stories without any API key', async () => {
  global.fetch = jest.fn(() => reply([hit('1', 'First story', 'https://example.com/a')]));
  render(<App />);
  expect(await screen.findByText('First story')).toBeInTheDocument();
  const url = global.fetch.mock.calls[0][0];
  expect(url).toContain('tags=front_page');
  expect(url).not.toMatch(/key/i);
});

test('loads another page and adds to the list', async () => {
  global.fetch = jest.fn((url) =>
    url.includes('page=0')
      ? reply([hit('1', 'First story', 'https://example.com/a')], 2)
      : reply([hit('2', 'Second story', 'https://example.com/b')], 2)
  );
  render(<App />);
  fireEvent.click(await screen.findByRole('button', { name: 'Load more' }));
  expect(await screen.findByText('Second story')).toBeInTheDocument();
  expect(screen.getByText('First story')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Load more' })).not.toBeInTheDocument();
});

test('searches stories', async () => {
  global.fetch = jest.fn(() => reply([]));
  render(<App />);
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'react' } });
  fireEvent.click(screen.getByRole('button', { name: 'Search' }));
  expect(await screen.findByText('No stories found.')).toBeInTheDocument();
  const url = global.fetch.mock.calls.at(-1)[0];
  expect(url).toContain('query=react');
  expect(url).toContain('tags=story');
});

test('offers a retry when loading fails', async () => {
  global.fetch = jest
    .fn()
    .mockImplementationOnce(() => Promise.resolve({ ok: false, status: 500 }))
    .mockImplementation(() => reply([hit('1', 'Back again', 'https://example.com/a')]));
  render(<App />);
  fireEvent.click(await screen.findByRole('button', { name: 'Try again' }));
  expect(await screen.findByText('Back again')).toBeInTheDocument();
});

test('never links to anything but a web address', async () => {
  global.fetch = jest.fn(() => reply([hit('42', 'Odd link', 'javascript:alert(1)')]));
  render(<App />);
  await screen.findByText('Odd link');
  expect(screen.getByRole('link', { name: 'Read story' })).toHaveAttribute(
    'href', 'https://news.ycombinator.com/item?id=42'
  );
});
