import { Link } from 'react-router-dom';
import { formatInr } from '../services/api';
import SmartImage from './SmartImage';
import './DestinationCard.css';

export default function DestinationCard({ destination, variant = 'standard' }) {
  return (
    <Link
      to={`/destinations/${destination.slug}`}
      className={`dest-card dest-card--${variant}`}
    >
      <div className="dest-card-media">
        <SmartImage
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
        />
        <div className="dest-card-scrim" aria-hidden="true" />
        <div className="dest-card-overlay">
          <div className="dest-card-region">
            {destination.country} · {destination.idealDuration}
          </div>
          <h3 className="dest-card-name">{destination.name}</h3>
          <div className="dest-card-price tabular-nums">
            Sample from {formatInr(destination.startingPriceInr)}
          </div>
        </div>
      </div>
    </Link>
  );
}
