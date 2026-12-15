import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import SmartImage from '../components/SmartImage';
import { EmptyState, ErrorState, LoadingGrid } from '../components/StateMessage';
import { useTravelData } from '../context/TravelDataContext';
import { useSeo } from '../hooks/useSeo';
import './BlogListingPage.css';

export default function BlogListingPage() {
  const { blogs, loading, error, refreshCatalog } = useTravelData();
  const [selectedCategory, setSelectedCategory] = useState('all');

  useSeo({
    title: 'Travel Journal & Destination Guides | ASAP Holidays',
    description: 'Practical destination guides, rail checklists, and seasonal planning articles from ASAP Holidays specialists.',
  });

  const categories = useMemo(() => {
    const set = new Set(blogs.map((b) => b.category));
    return ['all', ...Array.from(set)];
  }, [blogs]);

  const filtered = useMemo(
    () =>
      selectedCategory === 'all'
        ? blogs
        : blogs.filter((b) => b.category === selectedCategory),
    [blogs, selectedCategory]
  );

  return (
    <div className="blog-listing-page">
      <section className="pkg-listing-hero">
        <div className="asap-container">
          <div className="dest-page-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Travel Journal</span>
          </div>
          <h1>ASAP Holidays Travel Journal</h1>
          <p>
            Route timing insights, transfer logistics, and seasonal guides written by our destination specialists.
          </p>
        </div>
      </section>

      <section className="asap-section">
        <div className="asap-container">
          <div className="blog-filter-row">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`home-chip ${selectedCategory === cat ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat === 'all' ? 'All Guides' : cat}
              </button>
            ))}
          </div>

          {loading ? (
            <LoadingGrid count={3} />
          ) : error ? (
            <ErrorState message={error} onRetry={refreshCatalog} />
          ) : filtered.length === 0 ? (
            <EmptyState
              title="No articles in this category"
              description="Choose another travel guide topic above."
            />
          ) : (
            <div className="home-blog-grid">
              {filtered.map((post) => (
                <article key={post.id} className="home-blog-card">
                  <Link to={`/blog/${post.slug}`} className="home-blog-media">
                    <SmartImage src={post.image} alt={post.title} />
                  </Link>
                  <div className="home-blog-body">
                    <div className="home-blog-meta">
                      <span>{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3>
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p>{post.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
