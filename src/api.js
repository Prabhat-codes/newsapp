// Hacker News search by Algolia: free, no key, and callable from the browser.
const API = 'https://hn.algolia.com/api/v1/search';
export const PAGE_SIZE = 12;

const safeLink = (url, id) =>
  /^https?:\/\//i.test(url || '') ? url : `https://news.ycombinator.com/item?id=${id}`;

export async function fetchStories({ query, page, signal }) {
  const params = new URLSearchParams({
    hitsPerPage: PAGE_SIZE,
    page,
    tags: query ? 'story' : 'front_page',
  });
  if (query) params.set('query', query);

  const response = await fetch(`${API}?${params}`, { signal });
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
  const data = await response.json();

  return {
    hasMore: page + 1 < data.nbPages,
    stories: data.hits
      .filter((hit) => hit.title)
      .map((hit) => ({
        id: hit.objectID,
        title: hit.title,
        url: safeLink(hit.url, hit.objectID),
        author: hit.author,
        points: hit.points || 0,
        comments: hit.num_comments || 0,
        date: hit.created_at,
      })),
  };
}
