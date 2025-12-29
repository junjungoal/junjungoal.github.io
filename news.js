// Load news items from news.md and render them into the existing News section.

function renderNewsFromMarkdown() {
  const newsList = document.getElementById('news-list');
  if (!newsList) return;

  fetch('news.md')
    .then((res) => {
      if (!res.ok) {
        // eslint-disable-next-line no-console
        console.error('Failed to load news.md:', res.status, res.statusText);
        return null;
      }
      return res.text();
    })
    .then((text) => {
      if (!text) return;

      // Use marked to parse the markdown into HTML.
      // Expecting a markdown bullet list, e.g. "- item" per line.
      let html;
      if (window.marked && typeof marked.parse === 'function') {
        html = marked.parse(text);
      } else {
        // Fallback: very simple conversion, wrap each line as <li>.
        const items = text
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter((l) => l.startsWith('- '))
          .map((l) => `<li>${l.slice(2)}</li>`)
          .join('');
        html = `<ul>${items}</ul>`;
      }

      const tmp = document.createElement('div');
      tmp.innerHTML = html;

      // If marked produced a <ul>, use its children as the list items inside
      // our existing <ul id="news-list">, so the outer structure/styling stays the same.
      const ul = tmp.querySelector('ul');
      if (ul) {
        newsList.innerHTML = ul.innerHTML;
      } else {
        // Otherwise just dump the HTML into the list container.
        newsList.innerHTML = html;
      }
    })
    .catch((e) => {
      // eslint-disable-next-line no-console
      console.error('Error rendering news:', e);
    });
}

if (typeof window !== 'undefined') {
  document.addEventListener('DOMContentLoaded', renderNewsFromMarkdown);
}
