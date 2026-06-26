'use client';

import { useState } from 'react';

const FILTERS = ['All', 'Google Ads', 'Meta Ads', 'SEO', 'AI', 'Strategy'];

// maps a filter label to the tag substrings that should match
const MATCH: Record<string, string[]> = {
  'Google Ads': ['google'],
  'Meta Ads': ['meta'],
  SEO: ['seo'],
  AI: ['ai'],
  Strategy: ['strategy'],
};

/**
 * Filters the server-rendered `.blog-card` items in place by their `.bc-tag`
 * text — no markup duplication, page stays server-rendered for SEO.
 */
export default function BlogFilters() {
  const [active, setActive] = useState('All');

  const apply = (filter: string) => {
    setActive(filter);
    const cards = document.querySelectorAll<HTMLElement>('.blog-grid .blog-card');
    cards.forEach((card) => {
      if (filter === 'All') {
        card.style.display = '';
        return;
      }
      const tags = Array.from(card.querySelectorAll('.bc-tag')).map((t) =>
        (t.textContent || '').toLowerCase()
      );
      const needles = MATCH[filter] || [filter.toLowerCase()];
      const show = tags.some((tag) => needles.some((n) => tag.includes(n)));
      card.style.display = show ? '' : 'none';
    });
  };

  return (
    <div className="filters rv" role="group" aria-label="Filter articles by topic">
      {FILTERS.map((f) => (
        <button
          key={f}
          type="button"
          className={`filter-btn${active === f ? ' active' : ''}`}
          aria-pressed={active === f}
          onClick={() => apply(f)}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
