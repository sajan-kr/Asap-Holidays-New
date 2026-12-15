import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import SmartImage from '../components/SmartImage';
import { ErrorState, LoadingGrid } from '../components/StateMessage';
import { useSeo } from '../hooks/useSeo';
import { api } from '../services/api';
import './BlogDetailsPage.css';

export default function BlogDetailsPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useSeo({
    title: blog ? `${blog.title} | ASAP Holidays Journal` : 'Travel Guide | ASAP Holidays',
    description: blog ? blog.excerpt : 'Read travel planning guides from ASAP Holidays.',
  });

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const res = await api.getBlogBySlug(slug);
        if (!active) return;
        setBlog(res.blog);
        setRelated(res.related || []);
      } catch (err) {
        if (!active) return;
        setError(err.message || 'Article not found.');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="asap-container" style={{ padding: '48px 24px' }}>
        <LoadingGrid count={3} />
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="asap-container" style={{ padding: '64px 24px' }}>
        <ErrorState message={error || 'Article not found.'} />
      </div>
    );
  }

  return (
    <article className="blog-details-page asap-section">
      <div className="asap-container">
        <div className="blog-article-wrap">
          <div className="dest-page-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/blog">Travel Journal</Link>
            <span>/</span>
            <span>{blog.category}</span>
          </div>

          <h1 className="blog-article-title">{blog.title}</h1>
          <div className="blog-article-meta">
            <span>{blog.author} ({blog.authorRole})</span>
            <span aria-hidden="true">·</span>
            <span>{blog.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{blog.readTime}</span>
          </div>

          <div className="blog-article-hero">
            <SmartImage src={blog.image} alt={blog.title} priority />
          </div>

          <div className="blog-article-body">
            {blog.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="blog-article-cta">
            <div>
              <strong>Ready to plan this route?</strong>
              <p>Explore curated packages or build a custom trip around this destination.</p>
            </div>
            <div className="blog-article-cta-btns">
              <Link to={`/destinations/${blog.destinationSlug}`} className="asap-btn asap-btn--outline asap-btn--sm">
                View Destination
              </Link>
              <Link to="/customize-trip" className="asap-btn asap-btn--primary asap-btn--sm">
                Customize Trip
              </Link>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="blog-related-section">
            <h2>More Travel Guides</h2>
            <div className="home-blog-grid">
              {related.map((post) => (
                <article key={post.id} className="home-blog-card">
                  <Link to={`/blog/${post.slug}`} className="home-blog-media">
                    <SmartImage src={post.image} alt={post.title} />
                  </Link>
                  <div className="home-blog-body">
                    <div className="home-blog-meta">
                      <span>{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3>
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
