const header = document.getElementById('site-header');
const footer = document.getElementById('site-footer');

// Main navigation
const links = [
  ['About', 'pages/about.html', 'about'],
  ['Works', 'pages/works.html', 'works'],
  ['Performance', 'pages/performance.html', 'performance'],
  ['Beyond Music', 'pages/beyond-music.html', 'beyond-music'],
  ['Connect', 'pages/connection.html', 'connection']
];

// Detect current page
const path = location.pathname.split('/').pop().replace('.html', '') || 'index';
const prefix = location.pathname.includes('/pages/') ? '../' : '';

// Render header
if (header) {
  header.innerHTML = `
    <header class="site-header">
      <a class="brand" href="${prefix}index.html">
        JUHUAN HE <span>/ DANIEL</span>
      </a>

      <button class="menu-toggle" aria-expanded="false">
        MENU +
      </button>

      <nav class="nav">
        ${links.map(([label, url, key]) =>
          `<a class="${path === key ? 'active' : ''}"
              href="${prefix}${url}">${label}</a>`
        ).join('')}
      </nav>
    </header>
  `;

  const toggle = header.querySelector('.menu-toggle');
  const nav = header.querySelector('.nav');

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? 'CLOSE −' : 'MENU +';
  });
}

// Render footer on every page
if (footer) {
  footer.innerHTML = `
    <footer class="site-footer">

      <a class="footer-brand" href="${prefix}index.html">
        Juhuan He / Daniel
      </a>

      <span class="footer-note">
        Composer · Pianist · Interdisciplinary Creative
      </span>

      <a class="footer-connect" href="${prefix}pages/connection.html">
        GET IN TOUCH ↗
      </a>

      <a class="back-top" href="#">
        BACK TO TOP ↑
      </a>

    </footer>
  `;
}


// ========================================
// PORTFOLIO WORKS
// Render projects from data/works.js
// ========================================

const worksGrid = document.getElementById('works-grid');

if (worksGrid && Array.isArray(window.PORTFOLIO_WORKS)) {

  worksGrid.innerHTML = window.PORTFOLIO_WORKS.map((work, index) => {

    const year = work.year
      ? ` <span>· ${escapeHTML(work.year)}</span>`
      : '';

    const action = work.link
      ? `<a class="item-link"
            href="${escapeAttribute(work.link)}"
            target="_blank"
            rel="noopener noreferrer">
            ${work.type === 'video'
              ? 'WATCH VIDEO ↗'
              : work.type === 'audio'
                ? 'LISTEN ↗'
                : 'OPEN FILE ↗'}
         </a>`
      : '<span class="item-link">MORE SOON</span>';

    const cover = work.cover
      ? `<div class="item-cover">
           <img
             src="${escapeAttribute(work.cover)}"
             alt="${escapeAttribute(work.coverAlt || `${work.title || 'Project'} cover`)}"
             loading="lazy">
         </div>`
      : '';

    const intro = work.intro || work.description || '';

    const more = work.fullDescription
      ? `
        <div class="work-more" id="work-more-${index}" hidden>
          <p>${escapeHTML(work.fullDescription).replace(/\n/g, '<br>')}</p>
        </div>

        <button
          class="read-more"
          type="button"
          aria-expanded="false"
          aria-controls="work-more-${index}">
          READ MORE +
        </button>
      `
      : '';

    return `
      <article class="item">

        ${cover}

        <details class="work-details">

          <summary>
            <div class="item-copy">

              <div class="meta">
                ${escapeHTML(work.category || 'PROJECT')}${year}
              </div>

              <h3>${escapeHTML(work.title || 'Untitled')}</h3>

              <p>${escapeHTML(work.description || '')}</p>

              <span class="expand-hint">
                EXPLORE PROJECT +
              </span>

            </div>
          </summary>

          <div class="work-expanded">

            <p>${escapeHTML(intro).replace(/\n/g, '<br>')}</p>

            ${more}

          </div>

        </details>

        <div class="item-actions">
          ${action}
        </div>

      </article>
    `;

  }).join('');


  // Read More / Read Less
  worksGrid.addEventListener('click', event => {

    const button = event.target.closest('.read-more');

    if (!button) return;

    const panel = document.getElementById(
      button.getAttribute('aria-controls')
    );

    const expanded =
      button.getAttribute('aria-expanded') === 'true';

    button.setAttribute(
      'aria-expanded',
      String(!expanded)
    );

    panel.hidden = expanded;

    button.textContent = expanded
      ? 'READ MORE +'
      : 'READ LESS −';

  });

}


// ========================================
// HTML SECURITY HELPERS
// ========================================

function escapeHTML(value) {

  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));

}

function escapeAttribute(value) {
  return escapeHTML(value);
}