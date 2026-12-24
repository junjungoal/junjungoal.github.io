// Structured publication data and renderer for the publications section.
// Publications are defined in publications.md as simple key:value metadata
// plus optional Markdown notes. This script fetches that file, parses it,
// and renders a table that matches the existing design.

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderInlineMarkdown(md) {
  if (!md) return '';
  if (window.marked && typeof marked.parseInline === 'function') {
    return marked.parseInline(md);
  }
  if (window.marked && typeof marked.parse === 'function') {
    const html = marked.parse(md);
    return html.replace(/^<p>/, '').replace(/<\/p>\s*$/, '');
  }
  return md;
}

function renderBlockMarkdown(md) {
  if (!md) return '';
  if (window.marked && typeof marked.parse === 'function') {
    return marked.parse(md);
  }
  return `<p>${md}</p>`;
}

function publicationTitleUrl(links = '', fallback = '') {
  const project = links.match(/\[Project page\]\(([^)\s]+)\)/i);
  const arxiv = links.match(/\[arXiv\]\(([^)\s]+)\)/i);
  const paper = links.match(/\[paper\]\(([^)\s]+)\)/i);
  return project?.[1] || arxiv?.[1] || fallback || paper?.[1] || '';
}

function parsePublicationsMarkdown(text) {
  const blocks = text.split(/\n-{3,}\s*\n/); // split on lines with ---
  const items = [];

  blocks.forEach((block) => {
    const trimmed = block.trim();
    if (!trimmed) return;

    const lines = trimmed.split(/\r?\n/);
    const meta = {};
    let i = 0;

    // Parse key: value metadata until the first blank line
    for (; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) {
        i++; // skip the blank line
        break;
      }
      const m = line.match(/^([a-zA-Z_]+):\s*(.*)$/);
      if (m) {
        const key = m[1];
        const value = m[2];
        meta[key] = value;
      }
    }

    const notesMarkdown = lines.slice(i).join('\n').trim();

    if (!meta.year || !meta.id) return;

    const yearNum = parseInt(meta.year, 10);
    if (Number.isNaN(yearNum)) return;

    const image = meta.image
      ? {
          src: meta.image,
          width: meta.image_width ? parseInt(meta.image_width, 10) : 180,
          height: meta.image_height ? parseInt(meta.image_height, 10) : 140,
          className: 'pub_image',
        }
      : null;

    items.push({
      year: yearNum,
      id: meta.id,
      highlight: meta.highlight === 'true',
      image,
      title: meta.title || '',
      titleUrl: publicationTitleUrl(meta.links, meta.title_url),
      authorsMd: meta.authors || '',
      venueMd: meta.venue || '',
      linksMd: meta.links || '',
      notesMd: notesMarkdown,
    });
  });

  return items.sort((a, b) => b.year - a.year);
}

function createPublicationRow(pub) {
  const tr = document.createElement('tr');
  tr.setAttribute('onmouseover', 'ibrnet_start()');
  tr.setAttribute('onmouseout', 'ibrnet_stop()');

  const leftTd = document.createElement('td');
  leftTd.style.padding = '16px 20px';
  leftTd.style.width = '25%';
  leftTd.style.verticalAlign = 'middle';

  if (pub.image) {
    const imgHtml =
      "<div class='one'>" +
      "<div class='two' id='ibrnet_image'>" +
      `<img src='${pub.image.src}' width='${pub.image.width}' height='${pub.image.height}' class='${pub.image.className || ''}'>` +
      '</div></div>';
    leftTd.innerHTML = imgHtml;
  }

  const rightTd = document.createElement('td');
  rightTd.style.padding = '16px 20px';
  rightTd.style.width = '75%';
  rightTd.style.verticalAlign = 'middle';

  let html = '';
  const safeTitle = escapeHtml(pub.title || '');
  const title = `<papertitle>${safeTitle}</papertitle>`;
  html += pub.titleUrl
    ? `<a href='${escapeHtml(pub.titleUrl)}'>${title}</a><br>`
    : `${title}<br>`;

  const authorsHtml = renderInlineMarkdown(pub.authorsMd);
  if (authorsHtml) {
    html += `${authorsHtml}<br>`;
  }

  const venueHtml = renderInlineMarkdown(pub.venueMd);
  if (venueHtml) {
    html += `${venueHtml}<br>`;
  }

  const linksHtml = renderInlineMarkdown(pub.linksMd);
  if (linksHtml) {
    html += `${linksHtml}`;
  }

  if (pub.notesMd) {
    html += renderBlockMarkdown(pub.notesMd);
  }

  rightTd.innerHTML = html;

  tr.appendChild(leftTd);
  tr.appendChild(rightTd);
  return tr;
}

async function renderPublicationsFromMarkdown() {
  const table = document.getElementById('publications-table');
  if (!table) return;
  const tbody = table.querySelector('tbody');
  if (!tbody) return;

  try {
    const res = await fetch('publications.md');
    if (!res.ok) {
      // eslint-disable-next-line no-console
      console.error('Failed to load publications.md:', res.status, res.statusText);
      return;
    }
    const text = await res.text();
    const rows = parsePublicationsMarkdown(text).map(pub => {
      const row = createPublicationRow(pub);
      tbody.appendChild(row);
      return { row, highlight: pub.highlight };
    });
    const tabs = [...document.querySelectorAll('.publication-tabs button')];
    const panel = document.getElementById('papers');

    function selectTab(active) {
      tabs.forEach(tab => {
        tab.setAttribute('aria-selected', String(tab === active));
        tab.tabIndex = tab === active ? 0 : -1;
      });
      panel.setAttribute('aria-labelledby', active.id);
      rows.forEach(({ row, highlight }) => {
        row.hidden = active.id === 'highlights' && !highlight;
      });
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectTab(tab));
      tab.addEventListener('keydown', event => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? 1 : 1 - index;
        tabs[next].focus();
        selectTab(tabs[next]);
      });
    });
    selectTab(tabs[0]);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('Error rendering publications:', e);
  }
}

// Provide no-op implementations for hover callbacks if they are not defined
// elsewhere, to avoid console errors while preserving the original attributes.
if (typeof window !== 'undefined') {
  if (typeof window.ibrnet_start !== 'function') {
    window.ibrnet_start = function () {};
  }
  if (typeof window.ibrnet_stop !== 'function') {
    window.ibrnet_stop = function () {};
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderPublicationsFromMarkdown();
});
