import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import './NotFoundPage.css';

export default function NotFoundPage() {
  useSeo({
    title: 'Page Not Found | ASAP Holidays',
    description: 'The requested travel page could not be found. Explore destinations or packages on ASAP Holidays.',
  });

  return (
    <div className="not-found-page asap-section">
      <div className="asap-container">
        <div className="not-found-card">
          <div className="not-found-code tabular-nums">404</div>
          <Compass size={34} />
          <h1>Looks like this route isn’t on our map</h1>
          <p>
            The page you’re looking for may have moved. Head back to the homepage or browse our curated holiday packages.
          </p>
          <div className="not-found-actions">
            <Link to="/" className="asap-btn asap-btn--primary">
              Back to Home
            </Link>
            <Link to="/packages" className="asap-btn asap-btn--outline">
              Browse Packages
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
